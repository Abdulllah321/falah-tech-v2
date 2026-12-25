import type { Metadata } from "next";
import {
  SiteFooter,
  SiteHeader,
  Toast,
  TopBanner,
  WorkSection,
} from "@/components/site-sections";
import { WorkPageHero } from "@/components/marketing-page-heroes";
import { workProjects } from "@/data/work-projects";
import {
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildSocialMeta,
} from "@/lib/seo";

const pageDescription =
  "Explore eight production systems across banking compliance, retail ERP, restaurant POS & KDS, gym & club operations, legal case management, Linux infrastructure, and API tooling.";

export const metadata: Metadata = {
  title: "Selected Work & Production Systems",
  description: pageDescription,
  ...buildSocialMeta({
    title: `Selected Work & Production Systems | ${SITE_NAME}`,
    description: pageDescription,
    pathname: "/work",
    imageAlt: "Falah Tech — Selected Production Software Systems",
  }),
};

const workJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    buildBreadcrumbJsonLd([
      { name: "Home", pathname: "/" },
      { name: "Selected Work", pathname: "/work" },
    ]),
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/work#collection`,
      name: "Selected Work — Falah Tech Production Systems",
      description: pageDescription,
      url: `${SITE_URL}/work`,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: workProjects.length,
        itemListElement: workProjects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.title,
          description: project.shortDescription,
          url: absoluteUrl(`/work/${project.slug}`),
        })),
      },
    },
  ],
};

export default function WorkPage() {
  return (
    <>
      <TopBanner />
      <SiteHeader />
      <main id="main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(workJsonLd) }}
        />
        <WorkPageHero />
        <WorkSection />
      </main>
      <SiteFooter />
      <Toast />
    </>
  );
}
