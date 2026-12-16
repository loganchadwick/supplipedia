import Link from "next/link";

const TOKEN = /(\[[^\]]+\]\([^)\s]+\))/g;

/** Renders a paragraph that may contain [label](/path) links. */
export function RichText({ text }: { text: string }) {
  const parts = text.split(TOKEN);
  return (
    <p>
      {parts.map((part, i) => {
        const match = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
        if (!match) return <span key={i}>{part}</span>;
        const label = match[1];
        const href = match[2];
        if (href.startsWith("/")) {
          return (
            <Link key={i} href={href}>
              {label}
            </Link>
          );
        }
        return (
          <a key={i} href={href} rel="noopener noreferrer">
            {label}
          </a>
        );
      })}
    </p>
  );
}
