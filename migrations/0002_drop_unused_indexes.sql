-- Drop indexes that no Worker query uses.
-- D1 counts one written row per index on every INSERT, so unused indexes
-- multiply analytics writes without helping reads.
--
-- Kept:
--   page_hits_created_at  dashboard date windows and burst lookup
--   page_hits_path        same-second fan-out lookup
--   click_events_created_at  dashboard click window
--
-- Existing page_hits, click_events, and bot_daily_counts rows are unchanged.

DROP INDEX IF EXISTS page_hits_is_bot;
DROP INDEX IF EXISTS page_hits_bot_name;
DROP INDEX IF EXISTS page_hits_traffic_class;
DROP INDEX IF EXISTS page_hits_referrer_host;

DROP INDEX IF EXISTS click_events_event_type;
DROP INDEX IF EXISTS click_events_path;
DROP INDEX IF EXISTS click_events_is_bot;
DROP INDEX IF EXISTS click_events_target_host;
