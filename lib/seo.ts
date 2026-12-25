import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.falah-tech.com"
).replace(/\/$/, "");

export const SITE_NAME = "Falah Tech";
export const SITE_TAGLINE = "Custom Software Studio & Enterprise Business Systems";
export const SITE_TITLE = `${SITE_NAME} | ${SITE_TAGLINE}`;
export const SITE_DESCRIPTION =
  "Founder-led custom software studio building production ERP systems, multi-branch POS & KDS platforms, banking compliance portals, offline-first gym operating systems, legal case portals, and Linux infrastructure tools.";

export const SITE_EMAIL = "hello@falah-tech.com";
export const DEFAULT_OG_IMAGE = "/brand/og-cover.png";
export const BRAND_LOGO_PATH = "/brand/falah-tech-logo.png";

export const CORE_KEYWORDS: string[] = [
  "Falah Tech",
  "custom software development",
  "enterprise business systems",
  "custom ERP development",
  "multi-branch POS software",
  "restaurant POS and KDS",
  "gym membership management system",
  "Islamic banking Shariah compliance software",
  "legal case management software",
  "Linux server command center",
  "multi-database REST API engine",
  "offline-first Tauri desktop software",
  "founder-led software studio",
  "Next.js enterprise web applications",
  "NestJS PostgreSQL architecture",
];

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${clean}`;
}

export function buildSocialMeta({
  title,
  description,
  pathname,
  image = DEFAULT_OG_IMAGE,
  imageAlt = `${SITE_NAME} — ${SITE_TAGLINE}`,
  type = "website",
}: {
  title: string;
  description: string;
  pathname: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
}): Pick<Metadata, "alternates" | "openGraph" | "twitter"> {
  const ogImageUrl = image.startsWith("/") ? image : `/${image}`;
  return {
    alternates: {
      canonical: pathname,
    },
    openGraph: {
      type,
      url: pathname,
      siteName: SITE_NAME,
      title,
      description,
      locale: "en_US",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

export function buildRootJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        email: SITE_EMAIL,
        description: SITE_DESCRIPTION,
        logo: {
          "@type": "ImageObject",
          "@id": `${SITE_URL}/#logo`,
          url: absoluteUrl(BRAND_LOGO_PATH),
          contentUrl: absoluteUrl(BRAND_LOGO_PATH),
          width: 512,
          height: 512,
          caption: SITE_NAME,
        },
        image: { "@id": `${SITE_URL}/#logo` },
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            email: SITE_EMAIL,
            url: `${SITE_URL}/contact`,
            availableLanguage: ["English"],
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-US",
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#service`,
        name: SITE_NAME,
        url: SITE_URL,
        email: SITE_EMAIL,
        image: absoluteUrl(DEFAULT_OG_IMAGE),
        logo: absoluteUrl(BRAND_LOGO_PATH),
        description: SITE_DESCRIPTION,
        areaServed: "Worldwide",
        priceRange: "$$$",
        provider: { "@id": `${SITE_URL}/#organization` },
        serviceType: [
          "Custom Software Development",
          "Enterprise ERP Systems",
          "Multi-Branch Retail & Restaurant POS",
          "Membership & Access Control Platforms",
          "Banking Compliance & Audit Portals",
          "Legal Case Management Systems",
          "Infrastructure & Developer Tooling",
          "Workflow Automation & Product Engineering",
        ],
      },
    ],
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; pathname: string }[],
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.pathname),
    })),
  };
}
