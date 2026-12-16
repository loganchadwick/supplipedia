/** Line drawing for the homepage hero: a capsule, a ring, and a sprig. */
export function HeroArt({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 360"
      className={`hero-art ${className}`}
      fill="none"
      aria-hidden
    >
      <circle cx="180" cy="176" r="132" stroke="#f4efe4" strokeOpacity="0.28" strokeWidth="1.2" />
      <circle cx="180" cy="176" r="96" stroke="#e6c56a" strokeWidth="1.4" />
      <g transform="translate(-78 -18)">
        <path d="M180 104l14 8v16l-14 8-14-8v-16z" stroke="#e6c56a" strokeWidth="1.3" />
        <path d="M166 112l14 8 14-8M180 120v16" stroke="#e6c56a" strokeWidth="1.1" />
      </g>
      <g transform="rotate(-32 180 176)">
        <rect
          x="142"
          y="108"
          width="76"
          height="136"
          rx="38"
          stroke="#f4efe4"
          strokeWidth="1.8"
        />
        <path d="M142 176h76" stroke="#e6c56a" strokeWidth="1.6" />
      </g>
      <g transform="translate(214 196)" stroke="#c9d6ce" strokeWidth="1.6" strokeLinecap="round">
        <path d="M28 78V36" />
        <path d="M28 64c-16-2-26-12-26-24 16 0 24 8 26 18" />
        <path d="M28 50c14-2 22-10 22-20-14 0-22 8-22 16" />
      </g>
      <circle cx="78" cy="96" r="3" fill="#e6c56a" />
      <circle cx="286" cy="86" r="2.5" fill="#f4efe4" fillOpacity="0.7" />
      <circle cx="96" cy="250" r="2" fill="#e6c56a" />
    </svg>
  );
}

/** Balance scale for guide pages. */
export function ScaleArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 160" className={className} fill="none" aria-hidden>
      <path d="M80 28v96" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M48 124h64" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M36 52h88" stroke="#e6c56a" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M36 52l-16 28h32z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M124 52l-16 28h32z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="80" cy="28" r="4" stroke="#e6c56a" strokeWidth="1.5" />
    </svg>
  );
}
