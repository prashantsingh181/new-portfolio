/**
 * Shared renderer for social preview cards (Open Graph / X).
 * Used by app/opengraph-image.tsx and app/work/[slug]/opengraph-image.tsx.
 * Rendered once at build time — no runtime cost.
 *
 * Satori rules: every element with more than one child needs display:flex,
 * and only inline styles are supported (no Tailwind classes).
 */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_URL } from "@/data/profile";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

// Palette mirrors the @theme tokens in globals.css
const c = {
  bg: "#040a12",
  fg: "#eaf1f9",
  muted: "#9db0c6",
  faint: "#7a8da1",
  accent: "#38bdf8",
  accentBright: "#7dd3fc",
  accent2: "#818cf8",
  line: "rgba(130, 175, 230, 0.18)",
  surface: "rgba(18, 28, 46, 0.72)",
};

const domain = SITE_URL.replace(/^https?:\/\//, "");

async function loadFonts() {
  const dir = join(process.cwd(), "assets/og");
  const [regular, semibold, mono] = await Promise.all([
    readFile(join(dir, "Geist-Regular.ttf")),
    readFile(join(dir, "Geist-SemiBold.ttf")),
    readFile(join(dir, "GeistMono-Regular.ttf")),
  ]);
  return [
    { name: "Geist", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "Geist", data: semibold, weight: 600 as const, style: "normal" as const },
    { name: "Geist Mono", data: mono, weight: 400 as const, style: "normal" as const },
  ];
}

/** A small constellation in the top-right, echoing the site background. */
function Constellation() {
  const nodes: [number, number][] = [
    [880, 70], [985, 140], [1090, 95], [1140, 210], [1040, 260], [930, 220], [1110, 330],
  ];
  const links: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 1], [3, 6]];
  return (
    <svg
      width={ogSize.width}
      height={ogSize.height}
      viewBox={`0 0 ${ogSize.width} ${ogSize.height}`}
      style={{ position: "absolute", top: 0, left: 0 }}
    >
      {links.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]}
          stroke="rgba(125, 211, 252, 0.28)" strokeWidth={1.5}
        />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 1 ? 5 : 3.5} fill={i === 1 ? c.accent : "rgba(186, 230, 253, 0.75)"} />
      ))}
    </svg>
  );
}

type CardProps = {
  eyebrow: string;
  title: string;
  /** large hero-style title (home) vs. a multi-line case-study title */
  variant: "home" | "case";
  subtitle?: string;
  stats: { value: string; label: string }[];
  /** chips shown when there are no stats (e.g. the tech stack) */
  tags?: string[];
  footerLeft: string;
};

function Card({ eyebrow, title, variant, subtitle, stats, tags = [], footerLeft }: CardProps) {
  const titleSize = variant === "home" ? 104 : title.length > 52 ? 56 : 64;
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        padding: "64px 72px 56px",
        backgroundColor: c.bg,
        backgroundImage:
          "radial-gradient(circle at 85% 0%, rgba(56,189,248,0.20), transparent 45%), radial-gradient(circle at 0% 100%, rgba(129,140,248,0.16), transparent 45%)",
        fontFamily: "Geist",
        color: c.fg,
      }}
    >
      <Constellation />

      <div
        style={{
          display: "flex",
          fontFamily: "Geist Mono",
          fontSize: 22,
          letterSpacing: 5,
          textTransform: "uppercase",
          color: c.accent,
        }}
      >
        {eyebrow}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          marginTop: variant === "home" ? 28 : 24,
          maxWidth: variant === "home" ? 900 : 820,
          fontSize: titleSize,
          fontWeight: 600,
          lineHeight: 1.05,
          letterSpacing: variant === "home" ? -3 : -1.5,
        }}
      >
        <span>{title}</span>
        {variant === "home" && (
          <span style={{ color: c.accent, marginLeft: 4 }}>.</span>
        )}
      </div>

      {subtitle && (
        <div
          style={{
            display: "flex",
            marginTop: 22,
            maxWidth: variant === "home" ? 860 : 820,
            fontSize: variant === "home" ? 28 : 26,
            lineHeight: 1.4,
            color: c.muted,
          }}
        >
          {subtitle}
        </div>
      )}

      <div style={{ display: "flex", flexGrow: 1 }} />

      {stats.length > 0 && (
        <div style={{ display: "flex", gap: 16 }}>
          {stats.map((s) => (
            <div
              key={s.value + s.label}
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                padding: "18px 22px",
                borderRadius: 14,
                border: `1px solid ${c.line}`,
                backgroundColor: c.surface,
              }}
            >
              <div style={{ display: "flex", fontSize: 40, fontWeight: 600, color: c.accentBright }}>
                {s.value}
              </div>
              <div style={{ display: "flex", marginTop: 6, fontSize: 19, lineHeight: 1.3, color: c.muted }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      )}

      {stats.length === 0 && tags.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          {tags.map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                padding: "10px 20px",
                borderRadius: 999,
                border: `1px solid ${c.line}`,
                backgroundColor: c.surface,
                fontFamily: "Geist Mono",
                fontSize: 20,
                color: c.accentBright,
              }}
            >
              {t}
            </div>
          ))}
        </div>
      )}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 30,
          fontFamily: "Geist Mono",
          fontSize: 20,
          color: c.faint,
        }}
      >
        <span>{footerLeft}</span>
        <span style={{ color: c.muted }}>{domain}</span>
      </div>
    </div>
  );
}

export async function renderOgImage(props: CardProps) {
  return new ImageResponse(<Card {...props} />, {
    ...ogSize,
    fonts: await loadFonts(),
  });
}

/** Shorten long metric labels so the stat tiles stay on two lines. */
export function shortLabel(label: string, max = 48) {
  const clean = label.replace(/\s*\([^)]*\)/g, "").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" ")).trimEnd()}…`;
}

/** Trim to whole words for a one-or-two-line subtitle. */
export function clamp(text: string, max = 115) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,.;:—-]+$/, "").trimEnd()}…`;
}
