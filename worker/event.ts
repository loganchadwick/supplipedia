import { logClickEvent, logPageHit, safeLog, type AnalyticsEnv } from "./log.ts";
import { CALCULATOR_RESULTS, CALCULATOR_USE } from "./calculator.ts";
import { existingVisitorId } from "./visitor.ts";

const EVENT_TYPES = new Set([
  "outbound_click",
  "affiliate_click",
  "internal_click",
  "engage",
  "custom",
  "page_view",
  CALCULATOR_USE,
]);

const MAX_BODY_BYTES = 4096;

const ALLOWED_HOSTS = new Set([
  "www.supplipedia.com",
  "supplipedia.com",
  "localhost",
  "127.0.0.1",
]);

export function optedOut(request: Request): boolean {
  return (
    request.headers.get("DNT") === "1" || request.headers.get("Sec-GPC") === "1"
  );
}

export function originAllowed(request: Request): boolean {
  const origin = request.headers.get("Origin");
  if (!origin) return false;
  try {
    const url = new URL(origin);
    const requestHost = new URL(request.url).hostname;
    if (url.hostname === requestHost) return true;
    if (ALLOWED_HOSTS.has(url.hostname)) return true;
    if (url.hostname.endsWith(".workers.dev")) return true;
    return false;
  } catch {
    return false;
  }
}

function asString(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  return trimmed.slice(0, max);
}

export async function handleEvent(
  request: Request,
  env: AnalyticsEnv,
  ctx: ExecutionContext,
): Promise<Response> {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204 });
  }
  if (request.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405 });
  }
  if (!originAllowed(request)) {
    return new Response("Forbidden", { status: 403 });
  }
  if (optedOut(request)) {
    return new Response(null, { status: 204 });
  }

  const lengthHeader = request.headers.get("Content-Length");
  if (lengthHeader && Number(lengthHeader) > MAX_BODY_BYTES) {
    return new Response("Payload Too Large", { status: 413 });
  }

  let raw = "";
  try {
    raw = await request.text();
  } catch {
    return new Response("Bad Request", { status: 400 });
  }
  if (raw.length > MAX_BODY_BYTES) {
    return new Response("Payload Too Large", { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return new Response("Bad Request", { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return new Response("Bad Request", { status: 400 });
  }

  const eventType = asString(body.event_type, 40);
  const path = asString(body.path, 500);
  if (!eventType || !EVENT_TYPES.has(eventType) || !path || !path.startsWith("/")) {
    return new Response("Bad Request", { status: 400 });
  }

  const visitorId = existingVisitorId(request) ?? asString(body.visitor_id, 80);

  // Moving between pages inside the site loads no new document, so the browser
  // reports those page views itself.
  if (eventType === "page_view") {
    const page = path.split(/[?#]/)[0];
    ctx.waitUntil(
      safeLog("page_view_log_failed", () =>
        logPageHit(
          env,
          request,
          new Response(null, { headers: { "Content-Type": "text/html" } }),
          visitorId,
          page,
        ),
      ),
    );
    return new Response(null, { status: 204 });
  }

  // Only the supplement page and one of four fixed answers are stored. Anything
  // else sent along, such as the amount someone typed, is dropped here.
  if (eventType === CALCULATOR_USE) {
    const result = asString(body.label, 20);
    if (!result || !Object.hasOwn(CALCULATOR_RESULTS, result) || !/^\/supplements\/[a-z0-9-]+$/.test(path)) {
      return new Response("Bad Request", { status: 400 });
    }
    ctx.waitUntil(
      safeLog("click_event_log_failed", () =>
        logClickEvent(env, request, {
          eventType,
          path,
          targetUrl: null,
          targetHost: null,
          label: result,
          visitorId,
          visitId: asString(body.visit_id, 80),
        }),
      ),
    );
    return new Response(null, { status: 204 });
  }

  const payload = {
    eventType,
    path,
    targetUrl: asString(body.target_url, 1000),
    targetHost: asString(body.target_host, 255),
    label: asString(body.label, 200),
    // Page views are stored under the cookie's ID, which page scripts cannot
    // read. Using it here lets the dashboard match a click to its visit.
    visitorId,
    visitId: asString(body.visit_id, 80),
  };

  ctx.waitUntil(
    safeLog("click_event_log_failed", () => logClickEvent(env, request, payload)),
  );
  return new Response(null, { status: 204 });
}
