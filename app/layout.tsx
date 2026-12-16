import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { organizationGraph } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
  },
  twitter: {
    card: "summary",
    title: "Supplipedia — what actually works, and what to skip",
    description:
      "An independent supplement reference. A straight verdict on each one, the dose that was actually studied, which form to buy, and what it interacts with.",
  },
  // Public reference pages are indexable. The stack checker sets its own
  // noindex in app/stack-checker/page.tsx, and app/robots.ts disallows that
  // path for every user-agent group. Do not link it from this layout.
  robots: { index: true, follow: true },
};

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/85 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-3.5">
        <Link href="/" className="group flex items-baseline gap-2">
          <span className="font-serif text-xl font-semibold tracking-tight text-ink">
            Supplipedia
          </span>
          <span className="hidden text-[0.7rem] font-medium uppercase tracking-[0.14em] text-ink-3 sm:inline">
            Reference
          </span>
        </Link>
        <nav className="ml-auto flex items-center gap-1 text-sm">
          <Link
            href="/supplements"
            className="rounded-md px-2.5 py-1.5 text-ink-2 transition-colors hover:bg-paper-3 hover:text-ink"
          >
            A–Z
          </Link>
          <Link
            href="/guides"
            className="rounded-md px-2.5 py-1.5 text-ink-2 transition-colors hover:bg-paper-3 hover:text-ink"
          >
            Guides
          </Link>
          <Link
            href="/how-we-rate"
            className="hidden rounded-md px-2.5 py-1.5 text-ink-2 transition-colors hover:bg-paper-3 hover:text-ink sm:block"
          >
            How we rate
          </Link>
          <Link
            href="/disclosure"
            className="ml-1 rounded-md px-2.5 py-1.5 text-ink-2 transition-colors hover:bg-paper-3 hover:text-ink"
          >
            Disclosure
          </Link>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="mt-24 border-t border-rule bg-paper-2">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <p className="font-serif text-lg font-semibold text-ink">
              Supplipedia
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-3">
              Plain answers on what supplements do, what they cost you, and
              which ones should not be in the same glass of water.
            </p>
          </div>
          <div className="text-sm">
            <p className="font-medium text-ink">Site</p>
            <ul className="mt-2 space-y-1.5 text-ink-3">
              <li>
                <Link href="/supplements" className="hover:text-accent">
                  All supplements
                </Link>
              </li>
              <li>
                <Link href="/guides" className="hover:text-accent">
                  Guides and comparisons
                </Link>
              </li>
              <li>
                <Link href="/how-we-rate" className="hover:text-accent">
                  How we rate evidence
                </Link>
              </li>
              <li>
                <Link href="/disclosure" className="hover:text-accent">
                  Affiliate disclosure
                </Link>
              </li>
            </ul>
          </div>
          <div className="text-sm">
            <p className="font-medium text-ink">The important bit</p>
            <p className="mt-2 leading-relaxed text-ink-3">
              This is reference information, not medical advice. It cannot know
              your kidney function, your pregnancy status or your full
              medication list. Talk to a pharmacist before changing anything —
              they do this check for free.
            </p>
          </div>
        </div>
        <div className="hairline mt-10 pt-6 text-xs text-ink-3">
          <p>
            © Supplipedia. This site carries no affiliate links and earns
            nothing from what you decide to take. See the{" "}
            <Link href="/disclosure" className="underline hover:text-accent">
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <JsonLd data={organizationGraph()} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
