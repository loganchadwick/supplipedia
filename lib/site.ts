/**
 * The canonical base URL for this site.
 *
 * This is deliberately a constant rather than an environment variable.
 * The canonical host is a permanent property of the site, it is public
 * information, and keeping it in code means the value that search engines
 * are told cannot silently drift away from the domain Vercel actually
 * serves — which is exactly what happened when the two were configured in
 * separate places.
 *
 * Why www and not the bare domain: Vercel serves the site on
 * www.supplipedia.com and 308-redirects the apex to it. www resolves via a
 * CNAME that follows Vercel automatically, whereas the apex is pinned to a
 * fixed A record that would need manual updating if Vercel ever changed it.
 *
 * To change the canonical host, change this one line. The deployment picks
 * it up on the next push. NEXT_PUBLIC_SITE_URL is no longer read; if one is
 * still set in the Vercel project it is inert and can be deleted.
 */
export const SITE_URL = "https://www.supplipedia.com";
