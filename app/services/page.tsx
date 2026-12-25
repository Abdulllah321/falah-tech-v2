import type { Metadata } from "next";
import {
  ContactSection,
  ProcessSection,
  ServicesSection,
  SiteFooter,
  SiteHeader,
  Toast,
  TopBanner,
} from "@/components/site-sections";
import { ServicesPageHero } from "@/components/marketing-page-heroes";
import {
  SITE_NAME,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildSocialMeta,
} from "@/lib/seo";

const pageDescription =
  "Explore Falah Tech's delivery models: custom business systems, proven system adaptation, and founder-led full-stack product engineering from discovery through deployment.";

export const metadata: Metadata = {
  title: "Services & Delivery Models",
  description: pageDescription,
  ...buildSocialMeta({
    title: `Services & Delivery Models | ${SITE_NAME}`,
    description: pageDescription,
    pathname: "/services",
    imageAlt: "Falah Tech — Custom Software Services & Delivery Models",
  }),
};

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    buildBreadcrumbJsonLd([
      { name: "Home", pathname: "/" },
      { name: "Services", pathname: "/services" },
    ]),
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/services#webpage`,
      name: "Services & Delivery Models — Falah Tech",
      description: pageDescription,
      url: `${SITE_URL}/services`,
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <TopBanner />
      <SiteHeader />
      <main id="main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
        />
        <ServicesPageHero />
        <ServicesSection />
        <ProcessSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <Toast />
    </>
  );
}
