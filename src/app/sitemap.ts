import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/profile";
import { caseStudies } from "@/data/work";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    ...caseStudies.map((c) => ({
      url: `${SITE_URL}/work/${c.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
