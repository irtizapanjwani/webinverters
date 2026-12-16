"use client";

import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import SitePreview from "../lp/SitePreview";
import { CATEGORIES, PROJECTS } from "../portfolio/portfolioData";
import { PREVIEWS } from "../portfolio/previews";
import ProjectThumb from "./ProjectThumb";

/* Featured Work shows the same projects, covers and filters as the
 * Portfolio page, so a visitor who clicks through finds what they just saw. */
type Category = (typeof CATEGORIES)[number];

/** One row of four on the homepage, whichever filter is on. */
const ROW = 4;

const EASE = [0.22, 1, 0.36, 1] as const;

/** `compact` trims the section's own vertical padding for pages where it sits
 *  between other padded sections (the Pricing page), so the gaps above and
 *  below don't stack up. The landing page keeps the full spacing. */
export default function FeaturedWork({ compact = false }: { compact?: boolean } = {}) {
  const [hovered, setHovered] = useState<number | null>(null);
  /** Concept projects whose live site has been loaded by a first hover. */
  const [warm, setWarm] = useState<Set<string>>(() => new Set());
  const [activeCategory, setActiveCategory] = useState<Category>("ALL");
  const [hoveredCategory, setHoveredCategory] = useState<Category | null>(null);
  const reduce = useReducedMotion();
  const filterRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const filtered =
    activeCategory === "ALL"
      ? PROJECTS.slice(0, ROW)
      : PROJECTS.filter((p) => p.category === activeCategory).slice(0, ROW);

  return (
    <section className={compact ? "py-12 lg:py-14" : "py-18 lg:py-[140px]"} id="work">
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
        <div className="mb-10 sm:mb-16">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-[640px]">
              <span className="mb-2.5 block text-xs font-bold tracking-[0.18em] text-accent-2 uppercase">
                Featured Work
              </span>
              <h2 className="mb-5 font-display text-[clamp(23px,3.7vw,42px)] leading-[1.06] font-extrabold tracking-[-0.02em]">
                Projects that moved the <span className="text-accent">needle</span>
              </h2>
              <p className="text-[17px] leading-[1.6] text-ink-dim">
                A look at recent projects. Open any one to read the full case
                study.
              </p>
            </div>
            <Link
              href="/portfolio"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-border-strong bg-black/[0.02] px-6 py-3 text-sm font-bold transition-all duration-300 hover:-translate-y-0.5 hover:border-black/20 hover:bg-black/[0.05]"
            >
              VIEW PROJECTS
              <svg
                viewBox="0 0 16 16"
                fill="none"
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              >
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>

        {/* ---------- category filters ---------- */}
        <LayoutGroup>
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mb-10 flex flex-wrap gap-2 sm:gap-2.5"
          >
            {CATEGORIES.map((cat, i) => {
              const isActive = cat === activeCategory;
              const isHovered = cat === hoveredCategory;
              const showPill = hoveredCategory ? isHovered : isActive;
              return (
                <button
                  key={cat}
                  ref={(el) => { filterRefs.current[i] = el; }}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  onMouseEnter={() => setHoveredCategory(cat)}
                  onMouseLeave={() => setHoveredCategory(null)}
                  className="relative cursor-pointer px-5 py-2 text-[13px] font-semibold tracking-[0.04em] uppercase transition-colors duration-300"
                >
                  {showPill && (
                    <motion.span
                      layoutId="active-category-pill"
                      aria-hidden="true"
                      transition={reduce ? { duration: 0 } : { duration: 0.3, ease: EASE }}
                      className="absolute inset-0 rounded-full bg-accent"
                    />
                  )}
                  <span
                    className={`relative z-10 transition-colors duration-300 ${
                      showPill ? "text-white" : "text-ink-dim hover:text-ink"
                    }`}
                  >
                    {cat}
                  </span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        {/* ---------- project grid ---------- */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => {
              const globalIndex = PROJECTS.indexOf(project);
              const isHovered = hovered === globalIndex;
              const isAnyHovered = hovered !== null;
              const preview = PREVIEWS[project.slug];
              return (
                <motion.article
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { duration: 0.4, ease: EASE, layout: { duration: 0.4, ease: EASE } }
                  }
                  className="group block"
                  onMouseEnter={() => {
                    setHovered(globalIndex);
                    // A live concept site is only loaded once someone points at it.
                    if (preview?.site && !warm.has(project.slug)) setWarm(new Set(warm).add(project.slug));
                  }}
                  onMouseLeave={() => setHovered(null)}
                >
                  <Link href={`/portfolio/${project.slug}/`} className="block">
                    <div className="relative mb-3 aspect-[4/3] overflow-hidden rounded-[16px] bg-bg-alt">
                      <div
                        className={`absolute inset-0 transition-all duration-400 ease-[cubic-bezier(.2,.7,.3,1)] ${
                          isAnyHovered && !isHovered
                            ? "brightness-[0.65] saturate-[0.4]"
                            : isHovered && !preview
                              ? "scale-[1.04]"
                              : "scale-100"
                        }`}
                      >
                        {project.cover ? (
                          <Image
                            src={project.cover}
                            alt={project.coverAlt ?? project.title}
                            fill
                            className="object-cover"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          />
                        ) : (
                          <ProjectThumb project={project} />
                        )}
                      </div>
                      {/* Hover: the full homepage, scrolling top to bottom. A
                          screenshot glides down and eases back when the pointer
                          leaves; a concept site plays live in a scaled frame. */}
                      {preview?.shot && (
                        <div className="absolute inset-0 opacity-0 transition-opacity duration-300 [container-type:size] group-hover:opacity-100">
                          <Image
                            src={preview.shot.src}
                            alt=""
                            aria-hidden="true"
                            width={preview.shot.w}
                            height={preview.shot.h}
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            className="block h-auto w-full transition-transform duration-[1200ms] ease-in-out group-hover:translate-y-[calc(100cqh-100%)] group-hover:duration-[6000ms] motion-reduce:transition-none"
                          />
                        </div>
                      )}
                      {preview?.site && warm.has(project.slug) && (
                        <div className={`absolute inset-0 transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"}`}>
                          <SitePreview src={preview.site} title={`${project.title} website`} active={isHovered} aspect={4 / 3} />
                        </div>
                      )}
                    </div>
                    <div className="px-0.5">
                      <h3 className="mb-0.5 font-display text-[17px] font-bold tracking-[-0.01em]">
                        {project.title}
                      </h3>
                      <span className="text-[12px] font-medium tracking-[0.08em] text-ink-faint uppercase">
                        # {project.tag}
                      </span>
                    </div>
                  </Link>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
