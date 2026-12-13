import type { MetadataRoute } from "next";
import { SUPPLEMENTS } from "@/data/supplements";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://supplipedia.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPages = [
    { url: SITE, priority: 1 },
    { url: `${SITE}/stack-checker`, priority: 0.9 },
    { url: `${SITE}/supplements`, priority: 0.8 },
    { url: `${SITE}/how-we-rate`, priority: 0.5 },
    { url: `${SITE}/disclosure`, priority: 0.3 },
  ].map((p) => ({ ...p, lastModified: now, changeFrequency: "weekly" as const }));

  return [
    ...staticPages,
    ...SUPPLEMENTS.map((s) => ({
      url: `${SITE}/supplements/${s.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
