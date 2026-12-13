import type { Metadata } from "next";
import {
  ContactSection,
  SiteFooter,
  SiteHeader,
  Toast,
  TopBanner,
} from "@/components/site-sections";
import { DiscussProjectHero } from "@/components/marketing-page-heroes";

export const metadata: Metadata = {
  title: "Discuss a project | Falah Tech",
  description:
    "Share the workflow, people, and outcome you have in mind. Discuss a practical next step directly with the developer.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    type: "website",
    url: "/contact",
    siteName: "Falah Tech",
    title: "Discuss a project | Falah Tech",
    description:
      "Start with the workflow and discuss a practical next step directly with Falah Tech.",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Discuss a project | Falah Tech",
    description:
      "Start with the workflow and discuss a practical next step directly with Falah Tech.",
  },
};

export default function DiscussProjectPage() {
  return (
    <>
      <TopBanner />
      <SiteHeader />
      <main id="main">
        <DiscussProjectHero />
        <ContactSection />
      </main>
      <SiteFooter />
      <Toast />
    </>
  );
}
