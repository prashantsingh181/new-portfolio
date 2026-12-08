import { person } from "@/data/profile";
import { caseStudies, getCaseStudy } from "@/data/work";
import { ogContentType, ogSize, renderOgImage, shortLabel, clamp } from "@/lib/og";

export const alt = `Case study by ${person.name}`;
export const size = ogSize;
export const contentType = ogContentType;
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug)!;
  return renderOgImage({
    variant: "case",
    eyebrow: `Case study · ${study.org}`,
    title: study.title,
    // no metrics → describe the project instead of leaving the card empty
    subtitle: study.metrics.length === 0 ? clamp(study.summary) : undefined,
    stats: study.metrics.slice(0, 3).map((m) => ({ value: m.value, label: shortLabel(m.label) })),
    tags: study.stack.slice(0, 5),
    footerLeft: `${person.name} · ${person.title}`,
  });
}
