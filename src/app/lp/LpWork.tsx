"use client";

import Image from "next/image";
import { useState } from "react";
import { PROJECTS } from "../portfolio/portfolioData";

/** Homepage screenshots, one per project, with the filter each belongs to.
 *  Concept projects keep their "Concept" label, as on the Portfolio page. */
const SHOTS: Record<string, { src: string; group: string }> = {
  "bwaraat-academy-lms": { src: "/portfolio/bwaraat-desktop.webp", group: "Healthcare & Education" },
  "jrapha-care-pharmacy": { src: "/portfolio/jrapha-desktop.webp", group: "Healthcare & Education" },
  "vekat-group": { src: "/portfolio/vekat-desktop.webp", group: "Business & Finance" },
  "home-bridge-cooperative": { src: "/portfolio/homebridge-desktop.webp", group: "Business & Finance" },
  "courtside-booking": { src: "/portfolio/courtside-desktop.webp", group: "Concepts" },
  "ledgerly-finance": { src: "/portfolio/ledgerly-desktop.webp", group: "Concepts" },
};
const WORK = PROJECTS.filter((p) => SHOTS[p.slug]);
const FILTERS = ["All", "Healthcare & Education", "Business & Finance", "Concepts"];

/**
 * "Our work": filter buttons over a three-column grid of homepage
 * screenshots, laid out like a classic agency portfolio. Hover lifts a card
 * and shows the project name and, for live sites, a "Visit site" link.
 */
export default function LpWork() {
  const [filter, setFilter] = useState("All");
  const shown = WORK.filter((p) => filter === "All" || SHOTS[p.slug].group === filter);

  return (
    <section id="work" className="bg-white py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        <div className="mx-auto mb-10 max-w-[760px] text-center">
          <h2 className="font-display text-[clamp(28px,3.6vw,46px)] leading-[1.1] font-extrabold tracking-[-0.02em] text-ink">
            Websites We&apos;ve <span className="text-accent">Designed &amp; Built</span>
          </h2>
          <p className="mt-4 text-[16.5px] leading-[1.7] text-ink-dim">
            Recent projects for clients in the UK and Nigeria, plus two concepts we designed in-house. Each one was designed around the business it serves.
          </p>
        </div>

        <div role="tablist" aria-label="Filter projects" className="mb-10 flex flex-wrap justify-center gap-2.5 sm:gap-3">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`cursor-pointer rounded-[10px] border-2 px-5 py-2.5 text-[14.5px] font-bold transition-colors sm:px-6 ${
                filter === f ? "border-accent bg-accent text-white" : "border-ink/80 bg-white text-ink hover:border-accent hover:text-accent"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {shown.map((p) => {
            const shot = SHOTS[p.slug];
            const url = p.concept ? undefined : p.client.url;
            return (
              <article
                key={p.slug}
                className="group relative aspect-[16/11] overflow-hidden rounded-[12px] border border-border-strong bg-white shadow-[0_18px_40px_-24px_rgba(11,17,32,0.35)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_50px_-24px_rgba(25,92,241,0.5)]"
              >
                <Image
                  src={shot.src}
                  alt={`${p.title} homepage`}
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  className={`object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/30 to-transparent p-5 opacity-0 transition-opacity duration-300 group-focus-within:opacity-100 group-hover:opacity-100">
                  <div className="flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="truncate text-[17px] font-bold text-white">{p.title}</h3>
                      <p className="mt-0.5 truncate text-[13px] text-white/80">
                        {p.tag}
                        {p.concept ? " · Concept" : ""}
                      </p>
                    </div>
                    {url && (
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-[10px] bg-accent px-3.5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-accent-lift"
                      >
                        Visit site
                        <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M7 17L17 7M9 7h8v8" />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
