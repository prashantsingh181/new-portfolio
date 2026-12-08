/**
 * Decorative "planet with orbits" graphic matching the constellation theme.
 * Pure SVG + CSS; motion is disabled for prefers-reduced-motion.
 */
export default function OrbitGraphic({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`relative aspect-square w-40 ${className}`}>
      {/* soft glow */}
      <div className="absolute inset-6 rounded-full bg-accent-soft blur-2xl" />

      <svg viewBox="0 0 160 160" className="absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id="orbit-core" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="var(--color-accent-bright)" />
            <stop offset="60%" stopColor="var(--color-accent-dim)" />
            <stop offset="100%" stopColor="var(--color-accent-2)" />
          </radialGradient>
        </defs>
        <circle cx="80" cy="80" r="74" fill="none" stroke="var(--color-line)" />
        <circle cx="80" cy="80" r="52" fill="none" stroke="var(--color-line-strong)" strokeDasharray="2 5" />
        <circle cx="80" cy="80" r="16" fill="url(#orbit-core)" />
      </svg>

      {/* outer orbit: one satellite */}
      <div className="orbit-spin absolute inset-0">
        <span className="absolute left-1/2 top-[3px] h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-accent-bright shadow-[0_0_12px_var(--color-accent)]" />
      </div>
      {/* inner orbit: two smaller satellites */}
      <div className="orbit-spin-reverse absolute inset-[17.5%]">
        <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-2-bright" />
        <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-fg/70" />
      </div>
    </div>
  );
}
