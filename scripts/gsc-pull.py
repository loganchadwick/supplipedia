#!/usr/bin/env python3
"""Print SQL that loads Search Console results for supplipedia.com into D1.

Uses the same Google login as the Deployment Playbook script: Application
Default Credentials with the webmasters.readonly scope and a quota project.
Set up once with:

    gcloud auth application-default login \
      --scopes=openid,https://www.googleapis.com/auth/userinfo.email,\
https://www.googleapis.com/auth/cloud-platform,\
https://www.googleapis.com/auth/webmasters.readonly

Run it through scripts/gsc-sync.sh, which sends the output to D1.
"""

import argparse
import datetime as dt
import sys
from urllib.parse import quote, urlsplit

SCOPES = ["https://www.googleapis.com/auth/webmasters.readonly"]
SITE = "sc-domain:supplipedia.com"
API = "https://www.googleapis.com/webmasters/v3"
PAGE_SIZE = 25000


def session():
    import google.auth
    import google.auth.transport.requests
    import requests

    try:
        creds, _ = google.auth.default(scopes=SCOPES)
    except google.auth.exceptions.DefaultCredentialsError as exc:
        sys.exit(f"No credentials. Run the gcloud command in this file's docstring.\n{exc}")
    creds.refresh(google.auth.transport.requests.Request())
    s = requests.Session()
    s.headers["Authorization"] = f"Bearer {creds.token}"
    # A personal login must name a quota project, or this API answers 403.
    project = getattr(creds, "quota_project_id", None)
    if not project:
        sys.exit("No quota project. Run:\n"
                 "  gcloud auth application-default set-quota-project dpb-search-console")
    s.headers["x-goog-user-project"] = project
    return s


def fetch(s, start, end, dimension):
    """Every row for each day, by "query" or "page"."""
    rows = []
    while True:
        r = s.post(
            f"{API}/sites/{quote(SITE, safe='')}/searchAnalytics/query",
            json={"startDate": start, "endDate": end, "dimensions": ["date", dimension],
                  "rowLimit": PAGE_SIZE, "startRow": len(rows), "dataState": "all"},
            timeout=60,
        )
        if r.status_code != 200:
            sys.exit(f"Search Console returned {r.status_code}:\n{r.text}")
        batch = r.json().get("rows", [])
        rows += batch
        if len(batch) < PAGE_SIZE:
            return rows


def to_sql(rows, table, column, name=lambda key: key):
    """One INSERT per day and name. Google lists www, http and #section versions
    of a page separately, so add those up and weight position by impressions."""
    totals = {}
    for row in rows:
        day, key = row["keys"]
        total = totals.setdefault((day, name(key)), [0, 0, 0.0])
        total[0] += int(row["clicks"])
        total[1] += int(row["impressions"])
        total[2] += row["position"] * row["impressions"]
    statements = []
    for (day, key), (clicks, shown, weighted) in totals.items():
        position = round(weighted / shown, 2) if shown else "NULL"
        text = key.replace("'", "''")
        statements.append(
            f"INSERT OR REPLACE INTO {table} (day,{column},clicks,impressions,position,fetched_at) "
            f"VALUES('{day}','{text}',{clicks},{shown},{position},CURRENT_TIMESTAMP);")
    return statements


def page_path(url):
    return urlsplit(url).path or "/"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--days", type=int, default=28)
    args = ap.parse_args()
    # Google reports about two days late.
    end = dt.date.today() - dt.timedelta(days=2)
    start = end - dt.timedelta(days=args.days - 1)
    s = session()
    window = (start.isoformat(), end.isoformat())
    statements = to_sql(fetch(s, *window, "query"), "gsc_query_daily", "query")
    statements += to_sql(fetch(s, *window, "page"), "gsc_page_daily", "path", page_path)
    if statements:
        print("\n".join(statements))


if __name__ == "__main__":
    main()
