"use client";

import { useEffect, useState } from "react";

type Stop = { id: string; company: string; role: string; period: string };

/**
 * Sticky "constellation" of career stops: each role is a star on a connected
 * path. The role currently in view glows; clicking a star scrolls to it.
 */
export default function CareerConstellation({ stops }: { stops: Stop[] }) {
  const [active, setActive] = useState(stops[0]?.id ?? "");

  useEffect(() => {
    const els = stops
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [stops]);

  const activeIndex = stops.findIndex((s) => s.id === active);

  return (
    <nav aria-label="Career timeline" className="relative">
      <ol className="relative space-y-7">
        {/* the path connecting the stars */}
        <span
          aria-hidden
          className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-accent/60 via-line-strong to-transparent"
        />
        {stops.map((stop, i) => {
          const isActive = stop.id === active;
          const isPast = activeIndex >= 0 && i < activeIndex;
          return (
            <li key={stop.id} className="relative pl-8">
              <span
                aria-hidden
                className={`absolute left-0 top-1 flex h-[15px] w-[15px] items-center justify-center rounded-full border transition-all duration-500 ${
                  isActive
                    ? "border-accent bg-accent-soft shadow-[0_0_16px_var(--color-accent)]"
                    : "border-line-strong bg-bg"
                }`}
              >
                <span
                  className={`h-[5px] w-[5px] rounded-full transition-colors duration-500 ${
                    isActive ? "bg-accent-bright" : isPast ? "bg-muted" : "bg-faint"
                  }`}
                />
              </span>
              <a
                href={`#${stop.id}`}
                aria-current={isActive ? "true" : undefined}
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <span className="block font-mono text-xs text-faint">{stop.period}</span>
                <span
                  className={`mt-0.5 block text-sm transition-colors duration-300 ${
                    isActive ? "text-fg" : "text-muted group-hover:text-fg"
                  }`}
                >
                  {stop.company}
                </span>
                <span className="block text-xs text-faint">{stop.role}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
