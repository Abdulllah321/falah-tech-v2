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
        title: "System adaptation",
        href: "/services/system-adaptation",
        description: "Start from proven operational patterns with custom modules and branding.",
      },
      {
        title: "Product engineering",
        href: "/services/product-engineering",
        description: "Direct technical ownership for architecture, build, and deployment.",
      },
      {
        title: "Selected work",
        href: "/work",
        description: "Explore eight production systems built for operational teams.",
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
        title: "Custom business systems",
        href: "/services/custom-business-systems",
        description: "Purpose-built ERP, workflow automation, dashboards, and integrations.",
      },
      {
        title: "Product engineering",
        href: "/services/product-engineering",
        description: "Hands-on technical ownership for teams building difficult products.",
      },
      {
        title: "Selected work",
        href: "/work",
        description: "Explore eight production systems built for real operating teams.",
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
        href: "/work",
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
