import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/layout/Nav";
import ConstellationBackground from "@/components/backgrounds/ConstellationBackground";
import { person, SITE_URL } from "@/data/profile";
import { caseStudies, getCaseStudy } from "@/data/work";
import { Diagram } from "@/components/diagrams";
import RichBlocks from "@/components/rich-text/RichBlocks";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return {
    title: study.title,
    description: study.summary,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: {
      type: "article",
      url: `${SITE_URL}/work/${study.slug}`,
      title: study.title,
      description: study.summary,
    },
    twitter: {
      card: "summary_large_image",
      title: study.title,
      description: study.summary,
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const index = caseStudies.findIndex((c) => c.slug === study.slug);
  const next = caseStudies[(index + 1) % caseStudies.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: study.title,
    description: study.summary,
    author: { "@type": "Person", name: person.name, url: SITE_URL },
    url: `${SITE_URL}/work/${study.slug}`,
    image: study.images?.[0] ? `${SITE_URL}${study.images[0].src}` : undefined,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <ConstellationBackground />
      <Nav />
      <main id="main" className="relative z-10">
        <article className="container-page max-w-3xl pb-24 pt-32">
          <Link
            href="/#work"
            className="font-mono text-xs text-faint transition-colors hover:text-accent-bright"
          >
            ← All work
          </Link>

          <header className="mt-8">
            <p className="eyebrow mb-4">
              {study.org} · {study.year}
            </p>
            <h1 className="text-h1 font-semibold text-fg">{study.title}</h1>
            <p className="mt-5 text-body text-muted">{study.summary}</p>

            <dl className="mt-8 grid gap-4 text-small sm:grid-cols-2">
              <div>
                <dt className="text-faint">Role</dt>
                <dd className="mt-1 text-fg">{study.role}</dd>
              </div>
              <div>
                <dt className="text-faint">Stack</dt>
                <dd className="mt-1 text-fg">{study.stack.join(" · ")}</dd>
              </div>
            </dl>

            {study.links && study.links.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-3">
                {study.links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex rounded-full border border-line-strong px-4 py-1.5 text-sm text-fg transition-colors hover:border-accent hover:text-accent-bright"
                    >
                      {l.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </header>

          {study.metrics.length > 0 && (
            <div
              className={`mt-10 grid gap-px overflow-hidden rounded-xl border border-line bg-line ${
                study.metrics.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"
              }`}
            >
              {study.metrics.map((m) => (
                <div key={m.label} className="bg-bg/90 p-5">
                  <p className="font-mono text-h2 font-semibold text-accent-bright">{m.value}</p>
                  <p className="mt-1 text-small text-muted">{m.label}</p>
                </div>
              ))}
            </div>
          )}

          {study.images?.[0] && (
            <figure className="mt-10 overflow-hidden rounded-xl border border-line">
              <Image
                src={study.images[0].src}
                alt={study.images[0].alt}
                width={study.images[0].width}
                height={study.images[0].height}
                sizes="(min-width: 768px) 768px, 100vw"
                priority
                className="h-auto w-full"
              />
            </figure>
          )}

          <div className="mt-12 space-y-10">
            {study.sections.map((s, i) =>
              s.type === "diagram" ? (
                <Diagram key={`diagram-${i}`} id={s.id} />
              ) : (
              <section
                key={s.heading}
                className={s.type === "rich" ? "border-t border-line pt-10" : undefined}
              >
                <h2 className="text-h3 font-semibold text-fg">{s.heading}</h2>
                {s.type === "rich" ? (
                  <RichBlocks blocks={s.blocks} />
                ) : s.type === "text" ? (
                  s.body.map((p) => (
                    <p key={p} className="mt-3 text-body text-muted">
                      {p}
                    </p>
                  ))
                ) : (
                  <>
                    {s.intro && <p className="mt-3 text-body text-muted">{s.intro}</p>}
                    <ul className="mt-3 space-y-3">
                      {s.items.map((item) => (
                        <li key={item} className="relative pl-5 text-body text-muted">
                          <span className="absolute left-0 top-[0.7em] h-1.5 w-1.5 rounded-full bg-accent" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </section>
              ),
            )}
          </div>

          {study.images && study.images.length > 1 && (
            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {study.images.slice(1).map((im) => (
                <figure key={im.src} className="overflow-hidden rounded-xl border border-line">
                  <Image
                    src={im.src}
                    alt={im.alt}
                    width={im.width}
                    height={im.height}
                    sizes="(min-width: 768px) 384px, 100vw"
                    className="h-auto w-full"
                  />
                </figure>
              ))}
            </div>
          )}

          <nav aria-label="Next case study" className="mt-16 border-t border-line pt-8">
            <p className="text-xs uppercase tracking-wider text-faint">Next case study</p>
            <Link
              href={`/work/${next.slug}`}
              className="mt-2 inline-block text-h3 font-medium text-fg transition-colors hover:text-accent-bright"
            >
              {next.title} →
            </Link>
          </nav>
        </article>

        <footer className="container-page flex flex-col items-center justify-between gap-4 pb-12 text-sm text-faint sm:flex-row">
          <p>© 2026 {person.name}</p>
          <a href={`mailto:${person.email}`} className="transition-colors hover:text-fg">
            {person.email}
          </a>
        </footer>
      </main>
    </>
  );
}
