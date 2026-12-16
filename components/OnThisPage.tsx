export function OnThisPage({
  items,
}: {
  items: { href: string; label: string }[];
}) {
  return (
    <nav
      aria-label="On this page"
      className="scroll-row -mx-5 mt-6 flex gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
    >
      {items.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className="inline-flex h-11 shrink-0 items-center border border-rule bg-surface px-3 text-[0.8125rem] font-medium text-ink-2 transition-colors hover:border-ink hover:text-ink"
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
