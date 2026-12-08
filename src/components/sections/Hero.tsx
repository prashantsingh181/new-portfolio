import CodeEditor from "@/components/CodeEditor";
import Reveal from "@/components/ui/Reveal";
import { person } from "@/data/profile";

export default function Hero() {
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden">
      <div className="container-page relative z-10 grid grid-cols-1 items-center gap-12 py-28 md:grid-cols-2 md:gap-8">
        {/* Left: intro — server-rendered and visible on first paint (no JS reveal),
            since this text is the page's Largest Contentful Paint. */}
        <div className="hero-in">
          <p className="eyebrow mb-6">{person.title}</p>
          <h1 className="text-display font-semibold text-fg">
            Prashant
            <br />
            Singh<span className="text-accent">.</span>
          </h1>
          <p className="mt-6 max-w-md text-body text-muted text-balance">{person.tagline}</p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs text-muted">
            <span aria-hidden="true" className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to senior frontend roles · {person.location}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-black transition-colors hover:bg-accent-bright"
            >
              View work
            </a>
            <a
              href={person.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-line-strong px-6 py-3 text-sm font-medium text-fg transition-colors hover:bg-surface-2"
            >
              Résumé<span className="sr-only"> (PDF, opens in a new tab)</span>
            </a>
          </div>
        </div>

        {/* Right: interactive animated code editor */}
        <Reveal delay={200} className="w-full min-w-0">
          <CodeEditor />
        </Reveal>
      </div>

      {/* Fade into the next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bg to-transparent" />
    </section>
  );
}
