"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

export type ProjectCardData = {
  title: string;
  eyebrow: string;
  description: string;
  tags: string[];
  href: string;
  /** internal case study link vs. external live site */
  external?: boolean;
  image?: { src: string; width: number; height: number; alt: string };
  metric?: { value: string; label: string };
};

export default function ProjectCard({ project }: { project: ProjectCardData }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glow, setGlow] = useState({ x: 50, y: 50 });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setTilt({ x: -(py - 0.5) * 6, y: (px - 0.5) * 6 });
    setGlow({ x: px * 100, y: py * 100 });
  }

  function reset() {
    setTilt({ x: 0, y: 0 });
    setGlow({ x: 50, y: 50 });
  }

  const body = (
    <>
      {project.image && (
        <div className="relative mb-5 aspect-[16/9] overflow-hidden rounded-lg border border-line">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      )}
      <div className="mb-3 flex items-center justify-between gap-4">
        <span className="font-mono text-xs text-faint">{project.eyebrow}</span>
        <span
          aria-hidden
          className="text-faint transition-transform group-hover:translate-x-1 group-hover:text-accent-2-bright"
        >
          {project.external ? "↗" : "→"}
        </span>
      </div>
      <h3 className="mb-2 text-h3 font-medium text-fg">{project.title}</h3>
      <p className="mb-5 flex-1 text-small text-muted">{project.description}</p>
      {project.metric && (
        <p className="mb-5 text-small">
          <span className="font-mono font-semibold text-accent-bright">{project.metric.value}</span>{" "}
          <span className="text-muted">{project.metric.label}</span>
        </p>
      )}
      <ul className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-md bg-accent-2-soft px-2 py-1 font-mono text-xs text-accent-2-bright"
          >
            {tag}
          </li>
        ))}
      </ul>
    </>
  );

  const className =
    "glass group relative flex h-full flex-col rounded-xl border border-line p-6 transition-colors hover:border-line-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className="h-full"
      style={{
        transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform 0.2s ease-out",
      }}
    >
      {project.external ? (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className={className}
          style={{
            backgroundImage: `radial-gradient(240px circle at ${glow.x}% ${glow.y}%, var(--color-accent-soft), transparent 70%)`,
          }}
        >
          {body}
        </a>
      ) : (
        <Link
          href={project.href}
          className={className}
          style={{
            backgroundImage: `radial-gradient(240px circle at ${glow.x}% ${glow.y}%, var(--color-accent-soft), transparent 70%)`,
          }}
        >
          {body}
        </Link>
      )}
    </div>
  );
}
