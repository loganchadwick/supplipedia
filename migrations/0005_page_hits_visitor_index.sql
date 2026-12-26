-- Look up one browser's page views without reading the whole table.
-- Every human page view runs recentVisitorHits (worker/log.ts), which filters
-- on visitor_id. Without this index, that read all of page_hits each time and
-- used most of the account's daily D1 row-read allowance.
--
-- Partial, so page views with no visitor ID (mostly bots) add no index write.
CREATE INDEX IF NOT EXISTS page_hits_visitor_id
  ON page_hits(visitor_id) WHERE visitor_id IS NOT NULL;
