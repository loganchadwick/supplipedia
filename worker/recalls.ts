import type { AnalyticsEnv } from "./log.ts";
import { renderRecalls } from "./recalls-page.ts";

/**
 * Copies supplement recalls and warnings from the FDA once a day (see
 * "triggers" in wrangler.jsonc) and saves the finished list in Workers KV.
 * It is not in D1 because the page would then go blank whenever the account
 * uses up D1's free daily reads.
 *
 * Three public FDA sources, because none of them has everything:
 * - announcements: recall notices that companies publish on fda.gov
 * - reports: the FDA's weekly recall records, which add the recall class and
 *   recalls that had no public announcement
 * - warnings: products the FDA tested or warned about, usually for hidden drugs
 */

/** Must match the second time in wrangler.jsonc. */
export const RECALLS_CRON = "45 12 * * *";
const FDA = "https://www.fda.gov";
const ANNOUNCEMENTS_URL = `${FDA}/datatables-json/recalls-market-withdrawals.json`;
const WARNINGS_URL = `${FDA}/consumers/health-fraud-scams/health-fraud-product-database`;
const REPORTS_URL = "https://api.fda.gov/food/enforcement.json";
const RECALL_RECORD_URL = "https://www.accessdata.fda.gov/scripts/ires/?Event=";
/** The FDA's table and its own notice disagree here. The notice has the lab result. */
const CORRECTED_REASONS: Record<string, string> = {
  [`${FDA}/drugs/medication-health-fraud-notifications/ilum-male-sexual-enhancement-chocolate-may-be-harmful-due-hidden-drug-ingredient`]:
    "Undeclared tadalafil",
};
const DAY_MS = 86_400_000;
// The FDA adds products a few weeks late, slightly out of order.
const LATE_ENTRY_DAYS = 45;

export type AlertSource = "announcements" | "reports" | "warnings";

export interface FdaAlert {
  source: AlertSource;
  id: string;
  day: string;
  kind: "recall" | "warning";
  title: string;
  detail: string;
  firm: string;
  reason: string;
  recall_class: string;
  url: string;
}

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  ndash: "–",
  mdash: "—",
  lsquo: "‘",
  rsquo: "’",
  ldquo: "“",
  rdquo: "”",
  reg: "®",
  trade: "™",
};

function isoDaysBefore(day: string | Date, days: number): string {
  return new Date(new Date(day).getTime() - days * DAY_MS).toISOString().slice(0, 10);
}

/** Turns a piece of FDA HTML into plain text. */
export function plainText(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&(?:#(\d+)|#x([\da-f]+)|([a-z]+));/gi, (whole, dec, hex, name) => {
      if (name) return ENTITIES[name.toLowerCase()] ?? whole;
      const code = dec ? Number(dec) : parseInt(hex, 16);
      return code <= 0x10ffff ? String.fromCodePoint(code) : whole;
    })
    .replace(/\s+/g, " ")
    .trim();
}

/** Links only ever go to the FDA. Drops tracking parameters. */
function fdaUrl(href: string): string | null {
  try {
    const url = new URL(plainText(href), FDA);
    if (!/(?:^|\.)fda\.gov$/.test(url.hostname)) return null;
    return `https://${url.hostname}${url.pathname}`;
  } catch {
    return null;
  }
}

/** 20261224 or 12/24/2026 to 2026-12-24. */
function isoDay(value: string): string {
  const compact = value.match(/^(\d{4})(\d\d)(\d\d)$/);
  if (compact) return compact.slice(1).join("-");
  const us = value.match(/^(\d\d)\/(\d\d)\/(\d{4})$/);
  return us ? `${us[3]}-${us[1]}-${us[2]}` : "";
}

interface Announcement {
  path: string;
  field_change_date_2: string;
  field_brand_name: string;
  field_product_description: string;
  field_recall_reason_description: string;
  field_recall_reason: string;
  field_company_name: string;
  field_regulated_product_field: string;
}

export function parseAnnouncements(rows: Announcement[], since: string): FdaAlert[] {
  const alerts: FdaAlert[] = [];
  for (const row of rows) {
    const day = isoDay(row.field_change_date_2);
    const url = fdaUrl(row.path);
    if (!url || day < since) continue;
    const types = plainText(row.field_regulated_product_field);
    const detail = plainText(row.field_product_description);
    const isSupplement =
      types.includes("Dietary Supplements") ||
      (/supplement/i.test(detail) && !types.includes("Animal"));
    if (!isSupplement) continue;
    const firm = plainText(row.field_company_name);
    alerts.push({
      source: "announcements",
      id: url,
      day,
      kind: "recall",
      title: plainText(row.field_brand_name) || firm || detail,
      detail,
      firm,
      reason:
        plainText(row.field_recall_reason_description) || plainText(row.field_recall_reason),
      recall_class: "",
      url,
    });
  }
  return alerts;
}

interface Report {
  event_id: string;
  report_date: string;
  classification: string;
  recalling_firm: string;
  product_description: string;
  reason_for_recall: string;
}

/** One recall event can cover many products, and the FDA lists each one. */
export function parseReports(rows: Report[], since: string): FdaAlert[] {
  const events = new Map<string, FdaAlert>();
  for (const row of rows) {
    const day = isoDay(row.report_date);
    if (!/^\d+$/.test(row.event_id) || day < since) continue;
    const id = `${row.event_id} ${row.classification} ${row.reason_for_recall}`;
    const product = plainText(row.product_description);
    const event = events.get(id);
    if (event) {
      event.detail += `\n${product}`;
      continue;
    }
    events.set(id, {
      source: "reports",
      id,
      day,
      kind: "recall",
      title: plainText(row.recalling_firm),
      detail: product,
      firm: plainText(row.recalling_firm),
      reason: plainText(row.reason_for_recall),
      recall_class: /^Class I{1,3}$/.test(row.classification) ? row.classification : "",
      url: `${RECALL_RECORD_URL}${row.event_id}`,
    });
  }
  return [...events.values()];
}

/** The FDA's table of fraudulent products. It also lists cosmetics. */
export function parseWarnings(html: string, since: string): FdaAlert[] {
  const alerts = new Map<string, FdaAlert>();
  for (const [row] of html.matchAll(/<tr\b[\s\S]*?<\/tr>/g)) {
    const cells = [...row.matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/g)].map((cell) => cell[1]);
    if (cells.length < 8) continue;
    const [date, title, firm, , , tableReason, , area] = cells.map(plainText);
    const day = isoDay(date);
    const url = fdaUrl(cells[6].match(/href="([^"]+)"/)?.[1] ?? "");
    const action = plainText(cells[6]);
    const reason = (url && CORRECTED_REASONS[url]) || tableReason;
    if (!url || url === `${FDA}/` || !title || day < since) continue;
    if (/cosmetic/i.test(area) || !/^(?:public notification|alert|recall)/i.test(action)) continue;
    // One notice can name several products. Keep each company with its own.
    const id = [day, url, firm, reason].join(" ");
    const known = alerts.get(id);
    if (known) {
      known.title += `, ${title}`;
      continue;
    }
    alerts.set(id, {
      source: "warnings",
      id,
      day,
      kind: /^recall/i.test(action) ? "recall" : "warning",
      title,
      detail: "",
      // The FDA sometimes puts "n/a", "Various" or a town in this column.
      firm: /^(?:n\/a|various|.+, [A-Z]{2})$/i.test(firm) && !/\b(?:llc|inc)\b/i.test(firm) ? "" : firm,
      reason,
      recall_class: "",
      url,
    });
  }
  return [...alerts.values()];
}

async function get(url: string): Promise<Response> {
  const response = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; Supplipedia; +https://www.supplipedia.com)" },
  });
  if (!response.ok) throw new Error(`${new URL(url).hostname} returned ${response.status}`);
  return response;
}

/**
 * The warnings page lists every product since 2007, newest first, in 1.4 MB.
 * Reads only as far as the entries we need.
 */
async function readSince(response: Response, since: string): Promise<string> {
  const stop = isoDaysBefore(since, LATE_ENTRY_DAYS).replaceAll("-", "");
  const reader = response.body!.getReader();
  const decoder = new TextDecoder();
  let text = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return text + decoder.decode();
    const chunk = decoder.decode(value, { stream: true });
    text += chunk;
    const oldest = [...chunk.matchAll(/data-order="(\d{8})"/g)].at(-1)?.[1];
    if (oldest && oldest < stop) {
      await reader.cancel();
      return text;
    }
  }
}

const LOADERS: Record<AlertSource, (since: string, today: string) => Promise<FdaAlert[]>> = {
  async announcements(since) {
    return parseAnnouncements(await (await get(ANNOUNCEMENTS_URL)).json(), since);
  },
  async reports(since, today) {
    const url = new URL(REPORTS_URL);
    const dates = `[${since} TO ${today}]`.replaceAll("-", "");
    url.searchParams.set(
      "search",
      `(product_description:supplement OR product_description:supplements OR product_description:capsules) AND report_date:${dates}`,
    );
    url.searchParams.set("limit", "1000");
    const { results } = await (await get(url.toString())).json<{ results: Report[] }>();
    return parseReports(results, since);
  },
  async warnings(since) {
    return parseWarnings(await readSince(await get(WARNINGS_URL), since), since);
  },
};

/** What KV holds: each source's entries, and the list readers see. */
interface StoredSource {
  /** When this source last answered. */
  checked: string;
  alerts: FdaAlert[];
}

export interface StoredList {
  checked: string;
  html: string;
}

export const LIST_KEY = "list";

export async function syncRecalls(env: AnalyticsEnv, now: Date): Promise<void> {
  const since = isoDaysBefore(now, 365);
  const today = now.toISOString().slice(0, 10);
  const failures: string[] = [];
  const sources: StoredSource[] = [];

  for (const [source, load] of Object.entries(LOADERS)) {
    try {
      const alerts = await load(since, today);
      // A year with no entries means the FDA changed its page, so keep the old list.
      if (!alerts.length) throw new Error("no entries found");
      const current = { checked: today, alerts };
      sources.push(current);
      await env.RECALLS.put(source, JSON.stringify(current));
    } catch (error) {
      failures.push(`${source}: ${error instanceof Error ? error.message : String(error)}`);
      const previous = await env.RECALLS.get<StoredSource>(source, "json");
      if (previous) sources.push(previous);
    }
  }

  const alerts = sources.flatMap((source) => source.alerts).filter((alert) => alert.day >= since);
  // Before the first full run, do not publish a list with a source missing.
  if (sources.length === Object.keys(LOADERS).length) {
    // The oldest source sets the date shown on the page.
    const checked = sources.map((source) => source.checked).sort()[0];
    const list: StoredList = { checked, html: renderRecalls(alerts, checked) };
    await env.RECALLS.put(LIST_KEY, JSON.stringify(list));
  }
  console.log(JSON.stringify({ message: "fda_alerts_synced", entries: alerts.length }));
  if (failures.length) throw new Error(`FDA update failed for ${failures.join("; ")}`);
}
