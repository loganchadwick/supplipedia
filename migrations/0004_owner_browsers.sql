-- Browsers that have opened the signed-in dashboard. Their visits and clicks
-- are the site owner's own, so every report leaves them out.
CREATE TABLE IF NOT EXISTS owner_browsers (
  visitor_id TEXT PRIMARY KEY,
  added_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
) WITHOUT ROWID;
