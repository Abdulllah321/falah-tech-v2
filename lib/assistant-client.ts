export type ProductCardMeta = {
  slug: string;
  title: string;
  kicker: string;
  tagline: string;
  duration: string;
  accent: string;
  inquiryNeed: string;
};

export const PRODUCT_CATALOG_CARDS: Record<string, ProductCardMeta> = {
  "full-retail-erp": {
    slug: "full-retail-erp",
    title: "Full Retail ERP",
    kicker: "Multi-Branch Retail & Wholesale",
    tagline:
      "Offline counter POS, multi-warehouse stock, FBR receipts, auto Profit & Loss, and payroll.",
    duration: "1:50",
    accent: "#a78bfa",
    inquiryNeed: "ERP or workflow platform",
  },
  "retail-pos": {
    slug: "retail-pos",
    title: "Al Madina Retail POS",
    kicker: "100% Offline Shop POS & Khata",
    tagline:
      "Zero internet, zero monthly fees, Roman Urdu search, Customer Khata/Udhaar & Owner PIN profit.",
    duration: "1:00",
    accent: "#34d399",
    inquiryNeed: "Retail POS",
  },
  "membership-management": {
    slug: "membership-management",
    title: "Membership Management (MMS)",
    kicker: "Gyms & Wellness Clubs",
    tagline:
      "QR/RFID turnstile gates, pro-shop POS, auto WhatsApp renewals, and self-service member pass.",
    duration: "1:30",
    accent: "#a3e635",
    inquiryNeed: "Membership management",
  },
  dineora: {
    slug: "dineora",
    title: "Dineora",
    kicker: "Restaurants & Catering",
    tagline:
      "Fast table POS, live kitchen display tickets, instant sold-out alerts, catering & loyalty.",
    duration: "2:00",
    accent: "#fb923c",
    inquiryNeed: "Restaurant or catering platform",
  },
  "case-management": {
    slug: "case-management",
    title: "Case Management Portal",
    kicker: "Law Firms & Advocates",
    tagline:
      "Multi-district court calendar, case diaries, 1-click printable cause lists & 15 WhatsApp templates.",
    duration: "1:20",
    accent: "#f59e0b",
    inquiryNeed: "Legal case management",
  },
  "shariah-support-services": {
    slug: "shariah-support-services",
    title: "Shariah Support & Services",
    kicker: "Banking Compliance (800+ Branches)",
    tagline:
      "Photo-verified branch audits, Daily Activity Records (DAR), staff interviews & executive KPI reports.",
    duration: "2:15",
    accent: "#2dd4bf",
    inquiryNeed: "Banking compliance & audits",
  },
  "server-command-center": {
    slug: "server-command-center",
    title: "Server Command Center",
    kicker: "Business Uptime & Server Control",
    tagline:
      "Monitor all servers on Windows & Android, zero-downtime updates, biometric vault & auto backups.",
    duration: "1:00",
    accent: "#38bdf8",
    inquiryNeed: "Product engineering support",
  },
  "omni-rest": {
    slug: "omni-rest",
    title: "Omni REST",
    kicker: "Open-Source API Engine",
    tagline:
      "Launch secure REST APIs across 7 frameworks with Swagger docs & field security guards in minutes.",
    duration: "1:06",
    accent: "#c084fc",
    inquiryNeed: "Product engineering support",
  },
};

export type PageGreetingConfig = {
  bubbleTitle: string;
  bubbleBody: string;
  welcomeMessage: string;
  quickPrompts: string[];
  defaultNeed: string;
};

export function getPageGreeting(pathname: string): PageGreetingConfig {
  const cleanPath = (pathname || "/").split("?")[0].replace(/\/+$/, "") || "/";

  if (cleanPath === "/work/full-retail-erp") {
    return {
      bubbleTitle: "Full Retail ERP Guide",
      bubbleBody:
        "Ask how offline counter POS, FBR receipts & auto Profit & Loss fit your branches.",
      welcomeMessage:
        "Welcome! Viewing **Full Retail ERP**? Ask me anything in **English or Roman Urdu** — offline billing, import landed costs, automatic Profit & Loss, payroll, or dedicated support.",
      quickPrompts: [
        "Internet band ho toh billing chalegi?",
        "How does automatic midnight accounting work?",
        "Can we start with POS & add Finance later?",
        "Book a free live ERP demo",
      ],
      defaultNeed: "ERP or workflow platform",
    };
  }

  if (cleanPath === "/work/retail-pos") {
    return {
      bubbleTitle: "Offline POS & Khata Guide",
      bubbleBody:
        "Bina internet POS, Roman Urdu search ya Customer Khata ke bare mein poochein.",
      welcomeMessage:
        "Salam! Checking out **Al Madina Retail POS**? Ask in **English or Roman Urdu** about 100% offline billing, dispute-free Customer Khata (Udhaar), thermal slips, or Owner PIN profit.",
      quickPrompts: [
        "Kya iski koi monthly fee hoti hai?",
        "How does Customer Khata & Kachi Parchi work?",
        "Does staff see my purchase cost & profit?",
        "Book a shop POS demo",
      ],
      defaultNeed: "Retail POS",
    };
  }

  if (cleanPath === "/work/membership-management") {
    return {
      bubbleTitle: "Gym & Club OS Guide",
      bubbleBody:
        "Ask how turnstile gates & auto WhatsApp renewals stop unpaid walk-ins.",
      welcomeMessage:
        "Welcome! Exploring **Membership Management (MMS)**? Ask how QR/RFID turnstile gates, pro-shop supplement POS, multi-branch VIP roaming, and automatic WhatsApp renewal reminders work.",
      quickPrompts: [
        "How do turnstile gates stop expired entries?",
        "Does front desk work if gym Wi-Fi drops?",
        "Tell me about WhatsApp renewal alerts",
        "Request a live gym demo",
      ],
      defaultNeed: "Membership management",
    };
  }

  if (cleanPath === "/work/dineora") {
    return {
      bubbleTitle: "Restaurant & Catering Guide",
      bubbleBody:
        "Ask how Dineora syncs tables, kitchen screens & live sold-out dishes.",
      welcomeMessage:
        "Welcome! Looking at **Dineora**? Ask how we connect counter POS, tables, kitchen pass screens, instant sold-out alerts, catering bookings, and multi-branch control.",
      quickPrompts: [
        "How does live sold-out dish control work?",
        "Can it handle both dine-in and catering?",
        "What ongoing support do restaurants get?",
        "Book a Dineora walkthrough",
      ],
      defaultNeed: "Restaurant or catering platform",
    };
  }

  if (cleanPath === "/work/case-management") {
    return {
      bubbleTitle: "Legal Portal Guide",
      bubbleBody:
        "Ask about multi-district court calendars, printable cause lists & WhatsApp updates.",
      welcomeMessage:
        "Welcome! Exploring **Case Management**? Ask how law firms track hearings across districts, print daily cause lists in one click, and update clients with 15 WhatsApp templates.",
      quickPrompts: [
        "Can advocates check cause lists on mobile?",
        "How do the 15 WhatsApp templates work?",
        "Can we customize our courts & districts?",
        "Book a law firm demo",
      ],
      defaultNeed: "Legal case management",
    };
  }

  if (cleanPath === "/work/shariah-support-services") {
    return {
      bubbleTitle: "Banking Compliance Guide",
      bubbleBody:
        "Ask how scholars run photo-verified branch audits & live KPI reports across 800+ branches.",
      welcomeMessage:
        "Welcome! Reviewing **Shariah Support & Services**? Ask how the Scholar Field App and Management Command Center replace paper sheets and WhatsApp DAR updates.",
      quickPrompts: [
        "How does mandatory photo evidence work?",
        "Can we customize audit questions & Excel exports?",
        "What onboarding & support is included?",
        "Schedule a banking walkthrough",
      ],
      defaultNeed: "Banking compliance & audits",
    };
  }

  if (cleanPath === "/work/server-command-center") {
    return {
      bubbleTitle: "Server Control Guide",
      bubbleBody:
        "Ask about zero-downtime updates, biometric security & Android emergency control.",
      welcomeMessage:
        "Welcome! Viewing **Server Command Center**? Ask how it prevents downtime, automates database backups, and lets you manage servers from Windows or Android.",
      quickPrompts: [
        "How do zero-downtime updates work?",
        "Are our server passwords safe inside the app?",
        "Can I manage servers from Android?",
        "Book a demo",
      ],
      defaultNeed: "Product engineering support",
    };
  }

  if (cleanPath === "/work/omni-rest") {
    return {
      bubbleTitle: "Omni REST Guide",
      bubbleBody:
        "Ask about supported frameworks, fieldGuards, rate limits & Swagger UI.",
      welcomeMessage:
        "Welcome! Checking out **Omni REST**? Ask about its 7 framework adapters, aggregations, cursor pagination, fieldGuards, or how Falah Tech supports custom API engineering.",
      quickPrompts: [
        "Which frameworks does Omni REST support?",
        "How do fieldGuards & rate limits work?",
        "Can Falah Tech help integrate it for us?",
      ],
      defaultNeed: "Product engineering support",
    };
  }

  if (cleanPath.startsWith("/services")) {
    return {
      bubbleTitle: "Not sure which option fits?",
      bubbleBody:
        "Tell me your business type — I'll recommend the fastest rollout & support plan.",
      welcomeMessage:
        "Hi! Tell me a little about your business (retail chain, single shop, gym, restaurant, law firm, or custom workflow) — I'll point you to the best fit and explain our dedicated ongoing support.",
      quickPrompts: [
        "Retail ERP vs Retail POS — which fits me?",
        "Apna ongoing support guarantee batayein",
        "How fast can we launch an adapted system?",
        "Book a free walkthrough",
      ],
      defaultNeed: "Custom business software",
    };
  }

  return {
    bubbleTitle: "Falah Tech AI Concierge",
    bubbleBody:
      "Ask about our 8 business systems or support — in English or Roman Urdu.",
    welcomeMessage:
      "Salam & welcome to **Falah Tech**! Ask me in **English or Roman Urdu** which system fits your business, watch any product intro right here, or book a free live walkthrough.",
    quickPrompts: [
      "Meri shop ke liye offline POS & Khata chahiye",
      "Multi-branch Retail ERP & FBR demo dikhayein",
      "Aap launch ke baad support kaise dete hain?",
      "Book a free live walkthrough",
    ],
    defaultNeed: "Custom business software",
  };
}

export type ParsedAssistantMessage = {
  cleanText: string;
  systemSlugs: string[];
  leadNeed: string | null;
};

/**
 * Extracts structured UI action tokens (`[[SYSTEM:slug]]`, `[[LEAD_FORM:need]]`)
 * from streamed assistant text while gracefully hiding partial trailing tokens.
 */
export function parseAssistantTokens(raw: string): ParsedAssistantMessage {
  const systemSlugs: string[] = [];
  let leadNeed: string | null = null;

  let text = raw.replace(/\[\[SYSTEM:([a-z0-9-]+)\]\]/gi, (_, slug: string) => {
    const normalized = slug.toLowerCase();
    if (
      PRODUCT_CATALOG_CARDS[normalized] &&
      !systemSlugs.includes(normalized) &&
      systemSlugs.length < 2
    ) {
      systemSlugs.push(normalized);
    }
    return "";
  });

  text = text.replace(/\[\[LEAD_FORM:([^\]]+)\]\]/gi, (_, need: string) => {
    if (!leadNeed) {
      const cleaned = need.trim();
      leadNeed = /^(exact\s+need|need|topic|system)$/i.test(cleaned)
        ? "Custom business software"
        : cleaned;
    }
    return "";
  });

  // Hide any incomplete trailing token while mid-stream (e.g. "[[SYS")
  text = text.replace(/\[\[[^\]]*$/, "");

  return {
    cleanText: text.replace(/\n{3,}/g, "\n\n").trim(),
    systemSlugs,
    leadNeed,
  };
}
