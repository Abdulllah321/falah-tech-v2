import type { Metadata } from "next";
import { CompanyProfileDossier } from "@/components/company-profile";
import {
  SiteFooter,
  SiteHeader,
  Toast,
  TopBanner,
} from "@/components/site-sections";
import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  absoluteUrl,
  buildBreadcrumbJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: "2027 Executive Company Profile & Brochure",
  description:
    "Official Falah Tech executive company profile — 8 proven business systems, offline-first reliability, dedicated ongoing support guarantee, and 1-click PDF download.",
  alternates: {
    canonical: "/profile",
  },
  openGraph: {
    title: `2027 Executive Company Profile | ${SITE_NAME}`,
    description:
      "Explore Falah Tech's 8 proven business software systems, Support Guarantee, and 5-step rollout methodology — viewable online or downloadable as a branded PDF.",
    url: absoluteUrl("/profile"),
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
  },
};

export default function CompanyProfilePage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbJsonLd([
        { name: "Home", pathname: "/" },
        { name: "Company Profile", pathname: "/profile" },
      ]),
    ],
  };

  return (
    <>
      <TopBanner />
      <SiteHeader />
      <main id="main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
        />
        <CompanyProfileDossier />
      </main>
      <SiteFooter />
      <Toast />
    </>
  );
}
