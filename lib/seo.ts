import { SITE_URL } from "@/lib/site";
import type { Faq } from "@/lib/types";

/**
 * Date of the editorial pass that put citation-friendly sections on every
 * public reference page. This is not a clinical review and must not be
 * presented as one.
 */
export const EDITORIAL_DATE = "2026-12-16";

export const ORG_ID = `${SITE_URL}/#organization`;
export const SITE_ID = `${SITE_URL}/#website`;

/** Default Open Graph / Twitter share image. 1200×630 PNG in /public. */
export const SHARE_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Supplipedia — Evidence-Based Supplement Reference",
} as const;

export const SHARE_IMAGES = [SHARE_IMAGE];

export const MEDICAL_DISCLAIMER =
  "Supplipedia is a reference compiled from published sources. It is not medical advice, a diagnosis, or a treatment plan, and it does not know your medications, kidney or liver function, pregnancy status, or lab results. Do not start, stop, or combine supplements with prescription drugs without a pharmacist or doctor. Do not stop a prescribed medicine because of something you read here.";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function formatReviewed(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d || !MONTHS[m - 1]) return iso;
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Clip on a word boundary so meta descriptions are not cut mid-word. */
export function clip(text: string, max = 160): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const space = cut.lastIndexOf(" ");
  const base = (space > 80 ? cut.slice(0, space) : cut).replace(/[.,;: ]+$/, "");
  return `${base}…`;
}

export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function organizationGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: "Supplipedia",
        url: SITE_URL,
        description:
          "Independent supplement reference. Each public entry gives a verdict, the dose used in studies, and citations. Not medical advice.",
      },
      {
        "@type": "WebSite",
        "@id": SITE_ID,
        name: "Supplipedia",
        url: SITE_URL,
        inLanguage: "en",
        publisher: { "@id": ORG_ID },
        description:
          "Verdicts on supplements: what the trials found, which form to buy, and what to skip.",
      },
    ],
  };
}

export function referenceGraph(opts: {
  path: string;
  title: string;
  description: string;
  reviewed: string;
  aboutName: string;
  aboutType?: string;
  citations: string[];
  faqs: Faq[];
  breadcrumbs: { name: string; path: string }[];
}) {
  const url = absoluteUrl(opts.path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": url,
        url,
        name: opts.title,
        headline: opts.title,
        description: opts.description,
        inLanguage: "en",
        dateModified: opts.reviewed,
        lastReviewed: opts.reviewed,
        isPartOf: { "@id": SITE_ID },
        publisher: { "@id": ORG_ID },
        author: { "@id": ORG_ID },
        about: {
          "@type": opts.aboutType ?? "DietarySupplement",
          name: opts.aboutName,
        },
        citation: opts.citations,
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["#quick-answer", "#verdict"],
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        url: `${url}#faq`,
        isPartOf: { "@id": url },
        mainEntity: opts.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumbs`,
        itemListElement: opts.breadcrumbs.map((crumb, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: crumb.name,
          item: absoluteUrl(crumb.path),
        })),
      },
    ],
  };
}
