"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { SEV_STYLE } from "@/components/Severity";
import {
  formatAmount,
  FREQUENCIES,
  judgeTotal,
  parseAmount,
  rowPerDay,
  TOTAL_CALCULATORS,
  totalPerDay,
  type TotalRow,
  type TotalTone,
} from "@/lib/daily-total";
import type { Severity } from "@/lib/types";

interface Saved {
  rows: TotalRow[];
  profile: number;
}

const TONE: Record<TotalTone, Severity> = {
  low: "timing",
  fine: "synergy",
  close: "caution",
  over: "avoid",
  none: "info",
};

const CHANGE = "daily-total-change";
const storageKey = (slug: string) => `supplipedia.daily_total.${slug}`;

/** Keeps the list working when the browser blocks storage. */
const memory = new Map<string, string>();

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE, onChange);
  };
}

function read(slug: string): string {
  try {
    return localStorage.getItem(storageKey(slug)) ?? "";
  } catch {
    return memory.get(slug) ?? "";
  }
}

function write(slug: string, value: string) {
  memory.set(slug, value);
  try {
    if (value) localStorage.setItem(storageKey(slug), value);
    else localStorage.removeItem(storageKey(slug));
  } catch {
    /* Storage is blocked. The list lasts until the page is closed. */
  }
  window.dispatchEvent(new Event(CHANGE));
}

function parseSaved(raw: string, units: string[], profiles: number): Saved | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as Partial<Saved>;
    if (!Array.isArray(data.rows) || data.rows.length === 0) return null;
    return {
      rows: data.rows.map((r) => ({
        name: String(r?.name ?? ""),
        amount: String(r?.amount ?? ""),
        unit: units.includes(r?.unit) ? r.unit : units[0],
        often: FREQUENCIES.some((f) => f.id === r?.often) ? r.often : "1",
      })),
      profile:
        Number.isInteger(data.profile) && data.profile! >= 0 && data.profile! < profiles
          ? data.profile!
          : 0,
    };
  } catch {
    return null;
  }
}

const FIELD =
  "h-12 w-full min-w-0 border border-ink-3 bg-surface px-3 text-base text-ink placeholder:text-ink-3 focus:border-accent";
const LABEL = "mb-1 block text-sm font-medium text-ink-2";
const TEXT_BUTTON =
  "py-2 text-ink-2 underline underline-offset-[3px] hover:text-accent";

/** How far the total reaches toward the upper limit. The text says the same. */
function LimitBar({ total, limit, dot }: { total: number; limit: number; dot: string }) {
  const scale = Math.max(limit * 1.25, total);
  return (
    <div className="relative mt-5 pb-6" aria-hidden>
      <div className="h-3 bg-paper-3">
        <div
          className={`h-full ${dot} transition-[width] duration-300`}
          style={{ width: `${(total / scale) * 100}%` }}
        />
      </div>
      <div
        className="absolute -top-1 h-5 w-0.5 bg-ink"
        style={{ left: `${(limit / scale) * 100}%` }}
      />
      <span
        className="absolute top-5 -translate-x-1/2 text-xs whitespace-nowrap text-ink-2"
        style={{ left: `clamp(2.25rem, ${(limit / scale) * 100}%, calc(100% - 2.25rem))` }}
      >
        Upper limit
      </span>
    </div>
  );
}

export function TotalCalculator({ slug }: { slug: string }) {
  const calc = TOTAL_CALCULATORS[slug];
  const unitNames = useMemo(() => calc.units.map((u) => u.name), [calc]);
  const mainUnit = unitNames[0];
  const profiles = calc.profiles ?? [];

  const raw = useSyncExternalStore(
    subscribe,
    () => read(slug),
    () => "",
  );
  const own = useMemo(
    () => parseSaved(raw, unitNames, calc.profiles?.length ?? 0),
    [raw, unitNames, calc],
  );
  // The example is never saved, so it cannot replace the visitor's own list.
  const [example, setExample] = useState<Saved | null>(null);
  const saved = example ?? own;
  const [focusRow, setFocusRow] = useState<number | null>(null);

  const blank: TotalRow = { name: "", amount: "", unit: mainUnit, often: "1" };
  const rows = saved?.rows ?? [blank, blank];
  const profileIndex = saved?.profile ?? 0;
  const profile = profiles[profileIndex];

  const save = (next: TotalRow[], nextProfile = profileIndex) => {
    const list = { rows: next, profile: nextProfile };
    if (example) setExample(list);
    else write(slug, JSON.stringify(list));
  };
  const edit = (index: number, change: Partial<TotalRow>) =>
    save(rows.map((r, i) => (i === index ? { ...r, ...change } : r)));

  const nameOf = (row: TotalRow, i: number) => row.name.trim() || `Item ${i + 1}`;
  const total = totalPerDay(calc, rows);
  const counted = rows.flatMap((r, i) => {
    const perDay = rowPerDay(calc, r);
    return perDay ? [{ key: i, name: nameOf(r, i), perDay }] : [];
  });
  const result = total > 0 ? judgeTotal(calc, total, profile) : null;
  const style = result && SEV_STYLE[TONE[result.tone]];

  return (
    <div className="mt-5 border border-rule bg-surface">
      <div className="h-1.5 bg-gold" />
      <div className="p-4 sm:p-6">
        <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2">
          <button
            type="button"
            onClick={() => {
              setFocusRow(null);
              setExample(example ? null : { rows: calc.example, profile: 0 });
            }}
            className="min-h-11 border-2 border-accent bg-accent-soft px-4 font-semibold text-accent hover:bg-accent-fill hover:text-on-accent"
          >
            {example ? "Close the example" : "Show me an example"}
          </button>
          {example && (
            <p className="text-sm text-ink-2">
              This is an example. Close it to enter your own.
            </p>
          )}
        </div>
        {profiles.length > 0 && (
          <div className="mb-5 sm:max-w-xs">
            <label htmlFor="total-profile" className={LABEL}>
              Who is it for?
            </label>
            <select
              id="total-profile"
              value={profileIndex}
              onChange={(e) => save(rows, Number(e.target.value))}
              className={FIELD}
            >
              {profiles.map((p, i) => (
                <option key={p.label} value={i}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>
        )}

        <ul className="space-y-4">
          {rows.map((row, i) => {
            const invalid = row.amount.trim() !== "" && parseAmount(row.amount) === null;
            const id = `total-${i}`;
            return (
              <li
                key={i}
                className="border-b border-rule pb-4"
              >
                <div
                  role="group"
                  aria-label={nameOf(row, i)}
                  className="grid grid-cols-2 gap-3 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1.2fr)_minmax(0,1.1fr)]"
                >
                  <div className="col-span-2 sm:col-span-1">
                    <label htmlFor={`${id}-name`} className={LABEL}>
                      Product
                    </label>
                    <input
                      id={`${id}-name`}
                      value={row.name}
                      maxLength={60}
                      autoComplete="off"
                      autoFocus={focusRow === i}
                      placeholder={calc.placeholders[i] ?? "Another product"}
                      onChange={(e) => edit(i, { name: e.target.value })}
                      className={FIELD}
                    />
                  </div>
                  <div>
                    <label htmlFor={`${id}-amount`} className={LABEL}>
                      Amount each time
                    </label>
                    <div className="flex">
                      <input
                        id={`${id}-amount`}
                        value={row.amount}
                        inputMode="decimal"
                        maxLength={12}
                        autoComplete="off"
                        aria-invalid={invalid}
                        aria-describedby={invalid ? `${id}-error` : undefined}
                        onChange={(e) => edit(i, { amount: e.target.value })}
                        className={`${FIELD} flex-1`}
                      />
                      {calc.units.length > 1 ? (
                        <select
                          aria-label="Unit"
                          value={row.unit}
                          onChange={(e) => edit(i, { unit: e.target.value })}
                          className="h-12 shrink-0 border border-l-0 border-ink-3 bg-paper px-1.5 text-base text-ink"
                        >
                          {unitNames.map((u) => (
                            <option key={u}>{u}</option>
                          ))}
                        </select>
                      ) : (
                        <span className="inline-flex h-12 shrink-0 items-center border border-l-0 border-ink-3 bg-paper px-3 text-ink">
                          {mainUnit}
                        </span>
                      )}
                    </div>
                  </div>
                  <div>
                    <label htmlFor={`${id}-often`} className={LABEL}>
                      How often
                    </label>
                    <select
                      id={`${id}-often`}
                      value={row.often}
                      onChange={(e) => edit(i, { often: e.target.value })}
                      className={FIELD}
                    >
                      {FREQUENCIES.map((f) => (
                        <option key={f.id} value={f.id}>
                          {f.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                {invalid && (
                  <p id={`${id}-error`} className="mt-2 text-sm text-sev-avoid">
                    Type the amount as a number, such as 25 or 1,000.
                  </p>
                )}
                {rows.length > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      setFocusRow(null);
                      save(rows.filter((_, x) => x !== i));
                    }}
                    aria-label={`Remove ${nameOf(row, i)}`}
                    className={`mt-1 text-sm ${TEXT_BUTTON}`}
                  >
                    Remove
                  </button>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <button
            type="button"
            onClick={() => {
              setFocusRow(rows.length);
              save([...rows, blank]);
            }}
            className="min-h-11 bg-accent-fill px-4 font-medium text-on-accent hover:bg-accent-fill-hover"
          >
            Add another product
          </button>
          {own && !example && (
            <button
              type="button"
              onClick={() => {
                setFocusRow(null);
                write(slug, "");
              }}
              className={TEXT_BUTTON}
            >
              Start over
            </button>
          )}
        </div>
        <p className="mt-4 text-sm leading-relaxed text-ink-2">{calc.labelTip}</p>
      </div>

      <div className="border-t border-rule bg-paper p-4 sm:p-6">
        <div aria-live="polite">
          {result && style ? (
            <>
              <p className="text-sm text-ink-2">Your supplements add up to</p>
              <p className="font-serif text-4xl font-medium tabular-nums tracking-tight text-ink">
                {formatAmount(total, mainUnit)}{" "}
                <span className="text-xl text-ink-2">a day</span>
              </p>
              <div className={`mt-4 border-l-[3px] px-4 py-3 ${style.border} ${style.bg}`}>
                <p className={`font-serif text-xl font-medium ${style.fg}`}>
                  {result.headline}
                </p>
                <p className="mt-1 leading-relaxed text-ink">{result.detail}</p>
              </div>
            </>
          ) : (
            <p className="text-ink-2">
              Enter the amount from each label to see your daily total.
            </p>
          )}
        </div>
        {result && style && profile?.limit !== undefined && (
          <LimitBar total={total} limit={profile.limit} dot={style.dot} />
        )}
        {counted.length > 1 && (
          <ul className="mt-4 border-t border-rule text-sm">
            {counted.map((c) => (
              <li
                key={c.key}
                className="flex justify-between gap-4 border-b border-rule py-2 text-ink"
              >
                <span className="min-w-0 break-words">{c.name}</span>
                <span className="shrink-0 tabular-nums">
                  {formatAmount(c.perDay, mainUnit)} a day
                </span>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-4 text-sm leading-relaxed text-ink-2">
          Your list is saved in this browser only, so you can come back when you
          buy something new. Add up your{" "}
          {Object.entries(TOTAL_CALCULATORS)
            .filter(([s]) => s !== slug)
            .map(([s, c], i, all) => (
              <span key={s}>
                {i > 0 && (i === all.length - 1 ? " or " : ", ")}
                <Link
                  href={`/supplements/${s}#calculator`}
                  className="underline decoration-rule underline-offset-[3px] hover:text-accent hover:decoration-accent"
                >
                  {c.nutrient}
                </Link>
              </span>
            ))}{" "}
          too.
        </p>
      </div>
    </div>
  );
}
