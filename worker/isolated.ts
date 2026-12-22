/**
 * Isolated single-page visits with no referring site.
 *
 * A reader who arrives from Google or another site still counts, even on one
 * page. A visit that continues onto other pages still counts, even with no
 * referring site. A lone page view with no referring site is unidentified.
 */

import { parseHitTime, visitFingerprint } from "./burst.ts";

export const ISOLATED_REASON = "isolated_single_page";
export const VISIT_GAP_MS = 30 * 60 * 1000;

const REAL_REFERRER_SOURCES = new Set([
  "chatgpt",
  "perplexity",
  "claude",
  "gemini",
  "copilot",
  "google",
  "bing",
  "duckduckgo",
  "yahoo",
  "reddit",
  "x",
  "other",
]);

const SITE_HOSTS = new Set([
  "supplipedia.com",
  "www.supplipedia.com",
  "localhost",
  "127.0.0.1",
]);

export interface IsolatedHit {
  createdAt: string;
  path: string;
  visitorId?: string | null;
  referrerSource?: string | null;
  referrerHost?: string | null;
  userAgent?: string | null;
  asn?: number | null;
  country?: string | null;
  city?: string | null;
}

export function hasRealReferringSite(hit: {
  referrerSource?: string | null;
  referrerHost?: string | null;
}): boolean {
  const source = (hit.referrerSource || "").trim().toLowerCase();
  if (REAL_REFERRER_SOURCES.has(source)) return true;
  const host = (hit.referrerHost || "").trim().toLowerCase();
  if (!host) return false;
  if (SITE_HOSTS.has(host) || host.endsWith(".workers.dev")) return false;
  return source !== "direct" && source !== "internal";
}

function visitKey(hit: IsolatedHit): string {
  const visitorId = hit.visitorId?.trim().toLowerCase() || "";
  if (visitorId) return `id:${visitorId}`;
  const fingerprint = visitFingerprint(hit);
  if (fingerprint) return `fp:${fingerprint}`;
  return `hit:${hit.createdAt}\t${hit.path || "/"}`;
}

function splitSessions(indexes: number[], hits: IsolatedHit[]): number[][] {
  const ordered = [...indexes].sort(
    (a, b) => parseHitTime(hits[a].createdAt) - parseHitTime(hits[b].createdAt),
  );
  const sessions: number[][] = [];
  let current: number[] = [];
  let lastTime = 0;
  for (const index of ordered) {
    const time = parseHitTime(hits[index].createdAt);
    if (current.length > 0 && time - lastTime > VISIT_GAP_MS) {
      sessions.push(current);
      current = [];
    }
    current.push(index);
    lastTime = time;
  }
  if (current.length > 0) sessions.push(current);
  return sessions;
}

export function isolatedIndexes(hits: IsolatedHit[]): Set<number> {
  const groups = new Map<string, number[]>();
  hits.forEach((hit, index) => {
    const key = visitKey(hit);
    const list = groups.get(key) ?? [];
    list.push(index);
    groups.set(key, list);
  });

  const flagged = new Set<number>();
  for (const indexes of groups.values()) {
    const sessions = indexes.some((index) => hits[index].visitorId)
      ? [indexes]
      : splitSessions(indexes, hits);
    for (const session of sessions) {
      const rows = session.map((index) => hits[index]);
      const continued = rows.length > 1;
      const referred = rows.some((row) => hasRealReferringSite(row));
      if (continued || referred) continue;
      for (const index of session) flagged.add(index);
    }
  }
  return flagged;
}

export function isIsolatedWithHistory(
  current: IsolatedHit,
  recent: IsolatedHit[],
): boolean {
  if (hasRealReferringSite(current)) return false;
  const key = visitKey(current);
  const related = recent.filter((hit) => visitKey(hit) === key);
  return isolatedIndexes([...related, current]).has(related.length);
}
