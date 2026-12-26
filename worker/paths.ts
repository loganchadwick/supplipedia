const CONTENT_PATHS = new Set([
  "/llms.txt",
  "/llms-full.txt",
  "/sitemap.xml",
  "/robots.txt",
]);

const STATIC_EXT =
  /\.(?:js|css|map|png|jpe?g|webp|gif|svg|ico|woff2?|ttf|eot|txt|xml|json|webmanifest)$/i;

export function isApiEventPath(pathname: string): boolean {
  return pathname === "/api/event" || pathname === "/api/event/";
}

export function isAdminPath(pathname: string): boolean {
  return pathname === "/admin" || pathname.startsWith("/admin/");
}

export const CHECKER_PATH = "/supplement-interaction-checker";

/** Pages other sites show in a frame. Their readers are not our visitors. */
export function isEmbedPath(pathname: string): boolean {
  return pathname.startsWith("/embed/");
}

/** The checker used to live here, unlisted. Old shared links still arrive. */
export function isOldCheckerPath(pathname: string): boolean {
  return /^\/stack-checker(?:\.html|\/)?$/.test(pathname);
}

export function isContentPath(pathname: string): boolean {
  return CONTENT_PATHS.has(pathname);
}

export function isStaticAssetPath(pathname: string): boolean {
  if (pathname.startsWith("/_next/")) return true;
  if (isContentPath(pathname)) return false;
  return STATIC_EXT.test(pathname);
}

export function shouldLogPageHit(
  request: Request,
  response: Response,
): boolean {
  // The site's own links send HEAD requests to preload pages nobody has opened.
  if (request.method !== "GET") return false;
  const url = new URL(request.url);
  if (
    isApiEventPath(url.pathname) ||
    isAdminPath(url.pathname) ||
    isStaticAssetPath(url.pathname)
  ) {
    return false;
  }
  if (isContentPath(url.pathname)) return true;
  const contentType = response.headers.get("content-type") || "";
  return contentType.toLowerCase().includes("text/html");
}

export function dailyCountKind(
  evidenceIsBot: boolean,
  pathname: string,
): "crawler_fetch" | "page_hit" {
  if (evidenceIsBot || isContentPath(pathname)) return "crawler_fetch";
  return "page_hit";
}
