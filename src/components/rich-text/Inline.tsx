import type { ReactNode } from "react";

/**
 * Tiny inline formatter for post text: `code`, **bold**, [label](href).
 * Deliberately minimal so posts can live in a typed data file without an MDX toolchain.
 */
const TOKEN = /(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;

export default function Inline({ text }: { text: string }) {
  const parts = text.split(TOKEN).filter(Boolean);
  return (
    <>
      {parts.map((part, i): ReactNode => {
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <code
              key={i}
              className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[0.85em] text-accent-bright"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={i} className="font-semibold text-fg">
              {part.slice(2, -2)}
            </strong>
          );
        }
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const [, label, href] = link;
          const external = /^https?:\/\//.test(href);
          return (
            <a
              key={i}
              href={href}
              {...(external && { target: "_blank", rel: "noopener noreferrer" })}
              className="text-accent-bright underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent-bright"
            >
              {label}
              {external && <span className="sr-only"> (opens in a new tab)</span>}
            </a>
          );
        }
        return part;
      })}
    </>
  );
}
