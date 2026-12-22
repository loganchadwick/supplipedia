/**
 * Distributed same-second fan-out detection.
 *
 * One reader can load a page. Five or more hits on the same page in the same
 * second, from at least four networks and at least two browser user agents, is
 * treated as automated. That catches the stored 14:18:43 UTC wave on
 * /supplements/l-theanine without flagging a couple of people who happen to
 * open the same page together.
 */

export const FANOUT_MIN_HITS = 5;
export const FANOUT_MIN_NETWORKS = 4;
export const FANOUT_MIN_USER_AGENTS = 2;

export interface FanoutHit {
  createdAt: string;
  path: string;
  userAgent?: string | null;
  asn?: number | null;
  asOrganization?: string | null;
}

function secondKey(createdAt: string): string {
  return createdAt.slice(0, 19).replace("T", " ");
}

function networkKey(hit: FanoutHit): string {
  if (typeof hit.asn === "number") return `asn:${hit.asn}`;
  const org = hit.asOrganization?.trim().toLowerCase() || "";
  return org ? `org:${org}` : "unknown";
}

function clusterKey(hit: FanoutHit): string {
  return `${secondKey(hit.createdAt)}\t${hit.path || "/"}`;
}

function isFanoutCluster(hits: FanoutHit[]): boolean {
  if (hits.length < FANOUT_MIN_HITS) return false;
  const networks = new Set(hits.map(networkKey));
  const agents = new Set(
    hits.map((hit) => hit.userAgent?.trim() || "").filter(Boolean),
  );
  return (
    networks.size >= FANOUT_MIN_NETWORKS &&
    agents.size >= FANOUT_MIN_USER_AGENTS
  );
}

export function fanoutIndexes(hits: FanoutHit[]): Set<number> {
  const groups = new Map<string, number[]>();
  hits.forEach((hit, index) => {
    const key = clusterKey(hit);
    const list = groups.get(key) ?? [];
    list.push(index);
    groups.set(key, list);
  });

  const flagged = new Set<number>();
  for (const indexes of groups.values()) {
    if (!isFanoutCluster(indexes.map((index) => hits[index]))) continue;
    for (const index of indexes) flagged.add(index);
  }
  return flagged;
}

export function isFanoutWithHistory(
  current: FanoutHit,
  recent: FanoutHit[],
): boolean {
  const key = clusterKey(current);
  const related = recent.filter((hit) => clusterKey(hit) === key);
  return isFanoutCluster([...related, current]);
}
