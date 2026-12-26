import type { Metadata } from "next";
import { BrandKitStudio } from "@/components/brand-kit-page";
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
  title: "Brand Identity Kit & Executive Assets",
  description:
    "Download Falah Tech's official 2027 Brand Identity Kit: LinkedIn cover, WhatsApp Business & Facebook cover, 1024px monogram avatar, SVG logo, colors, and HTML email signature.",
  alternates: {
    canonical: "/brand",
  },
  openGraph: {
    title: `Brand Identity Kit | ${SITE_NAME}`,
    description:
      "Official Falah Tech social covers, monogram avatars, color tokens, and HTML email signature.",
    url: absoluteUrl("/brand"),
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
  },
};

export default function BrandKitPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbJsonLd([
        { name: "Home", pathname: "/" },
        { name: "Brand Kit", pathname: "/brand" },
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
        <BrandKitStudio />
      </main>
      <SiteFooter />
      <Toast />
    </>
  );
}
