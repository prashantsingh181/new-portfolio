import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/layout/Nav";
import ConstellationBackground from "@/components/backgrounds/ConstellationBackground";
import RequestedPath from "@/components/ui/RequestedPath";
import { SITE_URL } from "@/data/profile";
import { caseStudies } from "@/data/work";

export const metadata: Metadata = {
  title: "Page not found",
};

const domain = SITE_URL.replace(/^https?:\/\//, "");

export default function NotFound() {
  return (
    <>
      <ConstellationBackground />
      <Nav />
      <main id="main" className="relative z-10 flex flex-1 items-center">
        <div className="container-page grid grid-cols-1 items-center gap-12 py-32 md:grid-cols-2 md:gap-8">
          <div className="hero-in">
            <p className="eyebrow mb-6">Error 404</p>
            <h1 className="text-h1 font-semibold text-fg sm:text-display">
              Lost in the<br />
              constellation<span className="text-accent">.</span>
            </h1>
            <p className="mt-6 max-w-md text-body text-muted text-balance">
              This page doesn&apos;t exist, or it moved when I rebuilt the site. Head back
              home, or jump straight into some of my work.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/"
                className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-black transition-colors hover:bg-accent-bright"
              >
                Back home
              </Link>
              <Link
                href="/#work"
                className="rounded-full border border-line-strong px-6 py-3 text-sm font-medium text-fg transition-colors hover:bg-surface-2"
              >
                See my work
              </Link>
            </div>
          </div>

          <div className="w-full min-w-0 space-y-6">
            {/* terminal-style "response" — decorative, but readable by screen readers */}
            <div className="glass overflow-hidden rounded-xl border border-line-strong shadow-2xl shadow-black/40">
              <div className="flex items-center gap-2 border-b border-line px-4 py-3">
                <span aria-hidden="true" className="h-3 w-3 rounded-full bg-red-400/80" />
                <span aria-hidden="true" className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span aria-hidden="true" className="h-3 w-3 rounded-full bg-emerald-400/80" />
                <span className="ml-3 font-mono text-xs text-faint">terminal</span>
              </div>
              <pre className="whitespace-pre-wrap break-words p-5 font-mono text-[13px] leading-7 text-muted">
                <code>
                  <span className="text-faint">$ </span>
                  <span className="text-fg">curl -I {domain}</span>
                  <span className="text-accent-bright"><RequestedPath /></span>
                  {"\n"}
                  <span className="text-accent-2-bright">HTTP/2 404</span>
                  {"\n"}
                  <span className="text-faint">x-status:</span> page drifted out of orbit
                  {"\n"}
                  <span className="text-faint">x-suggestion:</span> try one of the routes below
                </code>
              </pre>
            </div>

            <nav aria-label="Case studies" className="glass rounded-xl border border-line p-5">
              <p className="mb-3 font-mono text-xs uppercase tracking-widest text-faint">
                Case studies
              </p>
              <ul className="space-y-1">
                {caseStudies.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/work/${c.slug}`}
                      className="group flex items-baseline justify-between gap-4 rounded-md px-2 py-2 text-sm text-muted transition-colors hover:bg-surface-2 hover:text-fg focus-visible:outline-2 focus-visible:outline-accent"
                    >
                      <span>{c.title}</span>
                      <span
                        aria-hidden="true"
                        className="text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-accent-bright"
                      >
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </main>
    </>
  );
}
