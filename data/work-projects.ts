export type WorkProjectModule = {
  number: string;
  tag: string;
  title: string;
  summary: string;
  bullets: string[];
  metricLabel: string;
  metricValue: string;
  tone: "navy" | "paper" | "mint" | "warm";
};

export type WorkProjectFaq = {
  question: string;
  answer: string;
};

export type WorkProjectGalleryItem = {
  tag: string;
  title: string;
  caption: string;
  src: string;
};

export type WorkProjectIntroVideo = {
  title: string;
  subtitle: string;
  duration: string;
  posterSrc: string;
  videoSrc?: string;
};

export type WorkProject = {
  slug: string;
  title: string;
  metaTitle: string;
  kicker: string;
  category: "Enterprise" | "Business product" | "Developer tool";
  shortDescription: string;
  heroSummary: string;
  tags: string[];
  inquiryNeed: string;
  liveUrl?: string;
  liveUrlLabel?: string;
  introVideo?: WorkProjectIntroVideo;
  gallery?: WorkProjectGalleryItem[];
  stats: { label: string; value: string }[];
  problem: {
    heading: string;
    points: string[];
  };
  solution: {
    heading: string;
    points: string[];
  };
  modules: WorkProjectModule[];
  highlights: { title: string; detail: string }[];
  faqs: WorkProjectFaq[];
};

export const workProjects: WorkProject[] = [
  {
    slug: "shariah-support-services",
    title: "Shariah Support & Services",
    metaTitle: "Shariah Compliance, Audit, DAR & KPI Tracking | Falah Tech",
    kicker: "Banking operations",
    category: "Enterprise",
    shortDescription:
      "Digitized Daily Activity Records (DAR), branch compliance audits with photo evidence, real-time staff interviews, 360 client records, and KPI intelligence across 800+ branches.",
    heroSummary:
      "A two-environment Shariah Compliance, Audit, Review & Employee KPI platform — uniting a Scholar Field Mobile & Web App with a centralized Administrative Command Center for 800+ branches.",
    tags: ["DAR Tracking", "Branch Audits", "Photo Evidence", "KPI Command Center"],
    inquiryNeed: "Custom business system",
    introVideo: {
      title: "Shariah Support & Services — System Walkthrough",
      subtitle:
        "See how scholars log Daily Activity Records (DAR), attach branch & dress-code photo evidence on-site, and sync instantly to management KPI dashboards.",
      duration: "2:15 walkthrough",
      posterSrc: "/projects/shariah-support-services/intro-poster.jpg",
      videoSrc: "/projects/shariah-support-services/intro.mp4",
    },
    gallery: [
      {
        tag: "System Architecture",
        title: "Two Synchronized Environments",
        caption:
          "How the Scholar Field Interface (Mobile & Web) syncs live DAR logs, photo evidence, and OCR documents into the Administrative Command Center.",
        src: "/projects/shariah-support-services/system-flow.jpg",
      },
      {
        tag: "Field Operations",
        title: "Staff Interviews, Dress-Code Evidence & Branch Audits",
        caption:
          "Logic-based Satisfied/Unsatisfied interview scoring, mandatory camera evidence for dress code and latest branch banners, and one-tap DAR logging.",
        src: "/projects/shariah-support-services/field-audit-mobile.jpg",
      },
      {
        tag: "Management Intelligence",
        title: "Branch Comparison, Question Leaderboard & KPI Appraisals",
        caption:
          "Compare compliance across 800+ branches, track scholar appraisal scores, flag transaction discrepancies, and export tailored PDF/Excel reports.",
        src: "/projects/shariah-support-services/command-center-analytics.jpg",
      },
    ],
    stats: [
      { label: "Branch network", value: "800+ branches" },
      { label: "Environments", value: "Field App + Portal" },
      { label: "Compliance", value: "Photo Evidence" },
      { label: "Reporting", value: "Live KPI & PDF/XLS" },
    ],
    problem: {
      heading: "Paper sheets, verbal interviews from memory, and WhatsApp DAR tracking",
      points: [
        "Scholars carried physical sheets to branches, conducted verbal staff interviews, and filled forms later from estimation — leaving room for gaps.",
        "Daily Activity Records (DAR) were scattered across WhatsApp messages and manual spreadsheets.",
        "When leadership asked how many of 800+ branches, universities, or clients had been visited — or whether branch banners were up to date — compiling an accurate answer was slow and painful.",
      ],
    },
    solution: {
      heading: "Two synchronized environments from on-site photo evidence to executive KPIs",
      points: [
        "Built the Scholar Field Interface (Mobile & Web) for live DAR logging (SCR, Client Met, Branch Visits, Training, Meetings, Office Day), real-time Satisfied/Unsatisfied interviews, and mandatory photo evidence.",
        "Centralized branch audit questionnaires, banner/observation evidence logs, Knowledge Center guidelines, and 360 high-net-worth client records.",
        "Delivered the Administrative Command Center with automated KPI appraisal scoring, Question Compliance Leaderboards, Branch Comparison Engine, Transaction Review automation, OCR ingestion, and PDF/Excel reports.",
      ],
    },
    modules: [
      {
        number: "01",
        tag: "DAR & Field App",
        title: "Daily Activity Record (DAR) & 360 client engagement",
        summary:
          "Scholars log every workday activity on-site — SCR, branch visits, client meetings, university programmes, trainings, and office days — alongside 360 strategic client records and a personal leaderboard.",
        bullets: [
          "Replaces WhatsApp check-ins and manual DAR sheets with structured daily logs",
          "360 Module captures high-net-worth client meetings and follow-up context",
          "Built-in Knowledge Center keeps Shariah rulings & guidelines accessible in the field",
        ],
        metricLabel: "Daily capture",
        metricValue: "Mobile + Web DAR",
        tone: "navy",
      },
      {
        number: "02",
        tag: "Staff Interviews",
        title: "Logic-based assessment & mandatory photo evidence",
        summary:
          "Interactive interview workflows calculate Satisfied/Unsatisfied compliance status in real time while requiring camera evidence for checks like branch dress code.",
        bullets: [
          "Real-time Satisfied / Unsatisfied scoring eliminates post-visit guesswork",
          "Mandatory image upload validation for dress code and compliance checks",
          "Every interview ties directly to branch ID, staff member, and scholar",
        ],
        metricLabel: "Verification",
        metricValue: "Photo-backed",
        tone: "paper",
      },
      {
        number: "03",
        tag: "Branch Review",
        title: "Structured branch audits, banners & qualitative logs",
        summary:
          "Evaluate branches against standardized Shariah audit questionnaires, verify whether latest approved banners are displayed, and attach photo evidence with qualitative observation comments.",
        bullets: [
          "Comprehensive branch audit checklists with detailed comment boxes",
          "Attach live photos of outdated banners, collateral, or branch observations",
          "Instant visibility into visited vs. pending branches across 800+ locations",
        ],
        metricLabel: "Branch coverage",
        metricValue: "800+ branches",
        tone: "mint",
      },
      {
        number: "04",
        tag: "Command Center",
        title: "KPI appraisals, branch comparison, OCR & PDF/Excel reports",
        summary:
          "Management monitors scholar appraisal scores, question-level compliance trends, branch-by-branch comparisons, automated transaction review flags, and OCR document uploads in one portal.",
        bullets: [
          "Automated scholar KPI scoring based on audit accuracy, volume, and outcomes",
          "Question Leaderboard, Branch Comparison Engine, and Visit Timeline trends",
          "Real-time Transaction Review discrepancy flagging, OCR uploads, and PDF/Excel export",
        ],
        metricLabel: "Intelligence",
        metricValue: "Live KPI & OCR",
        tone: "warm",
      },
    ],
    highlights: [
      {
        title: "100% configurable layout & branding",
        detail: "Widgets, menu hierarchies, field placements, and visual theming adapt to exact departmental standards.",
      },
      {
        title: "Client-ready data & tailored exports",
        detail: "Populated with your exact branch lists, staff directories, audit questions, and management PDF/Excel templates.",
      },
      {
        title: "Transaction review & OCR automation",
        detail: "Flags Shariah-compliance transaction discrepancies in real time and extracts uploaded document data server-side.",
      },
    ],
    faqs: [
      {
        question: "How does this replace our scholars' paper sheets and WhatsApp DAR updates?",
        answer:
          "Scholars log every branch visit, interview, SCR, client meeting, and university programme directly in the mobile/web field app with mandatory photo evidence — so management sees live coverage across all 800+ branches instantly.",
      },
      {
        question: "Can we customize the branch audit questions, staff directory, and Excel/PDF report columns?",
        answer:
          "Yes. The platform is engineered for departmental adaptability: we import your exact branch list, staff directory, audit questionnaires, scoring logic, and management export templates.",
      },
      {
        question: "Does the system support photo evidence for branch banners and staff dress code?",
        answer:
          "Yes. Both the Staff Interview module and Branch Review framework support mandatory photo uploads and qualitative comment boxes so every observation is verifiable.",
      },
    ],
  },
  {
    slug: "full-retail-erp",
    title: "Full Retail ERP",
    metaTitle: "Full Retail ERP — 208-Model Multi-Tenant POS, Supply Chain, Finance & HRMS | Falah Tech",
    kicker: "Enterprise retail suite",
    category: "Enterprise",
    shortDescription:
      "Multi-tenant, database-per-company Enterprise ERP Suite (208 Prisma models, 5 web portals + Electron/SQLite Offline POS) uniting Omnichannel POS & FBR Tier-1, P2P & Customs Landed Costing, Double-Entry GL, and Statutory HRMS/Payroll.",
    heroSummary:
      "An enterprise, database-per-company Retail, Wholesale, Finance, and Workforce ERP Suite (208 database models across 49 schemas, 5 web portals + offline-first Electron/NestJS/SQLite Desktop POS) where every counter sale, import shipment, and payroll run flows automatically into the General Ledger.",
    tags: ["208 Models · DB-per-Tenant", "Offline Electron POS", "FBR Tier-1 + Landed Cost", "Double-Entry GL & HRMS"],
    inquiryNeed: "ERP or workflow platform",
    introVideo: {
      title: "Full Retail ERP — From the First Scan to the Final Ledger Entry",
      subtitle:
        "Follow a two-item retail purchase from offline-capable counter POS and 7-type vouchers through multi-warehouse transfers, customs landed costing, midnight RSRV General Ledger posting, and statutory payroll.",
      duration: "1:50 film",
      posterSrc: "/projects/full-retail-erp/intro-poster.jpg",
      videoSrc: "/projects/full-retail-erp/intro.mp4",
    },
    gallery: [
      {
        tag: "Point of Sale & Omnichannel",
        title: "Retail Across Every Outlet — Web + Offline-First Desktop POS",
        caption:
          "Keyboard-first checkout (F1–F9), split tenders, hardware-locked Electron + SQLite offline queue with 30s auto-sync, silent 80mm thermal printing with FBR QR codes, 7 voucher types, cross-store exchanges, and PLM warranty claims.",
        src: "/projects/full-retail-erp/retail-checkout.jpg",
      },
      {
        tag: "Supply Chain & B2B Wholesale",
        title: "From Supplier Quotation & Customs Landed Cost to Storefront",
        caption:
          "Full P2P (PR → RFQ → Vendor Comparison → PO → GRN → Import Landed Costing with CD/RD/ACD/ST), multi-warehouse SRN/STN stock transfers, WAC valuation, B2B Wholesale O2C, and live EZCommerce HMAC stock APIs.",
        src: "/projects/full-retail-erp/procurement-and-stock.jpg",
      },
      {
        tag: "Finance, HRMS & Statutory Payroll",
        title: "From Attendance & Statutory Payroll Directly to the General Ledger",
        caption:
          "Hierarchical COA with tag sub-ledgers, Maker-Checker-Authorizer JV/PV/RV/RSRV, automated midnight POS RSRV & Monthly Salary JVs, FBR CPR Tax, EOBI, PF, PESSI/SESSI, KPI reviews, and 40+ Bull/SSE/S3 reports.",
        src: "/projects/full-retail-erp/finance-and-payroll.jpg",
      },
    ],
    stats: [
      { label: "Database scale", value: "208 Prisma Models" },
      { label: "Multi-tenancy", value: "DB-per-Company" },
      { label: "Interfaces", value: "5 Portals + Desktop" },
      { label: "Reporting", value: "40+ Bull/SSE Reports" },
    ],
    problem: {
      heading: "Disconnected POS, accounting, Excel costing, and payroll silos break enterprise visibility",
      points: [
        "Multi-branch retail chains stitch together separate POS tools, Tally/QuickBooks accounting, Excel import costing sheets, and standalone payroll — causing constant stock drift and manual journal re-entry.",
        "When mall or branch internet drops, cloud-only POS terminals halt checkout lines, lose shift reconciliation accuracy, and delay FBR Tier-1 fiscalization.",
        "Finance teams wait weeks after month-end for true profit because POS bank commissions, Leopards/PostEx COD receivables, customs duties (CD/RD/ACD), vouchers, and statutory payroll sit in disconnected systems.",
      ],
    },
    solution: {
      heading: "Four deeply integrated enterprise pillars on bank-grade database-per-company isolation",
      points: [
        "Engineered 208 Prisma models across 49 modular schemas on PostgreSQL 17, NestJS 11 + Fastify 5, Next.js 16 + React 19, Redis/Bull queues, and 5 subdomain portals (`pos.`, `erp.`, `hr.`, `master.`, `admin.`) with isolated PostgreSQL databases per company.",
        "Built an exclusive Hybrid Cloud + Electron 36 / embedded NestJS / SQLite Offline-First Desktop POS with 30-second auto-sync, silent 80mm FBR QR printing, 7-type voucher engine, cross-outlet returns, and automated 00:00 AM midnight RSRV accounting.",
        "Unified full P2P + Pakistan Customs import landed costing, B2B wholesale O2C, Maker-Checker-Authorizer double-entry Finance (Trial Balance, Comparative P&L, Balance Sheet), and statutory HRMS/Payroll (FBR CPR, EOBI, PF, PESSI/SESSI) with automated GL posting.",
      ],
    },
    modules: [
      {
        number: "01",
        tag: "Pillar 1 · Exclusive POS",
        title: "Hybrid Offline Desktop POS, 7 Vouchers, FBR Tier-1 & Omnichannel",
        summary:
          "Zero-downtime Electron + embedded NestJS + SQLite counter checkout with keyboard-first F1–F9 flow, silent 80mm thermal receipts (CODE128 + FBR QR), hardware device locking, cross-store returns, PLM warranty claims, and online COD batch posting.",
        bullets: [
          "True offline resilience: queues orders, holds & shifts in SQLite and syncs automatically every 30s with exponential backoff",
          "7-Type Voucher Ecosystem (Gift, Outlet Gift, Exchange, Auto-Cascade Credit, Bulk Corporate up to 500/batch, Refund & PLM Claim vouchers)",
          "Live Pakistan FBR Tier-1 IMS fiscalization, Charles & Keith / Pedro Singapore franchisor compliance reports, and midnight automated RSRV GL posting",
        ],
        metricLabel: "POS engine",
        metricValue: "Electron + FBR IMS",
        tone: "navy",
      },
      {
        number: "02",
        tag: "Pillar 2 · Supply Chain & B2B",
        title: "P2P Procurement, Customs Landed Costing, Multi-WH & Wholesale O2C",
        summary:
          "Complete Procure-to-Pay (PR → RFQ → Vendor Comparison → PO → GRN → Landed Cost → PI), fashion/footwear variant SKU catalog, 4-mode stock transfers, WAC valuation, B2B Wholesale Order-to-Cash, and HMAC-authenticated e-commerce sync.",
        bullets: [
          "Pakistan Customs import landed costing (LC, B/L, GD, FX rate, CD, RD, ACD, Sales Tax, AST, IT, clearing, DO/THC & bank charges) for exact PKR unit cost",
          "Replenishment candidate suggestions, SRN-to-STN conversion, SKU-Swap adjustments, Moving WAC valuation, and automated July 1st FY closing cron",
          "B2B Wholesale margin tiers, Warehouse Verification gate, Delivery Challans, Sales Invoices/Credit Notes, and live EZCommerce HMAC delta stock APIs",
        ],
        metricLabel: "Supply chain",
        metricValue: "P2P + Customs + O2C",
        tone: "paper",
      },
      {
        number: "03",
        tag: "Pillar 3 · Double-Entry Finance",
        title: "Hierarchical COA, Maker-Checker Vouchers & Real-Time Statements",
        summary:
          "Natively wired into POS, Procurement, Wholesale, and Payroll with unlimited COA depth, tag sub-ledgers, 47-role GL mapping, strict Maker-Checker-Authorizer governance, and real-time Trial Balance, Comparative P&L, and Balance Sheet.",
        bullets: [
          "Full voucher suite (JV, BPV/CPV with AP settlement & FBR CPR tracking, BRV/CRV with AR settlement, and dedicated RSRV retail settlement)",
          "Strict Draft → Check → Approval lifecycle: GL entries post only upon approval and cleanly reverse on unapprove/edit",
          "Automated GL posting from Purchase Invoices/Returns, Wholesale Invoices/Returns, Midnight POS RSRV, and Monthly Confirmed Payroll JVs",
        ],
        metricLabel: "Accounting",
        metricValue: "Auto GL + 47 Roles",
        tone: "mint",
      },
      {
        number: "04",
        tag: "Pillar 4 · HRMS, Payroll & Tasks",
        title: "360° HR, Statutory Payroll (CPR/EOBI/PF), KPI & Kanban Projects",
        summary:
          "Full employee lifecycle with 4-department exit clearance, GPS attendance & weekend sandwich rule, dynamic multi-level approval chains, Preview→Confirm statutory payroll, automated bank advice & HTML payslips, KPIs, and built-in Kanban task management.",
        bullets: [
          "Two-step Payroll Engine with annualized/YTD income tax slabs, tax rebates, FBR CPR Tax, EOBI, Provident Fund, PESSI/SESSI, loans, and retroactive arrears",
          "One-click confirmation automatically posts the consolidated Monthly Salary JV (Office/Store Salaries, EOBI, PF, WHT, Loans & Salary Payable) to Finance",
          "Built-in Kanban projects, subtasks, 1–5 star task reviews, hourly due-date reminders, and 40+ background Bull/SSE/S3 enterprise reports",
        ],
        metricLabel: "Workforce",
        metricValue: "HRMS + Payroll + KPI",
        tone: "warm",
      },
    ],
    highlights: [
      {
        title: "Bank-grade database-per-company isolation",
        detail: "Every company provisions its own isolated PostgreSQL 17 database and encrypted credentials routed via AsyncLocalStorage — zero cross-tenant leakage.",
      },
      {
        title: "Local & international compliance built in",
        detail: "Live FBR Tier-1 POS QR e-invoicing, Pakistan Customs import costing, FBR CPR/EOBI/PF/PESSI-SESSI payroll, and Charles & Keith / Pedro Singapore franchisor reports.",
      },
      {
        title: "Non-blocking scale & modular Phase 2–4 roadmap",
        detail: "13+ bulk CSV/Excel imports and 40+ reports run on Redis/Bull workers with live SSE progress and AWS S3 downloads — architected to add BRS, Budgeting, Fixed Assets, Live Shopify/Courier APIs, and AI BI cleanly.",
      },
    ],
    faqs: [
      {
        question: "What happens at retail counters if mall or branch internet drops?",
        answer:
          "The hybrid Electron 36 Desktop POS embeds a local NestJS service + SQLite database. If the internet goes down, checkout switches seamlessly to local offline billing with silent 80mm thermal printing and automatically syncs queued orders, holds, and shifts to the cloud every 30 seconds once reconnected.",
      },
      {
        question: "How does multi-company isolation work for business groups?",
        answer:
          "Rather than sharing one table across tenants, creating a company dynamically provisions a dedicated PostgreSQL 17 database and encrypted credentials. Each company's data is physically isolated for security, compliance, and effortless per-company backups or on-premise migration.",
      },
      {
        question: "How do POS sales, procurement, and payroll reach the General Ledger?",
        answer:
          "Every operational pillar posts automatically through a 47-role GL mapping with Maker-Checker-Authorizer controls: a midnight scheduler generates POS Retail Sale Receipt Vouchers (splitting cash, card net of bank commission, COD, and vouchers), while Purchase Invoices, Wholesale Invoices, and Confirmed Monthly Payroll auto-generate balanced JVs.",
      },
      {
        question: "Can we roll out in phases and add modules like Bank Reconciliation, Budgeting, or Live Shopify/Courier APIs later?",
        answer:
          "Yes. Because the core is cleanly split across 49 modular schemas and 60+ domain modules with Redis/Bull queues and HMAC webhooks, organizations can deploy POS + Inventory first and cleanly expand into Finance, HRMS, and Phase 2–4 extensions (BRS, AR/AP Aging, Fixed Assets, Shopify/WooCommerce, Leopards/TCS APIs, or Mobile Approval Apps).",
      },
    ],
  },
  {
    slug: "dineora",
    title: "Dineora",
    metaTitle: "Dineora — Restaurant & Catering Operations Platform | Falah Tech",
    kicker: "Hospitality",
    category: "Business product",
    shortDescription:
      "Restaurant and catering platform for POS, orders, tables, kitchen pass, menu control, live sold-out status, loyalty and multi-branch workflows.",
    heroSummary:
      "A complete restaurant and catering platform uniting counter POS, table service, kitchen display tickets, live sold-out menu control, events, loyalty, and multi-branch operations.",
    tags: ["POS", "KDS", "Catering", "Loyalty"],
    inquiryNeed: "Restaurant or catering platform",
    introVideo: {
      title: "Dineora — Friday Night Platform Film",
      subtitle:
        "See how Dineora connects counter POS, tables, kitchen pass tickets, live sold-out control, catering, and multi-branch restaurant operations.",
      duration: "2:00 film",
      posterSrc: "/projects/dineora/intro-poster.jpg",
      videoSrc: "/projects/dineora/intro.mp4",
    },
    stats: [
      { label: "Operations", value: "POS + KDS + Tables" },
      { label: "Menu control", value: "Live sold-out" },
      { label: "Events", value: "Catering module" },
      { label: "Scale", value: "Multi-branch" },
    ],
    problem: {
      heading: "Peak service breaks when front-of-house and kitchen fall out of sync",
      points: [
        "Servers take orders for items that just ran out in the kitchen, causing awkward voids and delays.",
        "Dine-in tables, takeaway counters, and large catering bookings often live in completely different tools.",
        "Multi-branch owners struggle to manage menus, pricing, and kitchen speed consistently across locations.",
      ],
    },
    solution: {
      heading: "Real-time coordination from table order to kitchen pass",
      points: [
        "Unified POS, table management, and kitchen pass tickets so orders hit prep stations immediately with clear timing.",
        "Added one-tap sold-out status that updates live across counters so unavailable dishes can't be oversold.",
        "Built dedicated events & catering, loyalty, and multi-branch controls inside the same clean interface.",
      ],
    },
    modules: [
      {
        number: "01",
        tag: "Front of House",
        title: "Fast counter POS & table management",
        summary:
          "Take dine-in, takeaway, and delivery orders quickly with clear table status, modifiers, and split payments.",
        bullets: [
          "Touch-friendly menu grid built for rush-hour speed",
          "Live table occupancy, course pacing, and bill splitting",
          "Integrated register and payment reconciliation",
        ],
        metricLabel: "Order flow",
        metricValue: "POS → Kitchen",
        tone: "navy",
      },
      {
        number: "02",
        tag: "Kitchen Pass",
        title: "Kitchen display tickets & prep timing",
        summary:
          "Keep kitchen stations focused with prioritized ticket queues, elapsed prep timers, and instant bump-to-ready status.",
        bullets: [
          "Live ticket elapsed time tracking per order",
          "Clear item modifiers and station routing",
          "Instant status sync back to the service counter",
        ],
        metricLabel: "Kitchen speed",
        metricValue: "Live tickets",
        tone: "paper",
      },
      {
        number: "03",
        tag: "Menu Availability",
        title: "Live sold-out control & menu management",
        summary:
          "Mark an item sold out once and update every active terminal immediately—no missed communication during dinner rush.",
        bullets: [
          "One-tap dish availability toggle per branch",
          "Branch-specific pricing and seasonal menu overrides",
          "Prevents accidental orders on depleted ingredients",
        ],
        metricLabel: "Availability",
        metricValue: "Instant sync",
        tone: "mint",
      },
      {
        number: "04",
        tag: "Growth & Scale",
        title: "Events, catering, loyalty & multi-branch",
        summary:
          "Run corporate catering bookings, repeat customer loyalty, and multi-branch oversight from one workspace.",
        bullets: [
          "Dedicated Events & Catering scheduling and invoicing",
          "Built-in customer loyalty and repeat-visit tracking",
          "Branch switcher with unified owner-level reporting",
        ],
        metricLabel: "Branches",
        metricValue: "Multi-branch",
        tone: "warm",
      },
    ],
    highlights: [
      {
        title: "Built for rush-hour clarity",
        detail: "High-contrast dark interface reduces eye strain at counters and kitchen passes under bright lighting.",
      },
      {
        title: "Catering + daily service together",
        detail: "No separate spreadsheet needed for bulk event orders, deposits, and branch prep schedules.",
      },
      {
        title: "Adaptable to your brand",
        detail: "Can be customized with your branch structure, receipt layouts, loyalty rules, and delivery integrations.",
      },
    ],
    faqs: [
      {
        question: "Can Dineora be adapted for our restaurant group and branding?",
        answer:
          "Yes. Through our System Adaptation model, we tailor the modules, menu structure, branch permissions, and branding directly to your restaurant or catering business.",
      },
      {
        question: "Does it handle both dine-in table service and catering events?",
        answer:
          "Yes. Daily POS, table management, and kitchen tickets sit alongside a dedicated Events & Catering module inside the same platform.",
      },
      {
        question: "Can each branch have its own menu availability?",
        answer:
          "Yes. Branch managers can toggle sold-out items locally while central management controls core menus and reporting.",
      },
    ],
  },
  {
    slug: "membership-management",
    title: "Membership Management",
    metaTitle: "MMS — Multi-Tenant Gym & Club Operating System | Falah Tech",
    kicker: "Enterprise gyms & clubs",
    category: "Business product",
    shortDescription:
      "Multi-tenant, multi-branch fitness club OS built on React 19, NestJS + Fastify, Prisma 7, and a Tauri Windows offline-first edge app — uniting Kiosk QR/RFID turnstiles, POS, inventory, billing, WhatsApp alerts, and a self-service member portal.",
    heroSummary:
      "A full-stack, multi-tenant, multi-branch enterprise gym & wellness club operating system (Bun Turborepo: React 19 + TanStack, NestJS + Fastify + Prisma 7 PostgreSQL, and Tauri Windows edge console) unifying member CRM, QR/RFID turnstile access, pro-shop POS, tax invoicing, class scheduling, automated WhatsApp/SMS alerts, and a self-service member portal.",
    tags: ["Multi-Tenant OS", "QR/RFID Turnstile", "Tauri Offline Edge", "POS + Portal"],
    inquiryNeed: "Membership management",
    introVideo: {
      title: "MMS — Enterprise Gym & Club Operating System Walkthrough",
      subtitle:
        "See how multi-branch member CRM, optical QR/RFID turnstile check-ins, pro-shop 80mm POS, automated WhatsApp expiry reminders, and the self-service /portal work together.",
      duration: "1:30 walkthrough",
      posterSrc: "/projects/membership-management/intro-poster.jpeg",
      videoSrc: "/projects/membership-management/intro.mp4",
    },
    gallery: [
      {
        tag: "Monorepo & Hybrid Edge",
        title: "Web Portal + NestJS/Fastify API + Tauri Windows Offline Edge",
        caption:
          "How request-scoped multi-tenant isolation, BullMQ background jobs, hybrid offline-first sync, optical QR/RFID turnstiles, and 80mm ESC/POS receipt printers operate seamlessly across branches.",
        src: "/projects/membership-management/system-flow.jpeg",
      },
      {
        tag: "Access Control & Member Portal",
        title: "Kiosk Turnstile (Anti-Passback), Live Occupancy & Self-Service /portal",
        caption:
          "Verify QR/RFID passes in milliseconds with anti-passback protection, live floor occupancy, HIIT/Yoga/CrossFit class bookings, and a member portal with digital QR passes and multi-branch VIP roaming.",
        src: "/projects/membership-management/kiosk-and-portal.jpeg",
      },
      {
        tag: "Pro-Shop POS, Billing & Retention",
        title: "80mm Thermal POS, Tax Invoicing, Staff Commissions & WhatsApp Alerts",
        caption:
          "Run pro-shop supplement sales with automatic SKU deduction, NTN-ready tax invoices & credit notes, expiring-soon retention alerts (24h/48h WhatsApp/SMS), and immutable security audit logs.",
        src: "/projects/membership-management/finance-and-pos.jpeg",
      },
    ],
    stats: [
      { label: "Architecture", value: "Multi-Tenant + Edge" },
      { label: "Modules", value: "18 Core Modules" },
      { label: "Hardware", value: "QR/RFID + 80mm POS" },
      { label: "Retention", value: "WhatsApp / SMS / Portal" },
    ],
    problem: {
      heading: "Disconnected gym tools, turnstile revenue leakage, and front desks that freeze offline",
      points: [
        "Fitness clubs juggle separate tools for member records, turnstile gates, pro-shop supplement POS, class bookings, and manual WhatsApp renewal reminders.",
        "When branch internet drops, cloud-only gym software halts front-desk check-ins, gate unlocks, and counter sales during peak evening rush.",
        "Owners lack unified multi-branch visibility across active/expiring members, floor occupancy, staff commissions, and tax-compliant invoices.",
      ],
    },
    solution: {
      heading: "One multi-tenant, hybrid offline-first operating system from gate turnstile to owner BI",
      points: [
        "Engineered a Bun Turborepo monorepo combining a React 19 + TanStack dashboard & self-service /portal, NestJS + Fastify + Prisma 7 PostgreSQL API, and a Tauri Windows desktop edge console with offline sync.",
        "Connected optical QR/RFID kiosk turnstiles (with anti-passback & gate timing), live occupancy, group class schedules, pro-shop 80mm POS + SKU inventory, and automated 24h/48h WhatsApp/SMS expiry reminders.",
        "Built enterprise governance: branch-scoped TenantContext, NTN tax invoicing & credit notes, staff commissions, Help Desk + FAQ, immutable activity logs, and session/token-reuse breach detection.",
      ],
    },
    modules: [
      {
        number: "01",
        tag: "Members & Portal",
        title: "Full Member CRM, Flexible Plans & Self-Service /portal",
        summary:
          "Manage the complete member lifecycle (ACTIVE, FROZEN, EXPIRED, BANNED) with medical notes, family linking, document vaults, promo codes, and a self-service member portal with digital QR passes.",
        bullets: [
          "Time-based, session punch-card, trial & unlimited plans with promo codes and auto-renewal",
          "Self-service /portal shows digital QR pass, remaining days, attendance, invoices & class bookings",
          "Multi-branch VIP roaming with instant Expiring Soon views and freeze/unfreeze workflows",
        ],
        metricLabel: "Member UX",
        metricValue: "CRM + /portal",
        tone: "navy",
      },
      {
        number: "02",
        tag: "Kiosk & Classes",
        title: "QR/RFID Turnstile Kiosk, Live Occupancy & Class Schedule",
        summary:
          "Dedicated optical QR/RFID gate check-in screen with anti-passback protection, sound chimes, live floor occupancy, visit duration analytics, and group fitness class scheduling.",
        bullets: [
          "Real-time QR/RFID verification with anti-passback enforcement and configurable gate unlock delay",
          "Group class calendar (HIIT, CrossFit, Yoga, Powerlifting) with trainer assignment & capacity caps",
          "Tauri Windows desktop edge app keeps check-ins & hardware running even during internet outages",
        ],
        metricLabel: "Access",
        metricValue: "QR/RFID · Offline",
        tone: "paper",
      },
      {
        number: "03",
        tag: "POS, Inventory & Finance",
        title: "80mm Thermal Pro-Shop POS, SKU Inventory & Tax Invoicing",
        summary:
          "Sell supplements, gear, day passes, and PT packages with 80mm ESC/POS receipts, automatic stock deduction, supplier POs, NTN tax invoices, credit notes, and staff commissions.",
        bullets: [
          "Integrated POS with cart, discounts, tax breakdown, and instant 80mm thermal receipt printing",
          "SKU inventory with low-stock alerts, movement logs, suppliers, and purchase orders",
          "Automated tax-compliant invoices, QR receipts, credit notes, financial ledger & staff commissions",
        ],
        metricLabel: "Revenue",
        metricValue: "POS + Ledger",
        tone: "mint",
      },
      {
        number: "04",
        tag: "Retention & Governance",
        title: "WhatsApp/SMS Automation, Help Desk, BI Reports & Security",
        summary:
          "Prevent churn with automated 24h/48h WhatsApp/SMS/Email triggers, track member support tickets & staff tasks, run background BI exports, and enforce enterprise session security.",
        bullets: [
          "Multi-channel Notifications (WhatsApp, SMS, Email, In-App) with templates, campaigns & logs",
          "Built-in Help Desk tickets, publishable FAQ knowledge base, and daily front-desk Tasks",
          "Immutable Activity Logs, device/IP session revocation, token-reuse detection & 2GB S3 streaming",
        ],
        metricLabel: "Enterprise",
        metricValue: "18 Modules",
        tone: "warm",
      },
    ],
    highlights: [
      {
        title: "Multi-tenant & multi-branch isolation",
        detail: "Request-scoped TenantContext isolates organizations and physical branches (x-branch-id) with seat limits and self-onboarding.",
      },
      {
        title: "Hybrid offline-first Tauri desktop edge",
        detail: "Front-desk check-ins, QR/RFID turnstiles, and 80mm ESC/POS receipt printers stay operational even when branch Wi-Fi drops.",
      },
      {
        title: "Built on modern high-throughput stack",
        detail: "Bun Turborepo with React 19 + TanStack, NestJS + Fastify + Prisma 7 PostgreSQL, BullMQ jobs, and 2 GB S3/local streaming uploads.",
      },
    ],
    faqs: [
      {
        question: "Can MMS run across multiple gym branches with shared VIP roaming?",
        answer:
          "Yes. MMS uses a multi-tenant, multi-branch architecture (x-branch-id scoping) so owners manage all locations from one dashboard while eligible VIP members roam seamlessly across branches.",
      },
      {
        question: "What happens to turnstile check-ins and POS billing if branch internet drops?",
        answer:
          "The Tauri Windows desktop edge app includes a hybrid offline-first sync module that keeps optical QR/RFID turnstile verification and 80mm thermal POS billing running locally, syncing mutations once online.",
      },
      {
        question: "Does it include automated WhatsApp/SMS renewal reminders and a member portal?",
        answer:
          "Yes. MMS ships automated 24h/48h expiry reminders and check-in greetings over WhatsApp, SMS, and Email, plus a self-service /portal where members view their digital QR pass, invoices, and class bookings.",
      },
    ],
  },
  {
    slug: "case-management",
    title: "Case Management",
    metaTitle: "Legal Case Management & Court Calendar Portal | Falah Tech",
    kicker: "Legal operations",
    category: "Business product",
    shortDescription:
      "A court hearings and cause-list portal for law firms: track every case, hearing, district and court date across the month.",
    heroSummary:
      "A dedicated court hearings and cause-list portal for law firms to organize matters, track monthly hearings across districts, and keep every lawyer aligned on upcoming court dates.",
    tags: ["Court calendar", "Case diary", "Cause lists", "WhatsApp templates"],
    inquiryNeed: "Legal case management",
    introVideo: {
      title: "Case Management — Court Calendar, Diary & WhatsApp Walkthrough",
      subtitle:
        "See how litigation teams track hearings by district, review orders alongside petitions in the case diary, print cause lists in one click, and notify clients with 15 WhatsApp templates.",
      duration: "1:20 walkthrough",
      posterSrc: "/projects/case-management/intro-poster.jpg",
      videoSrc: "/projects/case-management/intro.mp4",
    },
    gallery: [
      {
        tag: "Court Calendar",
        title: "Monthly & District-Filtered Hearing Schedule",
        caption:
          "Filter hearings across districts, inspect tomorrow's cases and latest notes, and reschedule court dates without losing track of appearances.",
        src: "/projects/case-management/court-calendar.jpg",
      },
      {
        tag: "Case File & Diary",
        title: "Parties, Advocates, Orders & Petitions in One File",
        caption:
          "Open the full case diary to review previous hearing proceedings, read court orders alongside petitions, and keep both parties and advocate details structured.",
        src: "/projects/case-management/case-diary.jpg",
      },
      {
        tag: "Cause Lists & Client Alerts",
        title: "One-Click Printable Cause Lists & 15 WhatsApp Templates",
        caption:
          "Generate printable daily cause lists and master case reports in one click, then notify clients of new hearing dates using 15 ready-to-send WhatsApp templates.",
        src: "/projects/case-management/cause-list-and-whatsapp.jpg",
      },
    ],
    stats: [
      { label: "Calendar", value: "Monthly & Daily" },
      { label: "Coverage", value: "Multi-district" },
      { label: "Tracking", value: "Cause lists" },
      { label: "Access", value: "Role-based" },
    ],
    problem: {
      heading: "Missed hearing dates and scattered cause lists create high legal risk",
      points: [
        "Law firms tracking hearings across multiple districts in paper diaries or WhatsApp groups risk missed appearances.",
        "Partners lack a single monthly view showing which advocates are scheduled in which court on any given day.",
        "Client references, adjournment history, and next hearing dates get buried across separate folders.",
      ],
    },
    solution: {
      heading: "A shared court calendar and matter hub built for litigation teams",
      points: [
        "Designed a visual monthly court calendar showing daily hearing counts, case numbers, and client references at a glance.",
        "Structured matters by district, court, and assigned user so partners can review workloads instantly.",
        "Kept the interface fast and uncluttered so legal clerks can update cause lists and adjournments in seconds.",
      ],
    },
    modules: [
      {
        number: "01",
        tag: "Court Calendar",
        title: "Visual monthly & daily hearing schedule",
        summary:
          "See every scheduled hearing across the month with daily counts, highlighted today state, and instant case drill-down.",
        bullets: [
          "Monthly calendar grid with hearing badges per day",
          "Today's hearings counter for morning court prep",
          "Quick jump from calendar cell to full case record",
        ],
        metricLabel: "Schedule view",
        metricValue: "Month + Day",
        tone: "navy",
      },
      {
        number: "02",
        tag: "Matter Registry",
        title: "Centralized case records & adjournment history",
        summary:
          "Keep case numbers, client references, counsel notes, and previous court dates connected in one clean record.",
        bullets: [
          "Searchable registry by case number, client, or district",
          "Clear timeline of past hearings and next court dates",
          "Eliminates duplicate paper diaries across clerks",
        ],
        metricLabel: "Traceability",
        metricValue: "Full history",
        tone: "paper",
      },
      {
        number: "03",
        tag: "Jurisdictions",
        title: "District & cause-list organization",
        summary:
          "Group active matters across East, South, West, Central, and Malir districts—or your firm's exact court jurisdictions.",
        bullets: [
          "Filter hearings and workloads by active district",
          "Plan advocate travel and court appearances efficiently",
          "Structured around real regional court workflows",
        ],
        metricLabel: "Jurisdictions",
        metricValue: "Multi-district",
        tone: "mint",
      },
      {
        number: "04",
        tag: "Firm Access",
        title: "Partner, associate & clerk roles",
        summary:
          "Give administrators, advocates, and clerks tailored access to update hearings while keeping firm records protected.",
        bullets: [
          "Clean role separation for admins and legal staff",
          "Clear accountability on who updated each hearing",
          "Accessible securely from office or court premises",
        ],
        metricLabel: "Access",
        metricValue: "Role-scoped",
        tone: "warm",
      },
    ],
    highlights: [
      {
        title: "Zero missed hearings",
        detail: "Monthly and daily hearing summaries keep every appearance visible before court opens.",
      },
      {
        title: "Built for real litigation workflows",
        detail: "Designed around cause lists, districts, and adjournments rather than generic US-centric legal bloat.",
      },
      {
        title: "Extensible modules",
        detail: "Can be extended with document vaults, client billing, or automated SMS/WhatsApp reminders.",
      },
    ],
    faqs: [
      {
        question: "Can we configure our own courts, districts, and case types?",
        answer:
          "Yes. Districts, court benches, and case categories are fully configurable to match your firm's practice areas and regions.",
      },
      {
        question: "Can advocates check their hearings from mobile while at court?",
        answer:
          "Yes. The portal is web-based and responsive so lawyers can check today's cause list and case references from their phone.",
      },
      {
        question: "Can we add document storage or client portals later?",
        answer:
          "Yes. The architecture is modular so document uploads, fee tracking, or client notifications can be added in a second phase.",
      },
    ],
  },
  {
    slug: "omni-rest",
    title: "Omni REST",
    metaTitle: "Omni REST v0.5 — Zero-Config Prisma REST API Engine | Falah Tech",
    kicker: "Open-source developer tooling",
    category: "Developer tool",
    shortDescription:
      "MIT open-source npm package (v0.5.0) that turns any Prisma schema into a production-ready REST API across 7 frameworks — with cursor pagination, aggregations, dot-notation relation filters, fieldGuards, rate limiting, and Swagger UI.",
    heroSummary:
      "An open-source TypeScript engine (`omni-rest` v0.5.0) that auto-generates zero-config REST APIs directly from your Prisma schema across Express, Next.js, Fastify, Hono, NestJS, Koa, and Hapi — complete with aggregations, cursor pagination, field-level security guards, query complexity scoring, and OpenAPI Swagger docs.",
    tags: ["npm v0.5.0 · MIT", "7 Adapters", "Prisma DMMF", "OpenAPI + Guards"],
    inquiryNeed: "Product engineering support",
    liveUrl: "https://omnirest-api.vercel.app/",
    liveUrlLabel: "Visit Omni REST Docs",
    introVideo: {
      title: "Omni REST v0.5 — From Prisma Schema to Production API",
      subtitle:
        "Watch how one Prisma schema powers full CRUD, bulk writes, relation filtering, aggregations, fieldGuards, and Swagger UI across 7 Node/Edge frameworks.",
      duration: "1:06 film",
      posterSrc: "/projects/omni-rest/intro-poster.jpeg",
      videoSrc: "/projects/omni-rest/intro.mp4",
    },
    gallery: [
      {
        tag: "Engine Architecture",
        title: "One Prisma Schema → 7 Runtime Adapters (Node, Bun, Deno & Edge)",
        caption:
          "Inspects Prisma DMMF metadata to mount CRUD, bulk ops, aggregations, cursor pagination, and OpenAPI docs across Express, Next.js, Fastify, Hono, NestJS, Koa, and Hapi.",
        src: "/projects/omni-rest/system-flow.jpeg",
      },
      {
        tag: "Advanced Query Engine",
        title: "Dot-Notation Relation Filters, Aggregations & Cursor Pagination",
        caption:
          "Filter parents by child relations (?order.customer.city=Karachi), sort by relation counts (?sort=_count.products:desc), run /aggregate and /groupBy, and paginate with nextCursor.",
        src: "/projects/omni-rest/adapters-and-queries.jpeg",
      },
      {
        tag: "Enterprise Security & Docs",
        title: "Field Guards, Query Complexity Scoring, Rate Limits & Swagger UI",
        caption:
          "Protect sensitive columns (hidden, readOnly, writeOnly), block expensive queries with complexity scoring (429), hook async Redis rate limits, auto-detect soft deletes, and ship Swagger UI.",
        src: "/projects/omni-rest/security-and-openapi.jpeg",
      },
    ],
    stats: [
      { label: "Release", value: "v0.5.0 · MIT" },
      { label: "Adapters", value: "7 Frameworks" },
      { label: "Query engine", value: "Aggregate + Cursor" },
      { label: "Protection", value: "Guards + 429 Limits" },
    ],
    problem: {
      heading: "Rewriting CRUD routes, filters, pagination, and security guards on every Prisma backend",
      points: [
        "Every time a Prisma schema grows past 10+ models, teams spend weeks hand-writing repetitive CRUD endpoints, bulk operations, relation filters, and Prisma error handlers.",
        "OpenAPI / Swagger documentation falls out of sync the moment a schema column changes, slowing down frontend and mobile teams.",
        "Exposing flexible query parameters without field-level guards, rate limits, or query complexity scoring opens APIs up to data leaks and heavy-query abuse.",
      ],
    },
    solution: {
      heading: "Drop-in Prisma REST engine with PostgREST power and enterprise guardrails",
      points: [
        "Reads Prisma DMMF directly to expose full CRUD, bulk POST/PUT/DELETE, /aggregate & /groupBy, cursor pagination, dot-notation relation filters, _count sorting, and automatic soft deletes.",
        "Ships 7 first-class adapters (Express, Next.js, Fastify, Hono for Workers/Bun/Deno, NestJS, Koa, Hapi) plus omniRestErrorHandler() mapping Prisma codes (P2025→404, P2002→409) automatically.",
        "Built-in fieldGuards (hidden/readOnly/writeOnly), async rateLimit hooks, query complexity scoring (429), audit hooks, and live Swagger UI out of the box.",
      ],
    },
    modules: [
      {
        number: "01",
        tag: "7 Adapters",
        title: "Framework-agnostic across Node, Bun, Deno & Cloudflare Workers",
        summary:
          "Mount the exact same Prisma REST engine in Express, Next.js App Router, Fastify, Hono, NestJS, Koa, or Hapi with zero boilerplate and clean Prisma error mapping.",
        bullets: [
          "Dedicated subpath exports: omni-rest/express, /nextjs, /fastify, /hono, /nestjs, /koa, /hapi",
          "Drop-in omniRestErrorHandler() maps P2025→404, P2002→409, P2003→400 automatically",
          "Supports envelope: false mode with X-Total-Count headers for legacy or flat REST clients",
        ],
        metricLabel: "Runtimes",
        metricValue: "7 Adapters",
        tone: "navy",
      },
      {
        number: "02",
        tag: "Query Engine",
        title: "Relation filtering, _count sorting, aggregations & cursor pagination",
        summary:
          "Give frontend teams rich querying without writing custom endpoints — filter through child relations, sort by relation counts, run aggregations, and paginate cleanly at scale.",
        bullets: [
          "Dot-notation relation filters (?customer.city=Karachi, ?author.name_contains=john)",
          "Sort by relation counts (?sort=_count.products:desc) and cursor pagination (nextCursor/hasMore)",
          "Built-in /api/:model/aggregate and /api/:model/groupBy mapped directly to Prisma",
        ],
        metricLabel: "v0.5 Engine",
        metricValue: "Aggregate + Cursor",
        tone: "paper",
      },
      {
        number: "03",
        tag: "Security & Soft Delete",
        title: "Field guards, complexity scoring, rate limits & auto soft deletes",
        summary:
          "Ship production-safe APIs from day one with column-level access rules, query abuse protection, async rate-limit hooks, and automatic soft-delete detection.",
        bullets: [
          "fieldGuards per model: hidden (never returned), readOnly (stripped on writes), writeOnly (passwords)",
          "Query complexity scoring & async Redis-ready rateLimit hooks returning clean 429 responses",
          "Auto-detects deletedAt or isActive from Prisma DMMF for non-destructive DELETE operations",
        ],
        metricLabel: "Protection",
        metricValue: "Guards + 429",
        tone: "mint",
      },
      {
        number: "04",
        tag: "OpenAPI & DX",
        title: "Auto-generated Swagger UI, bulk ops & full TypeScript safety",
        summary:
          "Keep backend and frontend teams aligned with auto-generated OpenAPI Swagger UI docs, bulk mutations, audit hooks, and strict TypeScript exports.",
        bullets: [
          "Interactive Swagger UI auto-generated straight from your Prisma schema models",
          "Bulk POST, PUT, and DELETE endpoints plus operation-level guards and audit hooks",
          "100% TypeScript with exported PrismaRestOptions, FieldGuardConfig, and RateLimitFn types",
        ],
        metricLabel: "License",
        metricValue: "MIT Open Source",
        tone: "warm",
      },
    ],
    highlights: [
      {
        title: "Zero boilerplate, zero lock-in",
        detail: "Plugs straight into your existing Express, Next.js, Fastify, or Hono app alongside custom routes.",
      },
      {
        title: "Production-hardened in v0.5.0",
        detail: "Cursor pagination, aggregations, fieldGuards, rate limiting, complexity scoring, and soft delete built in.",
      },
      {
        title: "Open-source on npm & GitHub",
        detail: "Published under the MIT license with Vitest test coverage, full docs site, and TypeScript definitions.",
      },
    ],
    faqs: [
      {
        question: "Which backend frameworks and runtimes does Omni REST support?",
        answer:
          "Omni REST v0.5.0 ships 7 official adapters: Express, Next.js, Fastify, Hono (for Cloudflare Workers, Bun, Deno & Node), NestJS, Koa, and Hapi — all exported as clean subpaths.",
      },
      {
        question: "How does it protect sensitive fields like passwords or prevent heavy query abuse?",
        answer:
          "Use fieldGuards to mark columns as hidden, readOnly, or writeOnly per model, combine with query complexity scoring to reject overly deep/large queries with 429, and plug in an async rateLimit hook backed by Redis.",
      },
      {
        question: "Can we mix Omni REST routes with custom business-logic endpoints?",
        answer:
          "Yes. Omni REST mounts cleanly under a prefix like /api inside your existing app, so you get instant CRUD, aggregations, and Swagger docs while keeping custom controllers right beside it.",
      },
    ],
  },
  {
    slug: "server-command-center",
    title: "Server Command Center",
    metaTitle: "Server Command Center v1.6 — Tauri v2 & Rust Fleet Ops Cockpit | Falah Tech",
    kicker: "Infrastructure & DevOps",
    category: "Developer tool",
    shortDescription:
      "Cross-platform Windows & Android infrastructure cockpit (v1.6.1) built with Tauri v2, Rust, and React 19 — uniting SSH PTY terminal, PM2, zero-downtime atomic rebuilds, SFTP, UFW/Nginx/Cloudflare, backups, and a 3-tier Argon2id + Windows Hello vault.",
    heroSummary:
      "A native Windows 10/11 and Android 8.0+ infrastructure management cockpit (v1.6.1) powered by Tauri v2, Rust (Tokio, russh, SQLite), and React 19 — consolidating multi-server health, PM2, zero-downtime atomic rebuilds, Xterm.js SSH terminals, native SFTP, UFW/Nginx/Cloudflare, database backups, and a 3-tier encrypted credential vault.",
    tags: ["Tauri v2.11 + Rust", "Windows & Android", "Argon2id + TPM 2.0", "Zero-Downtime CI/CD"],
    inquiryNeed: "Product engineering support",
    introVideo: {
      title: "Server Command Center v1.6 — Fleet Cockpit Film",
      subtitle:
        "See how multi-server telemetry, Ctrl+K quick jump, atomic zero-downtime rebuilds, multi-tab SSH terminals, SFTP, and the 3-tier encrypted vault run natively on Windows and Android.",
      duration: "1:00 film",
      posterSrc: "/projects/server-command-center/intro-poster.png",
      videoSrc: "/projects/server-command-center/intro.mp4",
    },
    gallery: [
      {
        tag: "Architecture & 3-Tier Vault",
        title: "Rust Backend, Embedded SQLite & Zero-Knowledge Security",
        caption:
          "How Tokio + russh + russh-sftp connect your Windows & Android cockpit to Linux fleets through Windows DPAPI, Windows Hello TPM 2.0, Argon2id + AES-256-GCM vaulting, and global secret redaction.",
        src: "/projects/server-command-center/system-flow.jpeg",
      },
      {
        tag: "Zero-Downtime CI/CD & SFTP",
        title: "Parallel Swap Deployment Engine & Native SFTP File Manager",
        caption:
          "Run automated staged pipelines (git pull → isolate tmp sync → cached deps → staged build → atomic .next swap → pm2 reload), schedule nightly deploys, and manage remote files with bookmarked paths and octal chmod.",
        src: "/projects/server-command-center/terminal-and-sftp.jpeg",
      },
      {
        tag: "Env & Secrets + Multi-Engine Databases",
        title: "Encrypted .env Deck & 6-Engine SQL/NoSQL Studio",
        caption:
          "Manage remote .env files with masked secrets, Compare/Diff, and .bak auto-backups alongside a built-in database studio for PostgreSQL, MySQL, SQLite, MongoDB, ClickHouse, and Redis with ER Diagrams, Schema Diff, and Safe Mode.",
        src: "/projects/server-command-center/security-and-backups.jpeg",
      },
    ],
    stats: [
      { label: "Release", value: "v1.6.1 Native" },
      { label: "Platforms", value: "Windows & Android" },
      { label: "Core stack", value: "Tauri v2 + Rust" },
      { label: "Vault", value: "TPM 2.0 + Argon2id" },
    ],
    problem: {
      heading: "Scattered SSH tabs, risky manual deploys, exposed secrets, and painful mobile incident response",
      points: [
        "Engineers juggle 5+ separate tools for SSH terminals, SFTP file transfers, PM2 restarts, Nginx configs, UFW firewalls, Cloudflare, and database backup scripts across every Linux server.",
        "Running manual git pull + build commands directly in production risks downtime and broken deployments.",
        "Responding to a server alert from an Android phone is slow without a touch-friendly SSH toolbar, while plain terminal logs easily leak API keys, DB URIs, and SSH credentials.",
      ],
    },
    solution: {
      heading: "One native Rust-powered cockpit across Windows & Android with 3-tier cryptographic protection",
      points: [
        "Consolidated fleet health polling, Ctrl+K command palette, PM2 cluster reloads, streaming logs, multi-tab Xterm.js SSH PTY, native SFTP, UFW/Nginx/Cloudflare, and automated DB backups into one native app.",
        "Engineered an atomic rebuild pipeline (git pull → tmp sync → cached install → staged build → atomic swap → pm2 reload) with Next.js, NestJS, Bun, Node, and Docker profiles plus Tokio cron scheduling.",
        "Protected credentials with a 3-tier vault (OS Keychain/DPAPI, Windows Hello TPM 2.0, Argon2id + AES-256-GCM), zeroize memory wiping, SSH host-key pinning, and centralized secret redaction even inside Rust panic hooks.",
      ],
    },
    modules: [
      {
        number: "01",
        tag: "Fleet & Ctrl+K",
        title: "Multi-server cockpit, live health polling & workspace tabs",
        summary:
          "Organize Production, Staging, Development, and Edge servers into hierarchical groups with historical metrics, custom alert rules, OS notifications, guided provisioning, and instant Ctrl+K jump.",
        bullets: [
          "Live health polling (uptime, load, CPU, RAM, disk) with embedded SQLite metrics history",
          "Command Palette (Ctrl+K) jumps straight to servers, PM2 processes, open ports, or remote paths",
          "Per-server sudo mode, saved quick actions, workspace tabs, and full activity audit telemetry",
        ],
        metricLabel: "Cockpit",
        metricValue: "Fleet + Ctrl+K",
        tone: "navy",
      },
      {
        number: "02",
        tag: "PM2 & Atomic CI/CD",
        title: "Zero-downtime rebuild pipeline, live logs & cron scheduler",
        summary:
          "Manage PM2 cluster lifecycles, stream real-time logs with regex search, and run atomic zero-downtime deployments with reusable stack profiles and scheduled Tokio cron rebuilds.",
        bullets: [
          "Atomic pipeline: git pull → tmp sync → cached install → staged build → atomic swap → pm2 reload",
          "Pre-built profiles for Next.js, NestJS, Bun, Node, and Docker with scheduled rebuilds",
          "Sanitized env drawers, cron job manager, and live Tauri event log streaming (pm2 + /var/log)",
        ],
        metricLabel: "Deployments",
        metricValue: "Zero-downtime",
        tone: "paper",
      },
      {
        number: "03",
        tag: "Terminal & SFTP",
        title: "Multi-tab Xterm.js PTY, mobile soft-keys & native SFTP",
        summary:
          "Full UTF-8/ANSI SSH terminals with resize support and a mobile touch toolbar (ESC, TAB, ^C, ^D, arrows, |, ~, /), paired with an in-app SFTP browser, file editor, bookmarks, and octal chmod calculator.",
        bullets: [
          "Native Rust russh & russh-sftp backend — fast, lightweight, zero Electron bloat",
          "Android-ready 100dvh responsive UI with MobileBottomNav and touch terminal soft-keys",
          "Browse, upload, download, edit remote configs, and bookmark /var/www, /etc/nginx, /var/log",
        ],
        metricLabel: "Access",
        metricValue: "SSH + SFTP",
        tone: "mint",
      },
      {
        number: "04",
        tag: "Security, Cloud & Backups",
        title: "3-tier encrypted vault, UFW/Nginx/Cloudflare & DB snapshots",
        summary:
          "Audit sshd_config (0–100 score), control UFW rules, inspect Nginx SSL expiry, manage Cloudflare & SSH tunnels, schedule pg_dump/mongodump/mysqldump backups, and protect secrets with TPM 2.0 + Argon2id.",
        bullets: [
          "3-tier vault: OS Keychain/DPAPI, Windows Hello TPM 2.0, and Argon2id + AES-256-GCM SSH vault",
          "Zeroized secret memory + centralized redaction across logs, IPC errors, activity DB, and panic hooks",
          "Automated pg_dump, mongodump, mysqldump, and tar.gz backups with retention policies & one-click restore",
        ],
        metricLabel: "Security",
        metricValue: "TPM 2.0 + Argon2id",
        tone: "warm",
      },
    ],
    highlights: [
      {
        title: "True native speed (Tauri v2 + Rust)",
        detail: "Built on Tokio async Rust, russh, russh-sftp, and embedded SQLite (13 migrations) for Windows x64 and Android APK.",
      },
      {
        title: "Defense-in-depth secret hygiene",
        detail: "Windows Hello TPM 2.0, Argon2id + AES-256-GCM, zeroize memory wiping, SSH host-key pinning, and global log/panic redaction.",
      },
      {
        title: "Desktop + Android incident response",
        detail: "Full Xterm.js terminal with mobile soft-key bar, SFTP, PM2 reloads, and alerts right from your Android phone.",
      },
    ],
    faqs: [
      {
        question: "How are SSH keys, passwords, and server tokens protected inside the app?",
        answer:
          "Server Command Center uses a 3-tier security architecture: OS Keychain/Windows DPAPI, Windows Hello TPM 2.0 biometric unlock, and an Argon2id + AES-256-GCM encrypted vault for SSH keys—backed by zeroize memory wiping and centralized redaction across all logs, IPC errors, and Rust panic hooks.",
      },
      {
        question: "How does the zero-downtime rebuild pipeline avoid breaking live traffic?",
        answer:
          "The Rust rebuild engine executes an atomic staged flow (git pull → tmp sync → cached install → staged build → atomic swap → pm2 reload), supporting Next.js, NestJS, Bun, Node, and Docker profiles plus scheduled cron rebuilds.",
      },
      {
        question: "Can I manage production servers and run SSH commands from my Android phone?",
        answer:
          "Yes. The Android APK includes a responsive 100dvh layout, 5-item bottom navigation, live PM2/health controls, and a touch-friendly MobileTerminalToolbar with ESC, TAB, ^C, ^D, arrow keys, |, ~, and /.",
      },
    ],
  },
  {
    slug: "retail-pos",
    title: "Retail POS",
    metaTitle: "Offline-First Retail POS, Khata & Inventory (Windows & Android) | Falah Tech",
    kicker: "Offline-first retail",
    category: "Business product",
    shortDescription:
      "100% offline-first Windows & Android POS built with Tauri v2, Rust & SQLite — faster than pen and paper with Roman Urdu search, Khata/Udhaar ledgers, Kachi Parchi, and PIN-locked profit reports.",
    heroSummary:
      "A 100% offline-first Point of Sale, Customer Khata/Udhaar, Supplier Ledger, and Variant Inventory app for Windows & Android — powered by Tauri v2, Rust, and local SQLite (WAL mode) with zero internet dependency and zero monthly cloud fees.",
    tags: ["Tauri v2 + Rust", "Offline SQLite", "Khata / Udhaar", "58mm & 80mm POS"],
    inquiryNeed: "Retail POS",
    introVideo: {
      title: "Al Madina Retail POS — Offline Counter, Khata & Inventory Film",
      subtitle:
        "See how keyboard-only billing (F2–F8), barcode scanning, hardware size/brand catalogs, quotations, Customer Khata/Udhaar, supplier purchases, and closing drawer reconciliation run 100% offline on Windows and Android.",
      duration: "1:00 film",
      posterSrc: "/projects/retail-pos/intro-poster.jpg",
      videoSrc: "/projects/retail-pos/intro.mp4",
    },
    gallery: [
      {
        tag: "Live Counter UI",
        title: "Real Bilingual Hardware Counter Screen (F2–F8 Shortcuts & Quick Items)",
        caption:
          "Actual Al Madina POS counter screen featuring quick-tap hardware items, barcode auto-scan (F3), inline PKR rate editing, Walk-in/Udhaar toggle (F5), Hold bill (F4), and one-key Checkout (F8).",
        src: "/projects/retail-pos/live-billing-ui.png",
      },
      {
        tag: "Offline Architecture",
        title: "Windows & Android Native Stack (Tauri v2 + Rust + SQLite WAL)",
        caption:
          "How rush-hour counter billing, barcode scanning, Kachi Parchi quotes, Khata ledgers, and encrypted local backups run with zero internet and full power-cut safety.",
        src: "/projects/retail-pos/system-flow.jpg",
      },
      {
        tag: "Counter & Khata",
        title: "Keyboard-First Billing, Thermal Receipts & Derived Udhaar Ledgers",
        caption:
          "Search in English, Urdu, or Roman Urdu ('kohni' / 'elbow'), edit rates inline for bargaining, split Cash + Udhaar payments, print 58mm/80mm slips, and track every customer statement.",
        src: "/projects/retail-pos/billing-and-khata.jpg",
      },
      {
        tag: "Inventory & Owner Hisaab",
        title: "Size/Brand Variants, Supplier Payables & PIN-Locked Profit Analytics",
        caption:
          "Manage hardware variants (1/2\", 3/4\", 1\"), dead-stock alerts, cost-at-sale profit snapshots, printable 80mm Z-Reports, and Owner PIN protection to keep margins private.",
        src: "/projects/retail-pos/hisaab-and-inventory.jpg",
      },
    ],
    stats: [
      { label: "Architecture", value: "100% Offline SQLite" },
      { label: "Platforms", value: "Windows & Android" },
      { label: "Counter speed", value: "F2–F9 + Roman Urdu" },
      { label: "Hardware", value: "58mm / 80mm + Scan" },
    ],
    problem: {
      heading: "Rush-hour queues, Udhaar register disputes, and cloud software that dies when Wi-Fi drops",
      points: [
        "Pen-and-paper registers cause slow billing, lost Khata pages, and heated arguments with contractors or plumbers over old Udhaar balances.",
        "Cloud-only POS tools freeze during internet outages or load-shedding and force recurring monthly subscription fees.",
        "Rigid retail software fails on real shop floors where customers bargain on rates, ask for Kachi Parchi estimates, return leftover material, and search items in Roman Urdu.",
      ],
    },
    solution: {
      heading: "Faster than pen and paper — native speed, zero internet, total owner control",
      points: [
        "Engineered on Tauri v2 (Rust) + React + local SQLite (WAL mode) so power cuts never corrupt a bill and carts auto-save even if the app closes.",
        "Built keyboard-first billing (F2–F9), English/Urdu/Roman Urdu fuzzy search, USB & Android camera barcode scanning, inline bargaining, held bills, Kachi Parchi quotations, and sale returns.",
        "Connected derived Customer Khata & Supplier Ledgers, size/brand variant inventory, cost-at-sale profit analytics, printable 80mm Z-Reports, and Owner PIN protection.",
      ],
    },
    modules: [
      {
        number: "01",
        tag: "Counter POS",
        title: "Keyboard-first billing, Roman Urdu search & thermal slips",
        summary:
          "Ring up busy counters without touching the mouse — fuzzy search in English, Urdu, or Roman Urdu ('kohni'/'elbow'), scan USB or phone barcodes, bargain inline, hold bills, and print 58mm/80mm receipts.",
        bullets: [
          "Full keyboard shortcuts (F2 New, F3 Scan, F4 Hold, F5 Cash/Udhaar, F8 Checkout)",
          "Never blocks a sale — supports zero/negative stock, custom on-the-fly items, and split Cash + Udhaar",
          "58mm & 80mm thermal receipt printing (پرچی) plus safe bill editing with automatic stock & Khata recalculation",
        ],
        metricLabel: "Counter flow",
        metricValue: "F2–F9 · Offline",
        tone: "navy",
      },
      {
        number: "02",
        tag: "Khata & Returns",
        title: "Derived Customer Khata, Kachi Parchi & Sale Returns",
        summary:
          "Eliminate Udhaar disputes with strict ledger-derived balances, contractor estimates (Kachi Parchi) that don't affect stock, and one-click material returns.",
        bullets: [
          "Customer balances strictly derived from opening balance, credit bills, returns, and recoveries",
          "Kachi Parchi (Quotations) with validity dates that convert cleanly without messing up inventory",
          "Full or partial Sale Returns automatically restock items and refund cash or adjust Khata",
        ],
        metricLabel: "Ledger accuracy",
        metricValue: "Derived Khata",
        tone: "paper",
      },
      {
        number: "03",
        tag: "Variants & Suppliers",
        title: "Size/brand variant inventory & Dealer Payables",
        summary:
          "Manage complex catalogs (like PPR Elbows in 1/2\", 3/4\", 1\") with Roman Urdu aliases, audited stock movements, low-stock alerts, and supplier purchase ledgers.",
        bullets: [
          "Independent codes, cost prices, sale rates, and stock per size/brand variant",
          "Every sale, purchase, return, and manual recount logged in a full stock movement ledger",
          "Supplier ledger tracks dealer purchases, auto-replenishes stock, and shows exact payables",
        ],
        metricLabel: "Stock control",
        metricValue: "Audited ledger",
        tone: "mint",
      },
      {
        number: "04",
        tag: "Hisaab & Security",
        title: "True profit analytics, 80mm Z-Report, Owner PIN & backups",
        summary:
          "Capture cost-at-sale snapshots for accurate historical profit, spot dead stock tying up cash, lock owner margins behind a PIN, and protect data with verified SQLite backups.",
        bullets: [
          "Aaj Ka Hisaab & printable 80mm End-of-Day Z-Report (sales, cash, Udhaar, recoveries)",
          "Best-sellers, category-wise profit, and dead-stock reports locked behind Owner PIN",
          "Automatic pre-migration backups, portable .db export/restore, and one-click signed updates",
        ],
        metricLabel: "Owner control",
        metricValue: "PIN + Z-Report",
        tone: "warm",
      },
    ],
    highlights: [
      {
        title: "Zero internet, zero monthly fees",
        detail: "Runs 100% locally on Windows laptops and Android phones/tablets with SQLite WAL power-cut safety.",
      },
      {
        title: "Built for real subcontinental retail",
        detail: "Roman Urdu aliases, inline bargaining, split Cash/Udhaar, Kachi Parchi estimates, and Urdu/English thermal slips.",
      },
      {
        title: "Staff speed + owner privacy",
        detail: "Salesmen bill in seconds with F2–F9 shortcuts while cost prices, COGS, and true profits stay behind the Owner PIN.",
      },
    ],
    faqs: [
      {
        question: "Does it work without internet or during load-shedding?",
        answer:
          "Yes. It runs 100% offline on local SQLite in WAL mode with atomic transactions and automatic cart draft persistence—so an internet drop or sudden power cut never loses a bill or corrupts data.",
      },
      {
        question: "Can staff use it without seeing our purchase cost prices and profit?",
        answer:
          "Yes. Sensitive profit, COGS, and owner-only reports are locked behind an Owner PIN so counter staff can bill, print receipts, and record Khata freely without seeing margins.",
      },
      {
        question: "Does it work on both Windows counter PCs and Android phones/tablets?",
        answer:
          "Yes. Built with Tauri v2 (Rust) + React, it runs natively on Windows (with USB barcode scanners & 58mm/80mm thermal printers) and Android (with built-in camera barcode scanning).",
      },
    ],
  },
];

export function getWorkProject(slug: string): WorkProject | undefined {
  return workProjects.find((project) => project.slug === slug);
}
