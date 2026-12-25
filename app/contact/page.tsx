import type { Metadata } from "next";
import {
  ContactSection,
  SiteFooter,
  SiteHeader,
  Toast,
  TopBanner,
} from "@/components/site-sections";
import { DiscussProjectHero } from "@/components/marketing-page-heroes";
import {
  SITE_NAME,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildSocialMeta,
} from "@/lib/seo";

const pageDescription =
  "Share the workflow, people, and operational outcome you need. Discuss a practical software plan directly with Falah Tech without a sales handoff.";

export const metadata: Metadata = {
  title: "Discuss a Project",
  description: pageDescription,
  ...buildSocialMeta({
    title: `Discuss a Project | ${SITE_NAME}`,
    description: pageDescription,
    pathname: "/contact",
    imageAlt: "Discuss a Custom Software Project with Falah Tech",
  }),
};

const contactJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    buildBreadcrumbJsonLd([
      { name: "Home", pathname: "/" },
      { name: "Discuss a Project", pathname: "/contact" },
    ]),
    {
      "@type": "ContactPage",
      "@id": `${SITE_URL}/contact#contactpage`,
      name: "Discuss a Project — Falah Tech",
      description: pageDescription,
      url: `${SITE_URL}/contact`,
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
  ],
};

export default function DiscussProjectPage() {
  return (
    <>
      <TopBanner />
      <SiteHeader />
      <main id="main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
        />
        <DiscussProjectHero />
        <ContactSection />
      </main>
      <SiteFooter />
      <Toast />
    </>
  );
}
