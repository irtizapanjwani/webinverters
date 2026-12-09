"use client";

import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import ContactSection from "../components/ContactSection";
import Locations from "../components/Locations";
import PageHero from "../components/PageHero";
import ProjectThumb from "../components/ProjectThumb";
import { CATEGORIES, PROJECTS } from "./portfolioData";

type Category = (typeof CATEGORIES)[number];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("ALL");
  const [hoveredCategory, setHoveredCategory] = useState<Category | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filtered =
    activeCategory === "ALL"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="relative w-full bg-bg">
      {/* Dark hero backdrop — gives the navbar the same transparent/white text look as the landing page */}
      <div className="absolute inset-x-0 top-0 z-0 h-[340px] bg-ink lg:h-[400px]" />

      <Nav />

      <main id="top" className="relative z-10">
        <PageHero
          eyebrow="Selected Work"
          title="Crafted with passion"
          description="Websites, web apps and mobile apps we have designed and built for clients across education, healthcare, finance and more, plus a few concept projects from our studio."
        />

        {/* White content area */}
        <div className="py-16 lg:py-20">
          <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
            {/* Category filters */}
            <LayoutGroup>
              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="mb-12 flex flex-wrap gap-2 sm:gap-2.5"
              >
                {CATEGORIES.map((cat) => {
                  const isActive = cat === activeCategory;
                  const isHovered = cat === hoveredCategory;
                  const showPill = hoveredCategory ? isHovered : isActive;
                  return (
                    <button
                      key={cat}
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
                          layoutId="active-category-pill-portfolio"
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

            {/* Project cards — alternating layout; children reveal on scroll */}
            <div className="flex flex-col gap-16 lg:gap-20">
              <AnimatePresence mode="popLayout">
                {filtered.map((project, i) => {
                  const isEven = i % 2 === 0;
                  const view = { once: true, amount: 0.3 } as const;
                  return (
                    <motion.article
                      key={project.slug}
                      layout
                      exit={{ opacity: 0, y: 30 }}
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { duration: 0.5, ease: EASE, layout: { duration: 0.5, ease: EASE } }
                      }
                      className={`grid items-stretch gap-8 lg:gap-14 ${
                        isEven
                          ? "lg:grid-cols-[1fr_1.2fr]"
                          : "lg:grid-cols-[1.2fr_1fr]"
                      }`}
                    >
                      {/* Image — rises into place from below and fades in, the
                          same move as the text column and the View Project
                          button, so the whole row travels in one direction.
                          Cell stretches; frame keeps 4:3 and sits top-aligned
                          so the heading stays parallel to the image top. */}
                      <div className={`flex min-w-0 ${!isEven ? "lg:order-2" : ""}`}>
                        <motion.div
                          className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px]"
                          initial={reduce ? false : { opacity: 0, y: 56 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={view}
                          transition={
                            reduce ? { duration: 0 } : { duration: 1, ease: EASE }
                          }
                        >
                          <Link
                            href={`/portfolio/${project.slug}/`}
                            aria-label={`${project.title} case study`}
                            className="block size-full transition-transform duration-500 ease-[cubic-bezier(.2,.7,.3,1)] hover:scale-[1.03]"
                          >
                            <ProjectThumb project={project} />
                          </Link>
                        </motion.div>
                      </div>

                      {/* Text — heading top-aligned with image top, button
                          bottom-aligned with image bottom */}
                      <div
                        className={`flex flex-col justify-between ${
                          !isEven ? "lg:order-1" : ""
                        }`}
                      >
                        <div>
                          {/* Tag + heading drop in from above */}
                          <motion.span
                            initial={reduce ? false : { opacity: 0, y: -28 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={view}
                            transition={
                              reduce ? { duration: 0 } : { duration: 0.9, ease: EASE }
                            }
                            className="mb-3 inline-block w-fit rounded-full bg-accent/[0.08] px-3.5 py-1 text-[11px] font-bold tracking-[0.1em] text-accent uppercase"
                          >
                            {project.tag}
                            {project.concept && <span className="ml-2 text-ink-faint">· Concept</span>}
                          </motion.span>
                          <motion.h2
                            initial={reduce ? false : { opacity: 0, y: -36 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={view}
                            transition={
                              reduce
                                ? { duration: 0 }
                                : { duration: 1, ease: EASE, delay: 0.15 }
                            }
                            className="mb-4 font-display text-[clamp(19px,2.5vw,29px)] leading-[1.15] font-extrabold tracking-[-0.02em]"
                          >
                            {project.title}
                          </motion.h2>
                          {/* Description rises from below */}
                          <motion.p
                            initial={reduce ? false : { opacity: 0, y: 32 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={view}
                            transition={
                              reduce
                                ? { duration: 0 }
                                : { duration: 1, ease: EASE, delay: 0.3 }
                            }
                            className="mb-8 max-w-[480px] text-[15.5px] leading-[1.65] text-ink-dim lg:mb-0"
                          >
                            {project.summary}
                          </motion.p>
                        </div>
                        <motion.div
                          initial={reduce ? false : { opacity: 0, y: 28 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={view}
                          transition={
                            reduce
                              ? { duration: 0 }
                              : { duration: 0.9, ease: EASE, delay: 0.45 }
                          }
                        >
                          <Link
                            href={`/portfolio/${project.slug}/`}
                            className="group inline-flex items-center gap-2 rounded-full border border-border-strong bg-black/[0.02] px-6 py-3 text-sm font-bold transition-all duration-300 hover:-translate-y-0.5 hover:border-black/20 hover:bg-black/[0.05]"
                          >
                            VIEW CASE STUDY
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
                        </motion.div>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* The Contact page's "Start the Conversation" form, above the footer on
            every page */}
        <ContactSection as="h2" className="pb-20 lg:pb-24" />
        {/* "Collaborating With Clients Across The Globe" — the office cards,
            above the footer on every page, as on the Contact page */}
        <Locations />
      </main>
      <Footer />
    </div>
  );
}
