export type LandingPageLink = {
  title: string;
  href: string;
  description: string;
};

export type LandingPageCapability = {
  title: string;
  description: string;
};

type LandingPageContent = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  eyebrow: string;
  intro: string;
  overviewHeading: string;
  overview: string;
  capabilities: LandingPageCapability[];
  deliveryHeading: string;
  delivery: string;
  related: LandingPageLink[];
};

export type ServiceVisualKind = "workflow" | "adaptation" | "engineering";

export type ServiceLandingPageEntry = LandingPageContent & {
  kind: "service";
  visualKind: ServiceVisualKind;
};

export type LandingPageEntry = ServiceLandingPageEntry;

export const servicePages: ServiceLandingPageEntry[] = [
  {
    kind: "service",
    visualKind: "workflow",
    slug: "custom-business-systems",
    title: "Custom Business Software",
    metaTitle: "Custom Business Software & ERP Development with Dedicated Support | Falah Tech",
    description:
      "Replace scattered spreadsheets with custom ERP, inventory, billing, and workflow software built around how your business actually operates — backed by dedicated ongoing support.",
    eyebrow: "Business software solutions",
    intro:
      "Off-the-shelf software forces your staff to change how they work. We build practical, easy-to-use business systems tailored around your exact branches, approvals, billing, and profit reports — with hands-on support after launch.",
    overviewHeading: "Built around how your business makes money",
    overview:
      "We start by understanding your daily floor bottlenecks, staff roles, and management reports — then turn them into one reliable system that saves hours every day and eliminates costly mistakes.",
    capabilities: [
      {
        title: "End-to-end ERP & daily workflows",
        description:
          "Connect purchasing, stock, billing, staff attendance, payroll, and accounts so every department stays on the same page automatically.",
      },
      {
        title: "Easy screens for desktop & mobile",
        description:
          "Clean, fast interfaces that cashiers, branch managers, field teams, and owners can learn in minutes — even without internet.",
      },
      {
        title: "Instant profit & owner dashboards",
        description:
          "See today's sales, pending collections, branch stock, and true monthly profit at a glance without waiting weeks for manual reports.",
      },
      {
        title: "Dedicated training & post-launch support",
        description:
          "We train your team, migrate your existing records, and stay directly reachable whenever you need help or new features.",
      },
    ],
    deliveryHeading: "Clear milestones, safe rollout, and long-term support",
    delivery:
      "You see working demos at every stage, go live without interrupting your daily operations, and keep direct access to our support team as your company adds new branches and workflows.",
    related: [
      {
        title: "Ready-to-adapt systems",
        href: "/services/system-adaptation",
        description: "Launch faster by tailoring one of our 8 proven industry systems to your brand.",
      },
      {
        title: "Dedicated support & upgrades",
        href: "/services/product-engineering",
        description: "Priority software maintenance, performance rescues, and ongoing feature expansion.",
      },
      {
        title: "Watch live system demos",
        href: "/work",
        description: "Explore eight proven business systems across retail, gyms, restaurants, banking, and legal.",
      },
    ],
  },
  {
    kind: "service",
    visualKind: "adaptation",
    slug: "system-adaptation",
    title: "Ready-to-Adapt Industry Systems",
    metaTitle: "Tailored Retail, POS, Gym, Restaurant & Legal Software | Falah Tech",
    description:
      "Launch in weeks instead of months by adapting our proven retail ERP, offline POS, restaurant, gym, or legal systems to your exact rules and branding — with full support.",
    eyebrow: "Faster time to launch",
    intro:
      "Why start from zero when we have already solved the hard problems for retail chains, hardware shops, gyms, restaurants, banks, and law firms? We adapt a proven foundation to match your rules, receipts, and brand.",
    overviewHeading: "Proven in real businesses, customized for yours",
    overview:
      "You get the reliability of battle-tested operational software without rigid one-size-fits-all limits. Keep what already works and customize the exact workflows, tax rules, and reports your business needs.",
    capabilities: [
      {
        title: "Proven industry workflows",
        description:
          "Start from working systems built for multi-branch retail, offline counter POS, gyms & clubs, restaurants, banking audits, and law practices.",
      },
      {
        title: "Your rules, receipts & reports",
        description:
          "Customize discount policies, tax invoices, WhatsApp alerts, branch permissions, and management reports to fit your team.",
      },
      {
        title: "Your brand & full ownership",
        description:
          "Delivered under your business identity with no per-seat surprises or locked-in monthly subscriptions.",
      },
      {
        title: "Onboarding & priority support",
        description:
          "Includes smooth data migration, hands-on staff training, and responsive post-launch support so your team is never stuck.",
      },
    ],
    deliveryHeading: "Adapt the software — never force your team to adapt",
    delivery:
      "We walk through a live demo together, mark what matches your business and what needs tailoring, and roll out cleanly in phases with direct support at every step.",
    related: [
      {
        title: "Custom business software",
        href: "/services/custom-business-systems",
        description: "Purpose-built ERP, workflow automation, and reporting shaped from scratch.",
      },
      {
        title: "Dedicated support & upgrades",
        href: "/services/product-engineering",
        description: "Ongoing software care, reliability improvements, and feature growth.",
      },
      {
        title: "Watch live system demos",
        href: "/work",
        description: "See all eight real systems in action with video walkthroughs.",
      },
    ],
  },
  {
    kind: "service",
    visualKind: "engineering",
    slug: "product-engineering",
    title: "Dedicated Support & Upgrades",
    metaTitle: "Dedicated Business Software Support, Maintenance & Upgrades | Falah Tech",
    description:
      "Never get left alone with critical business software. Get priority post-launch support, fast bug resolution, upgrades for existing systems, and direct founder accountability.",
    eyebrow: "Long-term software care",
    intro:
      "In the software industry, support is everything. Whether we built your system or you need a dependable partner to stabilize, speed up, and maintain an existing business platform, we stand behind your operation every day.",
    overviewHeading: "A dependable partner when your business is on the line",
    overview:
      "Software is never truly finished — tax laws update, new branches open, and staff need quick answers during peak hours. You get direct access to a dedicated partner who fixes issues fast and keeps your system improving.",
    capabilities: [
      {
        title: "Priority issue resolution",
        description:
          "Fast, direct help when counters, billing, or reports need immediate attention — no slow ticket queues or call-center handoffs.",
      },
      {
        title: "Fix & modernize existing software",
        description:
          "Rescue slow, unreliable, or half-finished business software and turn it into a dependable daily tool your staff trusts.",
      },
      {
        title: "Continuous feature growth",
        description:
          "Add new branch controls, automated WhatsApp alerts, tax updates, and executive reports smoothly as your company scales.",
      },
      {
        title: "Monitoring, backups & peace of mind",
        description:
          "Automated backups, uptime checks, and security updates so your business data stays safe and available around the clock.",
      },
    ],
    deliveryHeading: "Direct ownership — zero excuses",
    delivery:
      "One accountable partner handles support, improvements, and rollout so nothing gets lost between salespeople and developers.",
    related: [
      {
        title: "Watch live system demos",
        href: "/work",
        description: "Explore eight proven production systems backed by dedicated support.",
      },
      {
        title: "Custom business software",
        href: "/services/custom-business-systems",
        description: "Build a tailored system around your workflows and profit goals.",
      },
      {
        title: "Ready-to-adapt systems",
        href: "/services/system-adaptation",
        description: "Launch faster with proven retail, POS, gym, restaurant, and legal software.",
      },
    ],
  },
];
