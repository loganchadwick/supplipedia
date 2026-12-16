import type { MetadataRoute } from "next";
import { SUPPLEMENTS } from "@/data/supplements";
import { SITE_URL as SITE } from "@/lib/site";

// Required by output: "export" — these are emitted at build time.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: SITE, priority: 1 },
    { url: `${SITE}/supplements`, priority: 0.8 },
    { url: `${SITE}/how-we-rate`, priority: 0.5 },
    { url: `${SITE}/disclosure`, priority: 0.3 },
  ].map((p) => ({ ...p,  changeFrequency: "weekly" as const }));

  return [
    ...staticPages,
    ...SUPPLEMENTS.map((s) => ({
      url: `${SITE}/supplements/${s.slug}`,
      
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
