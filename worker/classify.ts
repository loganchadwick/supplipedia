import { hasImpossibleBrowserVersion } from "./browser.ts";
import { isHostingNetwork, isScannerUserAgent } from "./hosting.ts";

/**
 * Traffic classification shared with the other Cloudflare site:
 * traffic_class is human | suspected_bot | confirmed_bot | internal_test | unknown
 * bot_family is ai_search | ai_assistant | ai_crawler | search_or_crawler |
 * browser_automation | other_verified_bot | "".
 */

export type TrafficClass =
  | "human"
  | "suspected_bot"
  | "confirmed_bot"
  | "internal_test"
  | "unknown";

export type BotFamily =
  | ""
  | "ai_search"
  | "ai_assistant"
  | "ai_crawler"
  | "search_or_crawler"
  | "browser_automation"
  | "other_verified_bot";

export type ReferrerSource =
  | "chatgpt"
  | "perplexity"
  | "claude"
  | "gemini"
  | "copilot"
  | "google"
  | "bing"
  | "duckduckgo"
  | "yahoo"
  | "reddit"
  | "x"
  | "direct"
  | "internal"
  | "other";

export interface CfMetadata {
  country?: string | null;
  region?: string | null;
  city?: string | null;
  colo?: string | null;
  asn?: number | null;
  asOrganization?: string | null;
  verifiedBotCategory?: string | null;
  botManagement?: {
    verifiedBot?: boolean;
    signedAgent?: boolean;
    score?: number;
  } | null;
}

export interface TrafficEvidence {
  trafficClass: TrafficClass;
  trafficReason: string;
  botFamily: BotFamily;
  botName: string;
  isBot: boolean;
  verifiedBot: boolean;
  botScore: number | null;
}

export interface ReferrerInfo {
  referrer: string;
  referrerHost: string;
  referrerSource: ReferrerSource;
  isAiReferral: boolean;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
}

const AI_SEARCH: Array<[RegExp, string]> = [
  [/\bOAI-SearchBot\b/i, "OAI-SearchBot"],
  [/\bClaude-SearchBot\b/i, "Claude-SearchBot"],
  [/\bPerplexityBot\b/i, "PerplexityBot"],
  [/\bYouBot\b/i, "YouBot"],
];

const AI_ASSISTANT: Array<[RegExp, string]> = [
  [/\bChatGPT-User\b/i, "ChatGPT-User"],
  [/\bClaude-User\b/i, "Claude-User"],
  [/\bPerplexity-User\b/i, "Perplexity-User"],
  [/\bMeta-ExternalFetcher\b/i, "Meta-ExternalFetcher"],
  [/\bDuckAssistBot\b/i, "DuckAssistBot"],
];

const AI_CRAWLER: Array<[RegExp, string]> = [
  [/\bGPTBot\b/i, "GPTBot"],
  [/\bClaudeBot\b/i, "ClaudeBot"],
  [/\banthropic-ai\b/i, "anthropic-ai"],
  [/\bCCBot\b/i, "CCBot"],
  [/\bAmazonbot\b/i, "Amazonbot"],
  [/\bBytespider\b/i, "Bytespider"],
  [/\bMeta-ExternalAgent\b/i, "Meta-ExternalAgent"],
  [/\bGoogle-Extended\b/i, "Google-Extended"],
];

const SEARCH_OR_CRAWLER: Array<[RegExp, string]> = [
  [/\bGooglebot(?:-Image|-News|-Video)?\b/i, "Googlebot"],
  [/\bBingbot\b/i, "Bingbot"],
  [/\bApplebot\b/i, "Applebot"],
  [/\bDuckDuckBot\b/i, "DuckDuckBot"],
  [/\bYandexBot\b/i, "YandexBot"],
  [/\bBaiduspider\b/i, "Baiduspider"],
  [/\bSemrushBot\b/i, "SemrushBot"],
  [/\bAhrefsBot\b/i, "AhrefsBot"],
  [/\bMJ12bot\b/i, "MJ12bot"],
  [/\bDotBot\b/i, "DotBot"],
  [/\bPetalBot\b/i, "PetalBot"],
  [/\bSlurp\b/i, "Slurp"],
  [/\bfacebookexternalhit\b/i, "facebookexternalhit"],
  [/\bTwitterbot\b/i, "Twitterbot"],
  [/\bLinkedInBot\b/i, "LinkedInBot"],
];

const BROWSER_AUTOMATION =
  /\b(?:curl|wget|Go-http-client|python-requests|python-httpx|Puppeteer|Playwright|Selenium|libwww-perl|Scrapy|HeadlessChrome|PhantomJS)\b/i;

const BROWSER_UA =
  /Mozilla\/5\.0.*(?:Chrome|Chromium|Safari|Firefox|FxiOS|Edg|AppleWebKit)/i;

const AI_HOSTS: Array<[RegExp, ReferrerSource]> = [
  [/(^|\.)chatgpt\.com$/i, "chatgpt"],
  [/(^|\.)chat\.openai\.com$/i, "chatgpt"],
  [/(^|\.)perplexity\.ai$/i, "perplexity"],
  [/(^|\.)claude\.ai$/i, "claude"],
  [/(^|\.)gemini\.google\.com$/i, "gemini"],
  [/(^|\.)copilot\.microsoft\.com$/i, "copilot"],
];

const SEARCH_HOSTS: Array<[RegExp, ReferrerSource]> = [
  [/(^|\.)google\./i, "google"],
  [/(^|\.)bing\.com$/i, "bing"],
  [/(^|\.)duckduckgo\.com$/i, "duckduckgo"],
  [/(^|\.)yahoo\./i, "yahoo"],
  [/(^|\.)reddit\.com$/i, "reddit"],
  [/(^|\.)x\.com$/i, "x"],
  [/(^|\.)twitter\.com$/i, "x"],
  [/(^|\.)t\.co$/i, "x"],
];

const UTM_SOURCE_MAP: Record<string, ReferrerSource> = {
  chatgpt: "chatgpt",
  "chatgpt.com": "chatgpt",
  openai: "chatgpt",
  "chat.openai.com": "chatgpt",
  perplexity: "perplexity",
  "perplexity.ai": "perplexity",
  claude: "claude",
  "claude.ai": "claude",
  gemini: "gemini",
  "gemini.google.com": "gemini",
  copilot: "copilot",
  "copilot.microsoft.com": "copilot",
  google: "google",
  bing: "bing",
  duckduckgo: "duckduckgo",
  yahoo: "yahoo",
  reddit: "reddit",
  x: "x",
  twitter: "x",
};

const AI_SOURCES = new Set<ReferrerSource>([
  "chatgpt",
  "perplexity",
  "claude",
  "gemini",
  "copilot",
]);

const SITE_HOSTS = new Set([
  "supplipedia.com",
  "www.supplipedia.com",
  "localhost",
  "127.0.0.1",
]);

function matchNamed(
  ua: string,
  table: Array<[RegExp, string]>,
): string | null {
  for (const [pattern, name] of table) {
    if (pattern.test(ua)) return name;
  }
  return null;
}

function familyFromCategory(category: string): BotFamily {
  if (category === "ai search") return "ai_search";
  if (category === "ai assistant") return "ai_assistant";
  if (category === "ai crawler") return "ai_crawler";
  if (category === "search" || category === "search engine") {
    return "search_or_crawler";
  }
  return "";
}

export function readCf(request: Request): CfMetadata {
  const cf = (request as Request & { cf?: CfMetadata }).cf;
  if (!cf || typeof cf !== "object") return {};
  return cf;
}

export function classifyTraffic(
  request: Request,
  options: { automation?: boolean } = {},
): TrafficEvidence {
  const ua = request.headers.get("User-Agent") || "";
  const cf = readCf(request);
  const bot = cf.botManagement || {};
  const rawCategory =
    typeof cf.verifiedBotCategory === "string"
      ? cf.verifiedBotCategory.trim().toLowerCase()
      : "";
  const category = ["none", "unknown", "unclassified", "n/a"].includes(
    rawCategory,
  )
    ? ""
    : rawCategory;

  const aiSearch = matchNamed(ua, AI_SEARCH);
  const aiAssistant = matchNamed(ua, AI_ASSISTANT);
  const aiCrawler = matchNamed(ua, AI_CRAWLER);
  const searchCrawler = matchNamed(ua, SEARCH_OR_CRAWLER);
  const automationMatch = ua.match(BROWSER_AUTOMATION);
  const automationUa = Boolean(automationMatch);
  const automation = Boolean(options.automation);
  const botName =
    aiSearch ||
    aiAssistant ||
    aiCrawler ||
    searchCrawler ||
    (automationMatch ? automationMatch[0] : "");

  let botFamily: BotFamily = "";
  if (aiSearch || familyFromCategory(category) === "ai_search") {
    botFamily = "ai_search";
  } else if (aiAssistant || familyFromCategory(category) === "ai_assistant") {
    botFamily = "ai_assistant";
  } else if (aiCrawler || familyFromCategory(category) === "ai_crawler") {
    botFamily = "ai_crawler";
  } else if (
    searchCrawler ||
    familyFromCategory(category) === "search_or_crawler"
  ) {
    botFamily = "search_or_crawler";
  } else if (automationUa) {
    botFamily = "browser_automation";
  } else if (bot.signedAgent === true || category || bot.verifiedBot === true) {
    botFamily = "other_verified_bot";
  }

  const score = typeof bot.score === "number" ? bot.score : null;
  const verifiedBot = bot.verifiedBot === true;
  const internal = /\bSupplipediaInternal\b/i.test(ua);

  const finish = (
    trafficClass: TrafficClass,
    trafficReason: string,
    family: BotFamily = botFamily,
  ): TrafficEvidence => ({
    trafficClass,
    trafficReason,
    botFamily: family,
    botName: botName || "",
    isBot: trafficClass === "suspected_bot" || trafficClass === "confirmed_bot",
    verifiedBot,
    botScore: score,
  });

  if (internal) return finish("internal_test", "internal_user_agent");
  if (verifiedBot || bot.signedAgent === true || category) {
    return finish("confirmed_bot", "cloudflare_verified");
  }
  if (automationUa && automation) {
    return finish(
      "confirmed_bot",
      "automation_user_agent_and_webdriver",
      "browser_automation",
    );
  }
  if (score === 1 && (automationUa || botFamily || automation)) {
    return finish("confirmed_bot", "cloudflare_score_and_automation");
  }
  if (
    botFamily ||
    automationUa ||
    automation ||
    (score !== null && score > 0 && score < 30)
  ) {
    const reason = botFamily
      ? "crawler_user_agent"
      : automationUa
        ? "automation_user_agent"
        : automation
          ? "webdriver"
          : "cloudflare_low_score";
    return finish("suspected_bot", reason);
  }

  if (isScannerUserAgent(ua)) {
    return finish("suspected_bot", "scanner_user_agent", "browser_automation");
  }
  if (isHostingNetwork(cf.asOrganization, cf.asn)) {
    return finish("suspected_bot", "hosting_network", "browser_automation");
  }
  if (hasImpossibleBrowserVersion(ua)) {
    return finish(
      "suspected_bot",
      "impossible_browser_version",
      "browser_automation",
    );
  }

  const browser = BROWSER_UA.test(ua);
  if (browser && score !== null && score >= 60) {
    return finish("human", "cloudflare_high_score", "");
  }
  if (browser) {
    return finish("human", "browser_user_agent", "");
  }
  return finish(
    "unknown",
    ua ? "unrecognized_user_agent" : "missing_user_agent",
    "",
  );
}

function hostMatches(
  host: string,
  table: Array<[RegExp, ReferrerSource]>,
): ReferrerSource | null {
  for (const [pattern, source] of table) {
    if (pattern.test(host)) return source;
  }
  return null;
}

function sourceFromUtm(utmSource: string | null): ReferrerSource | null {
  if (!utmSource) return null;
  const key = utmSource.trim().toLowerCase();
  return UTM_SOURCE_MAP[key] ?? null;
}

export function parseReferrer(referrerHeader: string | null): {
  referrer: string;
  referrerHost: string;
} {
  if (!referrerHeader) return { referrer: "", referrerHost: "" };
  try {
    const url = new URL(referrerHeader);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return { referrer: referrerHeader.slice(0, 500), referrerHost: "" };
    }
    return {
      referrer: referrerHeader.slice(0, 500),
      referrerHost: url.hostname.toLowerCase(),
    };
  } catch {
    return { referrer: referrerHeader.slice(0, 500), referrerHost: "" };
  }
}

export function classifyReferrer(
  requestUrl: URL,
  referrerHeader: string | null,
): ReferrerInfo {
  const { referrer, referrerHost } = parseReferrer(referrerHeader);
  const utmSource = requestUrl.searchParams.get("utm_source");
  const utmMedium = requestUrl.searchParams.get("utm_medium");
  const utmCampaign = requestUrl.searchParams.get("utm_campaign");

  const utmMapped = sourceFromUtm(utmSource);
  let referrerSource: ReferrerSource = "direct";

  if (utmMapped) {
    referrerSource = utmMapped;
  } else if (!referrerHost) {
    referrerSource = "direct";
  } else if (
    SITE_HOSTS.has(referrerHost) ||
    referrerHost.endsWith(".workers.dev")
  ) {
    referrerSource = "internal";
  } else {
    referrerSource =
      hostMatches(referrerHost, AI_HOSTS) ||
      hostMatches(referrerHost, SEARCH_HOSTS) ||
      "other";
  }

  return {
    referrer,
    referrerHost,
    referrerSource,
    isAiReferral: AI_SOURCES.has(referrerSource),
    utmSource: utmSource ? utmSource.slice(0, 200) : null,
    utmMedium: utmMedium ? utmMedium.slice(0, 200) : null,
    utmCampaign: utmCampaign ? utmCampaign.slice(0, 200) : null,
  };
}

export function cfField<T>(value: T | null | undefined): T | null {
  return value === undefined || value === null || value === ""
    ? null
    : value;
}
