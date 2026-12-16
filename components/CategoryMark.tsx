import type { Category } from "@/lib/types";

/** Visual identity for a catalog category. Icons are decorative line art. */
export const CATEGORY_STYLE: Record<
  Category,
  { band: string; soft: string; mark: string; bar: string }
> = {
  vitamin: {
    band: "bg-cat-vitamin-band text-on-cat",
    soft: "bg-cat-vitamin-soft text-cat-vitamin",
    mark: "text-cat-vitamin",
    bar: "bg-cat-vitamin",
  },
  mineral: {
    band: "bg-cat-mineral-band text-on-cat",
    soft: "bg-cat-mineral-soft text-cat-mineral",
    mark: "text-cat-mineral",
    bar: "bg-cat-mineral",
  },
  omega: {
    band: "bg-cat-omega-band text-on-cat",
    soft: "bg-cat-omega-soft text-cat-omega",
    mark: "text-cat-omega",
    bar: "bg-cat-omega",
  },
  "amino-acid": {
    band: "bg-cat-amino-band text-on-cat",
    soft: "bg-cat-amino-soft text-cat-amino",
    mark: "text-cat-amino",
    bar: "bg-cat-amino",
  },
  herb: {
    band: "bg-cat-herb-band text-on-cat",
    soft: "bg-cat-herb-soft text-cat-herb",
    mark: "text-cat-herb",
    bar: "bg-cat-herb",
  },
  performance: {
    band: "bg-cat-performance-band text-on-cat",
    soft: "bg-cat-performance-soft text-cat-performance",
    mark: "text-cat-performance",
    bar: "bg-cat-performance",
  },
  sleep: {
    band: "bg-cat-sleep-band text-on-cat",
    soft: "bg-cat-sleep-soft text-cat-sleep",
    mark: "text-cat-sleep",
    bar: "bg-cat-sleep",
  },
  joint: {
    band: "bg-cat-joint-band text-on-cat",
    soft: "bg-cat-joint-soft text-cat-joint",
    mark: "text-cat-joint",
    bar: "bg-cat-joint",
  },
  gut: {
    band: "bg-cat-gut-band text-on-cat",
    soft: "bg-cat-gut-soft text-cat-gut",
    mark: "text-cat-gut",
    bar: "bg-cat-gut",
  },
  other: {
    band: "bg-cat-other-band text-on-cat",
    soft: "bg-cat-other-soft text-cat-other",
    mark: "text-cat-other",
    bar: "bg-cat-other",
  },
};

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Mark({ category }: { category: Category }) {
  switch (category) {
    case "vitamin":
      return (
        <>
          <circle cx="24" cy="24" r="7" {...stroke} />
          <path d="M24 7v4M24 37v4M7 24h4M37 24h4M12 12l3 3M33 33l3 3M12 36l3-3M33 15l3-3" {...stroke} />
        </>
      );
    case "mineral":
      return (
        <>
          <path d="M24 7l11 6.5v13L24 33 13 26.5v-13z" {...stroke} />
          <path d="M13 13.5 24 20l11-6.5M24 20v13" {...stroke} />
        </>
      );
    case "omega":
      return (
        <>
          <path d="M24 7c7 9 11 13 11 19a11 11 0 0 1-22 0c0-6 4-10 11-19z" {...stroke} />
          <path d="M17 28c2.2 2 4.2 2 7 0s4.8-2 7 0" {...stroke} />
        </>
      );
    case "amino-acid":
      return (
        <>
          <circle cx="13" cy="32" r="3.2" {...stroke} />
          <circle cx="24" cy="13" r="3.2" {...stroke} />
          <circle cx="35" cy="32" r="3.2" {...stroke} />
          <path d="M15.6 29.4 21.6 15.6M26.4 15.6 32.4 29.4M16.2 32h15.6" {...stroke} />
        </>
      );
    case "herb":
      return (
        <>
          <path d="M24 42V16" {...stroke} />
          <path d="M24 32c-9-1-14-8-14-15 9 0 14 5 14 12" {...stroke} />
          <path d="M24 24c8-1 13-7 13-14-9 0-13 5-13 12" {...stroke} />
        </>
      );
    case "performance":
      return (
        <>
          <path d="M8 34h32" {...stroke} />
          <path d="M14 34V22M24 34V14M34 34V8" {...stroke} />
        </>
      );
    case "sleep":
      return <path d="M30 10a14 14 0 1 0 6 25 11 11 0 0 1-6-25z" {...stroke} />;
    case "joint":
      return (
        <>
          <circle cx="19" cy="24" r="9" {...stroke} />
          <circle cx="29" cy="24" r="9" {...stroke} />
        </>
      );
    case "gut":
      return (
        <path
          d="M24 12c7 0 12 4 12 9s-5 9-12 9-9-3.5-9-8 3.5-7 8-7 6 2.2 6 4.5-2.2 3.5-4.5 3.5"
          {...stroke}
        />
      );
    default:
      return (
        <>
          <circle cx="24" cy="24" r="13" {...stroke} />
          <path d="M24 15v18M15 24h18" {...stroke} />
        </>
      );
  }
}

export function CategoryMark({
  category,
  className = "h-8 w-8",
}: {
  category: Category;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <Mark category={category} />
    </svg>
  );
}

/** Small sprig used as the site mark. Not a category icon. */
export function Sprig({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
      <path d="M16 28V12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path
        d="M16 22c-6-.6-9-5-9-9 6 0 9 3 9 7"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 16c5-.6 8-4.5 8-8.5-6 0-8 3.2-8 7"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
