import type { MetadataRoute } from "next";
import { SITE_URL as SITE } from "@/lib/site";

// Required by output: "export" — these are emitted at build time.
export const dynamic = "force-static";

/**
 * The reference pages are open to search engines. The stack checker is not.
 *
 * The distinction is deliberate. Entry pages describe what the evidence says
 * and cite it, which is ordinary published health reference material. The
 * checker takes a person's own list of supplements and medications and tells
 * them what to do about it — that is closer to advice, the consequences of an
 * error are specific to the individual, and no clinician has reviewed the
 * rules behind it.
 *
 * To open the checker up once data/interactions.ts has been reviewed: remove
 * the /stack-checker disallow below, and remove the per-page robots override
 * in app/stack-checker/page.tsx. Those two must always agree.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/stack-checker"],
      },
    ],
    sitemap: `${SITE}/sitemap.xml`,
  };
}
