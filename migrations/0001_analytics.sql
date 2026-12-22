-- Supplipedia analytics schema.
-- Production D1: supplipedia-analytics
--   (id 1cda319a-1f92-4d63-8909-5060bc6830d0) — already initialized.
-- Preview D1: supplipedia-analytics-preview
--   (id c3b42743-13fa-43b0-a65a-faee162ed303).
-- This file is the version-controlled copy of that schema.

CREATE TABLE IF NOT EXISTS page_hits (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  host TEXT,
  path TEXT NOT NULL,
  query TEXT,
  method TEXT NOT NULL DEFAULT 'GET',
  status_code INTEGER,
  referrer TEXT,
  referrer_host TEXT NOT NULL DEFAULT '',
  referrer_source TEXT,            -- chatgpt | perplexity | claude | gemini | copilot | google | bing | ... | direct
  is_ai_referral INTEGER NOT NULL DEFAULT 0,
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  user_agent TEXT,
  is_bot INTEGER NOT NULL DEFAULT 0,
  bot_name TEXT,                   -- GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Googlebot, Bingbot, ...
  bot_family TEXT NOT NULL DEFAULT '',
  traffic_class TEXT NOT NULL DEFAULT 'unknown',
  traffic_reason TEXT,
  verified_bot INTEGER NOT NULL DEFAULT 0,
  bot_score INTEGER,
  country TEXT,
  region TEXT,
  city TEXT,
  colo TEXT,
  asn INTEGER,
  as_organization TEXT,
  visitor_id TEXT,                 -- optional anonymous browser id, humans only
  content_type TEXT
);

CREATE INDEX IF NOT EXISTS page_hits_created_at ON page_hits(created_at);
CREATE INDEX IF NOT EXISTS page_hits_path ON page_hits(path);
CREATE INDEX IF NOT EXISTS page_hits_is_bot ON page_hits(is_bot);
CREATE INDEX IF NOT EXISTS page_hits_bot_name ON page_hits(bot_name);
CREATE INDEX IF NOT EXISTS page_hits_traffic_class ON page_hits(traffic_class);
CREATE INDEX IF NOT EXISTS page_hits_referrer_host ON page_hits(referrer_host);

CREATE TABLE IF NOT EXISTS click_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  event_type TEXT NOT NULL,        -- outbound_click | affiliate_click | internal_click | engage | custom
  path TEXT NOT NULL,
  target_url TEXT,
  target_host TEXT,
  label TEXT,
  referrer TEXT,
  referrer_host TEXT NOT NULL DEFAULT '',
  user_agent TEXT,
  is_bot INTEGER NOT NULL DEFAULT 0,
  bot_name TEXT,
  bot_family TEXT NOT NULL DEFAULT '',
  traffic_class TEXT NOT NULL DEFAULT 'unknown',
  traffic_reason TEXT,
  country TEXT,
  visitor_id TEXT,
  visit_id TEXT
);

CREATE INDEX IF NOT EXISTS click_events_created_at ON click_events(created_at);
CREATE INDEX IF NOT EXISTS click_events_event_type ON click_events(event_type);
CREATE INDEX IF NOT EXISTS click_events_path ON click_events(path);
CREATE INDEX IF NOT EXISTS click_events_is_bot ON click_events(is_bot);
CREATE INDEX IF NOT EXISTS click_events_target_host ON click_events(target_host);

CREATE TABLE IF NOT EXISTS bot_daily_counts (
  day TEXT NOT NULL DEFAULT (date('now')),
  kind TEXT NOT NULL,              -- crawler_fetch | page_hit | click
  traffic_class TEXT NOT NULL,
  bot_family TEXT NOT NULL DEFAULT '',
  bot_name TEXT NOT NULL DEFAULT '',
  requests INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY (day, kind, traffic_class, bot_family, bot_name)
);
