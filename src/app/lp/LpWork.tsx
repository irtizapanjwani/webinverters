"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PROJECTS, type Project } from "../portfolio/portfolioData";
import SitePreview from "./SitePreview";

/** One entry per project in the grid. Client sites show a full-page homepage
 *  screenshot (`shot`, same width, any height) that scrolls on hover; concept
 *  projects show their site from app/showcase, live and scaled down (`site`). */
const ITEMS: Record<string, { shot?: { src: string; w: number; h: number }; site?: string }> = {
  "bwaraat-academy-lms": { shot: { src: "/portfolio/bwaraat-full.webp", w: 800, h: 2682 } },
  "vekat-group": { shot: { src: "/portfolio/vekat-full.webp", w: 800, h: 3013 } },
  "home-bridge-cooperative": { shot: { src: "/portfolio/homebridge-full-v2.webp", w: 800, h: 4512 } },
  "jrapha-care-pharmacy": { shot: { src: "/portfolio/jrapha-full.webp", w: 800, h: 4551 } },
  "smarty-parrot": { shot: { src: "/portfolio/smartyparrot-full.webp", w: 800, h: 2402 } },
  "amplify-total-experience": { shot: { src: "/portfolio/amplify-full.webp", w: 800, h: 3554 } },
  "raga-fashion": { shot: { src: "/portfolio/raga-full.webp", w: 800, h: 3815 } },
  "le-leo-residences": { shot: { src: "/portfolio/leleo-full.webp", w: 800, h: 4316 } },
  "maren-fashion-store": { site: "/showcase/maren/" },
  "waybill-logistics": { site: "/showcase/waybill/" },
  "tempo-fitness-app": { site: "/showcase/tempo/" },
  "courtside-booking": { site: "/showcase/courtside/" },
  "ledgerly-finance": { site: "/showcase/ledgerly/" },
  "saffron-table": { site: "/showcase/saffron/" },
};
const WORK = PROJECTS.filter((p) => ITEMS[p.slug]);
const FILTERS = [
  { label: "All", category: null },
  { label: "Websites", category: "WEBSITE" },
  { label: "Web Apps", category: "WEB APP" },
  { label: "Mobile Apps", category: "MOBILE APP" },
] as const;

/** Card shape, width over height (16/11). */
const ASPECT = 16 / 11;

/**
 * One project card. The frame opens the case study. Hover (or, on touch
 * screens, the card sitting mid-screen) scrolls a client screenshot from top
 * to bottom, or scrolls a live concept site through its sections.
 */
function WorkCard({ p }: { p: Project }) {
  const item = ITEMS[p.slug];
  const ref = useRef<HTMLElement>(null);
  const [hover, setHover] = useState(false);
  const [inView, setInView] = useState(false);

  /* Touch screens have no hover, so a live site scrolls while its card sits
     in the middle of the screen. */
  useEffect(() => {
    const el = ref.current;
    if (!el || !item.site || !window.matchMedia("(hover: none)").matches) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "-25% 0px -25% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [item.site]);

  const url = p.concept ? item.site : p.client.url;

  return (
    <article ref={ref} className="group" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <a
        href={`/portfolio/${p.slug}/`}
        aria-label={`${p.title}: view case study`}
        className="relative block aspect-[16/11] overflow-hidden rounded-[12px] border border-border-strong shadow-[0_18px_40px_-24px_rgba(11,17,32,0.35)] transition-[transform,box-shadow] duration-300 [container-type:size] group-hover:-translate-y-1.5 group-hover:shadow-[0_28px_50px_-24px_rgba(25,92,241,0.5)]"
        style={{ background: item.site ? p.theme.from : "#fff" }}
      >
        {item.shot ? (
          /* Taller than the frame: hover glides it up to its bottom edge
             (slowly), and it eases back when the pointer leaves. */
          <Image
            src={item.shot.src}
            alt={`${p.title} homepage`}
            width={item.shot.w}
            height={item.shot.h}
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
            className="block h-auto w-full transition-transform duration-[1200ms] ease-in-out group-hover:translate-y-[calc(100cqh-100%)] group-hover:duration-[6000ms] motion-reduce:transition-none"
          />
        ) : (
          <>
            <SitePreview src={item.site!} title={`${p.title} website`} active={hover || inView} aspect={ASPECT} />
            {/* Keeps clicks on the card link instead of inside the live site. */}
            <span aria-hidden="true" className="absolute inset-0" />
          </>
        )}
      </a>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-[17px] font-bold text-ink">
            <a href={`/portfolio/${p.slug}/`} className="transition-colors hover:text-accent">{p.title}</a>
          </h3>
          <p className="mt-0.5 truncate text-[13.5px] text-ink-dim">{p.tag}</p>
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
    </article>
  );
}

/**
 * "Our work": filter buttons over a three-column grid of every portfolio
 * project (see WorkCard).
 */
export default function LpWork() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>(FILTERS[0]);
  const shown = WORK.filter((p) => !filter.category || p.category === filter.category);

  return (
    <section id="work" className="bg-white py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        <div className="mx-auto mb-10 max-w-[760px] text-center">
          <h2 className="font-display text-[clamp(28px,3.6vw,46px)] leading-[1.1] font-extrabold tracking-[-0.02em] text-ink">
            Websites We&apos;ve <span className="text-accent">Designed &amp; Built</span>
          </h2>
          <p className="mt-4 text-[16.5px] leading-[1.7] text-ink-dim">
            Recent projects for clients in the US, UK, Nigeria and Lebanon. Each one was designed around the business it serves.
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
