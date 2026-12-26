#!/usr/bin/env bash
# Load Google Search Console results into the dashboard's database.
# Safe to run again: it replaces the days it covers, which Google also revises.
#
#   ./scripts/gsc-sync.sh       # last 28 days
#   ./scripts/gsc-sync.sh 90    # last 90 days
set -euo pipefail

DAYS="${1:-28}"
REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
# Shared with the Deployment Playbook sync.
VENV="$HOME/.local/share/dpb-gsc/venv"
SQL="$(mktemp -t gsc-sync.XXXXXX)"
trap 'rm -f "$SQL"' EXIT

if [ ! -x "$VENV/bin/python" ]; then
  echo "Missing Python env at $VENV" >&2
  echo "Create it with: python3 -m venv '$VENV' && '$VENV/bin/pip' install google-auth requests" >&2
  exit 1
fi

"$VENV/bin/python" "$REPO/scripts/gsc-pull.py" --days "$DAYS" > "$SQL"
COUNT=$(wc -l < "$SQL" | tr -d ' ')
if [ "$COUNT" -eq 0 ]; then
  echo "Google has no results for the last $DAYS days. Nothing to load."
  exit 0
fi

cd "$REPO"
npx --no-install wrangler d1 execute supplipedia-analytics --remote --yes --file "$SQL" >/dev/null
echo "Loaded $COUNT rows from the last $DAYS days."
