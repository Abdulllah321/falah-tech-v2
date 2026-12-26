"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Check, Copy, Mail, MessageCircle, Send } from "lucide-react";
import "./contact-section.css";

const DIRECT_EMAIL = "hello@falah-tech.com";
const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(
  /[^\d]/g,
  "",
);

const QUICK_STARTERS = [
  { label: "Full Retail ERP", need: "ERP or workflow platform" },
  { label: "Offline POS / Khata", need: "Retail POS" },
  { label: "Gym / Club System", need: "Membership management" },
  { label: "Dedicated Support", need: "Dedicated ongoing support & upgrades" },
];

const NEED_OPTIONS = [
  "Custom business software",
  "ERP or workflow platform",
  "Retail POS",
  "Membership management",
  "Restaurant or catering platform",
  "Legal case management",
  "Banking compliance & audits",
  "Dedicated ongoing support & upgrades",
  "Improve existing software",
  "Something else",
];

type SubmittedLead = {
  leadId: string;
  name: string;
  need: string;
  summary: string;
};

export function ContactFormSection() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [need, setNeed] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedLead | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  // Allow the interactive ROI Estimator to pre-fill this form cleanly
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const detail = (
        e as CustomEvent<{ need?: string; message?: string }>
      ).detail;
      if (!detail) return;
      setSubmitted(null);
      setError(null);
      if (detail.need) setNeed(detail.need);
      if (detail.message) setMessage(detail.message);
    };
    window.addEventListener("falah:prefill-contact", onPrefill);
    return () =>
      window.removeEventListener("falah:prefill-contact", onPrefill);
  }, []);

  const copyText = async (text: string, which: "email" | "summary") => {
    try {
      await navigator.clipboard.writeText(text);
      if (which === "email") {
        setCopiedEmail(true);
        window.setTimeout(() => setCopiedEmail(false), 2200);
      } else {
        setCopiedSummary(true);
        window.setTimeout(() => setCopiedSummary(false), 2200);
      }
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError("Please enter your name so we know who we're speaking with.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid work or personal email address.");
      return;
    }
    if (!need) {
      setError("Please choose what you need help with.");
      return;
    }
    if (message.trim().length < 20) {
      setError("Please add a short description of your business need (at least 20 characters).");
      return;
    }

    setSubmitting(true);
    try {
      const sourcePage =
        typeof window !== "undefined" ? window.location.pathname : "/";
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          company,
          email,
          phone,
          need,
          budget,
          timeline,
          message,
          sourcePage,
          website,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        leadId?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setError(data.error || "Could not send right now. Please try again or email us directly.");
        return;
      }

      const summary = [
        `Ref: ${data.leadId ?? "FT-INQUIRY"}`,
        `Name: ${name.trim()}${company.trim() ? ` (${company.trim()})` : ""}`,
        `Email: ${email.trim()}${phone.trim() ? ` | Phone/WA: ${phone.trim()}` : ""}`,
        `Need: ${need}`,
        budget ? `Budget: ${budget}` : null,
        timeline ? `Timeline: ${timeline}` : null,
        `Details: ${message.trim()}`,
      ]
        .filter(Boolean)
        .join("\n");

      setSubmitted({
        leadId: data.leadId || "FT-RECEIVED",
        name: name.trim(),
        need,
        summary,
      });
    } catch {
      setError(
        "Network issue while sending. You can retry or email hello@falah-tech.com directly.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmitted(null);
    setError(null);
    setName("");
    setCompany("");
    setEmail("");
    setPhone("");
    setNeed("");
    setBudget("");
    setTimeline("");
    setMessage("");
  };

  const whatsappUrl = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        submitted
          ? `Hi Falah Tech, I just submitted inquiry ${submitted.leadId}:\n${submitted.summary}`
          : "Hi Falah Tech, I'd like to discuss software & support for my business.",
      )}`
    : null;

  return (
    <section className="section contactSection" id="contact">
      <div className="contactWrap container reveal">
        <div className="contactCopy">
          <span className="eyebrow">Easy direct contact</span>
          <h2>Tell us what slows your team down. We&apos;ll show you how to fix it.</h2>
          <p>
            No complicated tech talk and no sales handoff. Tell us about your
            branches, billing, or daily workflow — you&apos;ll hear back
            directly from the founder with a free live demo and clear support
            plan.
          </p>

          <div className="fitChips" role="group" aria-label="Quick topic selector">
            {QUICK_STARTERS.map((starter) => (
              <button
                key={starter.label}
                type="button"
                className={need === starter.need ? "picked" : undefined}
                aria-pressed={need === starter.need}
                onClick={() => setNeed(starter.need)}
              >
                {starter.label}
              </button>
            ))}
          </div>

          <div className="contactDirectBox">
            <div className="contactDirectRow">
              <a className="contactDirectBtn" href={`mailto:${DIRECT_EMAIL}`}>
                <Mail size={15} aria-hidden="true" />
                <span>{DIRECT_EMAIL}</span>
              </a>
              <button
                type="button"
                className="contactCopyBtn"
                onClick={() => copyText(DIRECT_EMAIL, "email")}
                aria-label="Copy Falah Tech email address"
              >
                {copiedEmail ? (
                  <>
                    <Check size={13} aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={13} aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>
            {whatsappUrl && (
              <a
                className="contactWaBtn"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>Chat directly on WhatsApp</span>
              </a>
            )}
          </div>

          <div className="contactList">
            <div className="contactPoint">
              <span className="pointIcon">01</span>
              Fast direct reply from the builder — zero call-center runaround
            </div>
            <div className="contactPoint">
              <span className="pointIcon">02</span>
              Free live walkthrough showing how it fits your exact business
            </div>
            <div className="contactPoint">
              <span className="pointIcon">03</span>
              Dedicated post-launch support, staff training &amp; priority care
            </div>
          </div>
        </div>

        <div className="form contactFormCard">
          {submitted ? (
            <div className="contactSuccess" role="status" aria-live="polite">
              <span className="contactSuccessBadge">
                <Check size={16} aria-hidden="true" />
                Inquiry received · {submitted.leadId}
              </span>
              <h3>Thanks, {submitted.name} — we&apos;ve got your brief.</h3>
              <p>
                Your request for <strong>{submitted.need}</strong> has been
                logged directly for Falah Tech. Expect a personal reply shortly
                with suggested times for a live walkthrough.
              </p>

              <div className="contactSuccessActions">
                {whatsappUrl && (
                  <a
                    className="btn btnPrimary"
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle size={16} aria-hidden="true" />
                    Send on WhatsApp too
                  </a>
                )}
                <a
                  className="btn btnOutline"
                  href={`mailto:${DIRECT_EMAIL}?subject=${encodeURIComponent(
                    `Inquiry ${submitted.leadId}: ${submitted.need}`,
                  )}&body=${encodeURIComponent(submitted.summary)}`}
                >
                  <Mail size={15} aria-hidden="true" />
                  Open in email
                </a>
                <button
                  type="button"
                  className="btn btnOutline"
                  onClick={() => copyText(submitted.summary, "summary")}
                >
                  {copiedSummary ? (
                    <>
                      <Check size={15} aria-hidden="true" />
                      Copied brief
                    </>
                  ) : (
                    <>
                      <Copy size={15} aria-hidden="true" />
                      Copy brief
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                className="contactResetLink"
                onClick={resetForm}
              >
                Send another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {/* Hidden honeypot */}
              <input
                type="text"
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="contactHoneypot"
                aria-hidden="true"
              />

              <div className="fields">
                <div className="field">
                  <label htmlFor="ft-name">Your name *</label>
                  <input
                    id="ft-name"
                    name="name"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Tariq Mahmood"
                  />
                </div>

                <div className="field">
                  <label htmlFor="ft-company">Business / shop name</label>
                  <input
                    id="ft-company"
                    name="company"
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Al Madina Traders"
                  />
                </div>

                <div className="field">
                  <label htmlFor="ft-email">Email address *</label>
                  <input
                    id="ft-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    spellCheck={false}
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                  />
                </div>

                <div className="field">
                  <label htmlFor="ft-phone">Phone / WhatsApp</label>
                  <input
                    id="ft-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+92 300 1234567"
                  />
                </div>

                <div className="field">
                  <label htmlFor="ft-need">What do you need? *</label>
                  <select
                    id="ft-need"
                    name="need"
                    required
                    value={need}
                    onChange={(e) => setNeed(e.target.value)}
                  >
                    <option value="">Choose an option</option>
                    {NEED_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="ft-timeline">When do you want to start?</label>
                  <select
                    id="ft-timeline"
                    name="timeline"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                  >
                    <option value="">Flexible</option>
                    <option value="As soon as possible">As soon as possible</option>
                    <option value="Within 1 month">Within 1 month</option>
                    <option value="1–3 months">1–3 months</option>
                    <option value="Just exploring a demo">Just exploring a demo</option>
                  </select>
                </div>

                <div className="field full">
                  <label htmlFor="ft-budget">Estimated budget (optional)</label>
                  <select
                    id="ft-budget"
                    name="budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                  >
                    <option value="">Not sure yet — guide me</option>
                    <option value="Under $2,000">Under $2,000</option>
                    <option value="$2,000–$5,000">$2,000–$5,000</option>
                    <option value="$5,000–$10,000">$5,000–$10,000</option>
                    <option value="$10,000–$25,000">$10,000–$25,000</option>
                    <option value="$25,000+">$25,000+</option>
                  </select>
                </div>

                <div className="field full">
                  <label htmlFor="ft-message">
                    How can we help your business? *{" "}
                    <span className="contactHint">(min 20 characters)</span>
                  </label>
                  <textarea
                    id="ft-message"
                    name="message"
                    required
                    minLength={20}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Example: We run 4 retail branches and need offline billing, accurate warehouse stock, and clear monthly profit — plus reliable ongoing support..."
                  />
                  <span
                    className="charCount"
                    style={{
                      color:
                        message.trim().length >= 20
                          ? "var(--tealDark)"
                          : "var(--soft)",
                    }}
                  >
                    {message.trim().length} / 20 minimum
                  </span>
                </div>

                {error && (
                  <div className="field full">
                    <p className="contactError" role="alert">
                      {error}
                    </p>
                  </div>
                )}

                <div className="field full">
                  <button
                    className="btn btnPrimary contactSubmitBtn"
                    type="submit"
                    disabled={submitting}
                  >
                    <Send size={15} aria-hidden="true" />
                    <span>
                      {submitting
                        ? "Sending inquiry…"
                        : "Send inquiry & book walkthrough"}
                    </span>
                  </button>
                  <p className="formNote">
                    Direct reply from Falah Tech — confidential, no spam, and
                    dedicated support after launch.
                  </p>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
