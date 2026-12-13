import type { Metadata } from "next";
import type { LandingPageEntry } from "@/data/landing-pages";

export function createLandingMetadata(
  page: LandingPageEntry,
  pathname: string,
): Metadata {
  return {
    title: page.metaTitle,
    description: page.description,
    alternates: {
      canonical: pathname,
    },
    openGraph: {
      type: "website",
      url: pathname,
      siteName: "Falah Tech",
      title: page.metaTitle,
      description: page.description,
      locale: "en_US",
    },
    twitter: {
      card: "summary",
      title: page.metaTitle,
      description: page.description,
    },
  };
}
