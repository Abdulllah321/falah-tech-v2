import type { MetadataRoute } from "next";
import { servicePages } from "@/data/landing-pages";
import { workProjects } from "@/data/work-projects";
import { DEFAULT_OG_IMAGE, SITE_URL, absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
      images: [absoluteUrl(DEFAULT_OG_IMAGE)],
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [absoluteUrl(DEFAULT_OG_IMAGE)],
    },
    {
      url: `${SITE_URL}/work`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [absoluteUrl(DEFAULT_OG_IMAGE)],
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${SITE_URL}/profile`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
      images: [absoluteUrl(DEFAULT_OG_IMAGE)],
    },
    {
      url: `${SITE_URL}/brand`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
      images: [
        absoluteUrl("/brand/linkedin-banner.png"),
        absoluteUrl("/brand/whatsapp-facebook-cover.png"),
      ],
    },
    ...servicePages.map(({ slug }) => ({
      url: `${SITE_URL}/services/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
      images: [absoluteUrl(DEFAULT_OG_IMAGE)],
    })),
    ...workProjects.map((project) => {
      const images: string[] = [];
      if (project.introVideo?.posterSrc) {
        images.push(absoluteUrl(project.introVideo.posterSrc));
      }
      if (project.gallery) {
        for (const item of project.gallery) {
          images.push(absoluteUrl(item.src));
        }
      }
      return {
        url: `${SITE_URL}/work/${project.slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.85,
        images: images.length > 0 ? images : [absoluteUrl(DEFAULT_OG_IMAGE)],
      };
    }),
  ];
}
