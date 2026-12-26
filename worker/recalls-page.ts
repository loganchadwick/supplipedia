import type { AnalyticsEnv } from "./log.ts";
import { LIST_KEY, type FdaAlert, type StoredList } from "./recalls.ts";

/**
 * Builds the list on /supplement-recalls from the entries worker/recalls.ts
 * found. The page itself is static (app/supplement-recalls/page.tsx) and
 * holds a placeholder, which the Worker replaces so that search engines and
 * readers without JavaScript see the list too.
 */
export const RECALLS_PATH = "/supplement-recalls";
export const RECALLS_API_PATH = "/api/recalls";
const PLACEHOLDER = /<p data-recalls-pending[^>]*>[\s\S]*?<\/p>/;
const MAX_PRODUCTS = 4;
const STALE_MS = 3 * 86_400_000;

const STALE_MARK = "<!--stale-->";
const STALE_NOTE = ` <strong class="font-semibold text-sev-caution">This list may be out of date. Check FDA.gov for anything newer.</strong>`;

/**
 * What the ingredient or problem named by the FDA is. The wording follows the
 * FDA's own notices. An entry only gets a note when the FDA's text names it.
 */
const NOTES: Array<[RegExp, string]> = [
  [/yellow oleander|thevetin|neriifolin/i, "Yellow oleander is a poisonous plant that can cause severe or fatal heart problems. The FDA says to contact your doctor right away if you took this, even if it was not recent."],
  [/dinitrophenol|\bDNP\b/i, "DNP is a toxic chemical that can cause a dangerously high body temperature, cardiac arrest and death."],
  [/sildenafil|tadalafil/i, "Sildenafil and tadalafil are the drugs in Viagra and Cialis. With nitrates, such as nitroglycerin, they can lower blood pressure to dangerous levels."],
  [/dexamethasone/i, "Dexamethasone is a steroid. Stopping it suddenly can cause withdrawal, so the FDA says to talk to your doctor about how to stop safely."],
  [/diclofenac|meloxicam|piroxicam|ketorolac/i, "Diclofenac, meloxicam, piroxicam and ketorolac are anti-inflammatory pain drugs (NSAIDs). They can raise the risk of heart attack, stroke and stomach bleeding."],
  [/tapentadol/i, "Tapentadol is a prescription opioid. It can slow or stop breathing, and it can be addictive."],
  [/mitragynine/i, "Mitragynine and 7-hydroxymitragynine come from kratom. They can be addictive and can slow breathing to a dangerous level."],
  [/sibutramine/i, "Sibutramine is a weight-loss drug that was taken off the market. It can raise blood pressure and heart rate."],
  [/phenolphthalein/i, "Phenolphthalein is not in any drug approved in the U.S. Studies suggest it may raise the risk of cancer."],
  [/fluoxetine/i, "Fluoxetine is a prescription antidepressant."],
  [/flibanserin/i, "Flibanserin is a prescription drug that can cause very low blood pressure and fainting, especially with alcohol."],
  [/yohimbine/i, "High doses of yohimbine can cause severe high blood pressure, an irregular heartbeat, a heart attack and seizures."],
  [/tianeptine/i, "Tianeptine can cause life-threatening harm, including seizures. It is not approved for any medical use in the U.S."],
  [/DMAA|dimethylamylamine|DMHA/i, "DMAA and DMHA are stimulants that can raise blood pressure and lead to heart problems, including a heart attack."],
  [/phenibut/i, "Phenibut can be addictive and can cause loss of consciousness."],
  [/acetaminophen/i, "Acetaminophen is the drug in Tylenol. Too much can damage the liver."],
  [/salmonella/i, "Salmonella is a germ that can cause serious and sometimes fatal infections in young children, older people and people with weak immune systems."],
  [/undeclared.*(?:milk|egg|soy|wheat|nut|fish|shellfish|allergen)|(?:not|fails? to) declare.*(?:milk|walnut|fish|allergen)/i, "This is a danger to people with that allergy."],
];

export function notesFor(reason: string): string[] {
  return NOTES.filter(([pattern]) => pattern.test(reason)).map(([, note]) => note);
}

export function plainReason(reason: string): string {
  const undeclared = reason.match(/^(?:products? )?(?:contains? )?undeclared (.+?)\.?$/i);
  if (undeclared) return `Not listed on the label: ${undeclared[1]}.`;
  const text = reason.charAt(0).toUpperCase() + reason.slice(1);
  return /[.!?]$/.test(text) ? text : `${text}.`;
}

const squash = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, "");
const dayNumber = (day: string) => Date.parse(`${day}T00:00:00Z`) / 86_400_000;

/** Some FDA descriptions number several products inside one text. */
function splitProducts(description: string): string[] {
  if (!/^(?:1\.|a\.\))/.test(description)) return [description];
  return description
    .split(/(?:^|\s)(?:\d\.|[a-z]\.\))\s+/)
    .filter(Boolean);
}

/** The start of an FDA product description, up to the size or lot details. */
export function shortProduct(description: string): string {
  const parts = description.split(
    /[;|]|,?\s+(?:net\s+wt|UPC|\(?item\s+code|serving size|\d+\s*(?:ct|count|capsules)\b|[\d.]+\s*(?:fl|oz)\b)|\.\s/i,
  );
  // A very short first part is usually the brand, with the product after it.
  let name = parts[0].length < 15 && parts[1] ? parts.slice(0, 2).join(";") : parts[0];
  name = name.match(/^.{8,}?\b(?:herbal|dietary) supplement\b/i)?.[0] ?? name;
  name = name.replace(/[\s,.(:-]+$/, "");
  if (name.length <= 90) return name;
  return `${name.slice(0, 90).replace(/\s+\S*$/, "")}…`;
}

/**
 * The same recall can be in more than one FDA source. A record with a public
 * announcement is shown once, as the announcement, with the class added. Both
 * the company and the brand have to match.
 */
export function mergeAlerts(rows: FdaAlert[]): FdaAlert[] {
  const announcements = rows
    .filter((row) => row.source === "announcements")
    .map((row) => ({ ...row }));
  const announced = new Set(announcements.map((row) => row.url));
  const others: FdaAlert[] = [];
  for (const row of rows) {
    if (row.source === "announcements") continue;
    if (row.source === "warnings") {
      if (!announced.has(row.url)) others.push(row);
      continue;
    }
    const firm = squash(row.firm).slice(0, 6);
    const products = squash(row.detail);
    const match = announcements.find(
      (item) =>
        squash(item.firm).startsWith(firm) &&
        Math.abs(dayNumber(item.day) - dayNumber(row.day)) <= 240 &&
        item.title
          .replace(/\b(?:llc|inc)\b\.?/gi, "")
          .split(/,|\band\b/)
          .map(squash)
          .some((brand) => brand.length > 2 && products.includes(brand)),
    );
    if (!match) others.push(row);
    else if (!match.recall_class) match.recall_class = row.recall_class;
  }
  return [...announcements, ...others].sort(
    (a, b) => b.day.localeCompare(a.day) || a.title.localeCompare(b.title),
  );
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

const LONG_DAY = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });
const MONTH = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
const longDay = (day: string) => LONG_DAY.format(new Date(day));

function renderAlert(alert: FdaAlert): string {
  const isReport = alert.source === "reports";
  const products = isReport ? [...new Set(alert.detail.split("\n").flatMap(splitProducts).map(shortProduct))] : [];
  // Some notices give the company as the brand, which hides the product's name.
  const useDetail =
    squash(alert.title) === squash(alert.firm) &&
    alert.detail !== "" &&
    !/^dietary supplement/i.test(alert.detail);
  const title = isReport
    ? products.slice(0, MAX_PRODUCTS).join("; ")
    : useDetail
      ? alert.detail
      : alert.title;
  const more = products.length - MAX_PRODUCTS;
  const detail = isReport
    ? more > 0
      ? `And ${more} more ${more === 1 ? "product" : "products"}`
      : ""
    : useDetail || squash(alert.detail) === squash(alert.title)
      ? ""
      : alert.detail;
  const warning = alert.kind === "warning";
  const badge = warning
    ? "bg-sev-avoid-bg text-sev-avoid"
    : "bg-sev-caution-bg text-sev-caution";
  const link = warning
    ? "Read the FDA's warning"
    : isReport
      ? "See the FDA's recall record"
      : "Read the recall notice on FDA.gov";
  const facts = [
    alert.firm && `Company: ${alert.firm}`,
    alert.recall_class && `FDA risk level: ${alert.recall_class}`,
  ].filter(Boolean) as string[];

  return `<li data-alert class="border-b border-rule py-6">
<p class="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-3"><span class="${badge} px-2 py-0.5 font-semibold">${warning ? "FDA warning" : "Recall"}</span><time datetime="${alert.day}">${longDay(alert.day)}</time></p>
<h3 class="mt-2 font-serif text-xl font-medium text-ink">${escapeHtml(title)}</h3>
${detail ? `<p class="mt-1 text-sm text-ink-2">${escapeHtml(detail)}</p>` : ""}
<p class="mt-2 max-w-3xl leading-relaxed text-ink">${escapeHtml(plainReason(alert.reason))}</p>
${notesFor(alert.reason)
  .map((note) => `<p class="mt-1 max-w-3xl text-sm leading-relaxed text-ink-2">${escapeHtml(note)}</p>`)
  .join("\n")}
<p class="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-3">${facts.map((fact) => `<span>${escapeHtml(fact)}</span>`).join("")}<a href="${escapeHtml(alert.url)}" class="font-medium text-accent underline underline-offset-[3px]">${link}</a></p>
</li>`;
}

export function renderRecalls(rows: FdaAlert[], checked: string): string {
  const alerts = mergeAlerts(rows);
  const warnings = alerts.filter((alert) => alert.kind === "warning").length;

  const months = new Map<string, FdaAlert[]>();
  for (const alert of alerts) {
    const month = alert.day.slice(0, 7);
    months.set(month, [...(months.get(month) ?? []), alert]);
  }
  return `<div data-recalls>
<p class="text-ink-2">${alerts.length - warnings} recalls and ${warnings} FDA warnings in the last 12 months. Last updated from the FDA on ${longDay(checked)}.${STALE_MARK}</p>
${[...months]
  .map(
    ([month, items]) => `<section data-month class="mt-10">
<h2 class="border-b-2 border-gold pb-2 font-serif text-2xl font-medium text-ink">${MONTH.format(new Date(`${month}-01`))}</h2>
<ul>${items.map(renderAlert).join("\n")}</ul>
</section>`,
  )
  .join("\n")}
</div>`;
}

/** Null when nothing is stored or the store is unavailable. */
async function recallsHtml(env: AnalyticsEnv, now: Date): Promise<string | null> {
  try {
    const list = await env.RECALLS.get<StoredList>(LIST_KEY, "json");
    if (!list) return null;
    const stale = now.getTime() - Date.parse(list.checked) > STALE_MS;
    return list.html.replace(STALE_MARK, stale ? STALE_NOTE : "");
  } catch (error) {
    console.error(JSON.stringify({ message: "recalls_page_failed", error: String(error) }));
    return null;
  }
}

/** The list alone, for readers who reach the page without a full page load. */
export async function handleRecallsApi(request: Request, env: AnalyticsEnv): Promise<Response> {
  if (request.method !== "GET") return new Response("Method Not Allowed", { status: 405 });
  const html = await recallsHtml(env, new Date());
  return new Response(html, {
    status: html ? 200 : 503,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-cache",
      "X-Robots-Tag": "noindex",
    },
  });
}

export function isRecallsPage(pathname: string): boolean {
  return pathname === RECALLS_PATH;
}

/**
 * The saved page never changes between deployments, but the list does. Without
 * these headers a browser would be told that its old copy is still current.
 */
export function withoutCacheChecks(request: Request): Request {
  const headers = new Headers(request.headers);
  headers.delete("If-None-Match");
  headers.delete("If-Modified-Since");
  return new Request(request, { headers });
}

export async function fillRecallsPage(page: Response, env: AnalyticsEnv): Promise<Response> {
  if (page.status !== 200 || !page.body) return page;
  const list = await recallsHtml(env, new Date());
  const headers = new Headers(page.headers);
  headers.delete("ETag");
  headers.delete("Last-Modified");
  headers.delete("Content-Length");
  headers.set("Cache-Control", "no-cache");
  const html = await page.text();
  return new Response(list ? html.replace(PLACEHOLDER, () => list) : html, {
    status: page.status,
    headers,
  });
}
