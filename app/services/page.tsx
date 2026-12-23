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

export const metadata: Metadata = {
  title: "Services | Falah Tech",
  description:
    "Explore Falah Tech's delivery models: custom business systems, system adaptation, and hands-on product engineering.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    type: "website",
    url: "/services",
    siteName: "Falah Tech",
    title: "Services | Falah Tech",
    description:
      "Commission a tailored system, adapt an established product concept, or bring in direct engineering support.",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Services | Falah Tech",
    description:
      "Commission a tailored system, adapt an established product concept, or bring in direct engineering support.",
  },
};

export default function ServicesPage() {
  return (
    <>
      <TopBanner />
      <SiteHeader />
      <main id="main">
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
