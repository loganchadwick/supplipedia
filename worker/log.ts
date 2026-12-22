import {
  cfField,
  classifyReferrer,
  classifyTraffic,
  readCf,
  type TrafficEvidence,
} from "./classify.ts";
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
  const evidence = classifyTraffic(request);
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
