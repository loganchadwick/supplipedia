import type { Metadata } from "next";
import { Newsreader, Source_Sans_3 } from "next/font/google";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import { ClickTracker } from "@/components/ClickTracker";
import { Sprig } from "@/components/CategoryMark";
import { SiteOnly } from "@/components/SiteOnly";
import { JsonLd } from "@/components/JsonLd";
import { CHECKER_PATH } from "@/lib/checker";
import { STUDY_PATH } from "@/data/label-study";
import { organizationGraph, SHARE_IMAGES } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-newsreader",
  axes: ["opsz"],
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-source-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Supplipedia — what actually works, and what to skip",
    template: "%s · Supplipedia",
  },
  description:
    "An independent supplement reference. A straight verdict on each one, the dose that was actually studied, which form to buy, and what it interacts with — every claim cited.",
  openGraph: {
    type: "website",
    siteName: "Supplipedia",
    locale: "en_US",
    url: "/",
    title: "What actually works, and what to skip",
    description:
      "An independent supplement reference. A verdict on each one, the studied dose, which form to buy, and what it interacts with.",
    images: SHARE_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "Supplipedia — what actually works, and what to skip",
    description:
      "An independent supplement reference. A straight verdict on each one, the dose that was actually studied, which form to buy, and what it interacts with.",
    images: SHARE_IMAGES,
  },
  robots: { index: true, follow: true },
};

const NAV = [
  { href: "/supplements", label: "A–Z" },
  { href: "/guides", label: "Guides" },
  { href: CHECKER_PATH, label: "Checker" },
  { href: "/supplement-recalls", label: "Recalls" },
  { href: "/how-we-rate", label: "How we rate" },
  { href: "/disclosure", label: "Disclosure" },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-gold bg-forest text-on-forest">
      <div className="mx-auto flex max-w-6xl flex-col px-5 sm:h-16 sm:flex-row sm:items-center">
        <Link href="/" className="flex h-14 items-center gap-2.5 sm:h-auto">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold/20 text-gold">
            <Sprig />
          </span>
          <span className="font-serif text-[1.35rem] font-medium leading-none tracking-tight">
            Supplipedia
          </span>
          <span className="hidden text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-on-forest-muted md:inline">
            Reference
          </span>
        </Link>
        <nav
          aria-label="Primary"
          className="-mx-1 flex items-stretch justify-between border-t border-on-forest/15 sm:ml-auto sm:justify-end sm:border-0"
        >
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              data-track-click={`nav:${item.label}`}
              className="inline-flex h-11 flex-auto items-center justify-center whitespace-nowrap px-1 text-[0.8rem] font-medium text-on-forest-muted transition-colors hover:text-on-forest sm:h-16 sm:flex-none sm:px-2.5 sm:text-sm"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="mt-20 bg-forest text-on-forest">
      <div className="h-1 bg-gold" />
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <p className="flex items-center gap-2 font-serif text-xl font-medium">
              <Sprig className="h-5 w-5 text-gold" />
              Supplipedia
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-on-forest-muted">
              Plain answers on what supplements do, what they cost you, and
              which ones should not be in the same glass of water.
            </p>
          </div>
          <div className="text-sm">
            <p className="font-medium text-gold">Site</p>
            <ul className="mt-2 space-y-1.5 text-on-forest-muted">
              <li>
                <Link
                  href="/supplements"
                  data-track-click="footer:supplements"
                  className="hover:text-on-forest"
                >
                  All supplements
                </Link>
              </li>
              <li>
                <Link
                  href="/guides"
                  data-track-click="footer:guides"
                  className="hover:text-on-forest"
                >
                  Guides and comparisons
                </Link>
              </li>
              <li>
                <Link
                  href="/reviews"
                  data-track-click="footer:reviews"
                  className="hover:text-on-forest"
                >
                  Brand reviews
                </Link>
              </li>
              <li>
                <Link
                  href={STUDY_PATH}
                  data-track-click="footer:label-study"
                  className="hover:text-on-forest"
                >
                  Supplement label study
                </Link>
              </li>
              <li>
                <Link
                  href={CHECKER_PATH}
                  data-track-click="footer:checker"
                  className="hover:text-on-forest"
                >
                  Supplement interaction checker
                </Link>
              </li>
              <li>
                <Link
                  href="/supplement-recalls"
                  data-track-click="footer:recalls"
                  className="hover:text-on-forest"
                >
                  Recalls and FDA warnings
                </Link>
              </li>
              <li>
                <Link
                  href="/how-we-rate"
                  data-track-click="footer:how-we-rate"
                  className="hover:text-on-forest"
                >
                  How we rate evidence
                </Link>
              </li>
              <li>
                <Link
                  href="/disclosure"
                  data-track-click="footer:disclosure"
                  className="hover:text-on-forest"
                >
                  Affiliate disclosure
                </Link>
              </li>
            </ul>
          </div>
          <div className="text-sm">
            <p className="font-medium text-gold">The important bit</p>
            <p className="mt-2 leading-relaxed text-on-forest-muted">
              This is reference information, not medical advice. It cannot know
              your kidney function, your pregnancy status or your full
              medication list. Talk to a pharmacist before changing anything —
              they do this check for free.
            </p>
          </div>
        </div>
        <div className="mt-10 border-t border-on-forest/20 pt-6 text-xs text-on-forest-muted">
          <p>
            © Supplipedia. This site carries no affiliate links and earns
            nothing from what you decide to take. See the{" "}
            <Link href="/disclosure" className="underline underline-offset-2 hover:text-on-forest">
              disclosure
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${sourceSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <JsonLd data={organizationGraph()} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:bg-accent-fill focus:px-3 focus:py-2 focus:text-sm focus:text-on-accent"
        >
          Skip to content
        </a>
        <SiteOnly>
          <Header />
        </SiteOnly>
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteOnly>
          <Footer />
          <ClickTracker />
          <Analytics />
        </SiteOnly>
      </body>
    </html>
  );
}
