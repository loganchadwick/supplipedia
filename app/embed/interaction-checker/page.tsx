import type { Metadata } from "next";
import InteractionChecker from "@/components/InteractionChecker";
import {
  CHECKER_OPTIONS,
  CHECKER_PATH,
  CHECKER_REVIEWED,
  CHECKER_RULES,
  EMBED_SOURCE,
} from "@/lib/checker";
import { formatReviewed } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Supplement interaction checker",
  alternates: { canonical: CHECKER_PATH },
  robots: { index: false, follow: true },
};

/** The checker on its own, shown in a frame on other sites. */
export default function EmbeddedCheckerPage() {
  return (
    <div className="p-1">
      <h1 className="sr-only">Supplement interaction checker</h1>
      <InteractionChecker options={CHECKER_OPTIONS} rules={CHECKER_RULES} embedded />
      <p className="px-1 py-3 text-xs leading-relaxed text-ink-2">
        By{" "}
        <a
          href={`${CHECKER_PATH}${EMBED_SOURCE}`}
          target="_blank"
          rel="noopener"
          className="text-accent underline underline-offset-2"
        >
          Supplipedia
        </a>
        , updated {formatReviewed(CHECKER_REVIEWED)}. Compiled from NIH pages and
        published studies. No pharmacist or doctor has reviewed it. This is not
        medical advice.
      </p>
    </div>
  );
}
