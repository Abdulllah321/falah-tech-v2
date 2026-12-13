import type { MetadataRoute } from "next";
import { industryPages, servicePages } from "@/data/landing-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.falah-tech.com",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://www.falah-tech.com/work",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.falah-tech.com/contact",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...servicePages.map(({ slug }) => ({
      url: `https://www.falah-tech.com/services/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...industryPages.map(({ slug }) => ({
      url: `https://www.falah-tech.com/industries/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
