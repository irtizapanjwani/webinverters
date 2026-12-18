"use client";

import Image from "next/image";
import { useState } from "react";
import { PROJECTS, type Project } from "../portfolio/portfolioData";

const FILTERS = [
  { label: "All", category: null },
  { label: "Websites", category: "WEBSITE" },
  { label: "Web Apps", category: "WEB APP" },
] as const;

/**
 * One project card: at rest, the real homepage's hero section only. The
 * frame opens the case study. Hover fades the hero away and scrolls the
 * whole homepage from top to bottom (slowly), easing back when the pointer
 * leaves.
 */
function WorkCard({ p }: { p: Project }) {
  return (
    <article className="group">
      <a
        href={`/portfolio/${p.slug}/`}
        aria-label={`${p.title}: view case study`}
        className="relative block aspect-[16/11] overflow-hidden rounded-[12px] border border-border-strong bg-white shadow-[0_18px_40px_-24px_rgba(11,17,32,0.35)] transition-[transform,box-shadow] duration-300 [container-type:size] group-hover:-translate-y-1.5 group-hover:shadow-[0_28px_50px_-24px_rgba(25,92,241,0.5)]"
      >
        <Image
          src={p.screenshot.src}
          alt={`${p.title} homepage`}
          width={p.screenshot.w}
          height={p.screenshot.h}
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="block h-auto w-full transition-transform duration-[1200ms] ease-in-out group-hover:translate-y-[calc(100cqh-100%)] group-hover:duration-[6000ms] motion-reduce:transition-none"
        />
        <Image
          src={p.cover.src}
          alt=""
          aria-hidden="true"
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-opacity duration-300 group-hover:opacity-0"
          style={{ objectPosition: `${p.cover.x ?? 50}% 0%` }}
        />
      </a>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-[17px] font-bold text-ink">
            <a href={`/portfolio/${p.slug}/`} className="transition-colors hover:text-accent">{p.title}</a>
          </h3>
          <p className="mt-0.5 truncate text-[13.5px] text-ink-dim">{p.tag}</p>
        </div>
        <a
          href={p.client.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-[10px] bg-accent px-3.5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-accent-lift"
        >
          Visit site
          <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 17L17 7M9 7h8v8" />
          </svg>
        </a>
      </div>
    </article>
  );
}

/**
 * "Our work": filter buttons over a three-column grid of every portfolio
 * project (see WorkCard).
 */
export default function LpWork() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>(FILTERS[0]);
  const shown = PROJECTS.filter((p) => !filter.category || p.category === filter.category);

  return (
    <section id="work" className="bg-white py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        <div className="mx-auto mb-10 max-w-[760px] text-center">
          <h2 className="font-display text-[clamp(28px,3.6vw,46px)] leading-[1.1] font-extrabold tracking-[-0.02em] text-ink">
            Websites We&apos;ve <span className="text-accent">Designed &amp; Built</span>
          </h2>
          <p className="mt-4 text-[16.5px] leading-[1.7] text-ink-dim">
            Recent projects for clients in the US, UK, Canada, UAE and across the world. Each one was designed around the business it serves.
          </p>
        </div>

        <div role="tablist" aria-label="Filter projects" className="mb-10 flex flex-wrap justify-center gap-2.5 sm:gap-3">
          {FILTERS.map((f) => (
            <button
              key={f.label}
              type="button"
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`cursor-pointer rounded-[10px] border-2 px-5 py-2.5 text-[14.5px] font-bold transition-colors sm:px-6 ${
                filter === f ? "border-accent bg-accent text-white" : "border-ink/80 bg-white text-ink hover:border-accent hover:text-accent"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7 lg:[&>*:last-child:nth-child(3n+1)]:col-start-2">
          {shown.map((p) => (
            <WorkCard key={p.slug} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
