import type { MetadataRoute } from "next";
import { SITE_URL as SITE } from "@/lib/site";

/**
 * Currently disallowing everything.
 *
 * The interaction rules in data/interactions.ts have not been reviewed by a
 * pharmacist. The site is live and can be shared with anyone directly; it
 * just should not be picking up search traffic from people who would land on
 * a clinical-looking tool assuming someone qualified had checked it.
 *
 * To publish: swap the rule below for `{ userAgent: "*", allow: "/" }` and
 * set robots.index/follow to true in app/layout.tsx. Those two must agree —
 * a noindex meta tag with an allow here, or the reverse, sends search
 * engines contradictory signals.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", disallow: "/" }],
    sitemap: `${SITE}/sitemap.xml`,
  };
}
