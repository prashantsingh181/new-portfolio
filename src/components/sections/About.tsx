import Reveal from "@/components/ui/Reveal";
import OrbitGraphic from "@/components/ui/OrbitGraphic";
import { quickFacts, skillGroups } from "@/data/profile";

export default function About() {
  return (
    <section id="about" className="section relative z-10 border-t border-line">
      <div className="container-page grid gap-12 md:grid-cols-[1fr_1.6fr]">
        <Reveal>
          <div className="md:sticky md:top-28">
            <p className="eyebrow mb-4">About</p>
            <h2 className="text-h2 font-semibold text-fg">A bit about me</h2>

            <div className="mt-10 hidden md:block">
              <OrbitGraphic />
            </div>

            <dl className="glass mt-8 space-y-3 rounded-xl border border-line p-5 text-small">
              {quickFacts.map((fact) => (
                <div key={fact.label} className="flex items-baseline justify-between gap-4">
                  <dt className="shrink-0 font-mono text-xs uppercase tracking-wider text-faint">
                    {fact.label}
                  </dt>
                  <dd className="text-right text-fg">{fact.value}</dd>
                </div>
              ))}
              <div className="flex items-center justify-between gap-4 border-t border-line pt-3">
                <dt className="font-mono text-xs uppercase tracking-wider text-faint">Status</dt>
                <dd className="flex items-center gap-2 text-fg">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgb(52_211_153)]" />
                  Open to roles
                </dd>
              </div>
            </dl>
          </div>
        </Reveal>

        <div className="space-y-6">
          <Reveal delay={80}>
            <p className="text-body text-muted">
              I&apos;m a frontend engineer with 4.5+ years of experience building
              high-traffic, SEO-critical products in React, Next.js and TypeScript.
              At Shine.com, a job portal with around 3M sessions a month, I work across
              the candidate-facing pages, from Next.js micro-frontends through a
              NestJS BFF to Django REST APIs.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <p className="text-body text-muted">
              The work I enjoy most sits where engineering meets measurable
              outcomes: faster pages, better search visibility, and shared
              components other teams can build on. I&apos;m currently going deeper
              on the backend with Python and Django, and on using AI tools well in
              everyday engineering.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="space-y-5 pt-4">
              <p className="eyebrow">Toolbox</p>
              {skillGroups.map((group) => (
                <div key={group.label}>
                  <p className="mb-2 text-xs font-medium uppercase tracking-wider text-faint">
                    {group.label}
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="glass cursor-default rounded-full border border-line px-4 py-1.5 text-sm text-fg transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent-bright hover:shadow-[0_0_20px_-4px_var(--color-accent-soft)]"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
