export function Verdict({ children }: { children: React.ReactNode }) {
  return (
    <section
      id="verdict"
      className="mt-8 border-l-[3px] border-accent bg-accent-soft px-5 py-5 sm:px-6 sm:py-6"
    >
      <h2 className="kicker text-accent">The verdict</h2>
      <p className="mt-2.5 max-w-[42rem] font-serif text-[1.2rem] leading-relaxed text-ink sm:text-[1.35rem]">
        {children}
      </p>
    </section>
  );
}
