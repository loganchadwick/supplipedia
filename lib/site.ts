/**
 * The canonical base URL for this deployment.
 *
 * Order matters. Hard-coding supplipedia.com was wrong while the domain's
 * status is unresolved: it told search engines that every page's real home
 * was an address that may no longer resolve. Canonicals should point at the
 * host actually serving the page until a custom domain is deliberately
 * configured.
 *
 *   1. NEXT_PUBLIC_SITE_URL  — set this once the domain is live and attached.
 *   2. VERCEL_PROJECT_PRODUCTION_URL — Vercel injects this automatically; it
 *      is the project's stable production host, not the per-deployment URL,
 *      so preview builds still canonicalise to production.
 *   3. localhost — development.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/+$/, "");
  }

  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelHost) {
    return `https://${vercelHost.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();

/** True once a real custom domain has been configured. */
export const HAS_CUSTOM_DOMAIN = Boolean(
  process.env.NEXT_PUBLIC_SITE_URL?.trim()
);
