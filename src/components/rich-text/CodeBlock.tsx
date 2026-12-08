import type { ReactNode } from "react";

/**
 * Server-rendered code block with a tiny regex highlighter for JSON and TS/TSX.
 * Ships zero client JS (no highlighting library in the bundle).
 */
type Rule = { re: RegExp; cls: string };

const rules: Record<"json" | "tsx", Rule[]> = {
  json: [
    { re: /"(?:[^"\\]|\\.)*"(?=\s*:)/y, cls: "text-accent-bright" }, // keys
    { re: /"(?:[^"\\]|\\.)*"/y, cls: "text-emerald-300" }, // strings
    { re: /-?\b\d+(?:\.\d+)?\b/y, cls: "text-amber-300" },
    { re: /\b(?:true|false|null)\b/y, cls: "text-accent-2-bright" },
  ],
  tsx: [
    { re: /\/\/[^\n]*/y, cls: "text-faint italic" },
    { re: /"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`/y, cls: "text-emerald-300" },
    { re: /\/(?![/*])(?:[^/\\\n]|\\.)+\/[gimsuy]*/y, cls: "text-amber-300" }, // regex literals
    {
      re: /\b(?:export|function|return|const|let|type|import|from|as|if|else|new|async|await)\b/y,
      cls: "text-accent-2-bright",
    },
    { re: /\b(?:string|number|boolean|undefined|null|true|false)\b/y, cls: "text-amber-300" },
    { re: /<\/?[A-Za-z][\w.]*|\/?>/y, cls: "text-accent" }, // JSX tags
    { re: /\b[A-Za-z_]\w*(?=\s*\()/y, cls: "text-accent-bright" }, // calls
    { re: /\b\d+\b/y, cls: "text-amber-300" },
  ],
};

function highlight(code: string, lang: "json" | "tsx"): ReactNode[] {
  const out: ReactNode[] = [];
  let plain = "";
  let i = 0;
  const flush = () => {
    if (plain) out.push(plain);
    plain = "";
  };
  outer: while (i < code.length) {
    for (const { re, cls } of rules[lang]) {
      re.lastIndex = i;
      const m = re.exec(code);
      if (m && m[0].length > 0) {
        // don't start a match in the middle of an identifier
        if (/\w/.test(code[i - 1] ?? "") && /^\w/.test(m[0])) continue;
        flush();
        out.push(
          <span key={i} className={cls}>
            {m[0]}
          </span>,
        );
        i += m[0].length;
        continue outer;
      }
    }
    plain += code[i];
    i += 1;
  }
  flush();
  return out;
}

export default function CodeBlock({
  code,
  lang,
  caption,
}: {
  code: string;
  lang: "json" | "tsx";
  caption?: string;
}) {
  return (
    <figure className="my-8">
      <div className="glass overflow-hidden rounded-xl border border-line-strong">
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <span className="font-mono text-xs text-faint">{lang === "json" ? "JSON-LD" : "TypeScript"}</span>
        </div>
        <pre
          tabIndex={0}
          aria-label={caption ?? `${lang} code sample`}
          className="max-h-[32rem] overflow-auto p-5 font-mono text-[13px] leading-6 text-muted focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
        >
          <code>{highlight(code, lang)}</code>
        </pre>
      </div>
      {caption && <figcaption className="mt-3 text-small text-faint">{caption}</figcaption>}
    </figure>
  );
}
