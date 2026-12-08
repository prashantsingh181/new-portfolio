import CareerConstellation from "@/components/CareerConstellation";
import Reveal from "@/components/ui/Reveal";
import { education, experiences } from "@/data/profile";

export default function Experience() {
  return (
    <section id="experience" className="section relative z-10 border-t border-line">
      <div className="container-page grid gap-12 md:grid-cols-[1fr_1.6fr]">
        <Reveal>
          <div className="md:sticky md:top-28">
            <p className="eyebrow mb-4">Career</p>
            <h2 className="text-h2 font-semibold text-fg">Where I&apos;ve worked</h2>
            <div className="mt-10 hidden md:block">
              <CareerConstellation
                stops={experiences.map(({ id, company, role, period }) => ({
                  id,
                  company,
                  role,
                  period,
                }))}
              />
            </div>
          </div>
        </Reveal>

        <div className="space-y-10">
          {experiences.map((exp, i) => (
            <Reveal key={exp.company} delay={i * 80}>
              <article id={exp.id} className="scroll-mt-28">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-h3 font-medium text-fg">
                    {exp.role} · <span className="text-accent-bright">{exp.company}</span>
                  </h3>
                  <span className="font-mono text-xs text-faint">
                    {exp.timeframe} · {exp.location}
                  </span>
                </div>
                <ul className="mt-3 space-y-2">
                  {exp.achievements.map((achievement) => (
                    <li key={achievement} className="relative pl-5 text-small text-muted">
                      <span className="absolute left-0 top-[0.55em] h-1.5 w-1.5 rounded-full bg-accent" />
                      {achievement}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}

          <Reveal delay={experiences.length * 80}>
            <div className="border-t border-line pt-8">
              <p className="eyebrow mb-4">Education</p>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-lg font-medium text-fg">{education.degree}</h3>
                <span className="font-mono text-xs text-faint">{education.timeframe}</span>
              </div>
              <p className="mt-1 text-small text-muted">{education.institution}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
