import ProjectCard, { type ProjectCardData } from "@/components/ProjectCard";
import Reveal from "@/components/ui/Reveal";
import { caseStudies, sideProjects, type CaseStudy } from "@/data/work";

const toCard = (c: CaseStudy): ProjectCardData => ({
  title: c.title,
  eyebrow: `${c.org} · ${c.year}`,
  description: c.summary,
  tags: c.stack.slice(0, 4),
  href: `/work/${c.slug}`,
  image: c.images?.[0],
  metric: c.images?.length ? undefined : c.metrics[0],
});

function Group({ label, cards, cols }: { label: string; cards: ProjectCardData[]; cols: string }) {
  return (
    <div>
      <Reveal>
        <p className="mb-5 text-xs font-medium uppercase tracking-wider text-faint">{label}</p>
      </Reveal>
      <ul className={`grid gap-6 ${cols}`}>
        {cards.map((card, i) => (
          <li key={card.href}>
            <Reveal delay={i * 100} className="h-full">
              <ProjectCard project={card} />
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Projects() {
  const shine = caseStudies.filter((c) => c.org.includes("Shine")).map(toCard);
  const earlier = caseStudies.filter((c) => !c.org.includes("Shine")).map(toCard);
  const side: ProjectCardData[] = sideProjects.map((p) => ({
    title: p.title,
    eyebrow: `Side project · ${p.year}`,
    description: p.description,
    tags: p.tags,
    href: p.href,
    external: true,
    image: p.image,
  }));

  return (
    <section id="work" className="section relative z-10 border-t border-line">
      <div className="container-page space-y-14">
        <Reveal>
          <div>
            <p className="eyebrow mb-4">Selected work</p>
            <h2 className="text-h2 font-semibold text-fg">Case studies</h2>
            <p className="mt-3 max-w-xl text-body text-muted">
              The problem, what I did, and what changed — for the work I&apos;m
              proudest of.
            </p>
          </div>
        </Reveal>

        <Group label="At Shine.com" cards={shine} cols="md:grid-cols-2" />
        <Group label="At Blink Corps" cards={earlier} cols="sm:grid-cols-2 lg:grid-cols-3" />
        <Group label="Side projects" cards={side} cols="sm:grid-cols-2 lg:grid-cols-3" />
      </div>
    </section>
  );
}
