/**
 * Every outbound commercial link on the site would be built here.
 *
 * CURRENTLY THERE ARE NONE. Every programme below is disabled, so no page
 * renders a purchase link.
 *
 * Why: with no traffic, affiliate links earn nothing, while still making a
 * reference site look like the affiliate content farms it is trying not to
 * resemble. The cost is real and the revenue is zero, so they are off until
 * there is an audience worth funding the site for — and until a decision has
 * been made deliberately about how to do that.
 *
 * The plumbing is kept because it works and is tested. To turn commercial
 * links back on: flip `enabled` to true on a programme you have actually been
 * accepted into, put the real tracking ID in `tag`, and update
 * app/disclosure/page.tsx and the footer in app/layout.tsx, which currently
 * both state that the site carries no affiliate links.
 *
 * Do not remove `rel="sponsored nofollow"` from the rendered links: Google
 * requires the first and the FTC the disclosure that goes with it.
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
    enabled: false,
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

/** True when any programme is live. Drives the footer and disclosure copy. */
export const HAS_AFFILIATE_LINKS = PROGRAMS.some((p) => p.enabled);
