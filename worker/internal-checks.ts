/**
 * Narrow match for Supplipedia's own setup and verification checks.
 *
 * These three HTML views came from SpaceX Services / Starlink in San Francisco
 * with Chrome 131. Other Starlink customers stay eligible as people. The
 * visitor IDs are the precise signal; the network, city, browser, path, and
 * timestamps are a backup if a stored row is missing its visitor ID.
 */

export const INTERNAL_CHECK_VISITOR_IDS = new Set([
  "49631bef-d134-4ba9-958d-5fe5439839d2",
  "d8aeac9b-048c-4fb9-808e-1bf6a8e42c9e",
  "e3fde477-dece-40fa-8651-24fb22b703fc",
]);

const INTERNAL_CHECK_HITS = [
  {
    createdAt: "2026-12-22 13:48:02",
    path: "/",
    visitorId: "49631bef-d134-4ba9-958d-5fe5439839d2",
  },
  {
    createdAt: "2026-12-22 13:48:03",
    path: "/supplements/creatine",
    visitorId: "d8aeac9b-048c-4fb9-808e-1bf6a8e42c9e",
  },
  {
    createdAt: "2026-12-22 14:04:09",
    path: "/guides",
    visitorId: "e3fde477-dece-40fa-8651-24fb22b703fc",
  },
] as const;

const STARLINK_ORG = /spacex services|starlink/i;
const CHECK_UA = /Chrome\/131\.0\.0\.0/i;

export interface InternalCheckHit {
  createdAt?: string | null;
  path?: string | null;
  visitorId?: string | null;
  userAgent?: string | null;
  asOrganization?: string | null;
  city?: string | null;
}

function secondKey(value: string | null | undefined): string {
  return (value || "").slice(0, 19).replace("T", " ");
}

export function isInternalCheckHit(hit: InternalCheckHit): boolean {
  const visitorId = hit.visitorId?.trim().toLowerCase() || "";
  if (visitorId && INTERNAL_CHECK_VISITOR_IDS.has(visitorId)) return true;

  const createdAt = secondKey(hit.createdAt);
  const path = hit.path || "";
  const matched = INTERNAL_CHECK_HITS.find(
    (row) => row.createdAt === createdAt && row.path === path,
  );
  if (!matched) return false;

  const org = hit.asOrganization || "";
  const city = (hit.city || "").trim().toLowerCase();
  const ua = hit.userAgent || "";
  return STARLINK_ORG.test(org) && city === "san francisco" && CHECK_UA.test(ua);
}
