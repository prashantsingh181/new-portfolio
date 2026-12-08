import { Diagram } from "@/components/diagrams";
import type { Block } from "@/data/blocks";
import CodeBlock from "./CodeBlock";
import Inline from "./Inline";

const bullet = (
  <span aria-hidden="true" className="absolute left-0 top-[0.7em] h-1.5 w-1.5 rounded-full bg-accent" />
);

/** Renders long-form blocks inside a case-study section (headings are h3). */
export default function RichBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="text-body text-muted">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return (
              <p key={i} className="mt-3">
                <Inline text={b.text} />
              </p>
            );
          case "h3":
            return (
              <h3 key={i} className="mt-8 text-body font-semibold text-fg">
                {b.text}
              </h3>
            );
          case "ul":
            return (
              <ul key={i} className="mt-3 space-y-3">
                {b.items.map((item) => (
                  <li key={item} className="relative pl-5">
                    {bullet}
                    <Inline text={item} />
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="mt-3 space-y-3">
                {b.items.map((item, n) => (
                  <li key={item} className="relative pl-8">
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-0 font-mono text-sm leading-[1.9] text-accent"
                    >
                      0{n + 1}
                    </span>
                    <Inline text={item} />
                  </li>
                ))}
              </ol>
            );
          case "code":
            return <CodeBlock key={i} code={b.code} lang={b.lang} caption={b.caption} />;
          case "callout":
            return (
              <aside
                key={i}
                className="mt-8 rounded-xl border border-accent/30 bg-accent-soft px-5 py-4 text-fg"
              >
                <Inline text={b.text} />
              </aside>
            );
          case "diagram":
            return <Diagram key={i} id={b.id} />;
        }
      })}
    </div>
  );
}
