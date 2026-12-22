"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Button from "./Button";
import { ArrowRightIcon } from "./icons";
import { TECH_ICONS } from "./techIcons";

/** Industries from the approved reference design, split into the two rows
 *  that scroll in opposite directions. */
const INDUSTRY_ROWS = [
  [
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
  ],
  [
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
  ],
];

/** Edge fade shared by every row, so items slide in and out of the hairline
 *  frame instead of being cut. */
const EDGE_FADE =
  "[mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)]";

/**
 * One looping row. Two identical halves slide by exactly 50% (the shared
 * marquee keyframes), so the seam never shows; each half is forced wider than
 * the 1400px container so no gap can travel in. Only the first half is
 * exposed to assistive tech. Hover pauses the row; the section's pause button
 * and leaving the viewport pause every row; reduced motion freezes them via
 * the global rule in globals.css.
 */
function MarqueeRow({
  label,
  reverse = false,
  duration,
  children,
}: {
  label: string;
  reverse?: boolean;
  duration: number;
  children: ReactNode;
}) {
  return (
    <div className={`group overflow-hidden ${EDGE_FADE}`}>
      <div
        className={`marquee-track flex w-max ${reverse ? "animate-marquee-reverse" : "animate-marquee"} [will-change:transform] group-hover:[animation-play-state:paused]`}
        style={{ animationDuration: `${duration}s` }}
      >
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1 || undefined}
            aria-label={copy === 0 ? label : undefined}
            className="flex min-w-[1440px] shrink-0 items-center gap-3 pr-3"
          >
            {children}
          </ul>
        ))}
      </div>
    </div>
  );
}

function PauseIcon({ paused }: { paused: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-3.5">
      {paused ? (
        <path d="M8 5.5v13l10.5-6.5z" />
      ) : (
        <>
          <rect x="6.5" y="5" width="3.5" height="14" rx="1" />
          <rect x="14" y="5" width="3.5" height="14" rx="1" />
        </>
      )}
    </svg>
  );
}

/**
 * Industries & Technologies — kept short on purpose: two rows of industry
 * chips drifting in opposite directions, then a single strip of technology
 * marks under a hairline. Everything is visible at rest; the motion is
 * ambient, and stops when the reader asks it to, when the section is
 * offscreen, or under reduced motion.
 */
export default function Industries({
  className = "py-14 lg:py-20",
  techOnly = false,
}: {
  /** Vertical padding; the home page drops the top padding because the
   *  featured work section above already ends in a tall white gap. */
  className?: string;
  /** Show only the Technologies logo row (the home page); the About page
   *  keeps the full section with the industry chips. */
  techOnly?: boolean;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [offscreen, setOffscreen] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setOffscreen(!entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const stopped = paused || offscreen;

  return (
    <section
      ref={sectionRef}
      data-marquee-paused={stopped || undefined}
      aria-labelledby={techOnly ? "technologies-heading" : "industries-heading"}
      className={`bg-bg ${className}`}
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
        {!techOnly && (
          <>
            <div className="mb-8 flex flex-col gap-5 sm:mb-10 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-[620px]">
                <span className="mb-2.5 block text-xs font-bold tracking-[0.18em] text-accent-2 uppercase">
                  Industries &amp; Technologies
                </span>
                <h2
                  id="industries-heading"
                  className="font-display text-[clamp(23px,3.2vw,38px)] leading-[1.1] font-extrabold tracking-[-0.02em] text-ink"
                >
                  Industries we <span className="text-accent">build for</span>
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-pressed={paused}
                  aria-label={paused ? "Play scrolling rows" : "Pause scrolling rows"}
                  className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-[12px] border border-border-strong text-ink-dim transition-[border-color,color] duration-300 hover:border-accent/40 hover:text-accent motion-reduce:hidden"
                >
                  <PauseIcon paused={paused} />
                </button>
                <Button href="#start-project" variant="ghost" size="sm">
                  Tell us what you want to build
                  <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-[3px]" />
                </Button>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {INDUSTRY_ROWS.map((row, r) => (
                <MarqueeRow key={r} label="Industries" reverse={r === 1} duration={r === 0 ? 46 : 42}>
                  {row.map((name) => (
                      <li
                        key={name}
                        className="flex shrink-0 items-center gap-2.5 rounded-full border border-border bg-bg py-2.5 pr-5 pl-4 text-[15px] font-medium whitespace-nowrap text-ink-dim"
                      >
                        <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                        {name}
                      </li>
                  ))}
                </MarqueeRow>
              ))}
            </div>
          </>
        )}

        <div
          className={`flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-10 ${techOnly ? "" : "mt-10 border-t border-border pt-8 lg:mt-12 lg:pt-10"}`}
        >
          <h3 id="technologies-heading" className="flex shrink-0 items-center gap-2 font-display text-[19px] font-bold tracking-[-0.01em] text-ink">
            Technologies
            <ArrowRightIcon className="size-[18px] text-accent" />
          </h3>
          <div className="min-w-0 flex-1">
            <MarqueeRow label="Technologies" duration={44}>
              {TECH_ICONS.map((tech) => (
                  <li
                    key={tech.name}
                    className="flex shrink-0 items-center gap-2.5 px-4 text-ink/70 transition-colors duration-300 hover:text-ink"
                  >
                    <svg
                      viewBox={tech.viewBox}
                      aria-hidden="true"
                      className="size-7 shrink-0"
                    >
                      <path fill="currentColor" fillRule={tech.evenOdd ? "evenodd" : undefined} d={tech.d} />
                    </svg>
                    <span className="text-[15px] font-semibold whitespace-nowrap">
                      {tech.name}
                    </span>
                  </li>
              ))}
            </MarqueeRow>
          </div>
        </div>
      </div>
    </section>
  );
}
