import type { MetadataRoute } from "next";
import { GUIDES } from "@/data/guides";
import { STUDY_DATE, STUDY_PATH } from "@/data/label-study";
import { REVIEWS } from "@/data/reviews";
import { SUPPLEMENTS } from "@/data/supplements";
import { CHECKER_PATH, CHECKER_REVIEWED, EMBED_PAGE_PATH } from "@/lib/checker";
import { EDITORIAL_DATE } from "@/lib/seo";
import { SITE_URL as SITE } from "@/lib/site";

// Required by output: "export" — these are emitted at build time.
export const dynamic = "force-static";

function reviewedOn(iso: string): Date {
  return new Date(`${iso}T00:00:00.000Z`);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const edited = reviewedOn(EDITORIAL_DATE);

  const staticPages = [
    { url: SITE, priority: 1, changeFrequency: "weekly" as const },
    { url: `${SITE}/supplements`, priority: 0.8, changeFrequency: "weekly" as const },
    { url: `${SITE}/guides`, priority: 0.8, changeFrequency: "weekly" as const },
    { url: `${SITE}/how-we-rate`, priority: 0.4, changeFrequency: "yearly" as const },
    { url: `${SITE}/disclosure`, priority: 0.3, changeFrequency: "yearly" as const },
  ].map((p) => ({ ...p, lastModified: edited }));

  const checker = {
    url: `${SITE}${CHECKER_PATH}`,
    lastModified: reviewedOn(CHECKER_REVIEWED),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  };

  const addToYourSite = {
    url: `${SITE}${EMBED_PAGE_PATH}`,
    lastModified: reviewedOn("2026-12-26"),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  };

  return [
    ...staticPages,
    checker,
    addToYourSite,
    // The list changes daily, after the build, so there is no date to give here.
    { url: `${SITE}/supplement-recalls`, changeFrequency: "daily" as const, priority: 0.8 },
    {
      url: `${SITE}${STUDY_PATH}`,
      lastModified: reviewedOn(STUDY_DATE),
      changeFrequency: "yearly" as const,
      priority: 0.8,
    },
    ...GUIDES.map((g) => ({
      url: `${SITE}/guides/${g.slug}`,
      lastModified: reviewedOn(g.reviewed),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${SITE}/reviews`,
      lastModified: reviewedOn(REVIEWS.map((r) => r.reviewed).sort().at(-1)!),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    ...REVIEWS.map((r) => ({
      url: `${SITE}/reviews/${r.slug}`,
      lastModified: reviewedOn(r.reviewed),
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
