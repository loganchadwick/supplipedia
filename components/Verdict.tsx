export function Verdict({ children }: { children: React.ReactNode }) {
  return (
    <section id="verdict" className="relative mt-8 overflow-hidden bg-verdict px-6 py-6 sm:px-8 sm:py-8">
      <div className="absolute inset-y-0 left-0 w-2 bg-verdict-bar" aria-hidden />
      <h2 className="kicker text-verdict-bar">The verdict</h2>
      <p className="mt-3 max-w-[40rem] font-serif text-xl leading-snug text-ink sm:text-[1.65rem] sm:leading-snug">
        {children}
      </p>
    </section>
  );
}