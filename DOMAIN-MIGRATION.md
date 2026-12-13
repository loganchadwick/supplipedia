# Moving supplipedia.com to the new site

Current state: `supplipedia.com` resolves to `loganchadwickprojects.wordpress.com`,
which is set to **Private Site**, so nothing is publicly visible. The ~85 old
entries still exist inside that WordPress install.

Do these in order. Steps 1–3 are reversible and risk nothing. Step 5 is the
one that actually switches the domain over.

---

## 1. Export the WordPress content first

Do this before touching anything else. It costs ten minutes and it is the only
copy of the old entries you control.

1. Log in at `wordpress.com` → your site → **Tools → Export**.
2. Choose **Export all**, then download the `.xml` file (a WXR export).
3. Keep it somewhere that is not just the Downloads folder.

The export contains post titles, bodies, dates, categories and tags. It does
**not** contain your media library in usable form — if you want the images,
use **Tools → Export → Download media library** separately, or just let them
go, since the new site does not use stock supplement photography.

> A Wayback Machine copy of some pages exists (May–Sept 2024 snapshots), but
> treat it as a fallback. The WordPress export is complete; the archive is not.

## 2. Check whether the domain is registered *at* WordPress.com

This determines how much work step 5 is. In WordPress.com: **Upgrades → Domains**.

- **Registered with WordPress.com** — you control it there. You can either
  point the DNS at Vercel (keeping WordPress.com as registrar) or transfer the
  domain out. Pointing is simpler; transferring is cleaner long-term.
- **Registered elsewhere** (GoDaddy, Namecheap, Google Domains → Squarespace)
  and merely *mapped* to WordPress.com — you will make the change at that
  registrar instead, and WordPress.com is irrelevant.
- **Expired or lapsed** — check the expiry date now. A lapsed domain that
  someone else has picked up changes the whole plan.

## 3. Deploy the new site to Vercel and confirm it works

Connect the GitHub repo to Vercel and let it build. You get a
`supplipedia-xxxx.vercel.app` URL. Test the stack checker on a real phone
before going further. **Do not** add the custom domain yet.

## 4. Set the environment variables in Vercel

Project → **Settings → Environment Variables**:

| Variable | Value | Why |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://supplipedia.com` | Sitemap and canonical URLs |
| `NEXT_PUBLIC_IHERB_TAG` | your iHerb rewards code | Affiliate attribution |
| `NEXT_PUBLIC_AMAZON_TAG` | your Associates tag | Only if the account is still live |

Redeploy after setting them — `NEXT_PUBLIC_*` values are baked in at build
time, so a deploy made before you set them will not pick them up.

## 5. Point the domain at Vercel

In Vercel: Project → **Settings → Domains** → add `supplipedia.com` and
`www.supplipedia.com`. Vercel then tells you exactly which records it wants.
It will be one of these two:

**Option A — change nameservers** (simplest, Vercel manages all DNS):
```
ns1.vercel-dns.com
ns2.vercel-dns.com
```
Set these at whoever registers the domain. Everything else on the domain —
email included — moves with it, so only do this if nothing else uses the
domain.

**Option B — change records only** (keeps your current DNS host and email):
```
A      @      76.76.21.21
CNAME  www    cname.vercel-dns.com
```
Verify the exact values against what Vercel's dashboard shows you — they have
changed before, and the dashboard is authoritative.

⚠️ **The moment these records propagate, the old WordPress site stops being
reachable at this domain.** Since it is private and invisible anyway, nothing
of value is lost — but only do this after step 1.

Propagation is usually minutes, occasionally up to 48 hours. Vercel issues the
TLS certificate automatically once it sees the records.

## 6. After the switch

- **Google Search Console** — add and verify `supplipedia.com`, submit
  `https://supplipedia.com/sitemap.xml`. There is no meaningful ranking history
  to preserve here, so you are starting clean rather than migrating authority.
- **No redirects needed.** Normally you would 301 every old URL to its new
  equivalent to carry over link equity. There is none to carry: the old site
  got no traffic and has been private. Skip it.
- **Check the Amazon Associates account** before relying on those links.
  Amazon closes accounts with no qualifying sales in 180 days, and a closed
  account's links pay nothing while still looking like they work.

---

## If you want the old entries rewritten

The archive was not reachable from the machine that built this site, so
nothing was auto-ported. If you do the export in step 1 and hand over the
`.xml`, the old entries can be rewritten into the new format — which means
real dosing ranges, upper-limit data, forms, interaction flags and citations
rather than the ~425 words each currently has.

Worth being honest about what that is worth: the old entries were the part of
the site that did not work. The 47 entries in the new build were written to
the new format from scratch. Porting the remaining ones adds coverage, not
quality — it is worth doing for the long tail, not as a priority over getting
the checker in front of people.
