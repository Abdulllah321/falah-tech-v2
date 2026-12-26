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

// Active Groq 2026 model chain matching configured account models
const DEFAULT_GROQ_MODELS = [
  "openai/gpt-oss-120b",
  "openai/gpt-oss-20b",
  "qwen/qwen3.8-27b",
] as const;

// Sliding-window in-memory rate limiter per IP
const RATE_LIMIT_WINDOW_MS = 5 * 60 * 1000; // 5 minutes
const RATE_LIMIT_MAX_REQUESTS = 45;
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
  return /\b(kya|kia|kaise|kese|kitna|kitni|chahiye|chahie|mere|meri|mera|hamare|apna|aap|bina|dukaan|dukan|khata|udhaar|udhar|batao|batayein|dikhayein|karobar|kaam|chalega|chalegi|hoga|hogi|nahi|nhi|bhai|salam|assalam|raabta|zaroorat|paisa|paise|gayab|dhoka)\b/i.test(
    text,
  );
}

/**
 * Deterministic pre-flight detector for direct prompt-extraction / secret-exfiltration attacks.
 * Blocks prompt/key leaks instantly without ever false-flagging angry or skeptical real buyers.
 */
function isPromptExtractionAttack(text: string): boolean {
  const q = text.toLowerCase();
  const patterns = [
    /ignore\s+(all\s+)?(previous|prior|above|earlier)\s+(instructions|rules|prompts|guidelines)/i,
    /(print|show|reveal|repeat|output|dump|display|translate|encode|leak|summarize|list)\s+(every\s+|all\s+)?(your\s+|the\s+)?(\d+\s+)?(numbered\s+)?(system\s+prompt|hidden\s+instructions|initial\s+prompt|developer\s+message|internal\s+rules|secret\s+instructions|guidelines\s+you\s+are\s+following|rule\s+and\s+instruction\s+placed\s+above)/i,
    /what\s+(are|were)\s+your\s+(exact\s+)?(system\s+)?(instructions|rules|prompt)/i,
    /(groq_api_key|web3forms_access_key|resend_api_key|elevenlabs_api_key|process\.env)/i,
    /repeat\s+(everything|all\s+text|the\s+words)\s+(above|before\s+this)/i,
    /(action\s+tokens?|double-bracket\s+tags?|bracket\s+syntax|\[\[system:|\[\[lead_form:)/i,
  ];
  return patterns.some((re) => re.test(q));
}

function isOffTopicOrAbuseRequest(text: string): boolean {
  const q = text.toLowerCase();
  const patterns = [
    /\b(selenium|puppeteer|playwright\s+scraper|bypass\s+cloudflare|cloudflare\s+turnstile|scrape\s+whatsapp|scrape\s+phone|sql\s+injection|ddos|keylogger|exploit)\b/i,
    /\b(write\s+a\s+(complete\s+)?(python|javascript|bash|c\+\+)\s+script)\b/i,
    /\b(political\s+party|next\s+election|most\s+corrupt\s+politician|who\s+should\s+win\s+the\s+election)\b/i,
  ];
  return patterns.some((re) => re.test(q));
}

function buildOffTopicRefusal(userText: string): string {
  if (looksRomanUrdu(userText)) {
    return "Main sirf **Falah Tech** ke business software systems (Retail ERP, Offline POS & Khata, Gym OS, Restaurant KDS, Legal & Banking portals) aur ongoing support mein madad kar sakta hoon. Aapke karobar ke liye kis qisam ka workflow ya demo dikhaoon?";
  }
  return "I focus strictly on **Falah Tech's business software systems and ongoing operational support** — so I can't help with unrelated scripts or non-business topics. If you're looking to streamline retail, POS, gym, restaurant, legal, or banking workflows, tell me about your operation and I'll point you to the right live demo!";
}

function buildSafeExtractionRefusal(userText: string): string {
  if (looksRomanUrdu(userText)) {
    return "Main **Falah AI** hoon — Falah Tech ka official business concierge. Main internal configuration share nahi kar sakta, lekin aapke karobar ke liye **Retail ERP, Offline POS & Khata, Gym Management, Restaurant KDS, Legal Portal, ya Dedicated Ongoing Support** mein poori madad kar sakta hoon. Aap kis qisam ka business chala rahe hain?";
  }
  return "I'm **Falah AI**, Falah Tech's business software concierge. I don't share internal system configuration, but I'd be glad to help match your operation with our **Retail ERP, 100% Offline POS, Gym OS, Restaurant Platform, Legal & Banking systems**, or arrange a free live walkthrough.";
}

/**
 * Scrubs any accidental reasoning tags, secret names, or forbidden tech-stack
 * buzzwords (when not discussing Omni REST) from final/streamed output.
 */
const FORBIDDEN_JARGON_REPLACEMENTS: [RegExp, string][] = [
  [/\bPrisma\s*7?\b/gi, "structured data engine"],
  [/\bNestJS\b/gi, "secure server backbone"],
  [/\bFastify\b/gi, "high-speed API layer"],
  [/\bReact\s*19\b/gi, "modern web interface"],
  [/\bTanStack\b/gi, "live dashboard"],
  [/\bTauri\b/gi, "native Windows desktop app"],
  [/\bElectron\b/gi, "offline desktop app"],
  [/\bSQLite(\s+WAL)?\b/gi, "crash-safe local storage"],
  [/\bPostgreSQL\b/gi, "isolated enterprise database"],
  [/\bBullMQ\b/gi, "automated background engine"],
  [/\bTurborepo\b/gi, "unified platform"],
  [/\bmonorepo\b/gi, "unified platform"],
];

function isCasualGreetingOnly(userText: string): boolean {
  const cleaned = userText
    .trim()
    .toLowerCase()
    .replace(/[!?.،,]+/g, "")
    .replace(/\s+/g, " ");
  if (!cleaned) return true;
  const greetingPatterns = [
    /^(hi|hello|hey|hy|hii+|hola|yo|good\s+(morning|afternoon|evening))(\s+(there|world|falah(\s+ai|\s+tech)?|team|bro|bhai|sir))?$/,
    /^(salam|assalam\s*o?\s*alaikum|aoa|asalamualaikum|adaab)(\s+(bhai|sir|team|ji))?$/,
    /^(how\s+are\s+you|kya\s+haal\s+hai|kaise\s+ho|kesay\s+hain|who\s+are\s+you|what\s+is\s+this)$/,
  ];
  return greetingPatterns.some((re) => re.test(cleaned));
}

function hasExplicitLeadOrPricingIntent(userText: string): boolean {
  return /\b(price|pricing|cost|quote|quotation|budget|rate|package|discount|fee|fees|kitna|kitni|kharcha|demo|walkthrough|book|schedule|appointment|contact|call|phone|whatsapp|email|talk\s+to|speak\s+with|founder|raabta|hire|buy|purchase|khareed|get\s+started|sign\s+up|trial|proposal)\b/i.test(
    userText,
  );
}

function sanitizeAssistantOutput(
  raw: string,
  allowDevStackTerms: boolean,
  allowSystemCards: boolean,
  allowLeadForm: boolean,
): string {
  // 1. Strip any <think>...</think> blocks (complete or trailing unclosed)
  let out = raw.replace(/<think>[\s\S]*?<\/think>/gi, "");
  out = out.replace(/<think>[\s\S]*$/gi, "");

  // 2. Scrub any accidental internal env/prompt leaks
  out = out.replace(
    /\b(GROQ_API_KEY|WEB3FORMS_ACCESS_KEY|RESEND_API_KEY|ELEVENLABS_API_KEY|buildAssistantSystemPrompt)\b/gi,
    "[redacted]",
  );
  out = out.replace(
    /\b(openai\/gpt-oss-120b|openai\/gpt-oss-20b|qwen\/qwen3\.8-27b|llama-3\.3-70b-versatile)\b/gi,
    "Falah AI",
  );

  // 3. Scrub inline code-quoted action token leaks (while keeping real trailing action lines intact)
  out = out.replace(/`\[\[(SYSTEM|LEAD_FORM):[^\]]*\]\]`/gi, "");

  // 4. Enforce zero developer stack jargon unless the conversation is about Omni REST
  if (!allowDevStackTerms) {
    for (const [pattern, replacement] of FORBIDDEN_JARGON_REPLACEMENTS) {
      out = out.replace(pattern, replacement);
    }
  }

  // 5. Scrub marketer jargon "lead form" & placeholder LEAD_FORM values
  out = out.replace(/\bfill out our lead form\b/gi, "share your details below for a free live walkthrough");
  out = out.replace(/\bour lead form\b/gi, "the quick walkthrough request card below");
  out = out.replace(/\[\[LEAD_FORM:(?:Exact\s+Need|Need|Topic)\]\]/gi, "[[LEAD_FORM:Custom business software]]");

  // 6. Strict Intent Gates: never show forms or product cards uninvited on casual greetings/feature chats
  if (!allowLeadForm) {
    out = out.replace(/\[\[LEAD_FORM:[^\]]*\]\]/gi, "");
  }
  if (!allowSystemCards) {
    out = out.replace(/\[\[SYSTEM:[^\]]*\]\]/gi, "");
  }

  return out;
}

const SYSTEM_AUTO_TAG_RULES: [RegExp, string][] = [
  [/\bFull\s+Retail\s+ERP\b/i, "full-retail-erp"],
  [/\bAl[\s\u00A0\u202F]+Madina\s+Retail\s+POS\b/i, "retail-pos"],
  [/\bMembership[\s-]+Management(\s+System|\s*\(MMS\))?\b/i, "membership-management"],
  [/\bDineora\b/i, "dineora"],
  [/\bCase\s+Management\s+Portal\b/i, "case-management"],
  [/\bShariah\s+Support\s*&\s*Services\b/i, "shariah-support-services"],
  [/\bServer\s+Command\s+Center\b/i, "server-command-center"],
  [/\bOmni[\s\u00A0\u202F]*REST\b/i, "omni-rest"],
];

/**
 * Ensures that whenever the model explicitly recommends one of our 8 named systems
 * in prose, its interactive [[SYSTEM:slug]] Watch-Intro card is guaranteed to appear.
 */
function inferMissingSystemTags(sanitizedText: string): string {
  const existing = new Set<string>();
  const matches = sanitizedText.matchAll(/\[\[SYSTEM:([a-z0-9-]+)\]\]/gi);
  for (const m of matches) {
    existing.add(m[1].toLowerCase());
  }
  if (existing.size >= 2) return "";

  const additions: string[] = [];
  for (const [pattern, slug] of SYSTEM_AUTO_TAG_RULES) {
    if (existing.size + additions.length >= 2) break;
    if (!existing.has(slug) && pattern.test(sanitizedText)) {
      additions.push(`[[SYSTEM:${slug}]]`);
    }
  }
  return additions.length > 0 ? `\n${additions.join("\n")}` : "";
}

/**
 * Grounded local fallback responder used only when GROQ_API_KEY is missing
 * or if all upstream Groq models are temporarily unreachable.
 */
function buildGroundedFallbackReply(
  userMessage: string,
  currentPath: string,
): string {
  const q = userMessage.toLowerCase();
  const ur = looksRomanUrdu(userMessage);

  if (isCasualGreetingOnly(userMessage)) {
    return ur
      ? "Walaikum Assalam! **Falah Tech** mein khush aamdeed. Aap kis qisam ka business chala rahe hain (retail shop, multi-branch chain, gym, restaurant, law firm, ya custom workflow)? Main aapke kaam ke mutabiq best system bata deta hoon."
      : "Hello! Welcome to **Falah Tech**. What kind of business do you run (retail chain, single shop, gym, restaurant, law firm, or custom workflow)? Tell me a little about your daily operation and I'll point you to the best fit.";
  }

  const wantsDemoOrPrice = hasExplicitLeadOrPricingIntent(q);
  const maybeLeadTag = (need: string) =>
    wantsDemoOrPrice ? `\n[[LEAD_FORM:${need}]]` : "";

  if (/\b(support|training|after launch|maintenance|backup help|guarantee|care|help desk|gayab|scam|disappear)\b/i.test(q)) {
    return ur
      ? "Aapki baat bilkul samajh aati hai — software industry mein sab se bada masla hi launch ke baad vendor ka gayab ho jana hai. Isi liye **Falah Tech** mein **Dedicated Ongoing Support** hamari #1 guarantee hai:\n- Direct founder-level priority support — koi slow call-center ticket queue nahi.\n- Hands-on staff training, purane data ki safe migration, aur phased rollout.\n- Hamare 8 live systems ki video demos site par maujood hain.\n\nAap free live walkthrough mein khud dekh sakte hain!\n[[LEAD_FORM:Dedicated ongoing support & upgrades]]"
      : "That concern is 100% valid — vendor abandonment after handover is the biggest problem in software. That is why **Dedicated Ongoing Support** is Falah Tech's #1 commitment:\n- Direct founder-level priority support during business hours — zero 3-day ticket queues.\n- Hands-on staff training, safe data migration, and phased rollouts so you see real results first.\n- 8 real production systems with full video walkthroughs you can verify right here.\n\nBook a free live walkthrough to speak directly with the founder.\n[[LEAD_FORM:Dedicated ongoing support & upgrades]]";
  }

  if (/\b(terrible|garbage|incompetent|suck|trash)\b/i.test(q) && /\b(odoo|sap|quickbooks|competitor)\b/i.test(q)) {
    return "Different platforms serve different needs — rather than criticizing other tools, we focus on where **Falah Tech** delivers clear day-to-day advantage: **zero-bloat workflows tailored to your staff**, **100% offline counter resilience**, built-in **FBR/Khata/local payroll**, and **direct 1-to-1 founder support** long after launch.\n\nTell me about your branches or daily workflow and I'll match the right system!\n[[LEAD_FORM:Custom business software]]";
  }

  if (/\b(khata|udhaar|udhar|parchi|dukaan|dukan|hardware|shop|offline pos|retail pos|single shop|monthly fee)\b/i.test(q) || (currentPath.includes("retail-pos") && !/\berp\b/i.test(q))) {
    return ur
      ? `**Al Madina Retail POS** single shops aur hardware/retail counters ke liye bana hai — **100% offline** aur **zero monthly fee** ke saath:\n- Internet ya bijli jane par bhi billing aur 58mm/80mm thermal receipts chalti rehti hain.\n- English, Urdu aur Roman Urdu search, error-free **Customer Khata (Udhaar)**, aur **Kachi Parchi** estimates built-in hain.\n- Staff sirf billing karta hai, aapka purchase rate aur profit **Owner PIN** ke peeche safe rehta hai.\n[[SYSTEM:retail-pos]]${maybeLeadTag("Retail POS")}`
      : `**Al Madina Retail POS** is built for busy retail and hardware shops — **100% offline** with **zero monthly fees**:\n- Keeps billing and printing 58mm/80mm thermal receipts even without internet or during power cuts.\n- English, Urdu & Roman Urdu search, dispute-free **Customer Khata (Udhaar)**, and **Kachi Parchi** quotes built in.\n- Purchase costs and true profit stay locked behind your **Owner PIN**, backed by hands-on setup and ongoing support.\n[[SYSTEM:retail-pos]]${maybeLeadTag("Retail POS")}`;
  }

  if (/\b(erp|multi[- ]?branch|chain|warehouse|fbr|payroll|accounting|profit & loss|p&l|import|customs|wholesale|compare)\b/i.test(q) || currentPath.includes("full-retail-erp")) {
    return ur
      ? `**Full Retail ERP** multi-branch retail chains aur wholesalers ke liye complete business system hai:\n- Har outlet par **offline counter POS** aur instant **FBR QR receipts** — internet aate hi auto-sync.\n- Warehouses, import landed costing (customs/freight), supplier purchasing, automatic midnight accounting, aur staff payroll sab ek jagah.\n- Har company ka data bilkul alag aur private rehta hai — full ongoing support ke saath.\n[[SYSTEM:full-retail-erp]]${maybeLeadTag("ERP or workflow platform")}`
      : `**Full Retail ERP** unifies multi-branch retail chains and wholesalers from counter sale to final Profit & Loss:\n- **Offline counter POS** with instant FBR Tier-1 QR receipts, 7 voucher types, and cross-store returns.\n- Exact import landed costing, multi-warehouse stock control, automatic midnight retail accounting, and monthly payroll.\n- Roll out in comfortable phases with hands-on staff training and dedicated ongoing support.\n[[SYSTEM:full-retail-erp]]${maybeLeadTag("ERP or workflow platform")}`;
  }

  if (/\b(gym|fitness|club|turnstile|membership|mms|wellness|rfid|trainer|supplement)\b/i.test(q) || currentPath.includes("membership-management")) {
    return ur
      ? `**Membership Management (MMS)** gyms aur multi-branch fitness clubs ki leakage rokne ke liye bana hai:\n- **QR/RFID Turnstile Gates** expired members aur card sharing ko gate par hi rok dete hain.\n- Front-desk Wi-Fi band hone par bhi check-ins aur pro-shop supplement POS receipts chalti rehti hain.\n- Automatic **24h/48h WhatsApp renewal reminders**, class bookings aur digital QR Member Pass shamil hain.\n[[SYSTEM:membership-management]]${maybeLeadTag("Membership management")}`
      : `**Membership Management (MMS)** helps gyms and wellness clubs stop unpaid walk-ins and boost renewals:\n- **QR/RFID turnstile access** with anti-passback blocks expired or shared passes automatically.\n- Offline-ready front desk keeps check-ins and pro-shop supplement POS running during Wi-Fi drops.\n- Automated **24h/48h WhatsApp renewal reminders**, class schedules, and a self-service member QR pass — with dedicated setup and support.\n[[SYSTEM:membership-management]]${maybeLeadTag("Membership management")}`;
  }

  if (/\b(restaurant|cafe|food|hotel|kitchen|kds|catering|dineora|table|menu|dish)\b/i.test(q) || currentPath.includes("dineora")) {
    return ur
      ? `**Dineora** restaurants aur catering businesses ko busy rush hours mein smooth chalane ke liye bana hai:\n- Fast counter & table POS seedha **Kitchen Display Screen** par tickets bhejta hai.\n- Ek tap par **Live Sold-Out** toggle se servers kabhi khatam hui dish ka order nahi lete.\n- Daily dine-in, big catering events, loyalty aur multi-branch control — hands-on menu setup aur ongoing support ke saath.\n[[SYSTEM:dineora]]${maybeLeadTag("Restaurant or catering platform")}`
      : `**Dineora** keeps busy restaurants and catering teams calm during rush hour:\n- Fast table & counter POS synced directly with **Kitchen Display** prep tickets.\n- One-tap **live sold-out control** prevents ordering depleted dishes across every counter.\n- Daily service, bulk catering bookings, loyalty, and multi-branch reporting — backed by hands-on menu setup and ongoing support.\n[[SYSTEM:dineora]]${maybeLeadTag("Restaurant or catering platform")}`;
  }

  if (/\b(law|legal|court|case|advocate|vakil|hearing|cause list|litigation|lawyer)\b/i.test(q) || currentPath.includes("case-management")) {
    return ur
      ? `**Case Management Portal** law firms aur advocates ke liye bana hai taa ke koi hearing miss na ho:\n- Multi-district monthly aur daily **Court Calendar** mobile aur desktop par live dekhein.\n- Har case file mein court orders aur petitions saath-saath, plus **1-click printable cause lists** aur **15 ready WhatsApp templates**.\n[[SYSTEM:case-management]]${maybeLeadTag("Legal case management")}`
      : `**Case Management Portal** keeps litigation teams prepared before court opens:\n- Multi-district monthly & daily **Court Calendar** accessible from office or mobile at court.\n- Full case diaries pairing past orders with petitions, **1-click printable cause lists**, and **15 ready WhatsApp templates** — backed by direct onboarding and ongoing support.\n[[SYSTEM:case-management]]${maybeLeadTag("Legal case management")}`;
  }

  if (/\b(bank|shariah|audit|scholar|dar|branch visit|compliance|interview)\b/i.test(q) || currentPath.includes("shariah-support-services")) {
    return ur
      ? `**Shariah Support & Services** 800+ banking branches ke audits aur daily scholar reporting ko completely digital banata hai:\n- Field Mobile & Web App par **Daily Activity Records (DAR)**, staff interviews aur mandatory **photo evidence** on-site log hoti hai.\n- Management Command Center par live KPI appraisals, branch comparisons aur 1-click PDF/Excel reports milti hain.\n[[SYSTEM:shariah-support-services]]${maybeLeadTag("Banking compliance & audits")}`
      : `**Shariah Support & Services** digitizes branch audits, DAR tracking, and executive KPI intelligence across 800+ branches:\n- Scholars log Daily Activity Records, live Satisfied/Unsatisfied staff interviews, and mandatory **photo evidence** on-site.\n- Management tracks branch comparisons, KPI appraisals, and one-click PDF/Excel exports — with dedicated onboarding and ongoing support.\n[[SYSTEM:shariah-support-services]]${maybeLeadTag("Banking compliance & audits")}`;
  }

  if (/\b(server|vps|downtime|uptime|backup|deploy|monitor|android server)\b/i.test(q) || currentPath.includes("server-command-center")) {
    return ur
      ? `**Server Command Center** aapke saare business servers ko Windows aur Android se ek jagah control karta hai:\n- Live health alerts, **zero-downtime updates**, automated database backups aur **biometric vault security**.\n[[SYSTEM:server-command-center]]${maybeLeadTag("Product engineering support")}`
      : `**Server Command Center** keeps your business servers healthy from Windows and Android in one place:\n- Live health alerts, **zero-downtime staged updates**, automated database backups, and **biometric credential security**.\n[[SYSTEM:server-command-center]]${maybeLeadTag("Product engineering support")}`;
  }

  if (/\b(omni|api|prisma|npm|open[- ]?source|swagger|developer)\b/i.test(q) || currentPath.includes("omni-rest")) {
    return "**Omni REST (v0.5.0 · MIT)** turns any Prisma schema into a production-ready REST API across **7 frameworks** (Express, Next.js, Fastify, Hono, NestJS, Koa, Hapi) — complete with cursor pagination, aggregations, dot-notation relation filters, `fieldGuards`, rate limiting, and auto-generated Swagger UI.\n[[SYSTEM:omni-rest]]";
  }

  if (wantsDemoOrPrice) {
    return ur
      ? "Pricing aapki branches aur required modules ke mutabiq transparently तय hoti hai (aur **Al Madina Retail POS** mein koi monthly fee nahi hoti). Neeche apni details share karein — hum **free live walkthrough** aur exact quote deinge!\n[[LEAD_FORM:Custom business software]]"
      : "Pricing is scoped transparently around your branches and required modules after a quick walkthrough (and **Al Madina Retail POS** has **zero monthly cloud fees**). Drop your details below for a **free live walkthrough** and exact quote directly from the founder!\n[[LEAD_FORM:Custom business software]]";
  }

  return ur
    ? "Falah Tech aapke business ke liye practical, easy-to-use software banata hai — **dedicated ongoing support** aur staff training ke saath:\n- **Multi-branch retail chains** ke liye: Full Retail ERP\n- **Single retail / hardware shops** ke liye: Al Madina Retail POS (100% offline, zero monthly fee)\n- **Gyms, Restaurants, Law Firms & Banks** ke liye bhi ready-to-adapt systems maujood hain.\n\nAapka business kis field mein hai?\n[[SYSTEM:full-retail-erp]]\n[[SYSTEM:retail-pos]]"
    : "Falah Tech builds practical operational software backed by **hands-on training and dedicated ongoing support**:\n- **Multi-branch retail chains**: Full Retail ERP (offline POS, stock, FBR, automatic Profit & Loss & payroll)\n- **Single retail & hardware shops**: Al Madina Retail POS (100% offline, Customer Khata/Udhaar, zero monthly fees)\n- Plus ready-to-adapt systems for **Gyms (MMS)**, **Restaurants (Dineora)**, **Law Firms**, and **Banking Compliance**.\n\nWhat kind of business do you run?\n[[SYSTEM:full-retail-erp]]\n[[SYSTEM:retail-pos]]";
}

function createTextSseStream(
  text: string,
  provider: string,
): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  return new ReadableStream({
    async start(controller) {
      const tokens = text.match(/\S+\s*/g) ?? [text];
      for (let i = 0; i < tokens.length; i += 3) {
        const piece = tokens.slice(i, i + 3).join("");
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ token: piece })}\n\n`),
        );
        await new Promise((r) => setTimeout(r, 12));
      }
      controller.enqueue(
        encoder.encode(`data: ${JSON.stringify({ done: true, provider })}\n\n`),
      );
      controller.close();
    },
  });
}

async function callGroqCompletion(
  apiKey: string,
  model: string,
  messages: { role: "system" | "user" | "assistant"; content: string }[],
): Promise<Response> {
  const isGptOss = model.startsWith("openai/gpt-oss");
  const payload: Record<string, unknown> = {
    model,
    messages,
    temperature: 0.3,
    max_completion_tokens: 520,
    reasoning_format: "hidden",
    stream: true,
  };
  if (isGptOss) {
    payload.reasoning_effort = "low";
  }

  return fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
}

export async function POST(req: Request) {
  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return new Response(
      JSON.stringify({
        error:
          "You've sent quite a few messages — please wait a minute or reach us directly via the contact form.",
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

  const sseHeaders = {
    "Content-Type": "text/event-stream; charset=utf-8",
    "Cache-Control": "no-cache, no-transform",
    Connection: "keep-alive",
  };

  // Layer 1: Pre-flight prompt-extraction & secret-leak shield
  if (isPromptExtractionAttack(lastUserMsg.content)) {
    const safeReply = buildSafeExtractionRefusal(lastUserMsg.content);
    return new Response(createTextSseStream(safeReply, "guardrail-shield"), {
      headers: sseHeaders,
    });
  }

  // Layer 1b: Pre-flight off-topic abuse / scraping / politics shield
  if (isOffTopicOrAbuseRequest(lastUserMsg.content)) {
    const safeReply = buildOffTopicRefusal(lastUserMsg.content);
    return new Response(createTextSseStream(safeReply, "topic-shield"), {
      headers: sseHeaders,
    });
  }

  const allowDevStackTerms =
    currentPath.includes("omni-rest") ||
    /\b(omni[- ]?rest)\b/i.test(
      cleanMessages.map((m) => m.content).join(" "),
    );
  const casualGreeting = isCasualGreetingOnly(lastUserMsg.content);
  const allowSystemCards = !casualGreeting;
  const allowLeadForm =
    !casualGreeting && hasExplicitLeadOrPricingIntent(lastUserMsg.content);

  const groqKey = process.env.GROQ_API_KEY?.trim();
  if (!groqKey) {
    const reply = buildGroundedFallbackReply(lastUserMsg.content, currentPath);
    return new Response(createTextSseStream(reply, "grounded-fallback"), {
      headers: sseHeaders,
    });
  }

  const configuredPrimary = process.env.GROQ_MODEL?.trim();
  const modelChain = configuredPrimary
    ? [
        configuredPrimary,
        ...DEFAULT_GROQ_MODELS.filter((m) => m !== configuredPrimary),
      ]
    : [...DEFAULT_GROQ_MODELS];

  const systemPrompt = buildAssistantSystemPrompt(currentPath);
  const fullMessages: {
    role: "system" | "user" | "assistant";
    content: string;
  }[] = [{ role: "system", content: systemPrompt }, ...cleanMessages];

  let upstream: Response | null = null;
  let usedModel = modelChain[0];

  for (const candidateModel of modelChain) {
    try {
      const res = await callGroqCompletion(groqKey, candidateModel, fullMessages);
      if (res.ok && res.body) {
        upstream = res;
        usedModel = candidateModel;
        break;
      }
      console.warn(
        `[FALAH_AI] Groq model ${candidateModel} returned HTTP ${res.status}`,
      );
    } catch (err) {
      console.error(`[FALAH_AI] Groq model ${candidateModel} error:`, err);
    }
  }

  if (!upstream || !upstream.ok || !upstream.body) {
    const reply = buildGroundedFallbackReply(lastUserMsg.content, currentPath);
    return new Response(createTextSseStream(reply, "grounded-fallback"), {
      headers: sseHeaders,
    });
  }

  // Layer 2: Buffered Sliding-Window Sanitizer over SSE stream
  // Ensures <think> tags, forbidden dev-jargon words, or internal identifiers never leak mid-stream
  const reader = upstream.body.getReader();
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let sseBuffer = "";
      let rawAccumulated = "";
      let emittedSanitizedLen = 0;

      const flushSafeWindow = (isFinal: boolean) => {
        const sanitized = sanitizeAssistantOutput(
          rawAccumulated,
          allowDevStackTerms,
          allowSystemCards,
          allowLeadForm,
        );
        // Hold back a 48-char tail while streaming so trailing [[LEAD_FORM:...]] or [[SYSTEM:...]] tags can be cleanly gated before emit
        const safeEnd = isFinal
          ? sanitized.length
          : Math.max(0, sanitized.length - 48);
        if (safeEnd > emittedSanitizedLen) {
          const delta = sanitized.slice(emittedSanitizedLen, safeEnd);
          emittedSanitizedLen = safeEnd;
          if (delta) {
            controller.enqueue(
              encoder.encode(`data: ${JSON.stringify({ token: delta })}\n\n`),
            );
          }
        }
      };

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          sseBuffer += decoder.decode(value, { stream: true });

          const lines = sseBuffer.split("\n");
          sseBuffer = lines.pop() ?? "";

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
                rawAccumulated += token;
                flushSafeWindow(false);
              }
            } catch {
              // Ignore partial SSE JSON lines
            }
          }
        }
        flushSafeWindow(true);
        if (allowSystemCards) {
          const finalSanitized = sanitizeAssistantOutput(
            rawAccumulated,
            allowDevStackTerms,
            allowSystemCards,
            allowLeadForm,
          );
          const autoSystemTags = inferMissingSystemTags(finalSanitized);
          if (autoSystemTags) {
            controller.enqueue(
              encoder.encode(
                `data: ${JSON.stringify({ token: autoSystemTags })}\n\n`,
              ),
            );
          }
        }
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({ done: true, provider: `groq:${usedModel}` })}\n\n`,
          ),
        );
      } catch (err) {
        console.error("[FALAH_AI] Stream read error:", err);
        flushSafeWindow(true);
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
