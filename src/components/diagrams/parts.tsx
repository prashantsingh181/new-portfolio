/**
 * Small building blocks shared by the case-study / blog diagrams.
 * Plain HTML + Tailwind so they reflow on mobile and stay readable by
 * screen readers (no text baked into images).
 */
import type { ReactNode } from "react";

export function DiagramFrame({
  label,
  caption,
  children,
}: {
  label: string;
  caption?: string;
  children: ReactNode;
}) {
  return (
    <figure className="glass my-10 rounded-xl border border-line p-5 sm:p-6">
      <p className="eyebrow mb-5 text-[11px]">{label}</p>
      {children}
      {caption && (
        <figcaption className="mt-5 border-t border-line pt-4 text-small text-faint">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/** Arrow between steps: points down on mobile, right on md+ (when horizontal). */
export function Arrow({ horizontal = true }: { horizontal?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center text-accent/70 ${
        horizontal ? "h-6 md:h-auto md:w-5" : "h-6"
      }`}
    >
      <svg
        viewBox="0 0 16 16"
        className={`h-4 w-4 ${horizontal ? "rotate-90 md:rotate-0" : "rotate-90"}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M2 8h11M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export function Node({
  title,
  detail,
  tone = "default",
  step,
}: {
  title: string;
  detail?: string;
  tone?: "default" | "accent" | "muted";
  step?: string;
}) {
  const toneCls =
    tone === "accent"
      ? "border-accent/50 bg-accent-soft"
      : tone === "muted"
        ? "border-line bg-bg/40"
        : "border-line-strong bg-surface";
  return (
    <div className={`flex-1 rounded-lg border px-3.5 py-3 ${toneCls}`}>
      {step && <p className="font-mono text-[11px] text-accent">{step}</p>}
      <p className={`text-sm font-medium ${tone === "muted" ? "text-muted" : "text-fg"}`}>
        {title}
      </p>
      {detail && <p className="mt-1 text-xs leading-relaxed text-muted">{detail}</p>}
    </div>
  );
}

/** Horizontal comparison bars. `value` is 0–100 (bar width, %). */
export function Bars({
  rows,
  srSummary,
}: {
  rows: { label: string; display: string; value: number; tone: "before" | "after" }[];
  srSummary: string;
}) {
  return (
    <div>
      <p className="sr-only">{srSummary}</p>
      <div aria-hidden="true" className="space-y-3">
        {rows.map((r) => (
          <div key={r.label} className="grid grid-cols-[4rem_1fr_auto] items-center gap-3">
            <span className="font-mono text-xs text-faint">{r.label}</span>
            {/* fixed-width track so bar lengths stay proportional at any viewport */}
            <div className="h-6">
              <div
                className={`h-full rounded-md ${
                  r.tone === "after"
                    ? "bg-gradient-to-r from-accent-dim to-accent-bright"
                    : "bg-line-strong"
                }`}
                style={{ width: `${Math.max(r.value, 3)}%` }}
              />
            </div>
            <span
              className={`min-w-[6.5rem] font-mono text-sm ${
                r.tone === "after" ? "text-accent-bright" : "text-muted"
              }`}
            >
              {r.display}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
