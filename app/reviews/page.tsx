import type { Metadata } from "next";
import Link from "next/link";
import { REVIEWS } from "@/data/reviews";
import { EvidenceMeter } from "@/components/Severity";
import { SHARE_IMAGES } from "@/lib/seo";

const title = "Supplement brand reviews";
const description =
  "Do advertised supplements like Omega XL, Relief Factor and Nervive work? What is on each label, what the trials found, and what each one costs.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/reviews" },
  openGraph: { title, description, url: "/reviews", type: "website", images: SHARE_IMAGES },
  twitter: { card: "summary_large_image", title, description, images: SHARE_IMAGES },
};

export default function ReviewsIndex() {
  return (
    <div>
      <header className="bg-guide-band text-on-cat">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        <p className="kicker text-gold">Advertised products</p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl font-medium tracking-tight sm:text-5xl">
          Supplement brand reviews
        </h1>
        <p className="mt-4 max-w-2xl font-serif text-lg leading-relaxed text-on-forest-muted">
          We compare what the label says with what the published trials found.
          We do not take the products or test them in a lab, no brand pays to
          be here, and we earn nothing if you buy one.
        </p>
        </div>
      </header>

      <ul className="mx-auto mt-0 max-w-6xl border-t border-transparent px-5">
        {REVIEWS.map((g) => (
          <li key={g.slug} className="border-b border-rule">
            <Link
              href={`/reviews/${g.slug}`}
              className="group grid gap-3 py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-10"
            >
              <span>
                <h2 className="font-serif text-2xl font-medium text-ink group-hover:text-accent">
                  {g.title}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-2">
                  {g.summary}
                </p>
              </span>
              <span className="sm:pt-1.5">
                <EvidenceMeter evidence={g.evidence} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
