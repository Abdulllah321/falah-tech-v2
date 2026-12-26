import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.falah-tech.com"
).replace(/\/$/, "");

export const SITE_NAME = "Falah Tech";
export const SITE_TAGLINE =
  "Custom Business Software, ERP, Offline POS & Dedicated Support";
export const SITE_TITLE = `${SITE_NAME} | ${SITE_TAGLINE}`;
export const SITE_DESCRIPTION =
  "Custom business software built around how your team actually operates — multi-branch retail ERP, offline-first POS, restaurant KDS, gym management, banking compliance, and legal case portals, backed by dedicated ongoing support.";

export const SITE_EMAIL = "hello@falah-tech.com";
export const DEFAULT_OG_IMAGE = "/brand/og-cover.png";
export const BRAND_LOGO_PATH = "/brand/falah-tech-logo.png";

export const CORE_KEYWORDS: string[] = [
  "custom business software development",
  "custom ERP software for retail and wholesale",
  "offline-first POS software for retail",
  "multi-branch inventory and accounting ERP",
  "FBR Tier-1 POS billing software",
  "restaurant POS software with kitchen display system",
  "gym membership management software with turnstile access",
  "legal case management and court calendar software",
  "banking Shariah compliance audit software",
  "business software with dedicated ongoing support",
  "24/7 POS and ERP maintenance and support",
  "customer khata and udhaar POS software",
  "custom workflow automation software",
  "multi-branch retail management system",
  "Falah Tech custom software studio",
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
            contactType: "customer support",
            email: SITE_EMAIL,
            url: `${SITE_URL}/contact`,
            availableLanguage: ["English", "Urdu"],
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
          "Custom Business Software Development",
          "Multi-Branch Retail & Wholesale ERP",
          "Offline-First Retail POS & Khata Systems",
          "Restaurant POS & Kitchen Display Platforms",
          "Gym & Fitness Club Membership Software",
          "Banking Compliance & Field Audit Portals",
          "Legal Case Management & Court Calendars",
          "Dedicated Ongoing Software Support & Maintenance",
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
