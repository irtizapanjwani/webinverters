"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Button from "./Button";
import { ArrowRightIcon } from "./icons";
import { TECH_ICONS } from "./techIcons";

/** Industries from the approved reference design. */
const INDUSTRIES = [
  "Automotive",
  "eCommerce",
  "CRM",
  "Agriculture",
  "B2B Software",
  "Food",
  "Logistics",
  "Fintech",
  "Healthcare",
  "Travel",
  "Manufacturing",
  "Real Estate",
  "Education",
  "Fashion",
  "Legal",
  "Entertainment",
  "On-Demand",
  "Fitness",
  "Newspaper & Magazine",
  "OTT",
  "Restaurant",
  "Startup",
  "Telemedicine",
  "Sports",
  "Grocery",
  "Taxi Booking",
  "Retail",
];

const EASE = [0.2, 0.7, 0.3, 1] as const;
const STEP_MS = 2400;

/**
 * About page — Industries & Technologies as one instrument panel.
 *
 * Left: a sentence, "We build for ___", whose last word steps through the
 * industries, with the full index under it (the current one lit; any can be
 * picked). Right: the technology stack as a hairline grid; each time the
 * industry changes, a soft Signal Blue sweep runs across the stack, so the two
 * halves read as one readout rather than two lists.
 *
 * No pause control: the only motion is one word changing every few seconds.
 * It stops while the panel is offscreen, once the reader picks an industry,
 * and entirely under reduced motion (the headline then reads "every industry").
 * The home page keeps its own Technologies row (Industries.tsx).
 */
export default function AboutCapabilities() {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [picked, setPicked] = useState(false);
  const [visible, setVisible] = useState(false);
  const [sweep, setSweep] = useState(0);

  useEffect(() => {
    const el = panelRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        // First word appears as soon as the panel is seen, not a full step later.
        if (e.isIntersecting && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setActive((a) => {
            if (a === null) setSweep((s) => s + 1);
            return a ?? 0;
          });
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduce || picked || !visible) return;
    const id = window.setInterval(() => {
      setActive((a) => (a === null ? 0 : (a + 1) % INDUSTRIES.length));
      setSweep((s) => s + 1);
    }, STEP_MS);
    return () => window.clearInterval(id);
  }, [reduce, picked, visible]);

  const pick = (i: number) => {
    setPicked(true);
    setActive(i);
    setSweep((s) => s + 1);
  };

  const word = active === null ? "every industry" : INDUSTRIES[active];

  return (
    <section className="bg-bg py-14 lg:py-20" aria-labelledby="capabilities-heading">
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
        <div
          ref={panelRef}
          className="grid overflow-hidden rounded-[28px] border border-border bg-bg-alt lg:grid-cols-[1.08fr_1fr]"
        >
          {/* ── Industries ─────────────────────────────────────────── */}
          <div className="flex flex-col p-6 sm:p-9 lg:p-11">
            <span className="mb-3 block text-xs font-bold tracking-[0.18em] text-accent-2 uppercase">
              Industries &amp; Technologies
            </span>
            <h2
              id="capabilities-heading"
              className="font-display text-[clamp(28px,3.4vw,46px)] leading-[1.05] font-extrabold tracking-[-0.03em] text-ink"
            >
              We build for
              <span className="sr-only"> every industry below, on the stack beside it</span>
              <span aria-hidden="true" className="relative block min-h-[2.2em] overflow-hidden">
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.span
                    key={word}
                    className="block pt-[0.08em] text-accent"
                    initial={reduce ? false : { y: "55%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={reduce ? undefined : { y: "-55%", opacity: 0 }}
                    transition={{ duration: 0.55, ease: EASE }}
                  >
                    {word}
                    <span className="text-accent-2">.</span>
                  </motion.span>
                </AnimatePresence>
              </span>
            </h2>

            <div className="mt-6 flex items-center gap-3">
              <span className="font-mono text-[11px] tracking-[0.08em] text-ink-faint uppercase">Index</span>
              <span className="h-px flex-1 bg-border" />
              <span className="font-mono text-[11px] tracking-[0.06em] text-ink-faint tabular-nums">
                {active === null ? "--" : String(active + 1).padStart(2, "0")} / {INDUSTRIES.length}
              </span>
            </div>

            <ul aria-label="Industries" className="mt-4 flex flex-wrap gap-x-1 gap-y-1.5">
              {INDUSTRIES.map((name, i) => {
                const on = i === active;
                return (
                  <li key={name}>
                    <button
                      type="button"
                      onClick={() => pick(i)}
                      aria-pressed={on}
                      className={`cursor-pointer rounded-full px-2.5 py-1 text-[14px] font-medium transition-[color,background-color] duration-300 ease-[cubic-bezier(.2,.7,.3,1)] ${
                        on ? "bg-accent text-white" : "text-ink-dim hover:bg-accent/[0.07] hover:text-ink"
                      }`}
                    >
                      {name}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 lg:mt-auto lg:pt-10">
              <Button href="#start-project" variant="ghost" size="sm">
                Tell us what you want to build
                <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-[3px]" />
              </Button>
            </div>
          </div>

          {/* ── Technologies ───────────────────────────────────────── */}
          <div className="flex flex-col border-t border-border bg-bg p-6 sm:p-9 lg:border-t-0 lg:border-l lg:p-11">
            <div className="mb-5 flex items-baseline justify-between gap-4">
              <h3 className="font-display text-[19px] font-bold tracking-[-0.01em] text-ink">On the stack that fits</h3>
              <span className="font-mono text-[11px] tracking-[0.06em] text-ink-faint tabular-nums">
                {TECH_ICONS.length} technologies
              </span>
            </div>

            <ul
              aria-label="Technologies"
              className="grid grid-cols-3 gap-px overflow-hidden rounded-[18px] border border-border bg-border sm:grid-cols-4"
            >
              {TECH_ICONS.map((tech, i) => (
                <li
                  key={tech.name}
                  className="group relative flex flex-col items-center justify-center gap-2.5 bg-bg px-2 py-5 text-center"
                >
                  {!reduce && sweep > 0 && (
                    <motion.span
                      key={sweep}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-accent"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0, 0.09, 0] }}
                      transition={{ duration: 0.9, ease: EASE, delay: ((i % 4) + Math.floor(i / 4)) * 0.06 }}
                    />
                  )}
                  <svg
                    viewBox={tech.viewBox}
                    aria-hidden="true"
                    className="relative size-7 text-ink/70 transition-colors duration-300 group-hover:text-accent"
                  >
                    <path fill="currentColor" fillRule={tech.evenOdd ? "evenodd" : undefined} d={tech.d} />
                  </svg>
                  <span className="relative text-[12.5px] leading-tight font-semibold text-ink-dim">{tech.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
