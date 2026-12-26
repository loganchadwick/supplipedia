"use client";

import { useEffect, useRef, useState } from "react";
import { SEV_STYLE } from "@/components/Severity";
import {
  formatAmount,
  judgeTotal,
  parseAmount,
  TOTAL_CALCULATORS,
  totalPerDay,
  type TotalRow,
  type TotalTone,
} from "@/lib/daily-total";
import { privacyOptOut, sendEvent, visitId, visitorId } from "@/lib/track";
import type { Severity } from "@/lib/types";

const TONE: Record<TotalTone, Severity> = {
  low: "timing",
  fine: "synergy",
  close: "caution",
  over: "avoid",
};

/** How long the amount must stay the same before the answer counts as final. */
const SETTLE_MS = 1500;

/**
 * Reports that the calculator was used and which answer it gave. The amount is
 * personal health information, so it must never be sent.
 */
function useReportAnswer(slug: string, total: number, tone: TotalTone | null) {
  const reported = useRef<TotalTone | null>(null);
  useEffect(() => {
    if (!tone || tone === reported.current || privacyOptOut()) return;
    const report = () => {
      if (reported.current === tone) return;
      reported.current = tone;
      sendEvent({
        event_type: "calculator_use",
        path: `/supplements/${slug}`,
        label: tone,
        visitor_id: visitorId(),
        visit_id: visitId(),
      });
    };
    const timer = setTimeout(report, SETTLE_MS);
    window.addEventListener("pagehide", report);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("pagehide", report);
    };
    // The total restarts the wait each time the amount changes.
  }, [slug, total, tone]);
}

export function TotalCalculator({ slug }: { slug: string }) {
  const calc = TOTAL_CALCULATORS[slug];
  const mainUnit = calc.units[0].name;
  const [rows, setRows] = useState<TotalRow[]>([{ amount: "", unit: mainUnit }]);

  const edit = (index: number, change: Partial<TotalRow>) =>
    setRows(rows.map((r, i) => (i === index ? { ...r, ...change } : r)));

  const invalid = rows.some((r) => r.amount.trim() && parseAmount(r.amount) === null);
  const total = totalPerDay(calc, rows);
  const result = total > 0 && !invalid ? judgeTotal(calc, total) : null;
  useReportAnswer(slug, total, result?.tone ?? null);
  const style = result && SEV_STYLE[TONE[result.tone]];

  return (
    <div className="mt-4 border border-rule bg-surface p-4 sm:p-6">
      <label htmlFor="total-0" className="block font-semibold text-ink">
        How much {calc.nutrient} do you take a day?
      </label>
      {rows.map((row, i) => (
        <div key={i} className="mt-2 flex max-w-xs">
          <input
            id={`total-${i}`}
            value={row.amount}
            inputMode="decimal"
            maxLength={12}
            autoComplete="off"
            autoFocus={i > 0}
            aria-label={i > 0 ? `Amount in product ${i + 1}` : undefined}
            placeholder="Amount on the label"
            onChange={(e) => edit(i, { amount: e.target.value })}
            className="h-12 min-w-0 flex-1 border border-ink-3 bg-surface px-3 text-base text-ink placeholder:text-ink-3 focus:border-accent"
          />
          {calc.units.length > 1 ? (
            <select
              aria-label="Unit"
              value={row.unit}
              onChange={(e) => edit(i, { unit: e.target.value })}
              className="h-12 shrink-0 border border-l-0 border-ink-3 bg-paper px-2 text-base text-ink"
            >
              {calc.units.map((u) => (
                <option key={u.name}>{u.name}</option>
              ))}
            </select>
          ) : (
            <span className="inline-flex h-12 shrink-0 items-center border border-l-0 border-ink-3 bg-paper px-3 text-ink">
              {mainUnit}
            </span>
          )}
        </div>
      ))}
      <button
        type="button"
        onClick={() => setRows([...rows, { amount: "", unit: mainUnit }])}
        className="mt-1 py-2 text-sm text-ink-2 underline underline-offset-[3px] hover:text-accent"
      >
        Add another product
      </button>

      <div aria-live="polite">
        {invalid && (
          <p className="mt-2 text-sm text-sev-avoid">
            Type just the number, such as 25 or 1,000.
          </p>
        )}
        {result && style && (
          <div className={`mt-3 border-l-[3px] px-4 py-3 ${style.border} ${style.bg}`}>
            {(rows.length > 1 || rows[0].unit !== mainUnit) && (
              <p className="text-ink">Total: {formatAmount(total, mainUnit)} a day</p>
            )}
            <p className={`font-serif text-xl font-medium ${style.fg}`}>{result.headline}</p>
            <p className="mt-1 leading-relaxed text-ink">{result.detail}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-2">{calc.note}</p>
          </div>
        )}
      </div>
    </div>
  );
}
