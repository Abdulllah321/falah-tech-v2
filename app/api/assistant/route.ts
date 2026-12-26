import { buildAssistantSystemPrompt } from "@/lib/assistant-knowledge";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type IncomingMessage = {
  role: "user" | "assistant";
  content: string;
};

type AssistantRequest = {
  messages?: IncomingMessage[];
  currentPath?: string;
};

// Sliding-window in-memory rate limiter (protects Groq quota per IP)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 28;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const prev = rateBuckets.get(ip) ?? [];
  const recent = prev.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(ip, recent);
  if (rateBuckets.size > 1000) {
    for (const [k, v] of rateBuckets.entries()) {
      if (v.every((ts) => now - ts >= RATE_LIMIT_WINDOW_MS)) {
        rateBuckets.delete(k);
      }
    }
  }
  return false;
}

function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip")?.trim() || "local";
}

function looksRomanUrdu(text: string): boolean {
  return /\b(kya|kia|kaise|kese|kitna|kitni|chahiye|chahie|mere|meri|mera|hamare|apna|aap|bina|dukaan|dukan|khata|udhaar|udhar|batao|batayein|dikhayein|karobar|kaam|chalega|chalegi|hoga|hogi|nahi|nhi|bhai|salam|assalam|raabta|zaroorat|paisa|paise)\b/i.test(
    text,
  );
}

/**
 * Grounded local fallback responder used only when GROQ_API_KEY is not yet
 * configured or if Groq experiences temporary downtime — guarantees zero broken UX.
 */
function buildGroundedFallbackReply(
  userMessage: string,
  currentPath: string,
): string {
  const q = userMessage.toLowerCase();
  const ur = looksRomanUrdu(userMessage);

  const wantsDemoOrPrice =
    /\b(demo|walkthrough|price|pricing|cost|quote|contact|book|call|whatsapp|fee|fees|kitna|kitni|raabta|milna|start|buy|khareed)\b/i.test(
      q,
    );

  if (/\b(support|training|after launch|maintenance|backup help|guarantee|care|help desk)\b/i.test(q)) {
    return ur
      ? "Falah Tech mein **Dedicated Ongoing Support** hamari sab se badi guarantee hai:\n- Launch ke baad hum aapko akela nahi chhortay — direct builder se priority support milti hai (koi slow ticket queue nahi).\n- Aapke cashiers, managers aur accountants ko hands-on training aur purane data ki safe migration shamil hoti hai.\n- Jab aapki branches ya tax rules badhein, hum fast updates karte hain.\n\nAap apna business share karein, hum free live demo aur support plan dikha dete hain.\n[[LEAD_FORM:Dedicated ongoing support & upgrades]]"
      : "**Dedicated Ongoing Support** is Falah Tech's biggest commitment:\n- Direct founder-level priority support during real business hours — zero slow ticket queues.\n- Hands-on staff training, printer/scanner/gate onboarding, and safe data migration included.\n- Fast updates and new reports as your branches or tax rules grow.\n\nShare a quick note about your business and we'll walk you through a live demo and support plan.\n[[LEAD_FORM:Dedicated ongoing support & upgrades]]";
  }

  if (/\b(khata|udhaar|udhar|parchi|dukaan|dukan|hardware|shop|offline pos|retail pos|single shop|monthly fee)\b/i.test(q) || (currentPath.includes("retail-pos") && !/\berp\b/i.test(q))) {
    return ur
      ? "**Al Madina Retail POS** single shops aur hardware/retail counters ke liye bana hai — **100% offline** aur **zero monthly fee** ke saath:\n- Internet ya bijli jane par bhi billing aur 58mm/80mm thermal receipts chalti rehti hain.\n- English, Urdu aur Roman Urdu search, error-free **Customer Khata (Udhaar)**, aur **Kachi Parchi** estimates built-in hain.\n- Staff sirf billing karta hai, aapka purchase rate aur profit **Owner PIN** ke peeche safe rehta hai.\n\nNeeche 1-minute demo video dekhein ya free walkthrough book karein!\n[[SYSTEM:retail-pos]]\n[[LEAD_FORM:Retail POS]]"
      : "**Al Madina Retail POS** is built for busy retail and hardware shops — **100% offline** with **zero monthly fees**:\n- Keeps billing and printing 58mm/80mm thermal receipts even without internet or during power cuts.\n- English, Urdu & Roman Urdu search, dispute-free **Customer Khata (Udhaar)**, and **Kachi Parchi** quotes built in.\n- Purchase costs and true profit stay locked behind your **Owner PIN**, backed by hands-on setup and ongoing support.\n\nWatch the 1-minute film below or book a quick demo for your shop!\n[[SYSTEM:retail-pos]]\n[[LEAD_FORM:Retail POS]]";
  }

  if (/\b(erp|multi[- ]?branch|chain|warehouse|fbr|payroll|accounting|profit & loss|p&l|import|customs|wholesale|compare)\b/i.test(q) || currentPath.includes("full-retail-erp")) {
    return ur
      ? "**Full Retail ERP** multi-branch retail chains aur wholesalers ke liye complete business system hai:\n- Har outlet par **offline counter POS** aur instant **FBR QR receipts** — internet aate hi auto-sync.\n- Warehouses, import landed costing (customs/freight), supplier purchasing, automatic midnight accounting, aur staff payroll sab ek jagah.\n- Har company ka data bilkul alag aur private rehta hai, aur aap phases mein (pehle POS + Stock, phir Finance & Payroll) start kar sakte hain — full ongoing support ke saath.\n[[SYSTEM:full-retail-erp]]\n[[LEAD_FORM:ERP or workflow platform]]"
      : "**Full Retail ERP** unifies multi-branch retail chains and wholesalers from counter sale to final Profit & Loss:\n- **Offline counter POS** with instant FBR Tier-1 QR receipts, 7 voucher types, and cross-store returns.\n- Exact import landed costing, multi-warehouse stock control, automatic midnight retail accounting, and monthly payroll.\n- Roll out in comfortable phases with hands-on staff training and dedicated ongoing support.\n[[SYSTEM:full-retail-erp]]\n[[LEAD_FORM:ERP or workflow platform]]";
  }

  if (/\b(gym|fitness|club|turnstile|membership|mms|wellness|rfid|trainer|supplement)\b/i.test(q) || currentPath.includes("membership-management")) {
    return ur
      ? "**Membership Management (MMS)** gyms aur multi-branch fitness clubs ki leakage rokne ke liye bana hai:\n- **QR/RFID Turnstile Gates** expired members aur card sharing ko gate par hi rok dete hain.\n- Front-desk Wi-Fi band hone par bhi check-ins aur pro-shop supplement POS receipts chalti rehti hain.\n- Automatic **24h/48h WhatsApp renewal reminders**, class bookings aur digital QR Member Pass shamil hain — full hardware setup & ongoing support ke saath.\n[[SYSTEM:membership-management]]\n[[LEAD_FORM:Membership management]]"
      : "**Membership Management (MMS)** helps gyms and wellness clubs stop unpaid walk-ins and boost renewals:\n- **QR/RFID turnstile access** with anti-passback blocks expired or shared passes automatically.\n- Offline-ready front desk keeps check-ins and pro-shop supplement POS running during Wi-Fi drops.\n- Automated **24h/48h WhatsApp renewal reminders**, class schedules, and a self-service member QR pass — with dedicated setup and support.\n[[SYSTEM:membership-management]]\n[[LEAD_FORM:Membership management]]";
  }

  if (/\b(restaurant|cafe|food|hotel|kitchen|kds|catering|dineora|table|menu|dish)\b/i.test(q) || currentPath.includes("dineora")) {
    return ur
      ? "**Dineora** restaurants aur catering businesses ko busy rush hours mein smooth chalane ke liye bana hai:\n- Fast counter & table POS seedha **Kitchen Display Screen** par tickets bhejta hai.\n- Ek tap par **Live Sold-Out** toggle se servers kabhi khatam hui dish ka order nahi lete.\n- Daily dine-in, big catering events, loyalty aur multi-branch control — hands-on menu setup aur ongoing support ke saath.\n[[SYSTEM:dineora]]\n[[LEAD_FORM:Restaurant or catering platform]]"
      : "**Dineora** keeps busy restaurants and catering teams calm during rush hour:\n- Fast table & counter POS synced directly with **Kitchen Display** prep tickets.\n- One-tap **live sold-out control** prevents ordering depleted dishes across every counter.\n- Daily service, bulk catering bookings, loyalty, and multi-branch reporting — backed by hands-on menu setup and ongoing support.\n[[SYSTEM:dineora]]\n[[LEAD_FORM:Restaurant or catering platform]]";
  }

  if (/\b(law|legal|court|case|advocate|vakil|hearing|cause list|litigation|lawyer)\b/i.test(q) || currentPath.includes("case-management")) {
    return ur
      ? "**Case Management Portal** law firms aur advocates ke liye bana hai taa ke koi hearing miss na ho:\n- Multi-district monthly aur daily **Court Calendar** mobile aur desktop par live dekhein.\n- Har case file mein court orders aur petitions saath-saath, plus **1-click printable cause lists**.\n- **15 ready WhatsApp templates** se clients ko next hearing date seconds mein bhejein — full clerk training aur support ke saath.\n[[SYSTEM:case-management]]\n[[LEAD_FORM:Legal case management]]"
      : "**Case Management Portal** keeps litigation teams prepared before court opens:\n- Multi-district monthly & daily **Court Calendar** accessible from office or mobile at court.\n- Full case diaries pairing past orders with petitions, plus **1-click printable cause lists**.\n- **15 ready WhatsApp templates** to notify clients of new dates instantly — backed by direct onboarding and ongoing support.\n[[SYSTEM:case-management]]\n[[LEAD_FORM:Legal case management]]";
  }

  if (/\b(bank|shariah|audit|scholar|dar|branch visit|compliance|interview)\b/i.test(q) || currentPath.includes("shariah-support-services")) {
    return ur
      ? "**Shariah Support & Services** 800+ banking branches ke audits aur daily scholar reporting ko completely digital banata hai:\n- Field Mobile & Web App par **Daily Activity Records (DAR)**, staff interviews aur mandatory **photo evidence** on-site log hoti hai.\n- Management Command Center par live KPI appraisals, branch comparisons aur 1-click PDF/Excel reports milti hain — dedicated departmental support ke saath.\n[[SYSTEM:shariah-support-services]]\n[[LEAD_FORM:Banking compliance & audits]]"
      : "**Shariah Support & Services** digitizes branch audits, DAR tracking, and executive KPI intelligence across 800+ branches:\n- Scholars log Daily Activity Records, live Satisfied/Unsatisfied staff interviews, and mandatory **photo evidence** on-site.\n- Management tracks branch comparisons, KPI appraisals, and one-click PDF/Excel exports — with dedicated onboarding and ongoing support.\n[[SYSTEM:shariah-support-services]]\n[[LEAD_FORM:Banking compliance & audits]]";
  }

  if (/\b(server|vps|downtime|uptime|backup|deploy|monitor|android server)\b/i.test(q) || currentPath.includes("server-command-center")) {
    return ur
      ? "**Server Command Center** aapke saare business servers ko Windows aur Android se ek jagah control karta hai:\n- Live health alerts, **zero-downtime updates**, automated database backups aur **biometric vault security**.\n- Emergency mein phone se seconds mein server check aur restart kar sakte hain.\n[[SYSTEM:server-command-center]]\n[[LEAD_FORM:Product engineering support]]"
      : "**Server Command Center** keeps your business servers healthy from Windows and Android in one place:\n- Live health alerts, **zero-downtime staged updates**, automated database backups, and **biometric credential security**.\n- Respond to urgent issues from your Android phone in seconds — backed by Falah Tech support.\n[[SYSTEM:server-command-center]]\n[[LEAD_FORM:Product engineering support]]";
  }

  if (/\b(omni|api|prisma|npm|open[- ]?source|swagger|developer)\b/i.test(q) || currentPath.includes("omni-rest")) {
    return "**Omni REST (v0.5.0 · MIT)** turns any Prisma schema into a production-ready REST API across **7 frameworks** (Express, Next.js, Fastify, Hono, NestJS, Koa, Hapi) — complete with cursor pagination, aggregations, dot-notation relation filters, `fieldGuards`, rate limiting, and auto-generated Swagger UI.\n[[SYSTEM:omni-rest]]";
  }

  if (wantsDemoOrPrice) {
    return ur
      ? "Zaroor! Hum aapke exact business workflow ke mutabiq **free live walkthrough** aur clear quote dete hain (har project ke saath staff training aur dedicated ongoing support shamil hoti hai).\n\nNeeche apna naam, email/WhatsApp aur business type share karein — founder khud aapse direct raabta kareinge!\n[[LEAD_FORM:Custom business software]]"
      : "I'd love to set up a **free live walkthrough** tailored to your exact business and share a clear quote — every system includes hands-on staff training and dedicated ongoing support.\n\nDrop your details right below and you'll hear back directly from the founder!\n[[LEAD_FORM:Custom business software]]";
  }

  return ur
    ? "Falah Tech aapke business ke liye practical, easy-to-use software banata hai — **dedicated ongoing support** aur staff training ke saath:\n- **Multi-branch retail chains** ke liye: Full Retail ERP (offline POS, FBR, stock, Profit & Loss, payroll)\n- **Single retail / hardware shops** ke liye: Al Madina Retail POS (100% offline, Customer Khata, zero monthly fee)\n- **Gyms, Restaurants, Law Firms & Banks** ke liye bhi ready-to-adapt systems maujood hain.\n\nAapka business kis field mein hai? Main sahi system aur uski short video demo dikha deta hoon!\n[[SYSTEM:full-retail-erp]]\n[[SYSTEM:retail-pos]]"
    : "Falah Tech builds practical operational software backed by **hands-on training and dedicated ongoing support**:\n- **Multi-branch retail chains**: Full Retail ERP (offline POS, stock, FBR, automatic Profit & Loss & payroll)\n- **Single retail & hardware shops**: Al Madina Retail POS (100% offline, Customer Khata/Udhaar, zero monthly fees)\n- Plus ready-to-adapt systems for **Gyms (MMS)**, **Restaurants (Dineora)**, **Law Firms**, and **Banking Compliance**.\n\nWhat kind of business do you run? Tell me and I'll match the right system and demo!\n[[SYSTEM:full-retail-erp]]\n[[SYSTEM:retail-pos]]";
}

function createTextSseStream(text: string, provider: string): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  return new ReadableStream({
    async start(controller) {
      // Stream in crisp natural chunks for an instant, fluid typing cadence
      const tokens = text.match(/\S+\s*/g) ?? [text];
      for (let i = 0; i < tokens.length; i += 2) {
        const piece = tokens.slice(i, i + 2).join("");
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ token: piece })}\n\n`),
        );
        await new Promise((r) => setTimeout(r, 18));
      }
      controller.enqueue(
        encoder.encode(`data: ${JSON.stringify({ done: true, provider })}\n\n`),
      );
      controller.close();
    },
  });
}

async function callGroqStream(
  apiKey: string,
  model: string,
  messages: { role: "system" | "user" | "assistant"; content: string }[],
): Promise<Response> {
  return fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.45,
      max_tokens: 520,
      stream: true,
    }),
  });
}

export async function POST(req: Request) {
  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return new Response(
      JSON.stringify({
        error: "You've sent quite a few messages — please wait a minute or reach us directly via the contact form.",
      }),
      { status: 429, headers: { "Content-Type": "application/json" } },
    );
  }

  let body: AssistantRequest;
  try {
    body = (await req.json()) as AssistantRequest;
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON payload." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const rawMessages = Array.isArray(body.messages) ? body.messages : [];
  const cleanMessages: IncomingMessage[] = rawMessages
    .filter(
      (m): m is IncomingMessage =>
        Boolean(m) &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0,
    )
    .slice(-10)
    .map((m) => ({
      role: m.role,
      content: m.content.trim().slice(0, 1200),
    }));

  const lastUserMsg = [...cleanMessages]
    .reverse()
    .find((m) => m.role === "user");

  if (!lastUserMsg) {
    return new Response(
      JSON.stringify({ error: "Please enter a message to start chatting." }),
      { status: 400, headers: { "Content-Type": "application/json" } },
    );
  }

  const currentPath =
    typeof body.currentPath === "string"
      ? body.currentPath.trim().slice(0, 160)
      : "/";

  const groqKey = process.env.GROQ_API_KEY?.trim();
  const primaryModel =
    process.env.GROQ_MODEL?.trim() || "llama-3.3-70b-versatile";
  const fallbackModel = "llama-3.1-8b-instant";

  const sseHeaders = {
    "Content-Type": "text/event-stream; charset=utf-8",
    "Cache-Control": "no-cache, no-transform",
    Connection: "keep-alive",
  };

  if (!groqKey) {
    console.info(
      "[FALAH_AI] GROQ_API_KEY not configured — serving grounded fallback responder.",
    );
    const reply = buildGroundedFallbackReply(lastUserMsg.content, currentPath);
    return new Response(createTextSseStream(reply, "grounded-fallback"), {
      headers: sseHeaders,
    });
  }

  const systemPrompt = buildAssistantSystemPrompt(currentPath);
  const fullMessages: { role: "system" | "user" | "assistant"; content: string }[] = [
    { role: "system", content: systemPrompt },
    ...cleanMessages,
  ];

  let upstream: Response | null = null;
  let usedModel = primaryModel;

  try {
    upstream = await callGroqStream(groqKey, primaryModel, fullMessages);
    if (!upstream.ok && (upstream.status === 429 || upstream.status >= 500 || upstream.status === 404)) {
      usedModel = fallbackModel;
      upstream = await callGroqStream(groqKey, fallbackModel, fullMessages);
    }
  } catch (err) {
    console.error("[FALAH_AI] Groq network error:", err);
    upstream = null;
  }

  if (!upstream || !upstream.ok || !upstream.body) {
    console.warn(
      "[FALAH_AI] Groq unavailable (status:",
      upstream?.status ?? "network",
      ") — using grounded fallback.",
    );
    const reply = buildGroundedFallbackReply(lastUserMsg.content, currentPath);
    return new Response(createTextSseStream(reply, "grounded-fallback"), {
      headers: sseHeaders,
    });
  }

  const reader = upstream.body.getReader();
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let buffer = "";
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";

          for (const rawLine of lines) {
            const line = rawLine.trim();
            if (!line.startsWith("data:")) continue;
            const payload = line.slice(5).trim();
            if (!payload || payload === "[DONE]") continue;

            try {
              const parsed = JSON.parse(payload) as {
                choices?: { delta?: { content?: string } }[];
              };
              const token = parsed.choices?.[0]?.delta?.content;
              if (token) {
                controller.enqueue(
                  encoder.encode(`data: ${JSON.stringify({ token })}\n\n`),
                );
              }
            } catch {
              // Ignore partial SSE JSON lines
            }
          }
        }
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({ done: true, provider: `groq:${usedModel}` })}\n\n`,
          ),
        );
      } catch (err) {
        console.error("[FALAH_AI] Stream read error:", err);
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({ done: true, provider: "groq-partial" })}\n\n`,
          ),
        );
      } finally {
        reader.releaseLock();
        controller.close();
      }
    },
  });

  return new Response(stream, { headers: sseHeaders });
}
