/**
 * Speed-based burst detection.
 *
 * A person can open a few pages quickly. Five or more different pages from the
 * same browser and network within five seconds is treated as automated. That
 * catches the stored Cox burst (nine pages in two seconds) and the Pakistan
 * burst (five pages in five seconds) without flagging ordinary browsing.
 */

export const BURST_WINDOW_MS = 5_000;
export const BURST_DISTINCT_PATHS = 5;

export interface BurstHit {
  createdAt: string;
  path: string;
  userAgent?: string | null;
  asn?: number | null;
  country?: string | null;
  city?: string | null;
}

export function parseHitTime(value: string): number {
  if (value.includes("T")) {
    return new Date(value.endsWith("Z") ? value : `${value}Z`).getTime();
  }
  return new Date(`${value.replace(" ", "T")}Z`).getTime();
}

export function visitFingerprint(hit: {
  userAgent?: string | null;
  asn?: number | null;
  country?: string | null;
  city?: string | null;
}): string | null {
  const userAgent = hit.userAgent?.trim() || "";
  if (!userAgent) return null;
  return [
    userAgent,
    hit.asn ?? "",
    (hit.country || "").trim().toUpperCase(),
    (hit.city || "").trim().toLowerCase(),
  ].join("\t");
}

function distinctPaths(hits: BurstHit[]): number {
  return new Set(hits.map((hit) => hit.path || "/")).size;
}

export function burstIndexes(hits: BurstHit[]): Set<number> {
  const groups = new Map<string, number[]>();
  hits.forEach((hit, index) => {
    const key = visitFingerprint(hit);
    if (!key) return;
    const list = groups.get(key) ?? [];
    list.push(index);
    groups.set(key, list);
  });

  const flagged = new Set<number>();
  for (const indexes of groups.values()) {
    const ordered = [...indexes].sort(
      (a, b) => parseHitTime(hits[a].createdAt) - parseHitTime(hits[b].createdAt),
    );
    for (let start = 0; start < ordered.length; start++) {
      const windowHits: BurstHit[] = [];
      const windowIndexes: number[] = [];
      const windowStart = parseHitTime(hits[ordered[start]].createdAt);
      for (let end = start; end < ordered.length; end++) {
        const current = hits[ordered[end]];
        if (parseHitTime(current.createdAt) - windowStart > BURST_WINDOW_MS) {
          break;
        }
        windowHits.push(current);
        windowIndexes.push(ordered[end]);
        if (distinctPaths(windowHits) >= BURST_DISTINCT_PATHS) {
          for (const index of windowIndexes) flagged.add(index);
        }
      }
    }
  }
  return flagged;
}

export function isBurstWithHistory(
  current: BurstHit,
  recent: BurstHit[],
): boolean {
  const key = visitFingerprint(current);
  if (!key) return false;
  const currentTime = parseHitTime(current.createdAt);
  const related = recent.filter((hit) => {
    if (visitFingerprint(hit) !== key) return false;
    const delta = Math.abs(currentTime - parseHitTime(hit.createdAt));
    return delta <= BURST_WINDOW_MS;
  });
  return distinctPaths([...related, current]) >= BURST_DISTINCT_PATHS;
}
