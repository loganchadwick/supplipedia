# Supplipedia

A supplement reference built around a free stack checker, rather than around
encyclopedia entries.

## Why it is shaped like this

The original Supplipedia was ~85 WordPress entries of around 425 words each,
monetised with Amazon affiliate links. It earned nothing. Three reasons, none
of which were fixable by rebuilding the same thing faster:

1. **Amazon pays ~1% on Health & Personal Care.** A $30 bottle earns 30 cents.
2. **The keywords are YMYL** — "ashwagandha benefits" is contested by Healthline,
   WebMD, Examine and the Mayo Clinic, all with medical review boards.
3. **AI Overviews absorb the clicks** for exactly this kind of definitional
   health query.

So this version changes the product, not the engine:

- **The tool is the front door.** A stack checker is something people use,
  return to, and send to other people. It is not a query an AI Overview can
  answer, because the answer depends on what the user typed in.
- **Content targets selection, not definition.** "Which magnesium should I
  buy" has commercial intent and a buyer at the end of it. "What is magnesium"
  does not.
- **Affiliate links route to higher-commission programmes**, with Amazon kept
  only as a fallback. See `lib/affiliates.ts`.
- **Every factual claim is cited**, and entries that conclude "don't bother"
  carry no purchase links at all.

## Stack

Next.js 16 (App Router, Turbopack) · React 19 · Tailwind v4 · TypeScript.
The public site is a static export. Vercel Web Analytics is mounted in the
root layout; it does not change that export. On Cloudflare, a Worker in front
of the same files records page hits, crawler fetches and click events in D1.

`next.config.ts` sets `output: "export"`, so `npm run build` emits a plain
directory of HTML, CSS and JS into `out/` — currently ~110 pages. Every route
is prerendered; there are no dynamic routes at all. Interactive tools on the
site are client components, so they work from static files with no backend.

That matters for portability: the site will run on any static host. It is
currently on Vercel, and `wrangler.jsonc` deploys the same build to
Cloudflare Workers static assets with no Next.js adapter. The Worker logs
HTML pages plus `/llms.txt`, `/llms-full.txt`, `/sitemap.xml` and
`/robots.txt`, and accepts `POST /api/event` from the click tracker, which
also reports page views for links followed inside the site. The calculator
on supplement pages reports that it was used and which answer it gave, and
never the amount typed.
The same Worker serves a private owner dashboard at `/admin`. That path
is password-protected with the Cloudflare secret `ADMIN_PASSWORD`, marked
noindex, and disallowed in robots.txt. It is not linked from the site.
It has the same layout as the Deployment Playbook dashboard: Overview,
Sources, Pages, Journeys and Left-out traffic (`worker/admin-ui.ts`, with
the counting in `worker/admin-audience.ts`).
The dashboard keeps every page-hit row, including visitor ID, bot status,
referrer, and time on each page. It does not roll visits up into daily
tallies only.

Each `page_hits` insert writes one table row, one `sqlite_sequence` row,
and one row per remaining index. Production still has unused indexes from
the first schema; apply `migrations/0002_drop_unused_indexes.sql` to drop
those unused indexes. Do not delete analytics rows.

`migrations/0005_page_hits_visitor_index.sql` adds the index that the
per-visitor lookup in `worker/log.ts` needs. Without it, every human page view
reads the whole `page_hits` table.

```bash
npm run build      # emits out/
npm run preview    # serve out/ locally
npm test           # classifier and Worker request handling
npm run deploy:cf  # build, then wrangler deploy to Cloudflare
```

Google search terms on the dashboard come from Search Console. The Worker
copies them into D1 every day at 12:30 UTC (`worker/search-console.ts`). It
needs `migrations/0003_search_console.sql` and the Worker secret
`GSC_SERVICE_ACCOUNT`, which holds the JSON key of a Google service account.
Add that account's email address to the Search Console property as a
Restricted user.

The list on `/supplement-recalls` comes from three public FDA sources, which
the Worker reads every day at 12:45 UTC (`worker/recalls.ts`). It saves the
finished list in the KV namespace `RECALLS`. The page is static except for a placeholder
that the Worker replaces with the list (`worker/recalls-page.ts`), so new
entries need no build. `npm run preview` has no Worker and shows only the
placeholder; use `npx wrangler dev` instead. Entries keep the FDA's wording and
link to the FDA. If one source fails, its last list stays and the page says so
after three days.

The dashboard leaves out the owner's own visits. Opening it while signed in
stores that browser's visitor ID in `owner_browsers`
(`migrations/0004_owner_browsers.sql`).

Set the dashboard password once per Worker, without committing it:

```bash
npx wrangler secret put ADMIN_PASSWORD
```

## Layout

```
app/
  page.tsx                    homepage — hero, embedded checker, featured entries
  supplement-interaction-checker/page.tsx  public checker, supplements only
  supplements/page.tsx        A–Z index grouped by category
  supplements/[slug]/page.tsx entry pages, statically generated per supplement
  reviews/[slug]/page.tsx     brand reviews, from labels and published research only
  supplement-label-study/page.tsx  count of labels over the adult limits, with its method
  how-we-rate/page.tsx        evidence grading, editorial rules
  disclosure/page.tsx         FTC affiliate disclosure
  sitemap.ts, robots.ts
components/
  InteractionChecker.tsx      the checker's picker and results — client component
  TotalCalculator.tsx         "are you taking too much?" on vitamin and mineral pages
  Severity.tsx                severity badges, evidence meter
data/
  supplements.ts              47 entries: dose, timing, forms, flags, citations
  reviews.ts                  brand reviews: every product claim needs a listed source
  label-study.ts              label study results; the product lists are public/data/label-study-*.csv
  nutrients.ts                upper intake limits (NIH Food and Nutrition Board)
  interactions.ts             55 rules + 23 medication classes
lib/
  check-pairs.ts              checker logic: which rules cover which pairs
  daily-total.ts              total calculator amounts, limits, and wording
  checker.ts                  checker names, options, and rules from the catalog
  engine.ts                   older dose, medication, and schedule analysis (no page uses it now)
  affiliates.ts               every outbound commercial link is built here
  related.ts                  reverse lookups for entry pages
  types.ts
```

## How the checker works

`checkPairs(rules, slugs)` in `lib/check-pairs.ts` looks at every pair in the
visitor's list. It covers supplements only, with no medications and no doses.

1. A pair can be marked avoid, caution, take separately, not settled, or fine.
2. A pair with no rule is shown as "not in our list", which is not the same as
   safe. Keep it that way.
3. Every rule in the checker needs a source, and `npm test` fails without one.
   It also fails if a pair is called fine by one rule and flagged by another.
4. Rules marked `entryOnly` appear on supplement entries but not in the checker.

`lib/engine.ts` holds the older dose, medication, and schedule analysis. No page
uses it now.

### Adding a supplement

Append to `data/supplements.ts`. The index page, entry page, sitemap, search
and checker all pick it up with no further changes. To give it
interactions, add its slug to the matching rules in `data/interactions.ts`.

## Before going live

- [ ] **Affiliate IDs.** `lib/affiliates.ts` ships with placeholders
      (`YOUR-IHERB-CODE`). Set `NEXT_PUBLIC_IHERB_TAG` and
      `NEXT_PUBLIC_AMAZON_TAG`, or edit the file. Set `enabled: false` on any
      programme you have not been accepted into.
- [x] ~~Check the Amazon Associates account.~~ **Confirmed closed.** Amazon
      rejected/closed `supplipedia-20` on 6 Nov 2024 for not reaching three
      qualifying purchases, and paid out a final $0.28 in Jan 2025. The Amazon
      programme is therefore `enabled: false` in `lib/affiliates.ts`.
      Reapplying is possible, but the clock restarts: three qualifying sales
      within 180 days of approval or it closes again. Not worth it before
      there is traffic.
- [ ] **Confirm the domain still exists.** `supplipedia.com` was registered
      through WordPress.com on 2024-05-09 and was due to renew 2026-05-09.
      Whether that renewal went through is unconfirmed — check
      WordPress.com → Upgrades → Domains before planning anything around it.
- [x] ~~Set `NEXT_PUBLIC_SITE_URL`.~~ No longer used. The canonical host is a
      constant in `lib/site.ts` (`https://www.supplipedia.com`), so canonicals,
      the sitemap and robots.txt cannot drift from what Vercel serves. Change
      that one line to move the site to a different host.
- [ ] **Point the domain.** `supplipedia.com` currently resolves to the private
      WordPress.com blog. Moving it means changing nameservers or A records at
      the registrar — doing that takes the old site offline, so export the
      WordPress content first if you want to keep it.
- [ ] **Have a pharmacist read the interaction data.** It is sourced and
      conservative, but one qualified pass over `data/interactions.ts` before
      it is public is cheap and worth it. That review is also the single best
      trust signal you can put in the footer.
- [ ] **Medical reviewer byline.** The competitors all have one. It is the
      biggest remaining gap for YMYL ranking.

## Local development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static generation of all 58 pages
```

## What is deliberately not here

No newsletter popup, no cookie banner, no "Shop now" grid, no house
supplement brand. Vercel Web Analytics records page views on the deployed
site; it does not sell recommendations. A reference whose recommendations are for sale is not
a reference, and the whole position of this version is that it will tell you
to skip things.
