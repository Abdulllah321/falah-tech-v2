import type { Metadata } from "next";
import type { LandingPageEntry } from "@/data/landing-pages";
import { CORE_KEYWORDS, SITE_NAME, buildSocialMeta } from "@/lib/seo";

export function createLandingMetadata(
  page: LandingPageEntry,
  pathname: string,
): Metadata {
  const cleanTitle = page.metaTitle.replace(/\s*\|\s*Falah Tech$/i, "");

  return {
    title: cleanTitle,
    description: page.description,
    keywords: [page.title, page.eyebrow, ...CORE_KEYWORDS.slice(0, 8)],
    ...buildSocialMeta({
      title: `${cleanTitle} | ${SITE_NAME}`,
      description: page.description,
      pathname,
      imageAlt: `${page.title} — ${SITE_NAME}`,
    }),
  };
}
