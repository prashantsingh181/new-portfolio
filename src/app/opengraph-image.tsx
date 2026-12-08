import { impact, person } from "@/data/profile";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = `${person.name} — ${person.title}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    variant: "home",
    eyebrow: person.title,
    title: person.name,
    subtitle: "High-traffic, SEO-critical web products in React, Next.js and TypeScript.",
    stats: impact.slice(0, 3).map((s) => ({ value: s.value, label: s.label })),
    footerLeft: "Open to senior frontend roles · Delhi NCR",
  });
}
