import type { MetadataRoute } from "next";
import { GUIDES } from "@/data/guides";
import { SUPPLEMENTS } from "@/data/supplements";
import { EDITORIAL_DATE } from "@/lib/seo";
import { SITE_URL as SITE } from "@/lib/site";

// Required by output: "export" — these are emitted at build time.
export const dynamic = "force-static";

function reviewedOn(iso: string): Date {
  return new Date(`${iso}T00:00:00.000Z`);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const edited = reviewedOn(EDITORIAL_DATE);

  // The stack checker is intentionally absent. Do not add it.
  const staticPages = [
    { url: SITE, priority: 1, changeFrequency: "weekly" as const },
    { url: `${SITE}/supplements`, priority: 0.8, changeFrequency: "weekly" as const },
    { url: `${SITE}/guides`, priority: 0.8, changeFrequency: "weekly" as const },
    { url: `${SITE}/how-we-rate`, priority: 0.4, changeFrequency: "yearly" as const },
    { url: `${SITE}/disclosure`, priority: 0.3, changeFrequency: "yearly" as const },
  ].map((p) => ({ ...p, lastModified: edited }));

  return [
    ...staticPages,
    ...GUIDES.map((g) => ({
      url: `${SITE}/guides/${g.slug}`,
      lastModified: reviewedOn(g.reviewed),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...SUPPLEMENTS.map((s) => ({
      url: `${SITE}/supplements/${s.slug}`,
      lastModified: reviewedOn(s.reviewed ?? EDITORIAL_DATE),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
