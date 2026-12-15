/**
 * Every outbound commercial link on the site is built here.
 *
 * Why this file exists: the old Supplipedia linked to Amazon, where Health &
 * Personal Care pays roughly 1% commission. Switching a link destination
 * should be a one-line change here, not a find-and-replace across 85 posts.
 *
 * To go live you need to:
 *   1. Put your real tracking IDs in the `tag` fields below (or in env vars).
 *   2. Delete any program you have not actually been accepted into.
 *   3. Leave `rel` and `sponsored` alone — they are required by Google and
 *      the FTC respectively.
 */

export interface Program {
  key: string;
  name: string;
  /** Rough commission, for your own planning. Not shown to users. */
  commission: string;
  /** Replace with your real affiliate/tracking parameter. */
  tag: string;
  enabled: boolean;
  buildUrl: (query: string, tag: string) => string;
  /** Shown on the button. */
  label: string;
  note?: string;
}

const env = (name: string, fallback: string) =>
  process.env[name] && process.env[name]!.length > 0
    ? process.env[name]!
    : fallback;

export const PROGRAMS: Program[] = [
  {
    key: "iherb",
    name: "iHerb",
    // Base rate is reported as ~5%, with higher promotional periods and an
    // advertised ceiling of 25%. Treat 5% as the planning number: it is five
    // times Amazon's Health & Personal Care rate, which is the whole point of
    // the switch, but it is not the headline figure on their marketing page.
    // Confirm the real rate in the network dashboard once approved.
    commission: "~5% base, higher during promotions",
    tag: env("NEXT_PUBLIC_IHERB_TAG", "YOUR-IHERB-CODE"),
    enabled: true,
    label: "Compare on iHerb",
    note: "Wide catalogue, ships internationally, pays on the full basket rather than per item.",
    buildUrl: (q, tag) =>
      `https://www.iherb.com/search?kw=${encodeURIComponent(q)}&rcode=${tag}`,
  },
  {
    key: "brand-direct",
    name: "Brand direct",
    commission: "10–30% — by far the best rate, but one application per brand",
    tag: env("NEXT_PUBLIC_BRAND_TAG", "YOUR-REF-CODE"),
    enabled: false,
    label: "Buy direct from the brand",
    note: "Highest commission by a wide margin. Needs a separate application per brand, so it is off until you have been accepted somewhere.",
    buildUrl: (q, tag) =>
      `https://example-brand.com/search?q=${encodeURIComponent(q)}&ref=${tag}`,
  },
  {
    key: "amazon",
    name: "Amazon",
    commission: "~1% on Health & Personal Care — the reason the old site earned nothing",
    tag: env("NEXT_PUBLIC_AMAZON_TAG", "YOUR-AMZN-TAG"),
    // Off: the supplipedia-20 Associates account was closed by Amazon in
    // November 2024 for not reaching three qualifying purchases, with a final
    // payment of $0.28 in January 2025. Links under a closed tag still
    // resolve but pay nothing, which is worse than no link at all.
    // Re-enable only after a new application has actually been approved.
    enabled: false,
    label: "Check price on Amazon",
    note: "Disabled. The previous Associates account was closed for inactivity; reapplying requires three qualifying sales within 180 days of approval.",
    buildUrl: (q, tag) =>
      `https://www.amazon.com/s?k=${encodeURIComponent(q)}&tag=${tag}`,
  },
];

export const PROGRAM_BY_KEY: Record<string, Program> = Object.fromEntries(
  PROGRAMS.map((p) => [p.key, p])
);

export interface BuyLink {
  key: string;
  label: string;
  url: string;
  note?: string;
}

export function buyLinks(query: string, keys: string[] = []): BuyLink[] {
  return keys
    .map((k) => PROGRAM_BY_KEY[k])
    .filter((p): p is Program => Boolean(p) && p.enabled)
    .map((p) => ({
      key: p.key,
      label: p.label,
      url: p.buildUrl(query, p.tag),
      note: p.note,
    }));
}

/** Required by the FTC on or near every affiliate link. */
export const DISCLOSURE_SHORT =
  "We earn a commission if you buy through these links. It does not change what we recommend, and it does not change your price.";
