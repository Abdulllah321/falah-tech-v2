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
        title: "Tailored to your exact banking rules",
        detail: "Reports, branch lists, staff rosters, and audit checklists are configured directly around your department's exact standards.",
      },
      {
        title: "Board-ready exports & automatic document reading",
        detail: "Flag compliance issues in real time, scan uploaded documents automatically, and export clean PDF and Excel reports in one click.",
      },
      {
        title: "Dedicated onboarding & priority ongoing support",
        detail: "Includes full scholar & admin training, safe branch data setup, and direct ongoing support whenever audit rules or reports change.",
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
      {
        question: "What training and ongoing support do our scholars and admins get after launch?",
        answer:
          "We onboard your admins and field scholars hands-on, load your branch and staff rosters, and stay directly available for ongoing priority support whenever reporting templates or Shariah audit rules update.",
      },
    ],
  },
  {
    slug: "full-retail-erp",
    title: "Full Retail ERP",
    metaTitle: "Custom Multi-Branch Retail ERP, Offline POS, Accounting & Payroll | Falah Tech",
    kicker: "Multi-branch retail & wholesale",
    category: "Enterprise",
    shortDescription:
      "Run every store, warehouse, supplier purchase, FBR tax receipt, accounting ledger, and monthly payroll from one system — with offline counter billing and dedicated long-term support.",
    heroSummary:
      "One complete business system for multi-branch retail chains and wholesalers: keep billing even when the internet drops, track exact stock and import landed costs across every outlet, automate daily accounting and monthly payroll, and see true profit anytime — backed by dedicated ongoing support.",
    tags: ["Offline Counter POS", "Multi-Branch Stock", "Automatic Profit & Loss", "Dedicated Support"],
    inquiryNeed: "ERP or workflow platform",
    introVideo: {
      title: "Full Retail ERP — From Counter Sale to Final Profit & Loss",
      subtitle:
        "See how one retail purchase automatically updates branch stock, FBR tax receipts, vouchers, supplier purchasing, daily accounting entries, and monthly staff payroll.",
      duration: "1:50 film",
      posterSrc: "/projects/full-retail-erp/intro-poster.jpg",
      videoSrc: "/projects/full-retail-erp/intro.mp4",
    },
    gallery: [
      {
        tag: "Point of Sale & Counters",
        title: "Fast Billing Across Every Outlet — Even Without Internet",
        caption:
          "Ring up customers in seconds with keyboard shortcuts, split cash/card/voucher payments, instant FBR QR receipts, cross-branch exchanges, warranty claims, and automatic offline syncing when internet returns.",
        src: "/projects/full-retail-erp/retail-checkout.jpg",
      },
      {
        tag: "Purchasing, Imports & Stock",
        title: "From Supplier Quotes & Import Costs Straight to Store Shelves",
        caption:
          "Compare vendor quotes, calculate exact import landed costs (freight, customs duties & taxes), move stock between warehouses and outlets, and manage B2B wholesale orders without losing track of a single piece.",
        src: "/projects/full-retail-erp/procurement-and-stock.jpg",
      },
      {
        tag: "Accounts, Staff & Payroll",
        title: "From Daily Attendance & Payroll Directly to Your Profit & Loss",
        caption:
          "Approval-controlled vouchers, automatic midnight retail accounting, live Profit & Loss and Balance Sheet, plus attendance, tax, EOBI, Provident Fund, bank salary files, and 40+ management reports.",
        src: "/projects/full-retail-erp/finance-and-payroll.jpg",
      },
    ],
    stats: [
      { label: "All-in-one", value: "POS + Stock + GL + HR" },
      { label: "Reliability", value: "Works Offline 24/7" },
      { label: "Company data", value: "Private & Isolated" },
      { label: "After launch", value: "Dedicated Support" },
    ],
    problem: {
      heading: "Disconnected POS, accounting, Excel costing, and payroll hide your true profit",
      points: [
        "Retail chains often pay for separate billing, accounting, Excel import sheets, and payroll tools — causing constant stock mistakes and hours of manual double-entry every week.",
        "When mall or branch internet drops during weekend rush, ordinary cloud POS software freezes queues, breaks shift tallies, and delays tax receipts.",
        "Owners wait weeks after month-end to see real profit because card commissions, courier COD collections, customs import costs, vouchers, and salaries live in separate places.",
      ],
    },
    solution: {
      heading: "One business backbone where every sale, shipment, and salary updates profit automatically",
      points: [
        "Connects counter billing, multi-warehouse stock, supplier imports, wholesale orders, double-entry accounting, and staff payroll inside one unified system — with a separate private database for each company.",
        "Offline-capable desktop checkout keeps queues moving with instant thermal receipts, FBR QR codes, 7 voucher types, cross-branch exchanges, and automatic background sync every 30 seconds.",
        "Every night at midnight, branch sales automatically post into Finance (separating cash, card commissions, courier COD, and vouchers) alongside live Trial Balance, Profit & Loss, and Balance Sheet reports.",
      ],
    },
    modules: [
      {
        number: "01",
        tag: "Pillar 1 · Counter POS",
        title: "Zero-Downtime Counter Billing, Vouchers, FBR & Online Orders",
        summary:
          "Keep busy retail counters fast and error-free with offline desktop checkout, silent thermal receipt printing, 7 voucher types, cross-store returns, warranty claims, and online COD order processing.",
        bullets: [
          "Works smoothly even when branch internet goes down — syncs sales, holds, and shifts automatically",
          "Complete voucher control: Gift, Outlet Gift, Exchange, Credit, Corporate bulk batches, Refund & Warranty Claim vouchers",
          "Built-in FBR Tier-1 QR invoicing, international franchisor reporting, and automatic midnight sales posting to accounts",
        ],
        metricLabel: "Counter speed",
        metricValue: "Offline + FBR Ready",
        tone: "navy",
      },
      {
        number: "02",
        tag: "Pillar 2 · Stock & Supply",
        title: "Purchasing, Import Landed Costing, Multi-Warehouse & Wholesale",
        summary:
          "Control every rupee from supplier quotation to store shelf — compare vendor prices, calculate exact landed cost per piece, replenish branches automatically, and manage B2B wholesale margins.",
        bullets: [
          "Exact import & local landed costing including freight, insurance, customs duties, taxes, and clearing charges",
          "Smart replenishment suggestions and tracked stock transfers between warehouses and retail branches",
          "Full B2B wholesale orders, warehouse verification, delivery challans, and automatic stock updates for online stores",
        ],
        metricLabel: "Stock truth",
        metricValue: "Zero Stock Drift",
        tone: "paper",
      },
      {
        number: "03",
        tag: "Pillar 3 · Finance & Profit",
        title: "Approval-Controlled Accounting & Live Profit & Loss Statements",
        summary:
          "Stop re-typing bills into accounting software. Every purchase, wholesale invoice, branch POS shift, and monthly payroll flows into your accounts with strict Maker-Checker-Approver control.",
        bullets: [
          "Every journal, payment, and receipt voucher follows strict prepare → check → approve accountability",
          "Real-time Trial Balance, Comparative Profit & Loss, and Balance Sheet ready to print or export to Excel anytime",
          "Tracks supplier payables, customer receivables, advance payments, bank commissions, and tax certificates cleanly",
        ],
        metricLabel: "Owner clarity",
        metricValue: "Live Profit & Loss",
        tone: "mint",
      },
      {
        number: "04",
        tag: "Pillar 4 · Staff & Support",
        title: "Attendance, Statutory Payroll, Tasks & Dedicated Ongoing Support",
        summary:
          "Run accurate monthly payroll with tax, EOBI, Provident Fund, and social security built in — send digital payslips and bank files in minutes, track team tasks, and rely on priority post-launch support.",
        bullets: [
          "Smart attendance, leave approvals, loans, bonuses, tax rebates, and one-click bank salary advice reports",
          "Confirming monthly payroll automatically prepares the complete salary journal entry for your Finance team",
          "40+ ready management reports plus hands-on staff training and dedicated ongoing support as your branches expand",
        ],
        metricLabel: "Peace of mind",
        metricValue: "Payroll + Support",
        tone: "warm",
      },
    ],
    highlights: [
      {
        title: "Dedicated onboarding, training & ongoing support",
        detail: "We migrate your catalog and balances, train your cashiers, warehouse staff, and accountants, and stay directly reachable whenever you need fast help or new features.",
      },
      {
        title: "Built for real local & international compliance",
        detail: "Live FBR Tier-1 QR receipts, full customs import costing, EOBI/PF/Social Security payroll, and international franchisor sales & stock reports work out of the box.",
      },
      {
        title: "Private per-company data & phased growth",
        detail: "Every company keeps its own isolated data and strict staff permissions — start with POS & Stock and turn on Finance, Payroll, or future add-ons whenever you're ready.",
      },
    ],
    faqs: [
      {
        question: "What happens at our retail counters if mall or branch internet drops?",
        answer:
          "Checkout keeps running smoothly offline on your counter computer with instant thermal receipts. As soon as the internet comes back, every queued sale, hold, and shift syncs automatically without losing a single rupee.",
      },
      {
        question: "What kind of support and training do we get after going live?",
        answer:
          "Support is our biggest commitment. We train your counter staff, store managers, and finance team hands-on, and give you direct priority support for troubleshooting, tax changes, and new branch rollouts — no slow call-center ticket queues.",
      },
      {
        question: "Do we have to switch everything on Day 1, or can we roll out in phases?",
        answer:
          "You can roll out comfortably in phases. Many chains start with POS counters and warehouse stock first, then activate automated Finance accounting and HRMS payroll once the floor team is settled.",
      },
      {
        question: "Can we manage multiple sister companies without mixing their accounts or stock?",
        answer:
          "Yes. Each company gets its own completely separate, private database and role permissions so stock, cash, and financial statements never mix between entities.",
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
        title: "Calm rush-hour service across tables & kitchen",
        detail: "Servers, cashiers, and kitchen stations stay instantly synced with live sold-out dish toggles so guests never wait on unavailable items.",
      },
      {
        title: "Daily service + big catering events in one place",
        detail: "No separate spreadsheets needed for bulk event orders, customer deposits, loyalty points, or multi-branch oversight.",
      },
      {
        title: "Hands-on menu setup & dedicated ongoing support",
        detail: "We load your menus, train your counter and kitchen staff, and stay directly reachable during busy service weeks whenever you need help.",
      },
    ],
    faqs: [
      {
        question: "Can Dineora be adapted for our restaurant group and branding?",
        answer:
          "Yes. We tailor menus, branch permissions, receipt layouts, loyalty rules, and catering workflows directly around your restaurant brand.",
      },
      {
        question: "Does it handle both dine-in table service and catering events?",
        answer:
          "Yes. Daily POS, table management, and kitchen tickets sit alongside a dedicated Events & Catering module inside the same platform.",
      },
      {
        question: "What ongoing support do we get if we need menu updates or help during service?",
        answer:
          "Dedicated post-launch support is built in. We train your team hands-on and give you direct priority access to us for fast adjustments, new branch setups, and troubleshooting.",
      },
    ],
  },
  {
    slug: "membership-management",
    title: "Membership Management",
    metaTitle: "Gym & Fitness Club Membership Management Software with Turnstile & POS | Falah Tech",
    kicker: "Gyms & wellness clubs",
    category: "Business product",
    shortDescription:
      "Stop expired entries at the gate, collect renewals automatically over WhatsApp, run your supplement shop POS, and manage multiple gym branches from one easy screen — backed by dedicated support.",
    heroSummary:
      "Everything you need to run a busy gym or multi-branch wellness club smoothly: automated QR/RFID turnstile access that stops unpaid walk-ins, fast pro-shop supplement billing, class bookings, automatic WhatsApp renewal reminders, a self-service member app, and offline front-desk reliability — backed by hands-on training and dedicated support.",
    tags: ["Turnstile Gate Control", "Auto WhatsApp Renewals", "Pro-Shop POS", "Dedicated Support"],
    inquiryNeed: "Membership management",
    introVideo: {
      title: "MMS — Complete Gym & Wellness Club Management Walkthrough",
      subtitle:
        "See how multi-branch member records, instant QR/RFID turnstile gates, pro-shop receipt billing, automatic WhatsApp expiry reminders, and the member self-service portal work together.",
      duration: "1:30 walkthrough",
      posterSrc: "/projects/membership-management/intro-poster.jpeg",
      videoSrc: "/projects/membership-management/intro.mp4",
    },
    gallery: [
      {
        tag: "Connected Club Operations",
        title: "Front Desk, Turnstile Gates, Pro-Shop & Member Portal — All Synced",
        caption:
          "Manage multiple branches from one owner screen while front-desk check-ins, QR/RFID gates, and thermal receipt printers keep running smoothly even if branch Wi-Fi drops.",
        src: "/projects/membership-management/system-flow.jpeg",
      },
      {
        tag: "Access Control & Member Experience",
        title: "Instant QR/RFID Gate Entry, Live Floor Count & Member Self-Service",
        caption:
          "Verify passes in under a second with anti-passback protection, see live floor occupancy, manage HIIT/CrossFit/Yoga bookings, and give members their own digital QR pass and VIP multi-branch roaming.",
        src: "/projects/membership-management/kiosk-and-portal.jpeg",
      },
      {
        tag: "Pro-Shop Billing & Member Retention",
        title: "Fast Supplement POS, Tax Invoices, Trainer Commissions & WhatsApp Alerts",
        caption:
          "Sell supplements, gear, and personal training with instant receipts and stock deduction, send automatic 24h/48h WhatsApp renewal reminders, and keep complete owner audit logs.",
        src: "/projects/membership-management/finance-and-pos.jpeg",
      },
    ],
    stats: [
      { label: "Control", value: "Multi-Branch Ready" },
      { label: "Reliability", value: "Works Offline at Desk" },
      { label: "Gate & POS", value: "QR/RFID + Receipts" },
      { label: "After launch", value: "Dedicated Support" },
    ],
    problem: {
      heading: "Unpaid walk-ins, forgotten renewals, and front desks that freeze when Wi-Fi drops",
      points: [
        "Gyms lose serious revenue every month when expired members slip past the front desk or staff forget to follow up on upcoming renewals over WhatsApp.",
        "When branch internet goes down during evening rush hour, ordinary cloud gym tools stop check-ins, lock up turnstile gates, and halt counter sales.",
        "Owners waste hours piecing together separate spreadsheets for active members, supplement stock, trainer commissions, and tax invoices across branches.",
      ],
    },
    solution: {
      heading: "One easy-to-run club system from turnstile gate to owner profit reports",
      points: [
        "Brings member records, flexible plans, freeze/unfreeze controls, class schedules, and a self-service member portal together so both staff and members save time daily.",
        "Connects directly to QR/RFID turnstile gates (blocking shared passes automatically) and thermal POS printers — keeping your front desk running smoothly even during internet outages.",
        "Sends automatic 24h/48h WhatsApp and SMS renewal reminders to boost retention, while tracking every rupee of memberships, supplement sales, and trainer commissions.",
      ],
    },
    modules: [
      {
        number: "01",
        tag: "Members & Portal",
        title: "Complete Member Profiles, Flexible Plans & Digital QR Pass",
        summary:
          "Track every member's status, medical notes, family links, ID waivers, and freeze history — while members view their digital QR pass, remaining days, invoices, and class bookings from their phone.",
        bullets: [
          "Monthly, punch-card, trial, and unlimited plans with promo codes and auto-renewal tracking",
          "Member self-service portal shows digital QR pass, attendance history, receipts, and class bookings",
          "VIP multi-branch roaming plus instant Expiring Soon lists so renewals never slip through the cracks",
        ],
        metricLabel: "Retention",
        metricValue: "CRM + Member Pass",
        tone: "navy",
      },
      {
        number: "02",
        tag: "Gates & Classes",
        title: "QR/RFID Turnstile Control, Live Occupancy & Group Classes",
        summary:
          "Dedicated gate check-in screen verifies passes instantly, blocks card sharing with anti-passback rules, displays live floor occupancy, and manages group class capacities.",
        bullets: [
          "Instant QR/RFID gate unlock with anti-passback protection and clear audio chimes",
          "Group class calendar (HIIT, CrossFit, Yoga, Powerlifting) with trainer assignments and seat limits",
          "Offline-ready front desk desktop app keeps gates and check-ins running even if Wi-Fi cuts out",
        ],
        metricLabel: "Gate control",
        metricValue: "QR/RFID · Offline",
        tone: "paper",
      },
      {
        number: "03",
        tag: "Pro-Shop & Billing",
        title: "Fast Supplement POS, Stock Control, Invoices & Commissions",
        summary:
          "Sell supplements, apparel, day passes, and personal training right at the front desk with instant thermal receipts, automatic stock deduction, tax invoices, and staff commission tracking.",
        bullets: [
          "Fast checkout with discounts, tax breakdown, and instant 80mm thermal receipt printing",
          "Automatic stock alerts, supplier orders, and full inventory history so supplement stock stays accurate",
          "Tax-ready invoices, credit notes, payment verification, and clear trainer/staff commission reports",
        ],
        metricLabel: "Revenue",
        metricValue: "POS + Billing",
        tone: "mint",
      },
      {
        number: "04",
        tag: "Alerts & Support",
        title: "Automatic WhatsApp Renewals, Help Desk & Dedicated Care",
        summary:
          "Keep members renewing on time with automated WhatsApp/SMS reminders, handle member questions and staff tasks in one place, and count on responsive ongoing support whenever you need help.",
        bullets: [
          "Automated 24h/48h expiry reminders, welcome greetings, and broadcast campaigns over WhatsApp, SMS & Email",
          "Built-in member Help Desk, FAQ answers, daily staff checklists, and full owner audit trails",
          "Hands-on front-desk training, hardware setup help, and priority ongoing support after launch",
        ],
        metricLabel: "Peace of mind",
        metricValue: "18 Tools + Support",
        tone: "warm",
      },
    ],
    highlights: [
      {
        title: "Stops revenue leakage from day one",
        detail: "Automated turnstile checks, anti-passback protection, and 24h/48h WhatsApp renewal reminders pay for the system quickly.",
      },
      {
        title: "Never freezes during evening rush hour",
        detail: "Front-desk check-ins, QR/RFID turnstiles, and thermal POS receipt printers keep working even when branch internet goes down.",
      },
      {
        title: "Hands-on setup, staff training & dedicated support",
        detail: "We help connect your gates and printers, train your front desk, and provide direct ongoing support as you open new branches.",
      },
    ],
    faqs: [
      {
        question: "Can we manage multiple gym branches and allow VIP members to visit any branch?",
        answer:
          "Yes. You control every branch from one owner dashboard with clear branch-by-branch reports, while eligible VIP members can scan into any location seamlessly.",
      },
      {
        question: "What happens to turnstile gates and front-desk billing if Wi-Fi drops?",
        answer:
          "Your front-desk desktop app continues checking members in, unlocking QR/RFID gates, and printing pro-shop receipts offline — then syncs everything automatically once Wi-Fi returns.",
      },
      {
        question: "Do you help set up the turnstile hardware and support our staff after launch?",
        answer:
          "Yes. Support is our top priority — we guide hardware setup, train your front-desk staff and managers, and stay directly reachable for ongoing help and future upgrades.",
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
        title: "Zero missed hearings across every district",
        detail: "Visual monthly & daily calendars, printable cause lists, and full case diaries keep every advocate prepared before court opens.",
      },
      {
        title: "Instant client updates with 15 WhatsApp templates",
        detail: "Stop typing repetitive messages — notify clients of new dates, adjournments, or orders in seconds straight from the case file.",
      },
      {
        title: "Direct staff onboarding & dedicated ongoing support",
        detail: "We set up your courts, districts, and clerk accounts, train your team, and provide fast ongoing support as your firm grows.",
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
          "Yes. The portal works cleanly on phones so advocates can check today's cause list, past orders, and send WhatsApp client updates right from court.",
      },
      {
        question: "Do you train our clerks and provide ongoing support after setup?",
        answer:
          "Yes. We help import active cases, train your clerks and associates, and provide direct ongoing support whenever your firm needs new reports or workflow additions.",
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
    metaTitle: "Multi-Server Monitoring, Zero-Downtime Updates & Backup Control | Falah Tech",
    kicker: "Business uptime & server control",
    category: "Developer tool",
    shortDescription:
      "Monitor all your business servers from Windows or Android in one place — prevent downtime, deploy updates safely without cutting off users, automate database backups, and keep credentials locked with biometric security.",
    heroSummary:
      "One fast Windows and Android control app to keep all your company servers healthy, backed up, and online 24/7 — monitor live server load, restart stalled apps in one tap, publish updates with zero customer downtime, and respond to alerts right from your phone.",
    tags: ["Prevent Downtime", "Windows & Android", "Automated Backups", "Biometric Security"],
    inquiryNeed: "Product engineering support",
    introVideo: {
      title: "Server Command Center — Complete Multi-Server Control Film",
      subtitle:
        "See how live server health monitoring, one-click safe updates, remote file control, automated database backups, and biometric credential locking work on Windows and Android.",
      duration: "1:00 film",
      posterSrc: "/projects/server-command-center/intro-poster.png",
      videoSrc: "/projects/server-command-center/intro.mp4",
    },
    gallery: [
      {
        tag: "Security & Speed",
        title: "Fast Desktop & Mobile Control with Biometric Vault Security",
        caption:
          "Connect securely to your entire server fleet with Windows Hello biometric locking, encrypted credentials, and automatic hiding of sensitive keys across every log.",
        src: "/projects/server-command-center/system-flow.jpeg",
      },
      {
        tag: "Zero-Downtime Updates & Files",
        title: "Publish Updates Safely Without Interrupting Live Customers",
        caption:
          "Run automated staged updates that only switch live once verified, schedule overnight maintenance, and browse or edit remote server files effortlessly.",
        src: "/projects/server-command-center/terminal-and-sftp.jpeg",
      },
      {
        tag: "Backups, Databases & Protection",
        title: "Protected Configs, Automated Backups & Built-In Database Manager",
        caption:
          "Edit environment configs safely with automatic rollback backups, inspect databases visually with Safe Mode, check SSL expiry, and automate scheduled database backups.",
        src: "/projects/server-command-center/security-and-backups.jpeg",
      },
    ],
    stats: [
      { label: "Platforms", value: "Windows & Android" },
      { label: "Updates", value: "Zero Downtime" },
      { label: "Protection", value: "Biometric Vault" },
      { label: "Recovery", value: "1-Click Backups" },
    ],
    problem: {
      heading: "Scattered tools, risky manual updates, and stressful server outages on mobile",
      points: [
        "Teams waste time jumping across 5+ separate apps just to check server health, transfer files, restart stalled services, inspect SSL certificates, and verify backups.",
        "Updating live business apps manually risks breaking active customer sessions and causing costly downtime.",
        "Handling an urgent outage from a phone is painful without a dedicated mobile control interface, while plain logs easily expose sensitive business credentials.",
      ],
    },
    solution: {
      heading: "One calm, secure control center across Windows and Android to keep systems online",
      points: [
        "Brings live health monitoring, instant jump search, one-tap service restarts, live logs, file management, firewall/SSL checks, and automated backups into one fast app.",
        "Runs staged zero-downtime updates that prepare and verify the new version before switching live traffic — plus optional scheduled overnight maintenance.",
        "Locks every server password and key behind biometric/encrypted vault protection and automatically hides secrets from every screen and activity log.",
      ],
    },
    modules: [
      {
        number: "01",
        tag: "Live Fleet View",
        title: "See every server's health, alerts & history in one place",
        summary:
          "Group Production, Staging, and Edge servers cleanly with live uptime, CPU, memory, and disk alerts so you catch issues before customers ever notice.",
        bullets: [
          "Instant alerts when disk space, memory, or CPU crosses safe thresholds",
          "Quick jump search reaches any server, running app, or log folder in a second",
          "Full activity history showing exactly who ran which update or restart",
        ],
        metricLabel: "Visibility",
        metricValue: "24/7 Live Alerts",
        tone: "navy",
      },
      {
        number: "02",
        tag: "Safe Updates",
        title: "Zero-downtime deployments, live logs & scheduled tasks",
        summary:
          "Publish updates safely without kicking users offline, search live server logs in real time, and automate recurring server maintenance cleanly.",
        bullets: [
          "Staged updates build and verify first, then swap seamlessly with zero downtime",
          "One-click service restarts and real-time searchable logs for fast troubleshooting",
          "Schedule overnight rebuilds and recurring server jobs without manual scripts",
        ],
        metricLabel: "Reliability",
        metricValue: "Zero Downtime",
        tone: "paper",
      },
      {
        number: "03",
        tag: "Mobile & Files",
        title: "Desktop + Android emergency control & built-in file manager",
        summary:
          "Fix an urgent issue from your Windows laptop or Android phone with touch-friendly controls, plus browse, upload, download, and edit server files visually.",
        bullets: [
          "Fast native experience on both Windows desktop and Android mobile phones",
          "Touch-friendly emergency controls let you respond to alerts anywhere",
          "Bookmark key folders and update configs with automatic safety backups",
        ],
        metricLabel: "Access",
        metricValue: "Desktop + Mobile",
        tone: "mint",
      },
      {
        number: "04",
        tag: "Vault & Backups",
        title: "Biometric security, SSL monitoring & automated DB backups",
        summary:
          "Protect server credentials with biometric locking, monitor firewall and SSL expiry dates, and schedule automated database backups with one-click recovery.",
        bullets: [
          "Biometric & encrypted vault locking with automatic secret masking across all logs",
          "Monitors firewall rules, SSL certificate expiry, and server security scores",
          "Automated database backups with retention cleanup and instant one-click restore",
        ],
        metricLabel: "Safety",
        metricValue: "Encrypted + Backups",
        tone: "warm",
      },
    ],
    highlights: [
      {
        title: "Stops downtime before customers notice",
        detail: "Live health alerts, safe zero-downtime updates, and automated backups protect your revenue around the clock.",
      },
      {
        title: "Respond from anywhere on Windows or Android",
        detail: "Check server health, view live logs, and restart services right from your phone in seconds.",
      },
      {
        title: "Bank-grade credential safety & dedicated support",
        detail: "Biometric vault protection, automatic secret masking, and direct ongoing support from the Falah Tech team.",
      },
    ],
    faqs: [
      {
        question: "How does it prevent downtime when we publish updates?",
        answer:
          "Updates are prepared and verified in an isolated staging folder first and swapped live atomically — so active customers never hit half-built pages or broken sessions.",
      },
      {
        question: "Are our server passwords and keys safe inside the app?",
        answer:
          "Yes. Every credential is stored in an encrypted biometric-locked vault, and sensitive keys are automatically hidden from terminal logs and activity history.",
      },
      {
        question: "Can our team manage servers from a mobile phone during emergencies?",
        answer:
          "Yes. The Android app gives full live visibility, service restarts, file access, and touch-friendly emergency controls whenever you are away from your desk.",
      },
    ],
  },
  {
    slug: "retail-pos",
    title: "Retail POS",
    metaTitle: "Offline-First Retail POS, Customer Khata & Profit Software | Falah Tech",
    kicker: "Offline-first retail shops",
    category: "Business product",
    shortDescription:
      "Faster than pen and paper — 100% offline Windows & Android shop POS with Roman Urdu search, error-free Customer Khata (Udhaar), Kachi Parchi estimates, thermal receipts, and PIN-locked owner profit with dedicated support.",
    heroSummary:
      "A 100% offline Point of Sale, Customer Khata/Udhaar, Supplier Payable, and Stock system for Windows and Android shops — zero internet needed, zero monthly cloud fees, faster than a register, and backed by dedicated setup and ongoing support.",
    tags: ["100% Offline Billing", "Customer Khata / Udhaar", "Roman Urdu Search", "Zero Monthly Fees"],
    inquiryNeed: "Retail POS",
    introVideo: {
      title: "Al Madina Retail POS — Offline Counter, Khata & Inventory Film",
      subtitle:
        "See how fast keyboard billing, barcode scanning, hardware size/brand catalogs, customer quotations, error-free Khata/Udhaar ledgers, and closing cash reconciliation run 100% offline.",
      duration: "1:00 film",
      posterSrc: "/projects/retail-pos/intro-poster.jpg",
      videoSrc: "/projects/retail-pos/intro.mp4",
    },
    gallery: [
      {
        tag: "Live Counter Screen",
        title: "Real Bilingual Counter Billing — Learned by Staff in Minutes",
        caption:
          "Quick-tap counter items, instant barcode scanning, inline bargaining rate edits, Cash/Udhaar toggle, Hold bill, and one-key Checkout built for busy retail and hardware shops.",
        src: "/projects/retail-pos/live-billing-ui.png",
      },
      {
        tag: "100% Offline Reliability",
        title: "Zero Internet Required & Safe Through Sudden Power Cuts",
        caption:
          "Keep billing, printing receipts, issuing Kachi Parchi quotes, and updating Khata ledgers with zero internet — with automatic crash-safe local saving and portable backups.",
        src: "/projects/retail-pos/system-flow.jpg",
      },
      {
        tag: "Counter & Khata",
        title: "Fast Billing, Thermal Slips & Dispute-Free Customer Khata",
        caption:
          "Search in English, Urdu, or Roman Urdu ('kohni' / 'elbow'), split Cash + Udhaar payments, print 58mm/80mm receipts, and share clear customer balance statements anytime.",
        src: "/projects/retail-pos/billing-and-khata.jpg",
      },
      {
        tag: "Stock & Owner Profit",
        title: "Size/Brand Stock, Dealer Payables & PIN-Locked True Profit",
        caption:
          "Track every size and brand variant, spot dead stock tying up cash, print 80mm End-of-Day Z-Reports, and lock your profit margins behind an Owner PIN.",
        src: "/projects/retail-pos/hisaab-and-inventory.jpg",
      },
    ],
    stats: [
      { label: "Internet", value: "100% Offline Ready" },
      { label: "Platforms", value: "Windows & Android" },
      { label: "Counter speed", value: "Roman Urdu + Keys" },
      { label: "Pricing", value: "Zero Monthly Fees" },
    ],
    problem: {
      heading: "Slow billing queues, Udhaar register disputes, and software that dies when Wi-Fi drops",
      points: [
        "Paper registers slow down rush-hour counters, lose Khata pages, and trigger stressful arguments with regular contractors or customers over old Udhaar balances.",
        "Cloud-only POS software freezes when Wi-Fi or power drops and charges recurring monthly fees forever.",
        "Rigid foreign POS tools fail on real shop floors where customers bargain on prices, ask for Kachi Parchi estimates, return leftover material, and search items in Roman Urdu.",
      ],
    },
    solution: {
      heading: "Faster than pen and paper — works offline, stops Udhaar disputes, protects owner margins",
      points: [
        "Runs 100% locally on Windows laptops and Android phones/tablets so power cuts never lose a bill and carts stay saved automatically.",
        "Fast keyboard billing, English/Urdu/Roman Urdu search, USB & phone camera barcode scanning, inline bargaining, held bills, Kachi Parchi quotes, and instant returns.",
        "Automatically calculates accurate Customer Khata & Supplier Payables, tracks variant stock, prints 80mm closing Z-Reports, and locks owner profits behind a PIN — backed by hands-on training and support.",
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
        tag: "Profit & Support",
        title: "True profit reports, 80mm Z-Report, Owner PIN & dedicated support",
        summary:
          "Know your exact daily and monthly profit, spot slow-moving dead stock tying up cash, lock owner margins behind a PIN, and protect your data with one-click backups and dedicated setup support.",
        bullets: [
          "Aaj Ka Hisaab & printable 80mm End-of-Day Z-Report (sales, cash, Udhaar, recoveries)",
          "Best-sellers, category-wise profit, and dead-stock alerts locked behind an Owner PIN",
          "Automatic local backups, easy portable backup files, and hands-on support whenever you need help",
        ],
        metricLabel: "Owner control",
        metricValue: "PIN + Z-Report",
        tone: "warm",
      },
    ],
    highlights: [
      {
        title: "Zero internet, zero monthly fees",
        detail: "Runs 100% locally on Windows laptops and Android phones/tablets with full power-cut safety.",
      },
      {
        title: "Built for real shop counters",
        detail: "Roman Urdu search, inline bargaining, split Cash/Udhaar, Kachi Parchi quotes, and Urdu/English thermal slips.",
      },
      {
        title: "Owner privacy & dedicated support",
        detail: "Counter staff bill in seconds while cost prices and true profits stay behind your Owner PIN — backed by direct setup & support.",
      },
    ],
    faqs: [
      {
        question: "Does it work without internet or during sudden power cuts?",
        answer:
          "Yes. It runs 100% offline on your shop computer or Android device and saves bills safely in real time — so an internet drop or power cut never loses a bill or corrupts your Khata.",
      },
      {
        question: "Can staff use it without seeing our purchase cost prices and profit?",
        answer:
          "Yes. All cost prices, profit margins, and owner reports stay locked behind your Owner PIN so counter staff can bill, print receipts, and record Khata freely without seeing your margins.",
      },
      {
        question: "Do you help set up our barcode scanner, printer, and train our counter staff?",
        answer:
          "Yes. We help configure your barcode scanner and 58mm/80mm thermal printer, import your starting items, train your staff, and stay directly reachable for ongoing support.",
      },
    ],
  },
];

export function getWorkProject(slug: string): WorkProject | undefined {
  return workProjects.find((project) => project.slug === slug);
}
