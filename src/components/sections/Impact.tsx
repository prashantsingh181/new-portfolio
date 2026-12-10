import Reveal from "@/components/ui/Reveal";
import { impact } from "@/data/profile";

/** Headline numbers, shown right under the hero. */
export default function Impact() {
  return (
    <section aria-label="Impact in numbers" className="relative z-10 pb-8">
      <div className="container-page">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-4">
          {impact.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 80} className="h-full">
              <div className="flex h-full flex-col items-center bg-bg/90 p-5 text-center sm:p-6">
                <p className="font-mono text-h1 font-semibold text-accent-bright">{stat.value}</p>
                <p className="mt-2 text-small text-muted">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
