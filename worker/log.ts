import { isBurstWithHistory, type BurstHit } from "./burst.ts";
import { isFanoutWithHistory, type FanoutHit } from "./fanout.ts";
import {
  cfField,
  classifyReferrer,
  classifyTraffic,
  readCf,
  type TrafficEvidence,
} from "./classify.ts";
import {
  hasRealReferringSite,
  isIsolatedWithHistory,
  ISOLATED_REASON,
  type IsolatedHit,
} from "./isolated.ts";
import { isInternalCheckHit } from "./internal-checks.ts";
import { dailyCountKind } from "./paths.ts";

export interface AnalyticsEnv {
  DB: D1Database;
  ASSETS: Fetcher;
  ADMIN_PASSWORD?: string;
}

const MAX_UA = 500;
const MAX_PATH = 500;
const MAX_QUERY = 500;

function clip(value: string | null | undefined, max: number): string | null {
  if (!value) return null;
  return value.length > max ? value.slice(0, max) : value;
}

function sqliteUtc(date: Date): string {
  return date.toISOString().slice(0, 19).replace("T", " ");
}

function burstEvidence(evidence: TrafficEvidence): TrafficEvidence {
  return {
    ...evidence,
    trafficClass: "suspected_bot",
    trafficReason: "rapid_page_burst",
    botFamily: evidence.botFamily || "browser_automation",
    isBot: true,
  };
}

function fanoutEvidence(evidence: TrafficEvidence): TrafficEvidence {
  return {
    ...evidence,
    trafficClass: "suspected_bot",
    trafficReason: "distributed_page_fanout",
    botFamily: evidence.botFamily || "browser_automation",
    isBot: true,
  };
}

function internalEvidence(evidence: TrafficEvidence): TrafficEvidence {
  return {
    ...evidence,
    trafficClass: "internal_test",
    trafficReason: "internal_setup_check",
    botFamily: "",
    botName: evidence.botName || "Internal test",
    isBot: false,
  };
}

function isolatedEvidence(evidence: TrafficEvidence): TrafficEvidence {
  return {
    ...evidence,
    trafficClass: "unknown",
    trafficReason: ISOLATED_REASON,
    botFamily: "",
    isBot: false,
  };
}

async function recentBurstHits(
  db: D1Database,
  userAgent: string,
  sinceUtc: string,
): Promise<BurstHit[]> {
  const result = await db
    .prepare(
      `SELECT created_at, path, user_agent, asn, country, city
       FROM page_hits
       WHERE created_at >= ?
         AND user_agent = ?
         AND status_code = 200
         AND content_type LIKE '%text/html%'`,
    )
    .bind(sinceUtc, userAgent)
    .all<{
      created_at: string;
      path: string;
      user_agent: string | null;
      asn: number | null;
      country: string | null;
      city: string | null;
    }>();
  return (result.results ?? []).map((row) => ({
    createdAt: row.created_at,
    path: row.path,
    userAgent: row.user_agent,
    asn: row.asn,
    country: row.country,
    city: row.city,
  }));
}

async function recentFanoutHits(
  db: D1Database,
  path: string,
  secondUtc: string,
): Promise<FanoutHit[]> {
  const result = await db
    .prepare(
      `SELECT created_at, path, user_agent, asn, as_organization
       FROM page_hits
       WHERE created_at = ?
         AND path = ?
         AND status_code = 200
         AND content_type LIKE '%text/html%'`,
    )
    .bind(secondUtc, path)
    .all<{
      created_at: string;
      path: string;
      user_agent: string | null;
      asn: number | null;
      as_organization: string | null;
    }>();
  return (result.results ?? []).map((row) => ({
    createdAt: row.created_at,
    path: row.path,
    userAgent: row.user_agent,
    asn: row.asn,
    asOrganization: row.as_organization,
  }));
}

async function recentVisitorHits(
  db: D1Database,
  visitorId: string,
): Promise<IsolatedHit[]> {
  const result = await db
    .prepare(
      `SELECT created_at, path, visitor_id, referrer_source, referrer_host,
              user_agent, asn, country, city
       FROM page_hits
       WHERE visitor_id = ?
         AND status_code = 200
         AND content_type LIKE '%text/html%'`,
    )
    .bind(visitorId)
    .all<{
      created_at: string;
      path: string;
      visitor_id: string | null;
      referrer_source: string | null;
      referrer_host: string | null;
      user_agent: string | null;
      asn: number | null;
      country: string | null;
      city: string | null;
    }>();
  return (result.results ?? []).map((row) => ({
    createdAt: row.created_at,
    path: row.path,
    visitorId: row.visitor_id,
    referrerSource: row.referrer_source,
    referrerHost: row.referrer_host,
    userAgent: row.user_agent,
    asn: row.asn,
    country: row.country,
    city: row.city,
  }));
}

async function classifyLoggedHit(
  db: D1Database,
  request: Request,
  path: string,
  visitorId: string | null,
): Promise<TrafficEvidence> {
  const evidence = classifyTraffic(request);
  if (evidence.isBot || evidence.trafficClass !== "human") return evidence;
  const userAgent = request.headers.get("User-Agent") || "";
  const now = new Date();
  const cf = readCf(request);
  const secondUtc = sqliteUtc(now);
  const url = new URL(request.url);
  const referral = classifyReferrer(url, request.headers.get("Referer"));

  if (
    isInternalCheckHit({
      createdAt: secondUtc,
      path,
      visitorId,
      userAgent,
      asOrganization: cf.asOrganization ?? null,
      city: cf.city ?? null,
    })
  ) {
    return internalEvidence(evidence);
  }

  if (!userAgent) return evidence;
  try {
    const recent = await recentBurstHits(
      db,
      userAgent,
      sqliteUtc(new Date(now.getTime() - 5_000)),
    );
    if (
      isBurstWithHistory(
        {
          createdAt: secondUtc,
          path,
          userAgent,
          asn: typeof cf.asn === "number" ? cf.asn : null,
          country: cf.country ?? null,
          city: cf.city ?? null,
        },
        recent,
      )
    ) {
      return burstEvidence(evidence);
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(JSON.stringify({ message: "burst_lookup_failed", error: message }));
  }
  try {
    const recent = await recentFanoutHits(db, path, secondUtc);
    if (
      isFanoutWithHistory(
        {
          createdAt: secondUtc,
          path,
          userAgent,
          asn: typeof cf.asn === "number" ? cf.asn : null,
          asOrganization: cf.asOrganization ?? null,
        },
        recent,
      )
    ) {
      return fanoutEvidence(evidence);
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(JSON.stringify({ message: "fanout_lookup_failed", error: message }));
  }

  if (hasRealReferringSite(referral)) return evidence;

  const current: IsolatedHit = {
    createdAt: secondUtc,
    path,
    visitorId,
    referrerSource: referral.referrerSource,
    referrerHost: referral.referrerHost,
    userAgent,
    asn: typeof cf.asn === "number" ? cf.asn : null,
    country: cf.country ?? null,
    city: cf.city ?? null,
  };
  try {
    const recent = visitorId ? await recentVisitorHits(db, visitorId) : [];
    if (isIsolatedWithHistory(current, recent)) {
      return isolatedEvidence(evidence);
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(
      JSON.stringify({ message: "isolated_lookup_failed", error: message }),
    );
  }
  return evidence;
}

async function upsertDailyCount(
  db: D1Database,
  kind: string,
  evidence: TrafficEvidence,
): Promise<void> {
  await db
    .prepare(
      `INSERT INTO bot_daily_counts (day, kind, traffic_class, bot_family, bot_name, requests)
       VALUES (date('now'), ?, ?, ?, ?, 1)
       ON CONFLICT(day, kind, traffic_class, bot_family, bot_name)
       DO UPDATE SET requests = requests + 1`,
    )
    .bind(
      kind,
      evidence.trafficClass,
      evidence.botFamily,
      evidence.botName || "",
    )
    .run();
}

export async function logPageHit(
  env: AnalyticsEnv,
  request: Request,
  response: Response,
  visitorId: string | null = null,
): Promise<void> {
  const url = new URL(request.url);
  const evidence = await classifyLoggedHit(
    env.DB,
    request,
    url.pathname,
    visitorId,
  );
  const referral = classifyReferrer(url, request.headers.get("Referer"));
  const cf = readCf(request);
  const contentType = response.headers.get("content-type");

  await env.DB.prepare(
    `INSERT INTO page_hits (
      host, path, query, method, status_code, referrer, referrer_host,
      referrer_source, is_ai_referral, utm_source, utm_medium, utm_campaign,
      user_agent, is_bot, bot_name, bot_family, traffic_class, traffic_reason,
      verified_bot, bot_score, country, region, city, colo, asn, as_organization,
      visitor_id, content_type
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  )
    .bind(
      url.hostname,
      clip(url.pathname, MAX_PATH),
      clip(url.search ? url.search.slice(1) : null, MAX_QUERY),
      request.method,
      response.status,
      referral.referrer || null,
      referral.referrerHost,
      referral.referrerSource,
      referral.isAiReferral ? 1 : 0,
      referral.utmSource,
      referral.utmMedium,
      referral.utmCampaign,
      clip(request.headers.get("User-Agent"), MAX_UA),
      evidence.isBot ? 1 : 0,
      evidence.botName || null,
      evidence.botFamily,
      evidence.trafficClass,
      evidence.trafficReason,
      evidence.verifiedBot ? 1 : 0,
      evidence.botScore,
      cfField(cf.country ?? null),
      cfField(cf.region ?? null),
      cfField(cf.city ?? null),
      cfField(cf.colo ?? null),
      typeof cf.asn === "number" ? cf.asn : null,
      cfField(cf.asOrganization ?? null),
      clip(visitorId, 80),
      clip(contentType, 200),
    )
    .run();

  await upsertDailyCount(
    env.DB,
    dailyCountKind(evidence.isBot, url.pathname),
    evidence,
  );
}

export async function logClickEvent(
  env: AnalyticsEnv,
  request: Request,
  payload: {
    eventType: string;
    path: string;
    targetUrl: string | null;
    targetHost: string | null;
    label: string | null;
    visitorId: string | null;
    visitId: string | null;
  },
): Promise<void> {
  const evidence = classifyTraffic(request);
  const referral = classifyReferrer(
    new URL(request.url),
    request.headers.get("Referer"),
  );
  const cf = readCf(request);

  await env.DB.prepare(
    `INSERT INTO click_events (
      event_type, path, target_url, target_host, label, referrer, referrer_host,
      user_agent, is_bot, bot_name, bot_family, traffic_class, traffic_reason,
      country, visitor_id, visit_id
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  )
    .bind(
      payload.eventType,
      clip(payload.path, MAX_PATH),
      clip(payload.targetUrl, 1000),
      clip(payload.targetHost, 255),
      clip(payload.label, 200),
      referral.referrer || null,
      referral.referrerHost,
      clip(request.headers.get("User-Agent"), MAX_UA),
      evidence.isBot ? 1 : 0,
      evidence.botName || null,
      evidence.botFamily,
      evidence.trafficClass,
      evidence.trafficReason,
      cfField(cf.country ?? null),
      clip(payload.visitorId, 80),
      clip(payload.visitId, 80),
    )
    .run();

  await upsertDailyCount(env.DB, "click", evidence);
}

export async function safeLog(
  label: string,
  work: () => Promise<void>,
): Promise<void> {
  try {
    await work();
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(JSON.stringify({ message: label, error: message }));
  }
}
