"use client";

import { useEffect, useRef, useState } from "react";
import { WEB_STEPS } from "../components/servicePages";
import { openLeadPopup } from "../components/LeadPopup";

/** What each stage hands you — taken from the package sheet where possible. */
const STAGES = [
  { ...WEB_STEPS[0], out: "Goals, sitemap & plan", icon: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.35-4.35" },
  { ...WEB_STEPS[1], out: "Design concepts in 48 hrs", icon: "M12 19l7-7 3 3-7 7-3-3zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5zM2 2l7.586 7.586M11 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" },
  { ...WEB_STEPS[2], out: "Responsive build & CMS", icon: "M16 18l6-6-6-6M8 6l-6 6 6 6" },
  { ...WEB_STEPS[3], out: "Live site & full handover", icon: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09zM12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2zM9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" },
];

/**
 * "How we build your website" — the four stages as a build pipeline. A track
 * runs along the top of the stages and fills in Agency Blue as each stage
 * scrolls into view; the last node turns Success Green ("Live"). Big outline
 * numbers sit behind each stage. Light canvas, to the brand guide: 2px
 * rounded-stroke icons, Geist Mono stage labels, Unbounded titles.
 */
export default function LpProcess() {
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  const [reached, setReached] = useState(0);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      setReached(STAGES.length);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const i = refs.current.indexOf(e.target as HTMLLIElement);
          setReached((r) => Math.max(r, i + 1));
        });
      },
      { threshold: 0.6 }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const done = reached >= STAGES.length;

  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        <div className="mb-14 grid gap-6 lg:mb-16 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="mb-4 font-mono text-[12.5px] tracking-[0.1em] text-accent uppercase">// Our process</p>
            <h2 className="font-display text-[clamp(28px,3.8vw,48px)] leading-[1.05] font-extrabold tracking-[-0.02em] text-ink">
              From first call to <span className="text-accent">live website</span>
            </h2>
          </div>
          <p className="text-[16.5px] leading-[1.7] text-ink-dim lg:pb-1">
            Four clear stages, one project manager, no surprises. You always know what&apos;s happening and what comes next.
          </p>
        </div>

        <ol className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {/* Pipeline track (wide screens) */}
          <div aria-hidden="true" className="absolute top-[22px] right-[12.5%] left-[12.5%] hidden h-[2px] bg-border-strong lg:block">
            <div
              className="h-full origin-left bg-accent transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]"
              style={{ transform: `scaleX(${Math.max(0, reached - 1) / (STAGES.length - 1)})` }}
            />
          </div>

          {STAGES.map((s, i) => {
            const on = i < reached;
            const last = i === STAGES.length - 1;
            return (
              <li
                key={s.title}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                className="group relative flex flex-col lg:px-3"
              >
                {/* Node on the track */}
                <div className="relative z-10 mb-6 hidden justify-center lg:flex">
                  <span
                    className={`grid size-11 place-items-center rounded-full border-2 transition-[background-color,border-color,color,box-shadow] duration-500 ${
                      on
                        ? last && done
                          ? "border-[#10B981] bg-[#10B981] text-white shadow-[0_0_0_6px_rgba(16,185,129,0.15)]"
                          : "border-accent bg-accent text-white shadow-[0_0_0_6px_rgba(25,92,241,0.12)]"
                        : "border-border-strong bg-white text-ink-faint"
                    }`}
                  >
                    {on && last && done ? (
                      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                    ) : (
                      <span className="font-mono text-[12px] font-semibold">{String(i + 1).padStart(2, "0")}</span>
                    )}
                  </span>
                </div>

                <article
                  className={`relative flex flex-1 flex-col overflow-hidden rounded-[20px] border p-6 transition-[border-color,box-shadow,transform,background-color] duration-500 group-hover:-translate-y-1 ${
                    on
                      ? "border-accent/30 bg-white shadow-[0_24px_50px_-32px_rgba(25,92,241,0.55)]"
                      : "border-border-strong bg-bg-alt"
                  }`}
                >
                  {/* Big outline number behind the content */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-3 right-4 font-display text-[84px] leading-none font-extrabold tracking-[-0.04em] text-transparent ${
                      on ? "[-webkit-text-stroke:1.5px_rgba(25,92,241,0.25)]" : "[-webkit-text-stroke:1.5px_rgba(11,17,32,0.08)]"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="relative">
                    <span
                      className={`mb-5 grid size-11 place-items-center rounded-xl transition-colors duration-500 ${
                        on ? "bg-accent text-white" : "bg-white text-accent ring-1 ring-border"
                      }`}
                    >
                      <svg viewBox="0 0 24 24" className="size-[22px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d={s.icon} />
                      </svg>
                    </span>
                    <p className="font-mono text-[11.5px] tracking-[0.1em] text-ink-faint uppercase">Stage {String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-1 font-display text-[21px] leading-tight font-bold text-ink">{s.title}</h3>
                    <p className="mt-3 text-[14.5px] leading-[1.65] text-ink-dim">{s.body}</p>
                  </div>

                  <div className="relative mt-auto pt-5">
                    <p
                      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[11.5px] tracking-[0.04em] transition-colors duration-500 ${
                        on ? (last && done ? "bg-[#10B981]/12 text-[#0b8a62]" : "bg-accent/10 text-accent") : "bg-white text-ink-dim ring-1 ring-border"
                      }`}
                    >
                      <span aria-hidden="true">→</span> {s.out}
                    </p>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>

        <div className="mt-12 flex flex-col items-center gap-3 text-center">
          <button
            type="button"
            onClick={openLeadPopup}
            className="inline-flex cursor-pointer items-center gap-2 rounded-[10px] bg-accent px-6 py-3.5 font-mono text-[13px] font-semibold tracking-[0.06em] text-white uppercase transition-[background-color,box-shadow] duration-300 hover:bg-accent-lift hover:shadow-[0_0_0_4px_rgba(25,92,241,0.2)]"
          >
            Start stage 01 — free consultation
          </button>
          <p className="font-mono text-[11.5px] tracking-[0.06em] text-ink-faint uppercase">Free · no obligation</p>
        </div>
      </div>
    </section>
  );
}
