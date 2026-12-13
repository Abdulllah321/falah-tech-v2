import type { Metadata } from "next";
import {
  SiteFooter,
  SiteHeader,
  Toast,
  TopBanner,
  WorkSection,
} from "@/components/site-sections";
import { WorkPageHero } from "@/components/marketing-page-heroes";

export const metadata: Metadata = {
  title: "Selected work | Falah Tech",
  description:
    "Explore eight production systems across banking, retail, hospitality, membership operations, legal services, and developer tooling.",
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    type: "website",
    url: "/work",
    siteName: "Falah Tech",
    title: "Selected work | Falah Tech",
    description:
      "Production software for the workflows that keep businesses moving.",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Selected work | Falah Tech",
    description:
      "Production software for the workflows that keep businesses moving.",
  },
};

export default function WorkPage() {
  return (
    <>
      <TopBanner />
      <SiteHeader />
      <main id="main">
        <WorkPageHero />
        <WorkSection />
      </main>
      <SiteFooter />
      <Toast />
    </>
  );
}
