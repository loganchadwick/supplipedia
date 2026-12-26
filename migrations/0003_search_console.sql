-- Google Search Console results, loaded daily by worker/search-console.ts.
-- Same tables as the Deployment Playbook database.
CREATE TABLE IF NOT EXISTS gsc_query_daily (
  day TEXT NOT NULL,
  query TEXT NOT NULL,
  clicks INTEGER NOT NULL DEFAULT 0,
  impressions INTEGER NOT NULL DEFAULT 0,
  position REAL,
  fetched_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (day, query)
);

CREATE TABLE IF NOT EXISTS gsc_page_daily (
  day TEXT NOT NULL,
  path TEXT NOT NULL,
  clicks INTEGER NOT NULL DEFAULT 0,
  impressions INTEGER NOT NULL DEFAULT 0,
  position REAL,
  fetched_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (day, path)
);
