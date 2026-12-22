const VISITOR_COOKIE = "sp_vid";
const VISITOR_MAX_AGE = 60 * 60 * 24 * 365;
const VISITOR_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export interface VisitorAssignment {
  id: string | null;
  isNew: boolean;
}

export function readCookie(request: Request, name: string): string | null {
  const header = request.headers.get("Cookie");
  if (!header) return null;
  for (const part of header.split(";")) {
    const trimmed = part.trim();
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    if (trimmed.slice(0, eq) === name) {
      return decodeURIComponent(trimmed.slice(eq + 1));
    }
  }
  return null;
}

export function existingVisitorId(request: Request): string | null {
  const value = readCookie(request, VISITOR_COOKIE);
  if (!value || !VISITOR_ID.test(value)) return null;
  return value.toLowerCase();
}

export function assignVisitorId(
  request: Request,
  options: { eligible: boolean },
): VisitorAssignment {
  if (!options.eligible) {
    return { id: existingVisitorId(request), isNew: false };
  }
  const existing = existingVisitorId(request);
  if (existing) return { id: existing, isNew: false };
  return { id: crypto.randomUUID(), isNew: true };
}

export function visitorCookieHeader(id: string, secure: boolean): string {
  const parts = [
    `${VISITOR_COOKIE}=${id}`,
    "Path=/",
    `Max-Age=${VISITOR_MAX_AGE}`,
    "HttpOnly",
    "SameSite=Lax",
  ];
  if (secure) parts.push("Secure");
  return parts.join("; ");
}

export function withVisitorCookie(
  response: Response,
  id: string,
  requestUrl: URL,
): Response {
  const headers = new Headers(response.headers);
  headers.append(
    "Set-Cookie",
    visitorCookieHeader(id, requestUrl.protocol === "https:"),
  );
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export function shouldAssignVisitor(
  request: Request,
  response: Response,
  isBot: boolean,
): boolean {
  if (isBot) return false;
  if (request.method !== "GET") return false;
  if (response.status !== 200) return false;
  const contentType = response.headers.get("content-type") || "";
  return contentType.toLowerCase().includes("text/html");
}
