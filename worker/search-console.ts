import type { AnalyticsEnv } from "./log.ts";

/**
 * Copies Google Search Console results into D1 once a day (see "triggers" in
 * wrangler.jsonc). The Worker signs in as a Google service account that can
 * only read this one Search Console property.
 */
export const SEARCH_CONSOLE_CRON = "30 12 * * *"; // Must match wrangler.jsonc.
const SITE = "sc-domain:supplipedia.com";
const API = "https://www.googleapis.com/webmasters/v3/sites";
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const SCOPE = "https://www.googleapis.com/auth/webmasters.readonly";
const PAGE_SIZE = 25_000;
// D1 limits one bound value to 2 MB.
const ROWS_PER_WRITE = 2_000;
const DAY_MS = 86_400_000;

interface ServiceAccount {
  client_email: string;
  private_key: string;
}

interface GoogleRow {
  keys: [day: string, name: string];
  clicks: number;
  impressions: number;
  position: number;
}

type StoredRow = [
  day: string,
  name: string,
  clicks: number,
  impressions: number,
  position: number | null,
];

function base64url(data: string | ArrayBuffer): string {
  const bytes = typeof data === "string" ? new TextEncoder().encode(data) : new Uint8Array(data);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}

async function readJson<T>(response: Response, action: string): Promise<T> {
  if (!response.ok) {
    throw new Error(`${action} returned ${response.status}: ${(await response.text()).slice(0, 500)}`);
  }
  return response.json() as Promise<T>;
}

async function accessToken(account: ServiceAccount, now: Date): Promise<string> {
  const pem = account.private_key.replace(/-----[^-]+-----|\s/g, "");
  const key = await crypto.subtle.importKey(
    "pkcs8",
    Uint8Array.from(atob(pem), (char) => char.charCodeAt(0)),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const issued = Math.floor(now.getTime() / 1000);
  const unsigned = [
    { alg: "RS256", typ: "JWT" },
    { iss: account.client_email, scope: SCOPE, aud: TOKEN_URL, iat: issued, exp: issued + 3600 },
  ]
    .map((part) => base64url(JSON.stringify(part)))
    .join(".");
  const signature = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    key,
    new TextEncoder().encode(unsigned),
  );
  const response = await fetch(TOKEN_URL, {
    method: "POST",
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${unsigned}.${base64url(signature)}`,
    }),
  });
  return (await readJson<{ access_token: string }>(response, "Google sign-in")).access_token;
}

async function fetchRows(
  token: string,
  startDate: string,
  endDate: string,
  dimension: "query" | "page",
): Promise<GoogleRow[]> {
  const found: GoogleRow[] = [];
  for (;;) {
    const response = await fetch(`${API}/${encodeURIComponent(SITE)}/searchAnalytics/query`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        startDate,
        endDate,
        dimensions: ["date", dimension],
        rowLimit: PAGE_SIZE,
        startRow: found.length,
        dataState: "all",
      }),
    });
    const { rows = [] } = await readJson<{ rows?: GoogleRow[] }>(response, "Search Console");
    found.push(...rows);
    if (rows.length < PAGE_SIZE) return found;
  }
}

/**
 * Google lists the www, http and #section versions of a page separately, so
 * their numbers are added up, with position weighted by impressions.
 */
export function mergeRows(rows: GoogleRow[], nameOf = (key: string) => key): StoredRow[] {
  const totals = new Map<string, StoredRow>();
  for (const { keys, clicks, impressions, position } of rows) {
    const [day, name] = [keys[0], nameOf(keys[1])];
    const id = `${day} ${name}`;
    const total = totals.get(id) ?? [day, name, 0, 0, 0];
    totals.set(id, [
      day,
      name,
      total[2] + clicks,
      total[3] + impressions,
      (total[4] ?? 0) + position * impressions,
    ]);
  }
  return [...totals.values()].map(([day, name, clicks, shown, weighted]) => [
    day,
    name,
    clicks,
    shown,
    shown && weighted !== null ? Math.round((weighted / shown) * 100) / 100 : null,
  ]);
}

function writes(
  db: D1Database,
  table: string,
  column: string,
  rows: StoredRow[],
): D1PreparedStatement[] {
  const statements: D1PreparedStatement[] = [];
  for (let at = 0; at < rows.length; at += ROWS_PER_WRITE) {
    statements.push(
      db
        .prepare(
          `INSERT OR REPLACE INTO ${table} (day, ${column}, clicks, impressions, position)
           SELECT value ->> 0, value ->> 1, value ->> 2, value ->> 3, value ->> 4
           FROM json_each(?)`,
        )
        .bind(JSON.stringify(rows.slice(at, at + ROWS_PER_WRITE))),
    );
  }
  return statements;
}

export async function syncSearchConsole(env: AnalyticsEnv, now: Date): Promise<void> {
  if (!env.GSC_SERVICE_ACCOUNT) throw new Error("The GSC_SERVICE_ACCOUNT secret is not set");
  const token = await accessToken(JSON.parse(env.GSC_SERVICE_ACCOUNT) as ServiceAccount, now);

  // Google reports about two days late and revises recent days, so each run
  // replaces a week. After missed runs it goes back to the last stored day.
  const daysAgo = (days: number) =>
    new Date(now.getTime() - days * DAY_MS).toISOString().slice(0, 10);
  const { results } = await env.DB.prepare("SELECT MAX(day) AS day FROM gsc_page_daily").all<{
    day: string | null;
  }>();
  const latest = results[0]?.day ?? "";
  const end = daysAgo(2);
  const start = [daysAgo(29), latest < daysAgo(8) ? latest : daysAgo(8)].sort()[1];

  const queries = mergeRows(await fetchRows(token, start, end, "query"));
  const pages = mergeRows(
    await fetchRows(token, start, end, "page"),
    (url) => new URL(url).pathname,
  );
  const statements = [
    ...writes(env.DB, "gsc_query_daily", "query", queries),
    ...writes(env.DB, "gsc_page_daily", "path", pages),
  ];
  if (statements.length) await env.DB.batch(statements);
  console.log(
    JSON.stringify({
      message: "search_console_synced",
      start,
      end,
      queries: queries.length,
      pages: pages.length,
    }),
  );
}
