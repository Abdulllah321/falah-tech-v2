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

export type IndustryLandingPageEntry = LandingPageContent & {
  kind: "industry";
};

export type LandingPageEntry =
  | ServiceLandingPageEntry
  | IndustryLandingPageEntry;

export const servicePages: ServiceLandingPageEntry[] = [
  {
    kind: "service",
    visualKind: "workflow",
    slug: "custom-business-systems",
    title: "Custom Business Systems",
    metaTitle: "Custom Business Systems & ERP Development | Falah Tech",
    description:
      "Custom ERP and business software built around your workflows, roles, reporting needs, and integrations.",
    eyebrow: "Software services",
    intro:
      "Falah Tech designs operational software around the way your business works, from ERP and workflow automation to web and mobile applications.",
    overviewHeading: "Software shaped around your operation",
    overview:
      "Start with the users, processes, reporting requirements, and systems your team relies on. The scope can bring those needs together in a purpose-built business system.",
    capabilities: [
      {
        title: "ERP and workflow automation",
        description:
          "Map connected business processes into practical workflows for the roles involved.",
      },
      {
        title: "Web and mobile applications",
        description:
          "Build interfaces for the operational tasks people need to complete across devices.",
      },
      {
        title: "Dashboards and integrations",
        description:
          "Connect systems and present the reporting information your operation needs.",
      },
      {
        title: "Business-first discovery",
        description:
          "Define users, bottlenecks, integrations, and success criteria before development.",
      },
    ],
    deliveryHeading: "From discovery through deployment",
    delivery:
      "Work begins by mapping users, workflows, bottlenecks, integrations, and success criteria. Architecture and data models shape the delivery phases, followed by development, testing, deployment, documentation, and support.",
    related: [
      {
        title: "Banking operations",
        href: "/industries/banking",
        description: "Branch activity, interviews, field work, and reporting.",
      },
      {
        title: "Retail systems",
        href: "/industries/retail",
        description: "Retail ERP, inventory, procurement, and POS workflows.",
      },
      {
        title: "Hospitality platforms",
        href: "/industries/hospitality",
        description: "Restaurant and catering operations across locations.",
      },
    ],
  },
  {
    kind: "service",
    visualKind: "adaptation",
    slug: "system-adaptation",
    title: "System Adaptation",
    metaTitle: "Business System Adaptation & Custom Modules | Falah Tech",
    description:
      "Adapt established software concepts with industry-specific workflows, custom modules, and branding.",
    eyebrow: "Software services",
    intro:
      "Start from experience in retail, membership, hospitality, and legal operations, then adapt the system concept to your users and workflows.",
    overviewHeading: "A practical starting point for familiar workflows",
    overview:
      "System adaptation can shorten discovery when the operation shares patterns with an established product concept. The selected workflows, modules, and branding are then tailored to your requirements.",
    capabilities: [
      {
        title: "Industry-specific workflows",
        description:
          "Draw on existing experience across retail, membership, hospitality, and legal operations.",
      },
      {
        title: "Custom modules",
        description:
          "Shape the system around the functions and operational steps your team needs.",
      },
      {
        title: "Custom branding",
        description:
          "Adapt product presentation and interface details to your organization.",
      },
      {
        title: "Focused discovery",
        description:
          "Use proven workflow patterns to make early scoping more direct.",
      },
    ],
    deliveryHeading: "Adapt the concept, not your whole operation",
    delivery:
      "Discovery identifies which workflows fit an existing concept and where custom modules are needed. The resulting scope covers the system structure, interface, integrations, and phased implementation.",
    related: [
      {
        title: "Membership management",
        href: "/industries/membership",
        description: "Member lifecycle, payments, access, and reminders.",
      },
      {
        title: "Legal operations",
        href: "/industries/legal",
        description: "Case tracking, court calendars, and cause lists.",
      },
      {
        title: "Hospitality platforms",
        href: "/industries/hospitality",
        description: "Restaurant and catering workflows for teams.",
      },
    ],
  },
  {
    kind: "service",
    visualKind: "engineering",
    slug: "product-engineering",
    title: "Product Engineering",
    metaTitle: "Product Engineering & Development Support | Falah Tech",
    description:
      "Direct technical ownership for product teams, including architecture, development, improvement, deployment, and support.",
    eyebrow: "Software services",
    intro:
      "Falah Tech provides hands-on technical ownership for founders and teams building difficult products or improving an existing product.",
    overviewHeading: "Engineering support across the product lifecycle",
    overview:
      "Bring in direct engineering support for architecture and development, focused improvement to an existing product, or the work required to deploy and support a system.",
    capabilities: [
      {
        title: "Architecture",
        description:
          "Define the system structure and data models around product requirements.",
      },
      {
        title: "Development",
        description:
          "Build practical milestones with working demonstrations throughout delivery.",
      },
      {
        title: "Existing product improvement",
        description:
          "Improve a product's workflows, integrations, or implementation with focused engineering.",
      },
      {
        title: "Deployment and support",
        description:
          "Test, release, document, and maintain the product as requirements change.",
      },
    ],
    deliveryHeading: "Direct technical responsibility",
    delivery:
      "Technical discovery, architecture, and core development are handled directly by the founder. When additional design, quality assurance, or specialist support is needed, collaborators can join the delivery.",
    related: [
      {
        title: "Selected work",
        href: "/#work",
        description: "Explore systems and tools built for operational teams.",
      },
      {
        title: "Custom business systems",
        href: "/services/custom-business-systems",
        description: "Purpose-built systems for complex operational workflows.",
      },
      {
        title: "System adaptation",
        href: "/services/system-adaptation",
        description: "Adapt product concepts to industry-specific requirements.",
      },
    ],
  },
];

export const industryPages: IndustryLandingPageEntry[] = [
  {
    kind: "industry",
    slug: "banking",
    title: "Banking Operations Software",
    metaTitle: "Banking Operations Software | Falah Tech",
    description:
      "Software for branch visits, staff interviews, client visits, field activities, and reporting across desktop and mobile.",
    eyebrow: "Industry experience",
    intro:
      "Plan branch visits, record staff and client activity, and bring field reporting together in one system built around the teams who use it.",
    overviewHeading: "Make field activity easier to follow",
    overview:
      "Coordinate branch visits, staff interviews, client activity, programmes, and quizzes from assignment through review. Keep activity and reporting accessible across desktop and mobile.",
    capabilities: [
      {
        title: "Branch visits",
        description:
          "Schedule and track branch activity as part of a shared operational workflow.",
      },
      {
        title: "Staff and client activity",
        description:
          "Record staff interviews, client visits, and the follow-up each activity needs.",
      },
      {
        title: "Programmes and leads",
        description:
          "Bring university programmes, staff quizzes, and 360 lead workflows into the same operation.",
      },
      {
        title: "Reporting across devices",
        description:
          "Review activity at scholar level across desktop and mobile layouts.",
      },
    ],
    deliveryHeading: "Connect activity, ownership, and reporting",
    delivery:
      "Start by mapping the teams, branches, activity types, and reporting responsibilities. Then define the workflows and integrations before development, testing, and deployment.",
    related: [
      {
        title: "Custom business systems",
        href: "/services/custom-business-systems",
        description: "Build operational workflows, dashboards, and integrations.",
      },
      {
        title: "Retail systems",
        href: "/industries/retail",
        description: "Connected ERP, procurement, inventory, and POS workflows.",
      },
    ],
  },
  {
    kind: "industry",
    slug: "retail",
    title: "Retail ERP and POS Systems",
    metaTitle: "Retail ERP & POS Systems | Falah Tech",
    description:
      "Retail software spanning HRMS, procurement, inventory, outlet movement, POS, Shopify sync, claims, refunds, and reporting.",
    eyebrow: "Industry experience",
    intro:
      "Falah Tech's retail work covers a full operating journey across HRMS, procurement, inventory, outlet movement, POS, Shopify sync, claims, refunds, and reporting.",
    overviewHeading: "Connect retail operations from stock to sale",
    overview:
      "Retail systems can bring the workflows around people, purchasing, inventory, outlets, sales, and reporting into a connected operating platform.",
    capabilities: [
      {
        title: "HRMS and procurement",
        description:
          "Include employee and purchasing workflows in the wider retail system.",
      },
      {
        title: "Inventory and outlets",
        description:
          "Track stock received, inventory movement, and outlet-level operations.",
      },
      {
        title: "POS and Shopify sync",
        description:
          "Connect point-of-sale workflows with online sales channels where required.",
      },
      {
        title: "Claims and reporting",
        description:
          "Support claims, refunds, sales visibility, and profit reporting.",
      },
    ],
    deliveryHeading: "Choose the right level of retail system",
    delivery:
      "The scope can cover a complete ERP journey or focused POS needs such as sales, purchasing, stock alerts, and receipts. Discovery establishes which workflows and integrations are required.",
    related: [
      {
        title: "Custom business systems",
        href: "/services/custom-business-systems",
        description: "Purpose-built ERP, workflow automation, and integrations.",
      },
      {
        title: "Banking operations",
        href: "/industries/banking",
        description: "Field activities, branch visits, and operational reporting.",
      },
    ],
  },
  {
    kind: "industry",
    slug: "hospitality",
    title: "Restaurant and Hospitality Software",
    metaTitle: "Restaurant & Hospitality Software | Falah Tech",
    description:
      "Restaurant and catering platforms for POS, orders, tables, kitchen workflows, menu availability, loyalty, and multiple branches.",
    eyebrow: "Industry experience",
    intro:
      "Falah Tech's restaurant and catering platform work brings POS, orders, tables, kitchen pass, menu control, sold-out status, loyalty, and multi-branch workflows together.",
    overviewHeading: "Connect front-of-house and kitchen workflows",
    overview:
      "A hospitality platform can coordinate the daily work around ordering, table service, kitchen operations, menu availability, and catering across locations.",
    capabilities: [
      {
        title: "POS, orders, and tables",
        description:
          "Support point-of-sale workflows alongside order and table management.",
      },
      {
        title: "Kitchen operations",
        description:
          "Bring kitchen pass and preparation workflows into the operating system.",
      },
      {
        title: "Menu availability",
        description:
          "Manage menus and communicate when an item is no longer available.",
      },
      {
        title: "Catering and branches",
        description:
          "Include catering, loyalty, and multi-branch operation requirements.",
      },
    ],
    deliveryHeading: "Fit the system to service workflows",
    delivery:
      "Discovery maps how orders move from the counter to the kitchen, how menus change, and which branches or catering workflows are involved. The system scope follows those operational requirements.",
    related: [
      {
        title: "System adaptation",
        href: "/services/system-adaptation",
        description: "Adapt product concepts to hospitality workflows.",
      },
      {
        title: "Retail systems",
        href: "/industries/retail",
        description: "ERP and POS workflows for retail operations.",
      },
    ],
  },
  {
    kind: "industry",
    slug: "legal",
    title: "Legal Case Management Software",
    metaTitle: "Legal Case Management Software | Falah Tech",
    description:
      "Legal operations software for court calendars, hearings, cause lists, districts, case tracking, and law-firm workflows.",
    eyebrow: "Industry experience",
    intro:
      "Falah Tech's legal operations work includes a court hearings and cause-list portal for law firms to track cases, hearings, districts, and court dates.",
    overviewHeading: "Keep case and hearing details connected",
    overview:
      "A case-management workflow can bring court dates, hearings, districts, and matter tracking into a shared calendar and portal for a law firm.",
    capabilities: [
      {
        title: "Court calendars",
        description:
          "Review scheduled hearings and court dates across the month.",
      },
      {
        title: "Case tracking",
        description:
          "Organize matters and related activity in a central case workflow.",
      },
      {
        title: "Cause lists and districts",
        description:
          "Work with cause-list information and district-level organization.",
      },
      {
        title: "Users and roles",
        description:
          "Shape access around the people who use the law-firm portal.",
      },
    ],
    deliveryHeading: "Map how the firm handles each matter",
    delivery:
      "Discovery identifies how cases, hearings, districts, users, and court dates are recorded today. The system is then planned around the calendar, tracking, and access workflows required.",
    related: [
      {
        title: "System adaptation",
        href: "/services/system-adaptation",
        description: "Adapt familiar operations into custom modules.",
      },
      {
        title: "Membership management",
        href: "/industries/membership",
        description: "Member records, renewals, reminders, and roles.",
      },
    ],
  },
  {
    kind: "industry",
    slug: "membership",
    title: "Membership Management Software",
    metaTitle: "Membership Management Software | Falah Tech",
    description:
      "Membership software for member lifecycles, payments, access renewals, reminders, branches, roles, and offline-first operation.",
    eyebrow: "Industry experience",
    intro:
      "Falah Tech's membership management work covers member lifecycle, payments, access renewal, reminders, WhatsApp messaging, branches, roles, and offline-first operation.",
    overviewHeading: "Support the full member lifecycle",
    overview:
      "Coordinate member records with payments, access, renewal reminders, branch operations, and role-based workflows in one membership system.",
    capabilities: [
      {
        title: "Member lifecycle and payments",
        description:
          "Manage member information alongside payment and renewal activity.",
      },
      {
        title: "Access and renewals",
        description:
          "Coordinate access changes and membership renewal workflows.",
      },
      {
        title: "Reminders and messaging",
        description:
          "Support reminders and WhatsApp messaging for member communications.",
      },
      {
        title: "Branches and offline-first work",
        description:
          "Account for multiple branches, user roles, and offline-first operation.",
      },
    ],
    deliveryHeading: "Connect members, teams, and access",
    delivery:
      "Discovery maps member records, payment and access processes, reminders, branches, roles, and offline requirements. Those workflows shape the system design and implementation phases.",
    related: [
      {
        title: "System adaptation",
        href: "/services/system-adaptation",
        description: "Adapt established product concepts to membership operations.",
      },
      {
        title: "Legal operations",
        href: "/industries/legal",
        description: "Case calendars, hearings, and law-firm workflows.",
      },
    ],
  },
];
