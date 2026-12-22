import type { MetadataRoute } from "next";
import { SITE_URL as SITE } from "@/lib/site";

// Required by output: "export" — these are emitted at build time.
export const dynamic = "force-static";

/**
 * Public reference pages are open to search engines and to the major
 * answer-engine crawlers. Private paths are not.
 *
 * A named user-agent group does not inherit the `*` group, so every group
 * below repeats the private-path disallows. Those groups must stay in
 * agreement with the noindex on app/stack-checker/page.tsx.
 *
 * Do not add a nav link, sitemap URL, or llms.txt line for a private path.
 * GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot,
 * Claude-User and Google-Extended are allowed on the public pages on
 * purpose: classic search is not the only way this reference gets cited.
 */
const PRIVATE_PATHS = ["/stack-checker", "/admin"];

const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "ClaudeBot",
  "Claude-User",
  "Google-Extended",
];

export default function robots(): MetadataRoute.Robots {
  const publicReference = {
    allow: "/",
    disallow: PRIVATE_PATHS,
  };

  return {
    rules: [
      { userAgent: "*", ...publicReference },
      { userAgent: AI_CRAWLERS, ...publicReference },
    ],
    sitemap: `${SITE}/sitemap.xml`,
  };
}
