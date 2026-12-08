"use client";

import { useEffect, useMemo, useState } from "react";

type Tab = { name: string; code: string };

const TABS: Tab[] = [
  {
    name: "profile.ts",
    code: `const engineer = {
  name: "Prashant Singh",
  role: "Senior Frontend Engineer",
  stack: ["TypeScript", "React", "Next.js"],
  openToWork: true,
};

export function hire(dev = engineer) {
  return \`Let's build something fast.\`;
}`,
  },
  {
    name: "focus.ts",
    code: `// what I care about
const focus = {
  frontend: ["Next.js", "React", "Tailwind"],
  backend: ["NestJS", "Django REST"],
  craft: ["performance", "SEO", "a11y"],
};

focus.craft.forEach((c) => ship(c));`,
  },
];

/* --- tiny syntax tokenizer (JS/TS subset) --- */
const KEYWORDS = new Set([
  "const", "let", "var", "function", "return", "export", "import", "from",
  "new", "true", "false", "null", "type", "async", "await", "if", "else",
]);

const COLORS = {
  keyword: "#c4b5fd", // violet
  string: "#7dd3fc", // sky
  number: "#fbbf24", // amber
  func: "#38bdf8", // sky-bright
  comment: "#5c6b80", // slate
  punct: "#8aa0b6", // slate-light
  ident: "#dbe4ee", // near-white
  key: "#a5f3fc", // object keys
} as const;

type Token = { value: string; color: string };

const TOKEN_RE =
  /(`[^`]*`|"[^"]*"|'[^']*')|(\d+(?:\.\d+)?)|([A-Za-z_$][\w$]*)|(\s+)|([^\sA-Za-z0-9_$])/g;

function tokenize(line: string): Token[] {
  if (line.trim().startsWith("//")) {
    return [{ value: line, color: COLORS.comment }];
  }
  const out: Token[] = [];
  let m: RegExpExecArray | null;
  TOKEN_RE.lastIndex = 0;
  while ((m = TOKEN_RE.exec(line))) {
    const [, str, num, ident, ws, punct] = m;
    if (str) out.push({ value: str, color: COLORS.string });
    else if (num) out.push({ value: num, color: COLORS.number });
    else if (ident) {
      let color: string = COLORS.ident;
      if (KEYWORDS.has(ident)) color = COLORS.keyword;
      else {
        const rest = line.slice(m.index + ident.length);
        if (/^\s*\(/.test(rest)) color = COLORS.func;
        else if (/^\s*:/.test(rest)) color = COLORS.key;
      }
      out.push({ value: ident, color });
    } else if (ws) out.push({ value: ws, color: COLORS.ident });
    else if (punct) out.push({ value: punct, color: COLORS.punct });
  }
  return out;
}

function renderTokens(tokens: Token[], limit: number) {
  const spans: React.ReactNode[] = [];
  let count = 0;
  for (let i = 0; i < tokens.length && count < limit; i++) {
    const t = tokens[i];
    const take = Math.min(t.value.length, limit - count);
    spans.push(
      <span key={i} style={{ color: t.color }}>
        {t.value.slice(0, take)}
      </span>,
    );
    count += take;
  }
  return spans;
}

export default function CodeEditor() {
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const tab = TABS[active];
  const lines = useMemo(() => tab.code.split("\n"), [tab]);
  const tokenLines = useMemo(() => lines.map(tokenize), [lines]);
  const total = tab.code.length;

  // Typewriter: retype whenever the active tab changes.
  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(total);
      return;
    }
    setShown(0);
    let n = 0;
    let id = window.setTimeout(function tick() {
      n += 1;
      setShown(n);
      if (n < total) id = window.setTimeout(tick, 22);
    }, 250);
    return () => window.clearTimeout(id);
  }, [active, total]);

  // Locate the caret (line + column) for the current character count.
  let caretLine = lines.length - 1;
  let caretCol = lines[caretLine].length;
  let acc = 0;
  for (let li = 0; li < lines.length; li++) {
    const len = lines[li].length;
    if (shown <= acc + len) {
      caretLine = li;
      caretCol = shown - acc;
      break;
    }
    acc += len + 1; // + newline
  }

  return (
    <div style={{ perspective: "1200px" }}>
      <div
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          setTilt({ x: -py * 5, y: px * 5 });
        }}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: "transform 0.25s ease-out",
        }}
        className="glass overflow-hidden rounded-xl border border-line-strong shadow-2xl shadow-black/40"
      >
        {/* Title bar */}
        <div className="flex items-center gap-2 border-b border-line bg-white/[0.03] px-4 py-3">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-red-400/80" />
            <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
            <span className="h-3 w-3 rounded-full bg-green-400/80" />
          </div>
          <div className="ml-3 flex gap-1">
            {TABS.map((t, i) => (
              <button
                key={t.name}
                onClick={() => setActive(i)}
                className={`rounded-md px-3 py-1 font-mono text-xs transition-colors ${
                  i === active
                    ? "bg-white/[0.06] text-fg"
                    : "text-faint hover:text-muted"
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>
        </div>

        {/* Code body */}
        <div
          tabIndex={0}
          role="region"
          aria-label={`Code sample: ${tab.name}`}
          className="flex overflow-x-auto p-4 font-mono text-[13px] leading-6 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
        >
          {/* line numbers */}
          <div className="select-none pr-4 text-right text-faint">
            {lines.map((_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>
          {/* code */}
          <pre className="whitespace-pre">
            {tokenLines.map((tokens, li) => {
              const visible =
                li < caretLine
                  ? lines[li].length
                  : li === caretLine
                    ? caretCol
                    : 0;
              return (
                <div key={li} className="min-h-6">
                  {renderTokens(tokens, visible)}
                  {li === caretLine && <span className="code-caret" />}
                </div>
              );
            })}
          </pre>
        </div>
      </div>
    </div>
  );
}
