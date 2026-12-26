import {
  adminConfigured,
  clearLoginFailures,
  clearSessionCookie,
  clientKey,
  createSessionCookie,
  hasValidSession,
  loginBlocked,
  passwordsMatch,
  recordLoginFailure,
  type AdminEnv,
} from "./admin-auth.ts";
import {
  loadDashboard,
  parseDay,
  parseHumansOnly,
  parseRange,
  parseTab,
  parseTraffic,
} from "./admin-data.ts";
import { parseReportState } from "./admin-state.ts";
import {
  dashboardPage,
  jsonResponse,
  loginPage,
  redirectResponse,
} from "./admin-ui.ts";
import { safeLog, type AnalyticsEnv } from "./log.ts";
import { assignVisitorId, withVisitorCookie } from "./visitor.ts";

const MAX_LOGIN_BODY = 2048;

export function isAdminPath(pathname: string): boolean {
  return pathname === "/admin" || pathname.startsWith("/admin/");
}

function isSecure(request: Request): boolean {
  return new URL(request.url).protocol === "https:";
}

async function readPassword(request: Request): Promise<string | null> {
  const lengthHeader = request.headers.get("Content-Length");
  if (lengthHeader && Number(lengthHeader) > MAX_LOGIN_BODY) return null;
  const contentType = request.headers.get("Content-Type") || "";
  const raw = await request.text();
  if (raw.length > MAX_LOGIN_BODY) return null;
  if (contentType.includes("application/json")) {
    try {
      const parsed: unknown = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return null;
      }
      const password = (parsed as { password?: unknown }).password;
      return typeof password === "string" ? password : null;
    } catch {
      return null;
    }
  }
  const params = new URLSearchParams(raw);
  return params.get("password");
}

export async function handleAdmin(
  request: Request,
  env: AnalyticsEnv & AdminEnv,
): Promise<Response> {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, "") || "/";
  const configured = adminConfigured(env);
  const signedIn = configured ? await hasValidSession(request, env) : false;

  if (path === "/admin/login") {
    if (request.method !== "POST") {
      return redirectResponse("/admin");
    }
    if (!configured || !env.ADMIN_PASSWORD) {
      return loginPage({ configured: false });
    }
    const key = clientKey(request);
    if (loginBlocked(key)) {
      return loginPage({
        configured: true,
        error: "Too many tries. Wait a few minutes and try again.",
      });
    }
    const password = await readPassword(request);
    const ok =
      typeof password === "string" &&
      (await passwordsMatch(password, env.ADMIN_PASSWORD));
    if (!ok) {
      recordLoginFailure(key);
      return loginPage({
        configured: true,
        error: "That password did not work.",
      });
    }
    clearLoginFailures(key);
    return redirectResponse("/admin", {
      "Set-Cookie": await createSessionCookie(env.ADMIN_PASSWORD, isSecure(request)),
    });
  }

  if (path === "/admin/logout") {
    if (request.method !== "POST") return redirectResponse("/admin");
    return redirectResponse("/admin", {
      "Set-Cookie": clearSessionCookie(isSecure(request)),
    });
  }

  const traffic = parseTraffic(
    url.searchParams.get("traffic"),
    url.searchParams.get("humans"),
  );
  const startDay = parseDay(url.searchParams.get("from"));
  const endDay = parseDay(url.searchParams.get("to"));
  const query = {
    range: parseRange(url.searchParams.get("range")),
    humansOnly: traffic !== "all" && parseHumansOnly(url.searchParams.get("humans")),
    tab: parseTab(url.searchParams.get("tab")),
    traffic,
    startDay,
    endDay,
  };
  if (traffic === "all") query.humansOnly = false;
  if (startDay && endDay && !url.searchParams.get("range")) {
    query.range = "all";
  }

  if (path === "/admin/api/summary") {
    if (!signedIn) return jsonResponse({ error: "Sign in required" }, 401);
    if (request.method !== "GET") {
      return jsonResponse({ error: "Method not allowed" }, 405);
    }
    const data = await loadDashboard(env.DB, query);
    return jsonResponse(data);
  }

  if (path === "/admin") {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method Not Allowed", { status: 405 });
    }
    if (!signedIn) return loginPage({ configured });
    // Whoever can sign in is the site owner, so remember this browser and leave
    // its visits out of the reports, including the ones already stored.
    const visitor = assignVisitorId(request, { eligible: true });
    await safeLog("owner_browser_save_failed", async () => {
      await env.DB.prepare("INSERT OR IGNORE INTO owner_browsers (visitor_id) VALUES (?)")
        .bind(visitor.id)
        .run();
    });
    const page = await dashboardPage(env.DB, parseReportState(url.searchParams));
    return visitor.isNew && visitor.id ? withVisitorCookie(page, visitor.id, url) : page;
  }

  return new Response("Not Found", {
    status: 404,
    headers: {
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow, noarchive, nosnippet",
    },
  });
}
