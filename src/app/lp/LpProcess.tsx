"use client";

import { openLeadPopup } from "../components/LeadPopup";

/**
 * "From first call to live website": four step cards. Each card has a square
 * icon tile over its top edge, one short line of text, the step name at the
 * bottom left and its number in a tile hanging over the bottom edge.
 */

const STEPS = [
  {
    title: "First call",
    body: "A free call about your business and what your website needs to do. Then we plan the pages together.",
    icon: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z",
  },
  {
    title: "Design",
    body: "We design a custom layout around your business and change it with your feedback until you approve it.",
    icon: "M12 19l7-7 3 3-7 7-3-3zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5zM2 2l7.6 7.6M11 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  },
  {
    title: "Build",
    body: "We build and test every page, then send the site to you to check on your phone and computer.",
    icon: "M16 18l6-6-6-6M8 6l-6 6 6 6",
  },
  {
    title: "Launch",
    body: "We put your website live and hand over full ownership and the complete source files.",
    icon: "M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1zM12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2zM9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5",
  },
];

export default function LpProcess() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        <div className="mx-auto max-w-[720px] text-center">
          <h2 className="font-display text-[clamp(28px,3.6vw,46px)] leading-[1.08] font-extrabold tracking-[-0.02em] text-ink">
            From first call to <span className="text-accent">live website</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[560px] text-[16.5px] leading-[1.7] text-ink-dim">
            Four simple steps, with the same project manager beside you the whole way.
          </p>
        </div>

        <ol className="mx-auto mt-20 grid max-w-[1240px] gap-x-5 gap-y-24 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => {
            const dark = i % 2 === 1;
            return (
              <li key={s.title} className="relative flex flex-col rounded-[6px] bg-bg-alt px-6 pt-[76px] pb-8 text-center">
                {/* Icon tile over the top edge, sitting right of centre */}
                <span
                  className={`absolute -top-12 left-1/2 grid size-[96px] -translate-x-[30%] place-items-center rounded-[6px] text-white ${
                    dark ? "bg-ink" : "bg-accent"
                  }`}
                >
                  <svg viewBox="0 0 24 24" className="size-11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={s.icon} />
                  </svg>
                </span>

                <p className="flex-1 text-[15px] leading-[1.75] text-ink-dim">{s.body}</p>

                <div className="mt-8 flex items-center justify-between pr-16 text-left">
                  <h3 className="font-display text-[22px] font-extrabold tracking-[-0.01em] text-ink">{s.title}</h3>
                </div>

                {/* Step number tile hanging over the bottom edge */}
                <span
                  className={`absolute right-5 -bottom-6 grid size-[68px] place-items-center rounded-[6px] font-display text-[26px] font-extrabold text-white ${
                    dark ? "bg-accent" : "bg-ink"
                  }`}
                >
                  {i + 1}
                </span>
              </li>
            );
          })}
        </ol>

        <div className="mt-16 flex justify-center">
          <button
            type="button"
            onClick={openLeadPopup}
            className="inline-flex cursor-pointer items-center justify-center rounded-full bg-accent px-7 py-3.5 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-accent-lift"
          >
            Book a Free Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
