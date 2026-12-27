"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import {
  ArrowUpRight,
  CalendarCheck,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { openProjectIntro } from "@/components/intro-video-lightbox";
import {
  PRODUCT_CATALOG_CARDS,
  getPageGreeting,
  parseAssistantTokens,
} from "@/lib/assistant-client";

const DIRECT_EMAIL = "hello@falah-tech.com";
const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(
  /[^\d]/g,
  "",
);

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  streaming?: boolean;
  forcedLeadNeed?: string;
};

function renderInlineBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    return <span key={idx}>{part}</span>;
  });
}

function FormattedMessageText({ text }: { text: string }) {
  const lines = text.split("\n");
  const blocks: { type: "p" | "ul"; items: string[] }[] = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;
    if (/^[-•*]\s+/.test(line)) {
      const bullet = line.replace(/^[-•*]\s+/, "");
      const last = blocks[blocks.length - 1];
      if (last && last.type === "ul") {
        last.items.push(bullet);
      } else {
        blocks.push({ type: "ul", items: [bullet] });
      }
    } else {
      blocks.push({ type: "p", items: [line] });
    }
  }

  return (
    <>
      {blocks.map((block, bIdx) =>
        block.type === "ul" ? (
          <ul key={bIdx}>
            {block.items.map((item, iIdx) => (
              <li key={iIdx}>{renderInlineBold(item)}</li>
            ))}
          </ul>
        ) : (
          <p key={bIdx}>{renderInlineBold(block.items[0])}</p>
        ),
      )}
    </>
  );
}

function InlineLeadCaptureCard({
  defaultNeed,
  pathname,
  conversationPreview,
  onDismiss,
}: {
  defaultNeed: string;
  pathname: string;
  conversationPreview: string;
  onDismiss: () => void;
}) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState(
    conversationPreview
      ? `From Falah AI chat: ${conversationPreview}`
      : "",
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    leadId: string;
    summary: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    const cleanMsg =
      message.trim().length >= 20
        ? message.trim()
        : `Interested in ${defaultNeed} — requested a free live walkthrough via Falah AI Concierge.`;

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          company: company.trim(),
          email: email.trim(),
          phone: phone.trim(),
          need: defaultNeed || "Custom business software",
          message: cleanMsg,
          sourcePage: `${pathname || "/"} (AI Concierge)`,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        leadId?: string;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setError(data.error || "Could not submit right now. Please try again.");
        return;
      }

      const leadId = data.leadId || "FT-RECEIVED";
      const summary = [
        `Ref: ${leadId}`,
        `Name: ${name.trim()}${company.trim() ? ` (${company.trim()})` : ""}`,
        `Email: ${email.trim()}${phone.trim() ? ` | WhatsApp: ${phone.trim()}` : ""}`,
        `Need: ${defaultNeed}`,
        `Note: ${cleanMsg}`,
      ].join("\n");

      setSubmitted({ leadId, summary });
    } catch {
      setError("Network issue — you can retry or email hello@falah-tech.com.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    const waHref = WHATSAPP_NUMBER
      ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
          `Hi Falah Tech, I just submitted ${submitted.leadId} via Falah AI:\n${submitted.summary}`,
        )}`
      : null;

    return (
      <div className="aiLeadCard" role="status" aria-live="polite">
        <div className="aiLeadSuccess">
          <span className="aiLeadSuccessBadge">
            <Check size={13} aria-hidden="true" />
            Received · {submitted.leadId}
          </span>
          <p>
            Done! Your brief for <strong>{defaultNeed}</strong> is logged
            directly for the founder. Expect a personal reply shortly.
          </p>
          <div className="aiLeadSuccessActions">
            {waHref && (
              <a
                className="aiQuickLink aiQuickLink--wa"
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={12} aria-hidden="true" />
                Continue on WhatsApp
              </a>
            )}
            <button
              type="button"
              className="aiQuickLink"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(submitted.summary);
                  setCopied(true);
                  window.setTimeout(() => setCopied(false), 2000);
                } catch {
                  // ignore
                }
              }}
            >
              {copied ? (
                <Check size={12} aria-hidden="true" />
              ) : (
                <Copy size={12} aria-hidden="true" />
              )}
              {copied ? "Copied" : "Copy brief"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form className="aiLeadCard" onSubmit={handleSubmit} noValidate>
      <div className="aiLeadHead">
        <strong>Book a free live walkthrough</strong>
        <div className="aiLeadHeadRight">
          <span>Direct to founder</span>
          <button
            type="button"
            className="aiLeadClose"
            onClick={onDismiss}
            aria-label="Hide walkthrough form"
            title="Hide form"
          >
            <X size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
      <p className="aiLeadSub">
        Topic: <strong>{defaultNeed}</strong> · Includes training &amp; support
        plan.
      </p>
      <div className="aiLeadFields">
        <div className="aiLeadRow">
          <input
            type="text"
            placeholder="Your name *"
            aria-label="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Business / shop"
            aria-label="Business or shop name"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </div>
        <div className="aiLeadRow">
          <input
            type="email"
            placeholder="Email address *"
            aria-label="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="tel"
            placeholder="WhatsApp / Phone"
            aria-label="WhatsApp or phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <textarea
          placeholder="Branches, counter setup, or what you'd like to see in the demo..."
          aria-label="Project details"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>
      {error && (
        <div className="aiLeadError" role="alert">
          {error}
        </div>
      )}
      <button type="submit" className="aiLeadSubmit" disabled={submitting}>
        <Send size={13} aria-hidden="true" />
        <span>{submitting ? "Sending brief..." : "Send directly to Falah Tech"}</span>
      </button>
    </form>
  );
}

const CHAT_STORAGE_KEY = "falah-ai-chat-v1";
const CHAT_TTL_MS = 24 * 60 * 60 * 1000;
const CHAT_MAX_MESSAGES = 40;

type StoredChat = {
  savedAt: number;
  messages: ChatMessage[];
  dismissed: Record<string, boolean>;
};

function loadStoredChat(): StoredChat | null {
  try {
    const raw = window.localStorage.getItem(CHAT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredChat;
    if (
      !parsed ||
      typeof parsed.savedAt !== "number" ||
      Date.now() - parsed.savedAt > CHAT_TTL_MS ||
      !Array.isArray(parsed.messages) ||
      !parsed.messages.some((m) => m.role === "user")
    ) {
      window.localStorage.removeItem(CHAT_STORAGE_KEY);
      return null;
    }
    return {
      savedAt: parsed.savedAt,
      messages: parsed.messages.map((m) => ({ ...m, streaming: false })),
      dismissed: parsed.dismissed ?? {},
    };
  } catch {
    return null;
  }
}

export default function AiConciergeDrawer({
  pathname,
  isOpen,
  onClose,
}: {
  pathname: string;
  isOpen: boolean;
  onClose: () => void;
}) {
  const pageConfig = useMemo(() => getPageGreeting(pathname), [pathname]);
  // Drawer is client-only (ssr: false), so reading storage in the initializer is safe
  const [restored] = useState<StoredChat | null>(() => loadStoredChat());
  const [messages, setMessages] = useState<ChatMessage[]>(
    () =>
      restored?.messages ?? [
        {
          id: "welcome",
          role: "assistant",
          content: pageConfig.welcomeMessage,
        },
      ],
  );
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [dismissedLeadIds, setDismissedLeadIds] = useState<
    Record<string, boolean>
  >(() => restored?.dismissed ?? {});

  const drawerRef = useRef<HTMLElement>(null);
  const feedRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Keep welcome message aligned with current page before user starts chatting
  useEffect(() => {
    setMessages((prev) =>
      prev.length === 1 && prev[0]?.id === "welcome"
        ? [{ id: "welcome", role: "assistant", content: pageConfig.welcomeMessage }]
        : prev,
    );
  }, [pageConfig.welcomeMessage]);

  // Persist the conversation so refresh / page changes keep the history
  useEffect(() => {
    if (busy) return;
    try {
      const hasUserMsg = messages.some((m) => m.role === "user");
      if (!hasUserMsg) {
        window.localStorage.removeItem(CHAT_STORAGE_KEY);
        return;
      }
      const payload: StoredChat = {
        savedAt: Date.now(),
        messages: messages
          .filter((m) => !(m.role === "assistant" && m.streaming && !m.content))
          .slice(-CHAT_MAX_MESSAGES)
          .map((m) => ({ ...m, streaming: false })),
        dismissed: dismissedLeadIds,
      };
      window.localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // storage full / unavailable — ignore
    }
  }, [messages, busy, dismissedLeadIds]);

  // Focus input on open, allow Escape to close, and trap wheel scrolling strictly inside the popup
  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    const drawerEl = drawerRef.current;
    const onWheel = (e: WheelEvent) => {
      const target = e.target as HTMLElement | null;
      // Let nested <textarea> scroll itself naturally if it overflows
      if (target && target.tagName === "TEXTAREA") {
        const ta = target as HTMLTextAreaElement;
        if (ta.scrollHeight > ta.clientHeight) {
          e.stopPropagation();
          return;
        }
      }

      const feed = feedRef.current;
      if (!feed) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }

      const insideFeed = Boolean(target && feed.contains(target));
      const atTop = feed.scrollTop <= 0 && e.deltaY < 0;
      const atBottom =
        feed.scrollTop + feed.clientHeight >= feed.scrollHeight - 1 &&
        e.deltaY > 0;

      if (!insideFeed) {
        // Wheeling over header / quickbar / input forwards smoothly to the chat feed
        e.preventDefault();
        e.stopPropagation();
        feed.scrollTop += e.deltaY;
        return;
      }

      if (atTop || atBottom || feed.scrollHeight <= feed.clientHeight) {
        // Prevent background page scroll-chaining at top/bottom limits
        e.preventDefault();
      }
      e.stopPropagation();
    };

    drawerEl?.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      drawerEl?.removeEventListener("wheel", onWheel);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  // Smooth auto-scroll when new tokens arrive
  useEffect(() => {
    const el = feedRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [messages, busy]);

  const sendMessage = useCallback(
    async (rawText: string) => {
      const text = rawText.trim();
      if (!text || busy) return;

      const userMsg: ChatMessage = {
        id: `u-${Date.now()}`,
        role: "user",
        content: text,
      };
      const assistantId = `a-${Date.now() + 1}`;
      const historyForApi = [
        ...messages.filter((m) => m.id !== "welcome" && !m.forcedLeadNeed),
        userMsg,
      ]
        .slice(-10)
        .map((m) => ({ role: m.role, content: m.content }));

      setInput("");
      setBusy(true);
      setMessages((prev) => [
        ...prev,
        userMsg,
        { id: assistantId, role: "assistant", content: "", streaming: true },
      ]);

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const res = await fetch("/api/assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: historyForApi,
            currentPath: pathname,
          }),
          signal: controller.signal,
        });

        if (!res.ok || !res.body) {
          let errMsg =
            "Sorry, I couldn't connect right now. You can use the quick demo form below or email hello@falah-tech.com.";
          try {
            const errJson = (await res.json()) as { error?: string };
            if (errJson.error) errMsg = errJson.error;
          } catch {
            // ignore
          }
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId
                ? {
                    ...m,
                    content: `${errMsg}\n[[LEAD_FORM:${pageConfig.defaultNeed}]]`,
                    streaming: false,
                  }
                : m,
            ),
          );
          return;
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        let accumulated = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          const parts = buffer.split("\n\n");
          buffer = parts.pop() ?? "";

          for (const chunk of parts) {
            const line = chunk.trim();
            if (!line.startsWith("data:")) continue;
            const jsonStr = line.slice(5).trim();
            if (!jsonStr) continue;
            try {
              const evt = JSON.parse(jsonStr) as {
                token?: string;
                done?: boolean;
              };
              if (evt.token) {
                accumulated += evt.token;
                const snapshot = accumulated;
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === assistantId ? { ...m, content: snapshot } : m,
                  ),
                );
              }
            } catch {
              // ignore malformed chunk
            }
          }
        }

        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  content:
                    accumulated.trim() ||
                    `I'd be happy to arrange a live walkthrough for your business.\n[[LEAD_FORM:${pageConfig.defaultNeed}]]`,
                  streaming: false,
                }
              : m,
          ),
        );
      } catch (err) {
        if ((err as { name?: string })?.name === "AbortError") return;
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  content: `Looks like a quick network hiccup — share your brief below and we'll get right back to you!\n[[LEAD_FORM:${pageConfig.defaultNeed}]]`,
                  streaming: false,
                }
              : m,
          ),
        );
      } finally {
        setBusy(false);
        abortRef.current = null;
      }
    },
    [busy, messages, pageConfig.defaultNeed, pathname],
  );

  const openInlineLead = () => {
    setMessages((prev) => [
      ...prev,
      {
        id: `lead-${Date.now()}`,
        role: "assistant",
        content:
          "Drop your details below — your brief goes straight to Falah Tech with a confirmation ID and zero sales runaround.",
        forcedLeadNeed: pageConfig.defaultNeed,
      },
    ]);
  };

  const resetChat = () => {
    abortRef.current?.abort();
    setBusy(false);
    setDismissedLeadIds({});
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content: pageConfig.welcomeMessage,
      },
    ]);
  };

  const lastUserQuestion = useMemo(() => {
    const found = [...messages]
      .reverse()
      .find((m) => m.role === "user" && m.content.trim().length > 14);
    return found ? found.content.slice(0, 180) : "";
  }, [messages]);

  // Never stack multiple inline booking forms: only render the single most recent non-dismissed one
  const activeLeadMsgId = useMemo(() => {
    for (let i = messages.length - 1; i >= 0; i--) {
      const m = messages[i];
      if (m.role !== "assistant" || m.streaming || dismissedLeadIds[m.id]) {
        continue;
      }
      const need =
        m.forcedLeadNeed ?? parseAssistantTokens(m.content).leadNeed ?? null;
      if (need) return m.id;
    }
    return null;
  }, [dismissedLeadIds, messages]);

  const showStarterChips = messages.length <= 1 && !busy;

  if (!isOpen) return null;

  return (
    <section
      ref={drawerRef}
      className="aiDrawer"
      data-lenis-prevent=""
      data-lenis-prevent-wheel=""
      data-lenis-prevent-touch=""
      role="dialog"
      aria-label="Falah Tech AI Concierge"
    >
      <header className="aiHead">
        <div className="aiHeadBrand">
          <span
            className={`aiMiniOrb${busy ? " isBusy" : ""}`}
            aria-hidden="true"
          >
            <span className="aiOrbLiquidA" />
            <span className="aiOrbLiquidB" />
            <span className="aiOrbGlass" />
            <span className="aiOrbGlyph">
              <Sparkles size={15} />
            </span>
          </span>
          <div className="aiHeadText">
            <strong>
              Falah AI <span className="aiHeadPill">Live</span>
            </strong>
            <span>
              {busy
                ? "Thinking through your business workflow..."
                : "English & Roman Urdu · Dedicated Support"}
            </span>
          </div>
        </div>

        <div className="aiHeadActions">
          <button
            type="button"
            className="aiIconBtn"
            onClick={resetChat}
            title="Start a fresh conversation"
            aria-label="Reset chat"
          >
            <RotateCcw size={14} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="aiIconBtn"
            onClick={onClose}
            title="Close concierge"
            aria-label="Close AI Concierge"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className="aiQuickBar">
        <span className="aiQuickBarLeft">
          <i aria-hidden="true" />
          Direct founder support
        </span>
        <div className="aiQuickBarLinks">
          <button
            type="button"
            className="aiQuickLink"
            onClick={openInlineLead}
          >
            <CalendarCheck size={12} aria-hidden="true" />
            Book demo
          </button>
          {WHATSAPP_NUMBER ? (
            <a
              className="aiQuickLink aiQuickLink--wa"
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                "Hi Falah Tech, I'd like to discuss software & ongoing support for my business.",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={12} aria-hidden="true" />
              WhatsApp
            </a>
          ) : (
            <a className="aiQuickLink" href={`mailto:${DIRECT_EMAIL}`}>
              <Mail size={12} aria-hidden="true" />
              Email
            </a>
          )}
        </div>
      </div>

      <div className="aiFeed" ref={feedRef} aria-live="polite">
        {messages.map((msg) => {
          const parsed =
            msg.role === "assistant"
              ? parseAssistantTokens(msg.content)
              : null;
          const leadNeed = msg.forcedLeadNeed ?? parsed?.leadNeed ?? null;

          return (
            <div key={msg.id} className={`aiMsg aiMsg--${msg.role}`}>
              <div className="aiBubble">
                {msg.streaming && !parsed?.cleanText ? (
                  <span className="aiTypingDots" aria-label="Replying">
                    <i />
                    <i />
                    <i />
                  </span>
                ) : (
                  <FormattedMessageText
                    text={parsed ? parsed.cleanText : msg.content}
                  />
                )}
              </div>

              {!msg.streaming &&
                parsed?.systemSlugs.map((slug) => {
                  const card = PRODUCT_CATALOG_CARDS[slug];
                  if (!card) return null;
                  return (
                    <div
                      key={slug}
                      className="aiSysCard"
                      style={{ ["--sys-accent" as string]: card.accent }}
                    >
                      <div className="aiSysCardTop">
                        <span className="aiSysKicker">
                          <i aria-hidden="true" />
                          {card.kicker}
                        </span>
                      </div>
                      <div className="aiSysTitle">{card.title}</div>
                      <p className="aiSysTagline">{card.tagline}</p>
                      <div className="aiSysActions">
                        <button
                          type="button"
                          className="aiSysPlayBtn"
                          onClick={() => {
                            openProjectIntro(card.slug);
                            onClose();
                          }}
                        >
                          <Play size={11} fill="currentColor" aria-hidden="true" />
                          <span>Watch intro</span>
                          <em>{card.duration}</em>
                        </button>
                        <a
                          className="aiSysLinkBtn"
                          href={`/work/${card.slug}`}
                          onClick={onClose}
                        >
                          <span>Explore</span>
                          <ArrowUpRight size={12} aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  );
                })}

              {!msg.streaming && leadNeed && msg.id === activeLeadMsgId && (
                <InlineLeadCaptureCard
                  defaultNeed={leadNeed}
                  pathname={pathname}
                  conversationPreview={lastUserQuestion}
                  onDismiss={() =>
                    setDismissedLeadIds((prev) => ({ ...prev, [msg.id]: true }))
                  }
                />
              )}
            </div>
          );
        })}

        {showStarterChips && (
          <div className="aiChips" role="group" aria-label="Suggested questions">
            {pageConfig.quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="aiChip"
                onClick={() => void sendMessage(prompt)}
              >
                {prompt}
              </button>
            ))}
          </div>
        )}
      </div>

      <form
        className="aiComposer"
        onSubmit={(e) => {
          e.preventDefault();
          void sendMessage(input);
        }}
      >
        <input
          ref={inputRef}
          type="text"
          placeholder="Ask in English or Roman Urdu..."
          aria-label="Ask Falah AI a question"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={600}
          disabled={busy}
        />
        <button
          type="submit"
          className="aiSendBtn"
          disabled={busy || !input.trim()}
          aria-label="Send message"
        >
          <Send size={16} aria-hidden="true" />
        </button>
      </form>
      <div className="aiFootMeta">
        <span>Zero jargon · Instant video demos</span>
        <span>hello@falah-tech.com</span>
      </div>
    </section>
  );
}
