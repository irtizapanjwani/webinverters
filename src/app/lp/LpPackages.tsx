"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ConsultationModal from "../components/ConsultationModal";
import PackageCard from "../components/PackageCard";
import { PACKAGES_BY_CATEGORY } from "../components/pricingData";

/** Every department, in the same order as the Pricing page. */
const TABS = [
  "Web Development",
  "Ecommerce",
  "Mobile Apps",
  "SEO",
  "Branding",
  "Digital Marketing",
].map((label) => ({ label, items: PACKAGES_BY_CATEGORY[label] ?? [] }));

/** "Select Your Ideal Package" — every Web Inventers package (all
 *  departments, from pricingData) with the site's package cards and
 *  consultation popup. */
export default function LpPackages() {
  const [tab, setTab] = useState(0);
  const [consultFor, setConsultFor] = useState<string | null>(null);
  const close = useCallback(() => setConsultFor(null), []);

  /* Cards sit in one row that slides sideways (with arrows) whenever a
     department has more packages than fit, so no card is ever left alone on
     a second line. When they all fit, the row is simply centred. */
  const rowRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ overflow: false, start: true, end: true });
  const measure = useCallback(() => {
    const el = rowRef.current;
    if (!el) return;
    const overflow = el.scrollWidth > el.clientWidth + 2;
    setEdges({
      overflow,
      start: el.scrollLeft <= 2,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
    });
  }, []);
  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    el.scrollLeft = 0;
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    el.addEventListener("scroll", measure, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", measure);
    };
  }, [tab, measure]);
  const slide = (dir: 1 | -1) => {
    const el = rowRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 320) + 24), behavior: "smooth" });
  };

  return (
    <section id="packages" className="bg-bg-alt pt-12 pb-16 lg:pt-16 lg:pb-20">
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
        <div className="mx-auto mb-10 max-w-[720px] text-center">
          <p className="mb-4 font-mono text-[12.5px] tracking-[0.1em] text-accent uppercase">// Affordable packages</p>
          <h2 className="mb-4 font-display text-[clamp(26px,3.6vw,44px)] leading-[1.1] font-extrabold tracking-[-0.02em] text-ink">
            Select Your <span className="text-accent">Ideal Package</span>
          </h2>
          <p className="text-[16.5px] leading-[1.7] text-ink-dim">
            Websites, e-commerce, mobile apps, SEO, branding and digital marketing — clear, upfront prices with no hidden fees. Not sure which fits? Request a free consultation and we&apos;ll recommend one.
          </p>
        </div>

        <div role="tablist" aria-label="Package type" className="mx-auto mb-12 flex max-w-full w-fit gap-1 overflow-x-auto rounded-[14px] border border-border-strong bg-white p-1 [scrollbar-width:none]">
          {TABS.map((t, i) => (
            <button
              key={t.label}
              role="tab"
              aria-selected={tab === i}
              onClick={() => setTab(i)}
              className={`shrink-0 cursor-pointer rounded-[10px] whitespace-nowrap px-4 py-2.5 font-mono text-[12.5px] font-semibold tracking-[0.06em] uppercase transition-colors sm:px-5 ${
                tab === i ? "bg-accent text-white" : "text-ink-dim hover:text-ink"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div role="tabpanel" className="relative">
          <div
            ref={rowRef}
            className={`flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth scroll-px-2 px-2 pt-2 pb-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
              edges.overflow ? "" : "justify-center"
            }`}
          >
            {TABS[tab].items.map((pkg) => (
              <div
                key={pkg.name}
                data-card
                className="w-[84%] shrink-0 snap-start sm:w-[calc((100%-24px-90px)/2)] lg:w-[calc((100%-48px-120px)/3)] xl:w-[calc((100%-72px-150px)/4)]"
              >
                <PackageCard landing pkg={pkg} onStartProject={() => setConsultFor(pkg.name)} />
              </div>
            ))}
          </div>

          {/* Edge fades + side arrows: the next card peeks in at the edge, so
              visitors can see there are more packages without scrolling. */}
          {edges.overflow && (
            <>
              <div aria-hidden="true" className={`pointer-events-none absolute inset-y-0 left-0 bottom-12 w-16 bg-gradient-to-r from-bg-alt to-transparent transition-opacity duration-300 sm:w-24 ${edges.start ? "opacity-0" : "opacity-100"}`} />
              <div aria-hidden="true" className={`pointer-events-none absolute inset-y-0 right-0 bottom-12 w-16 bg-gradient-to-l from-bg-alt to-transparent transition-opacity duration-300 sm:w-24 ${edges.end ? "opacity-0" : "opacity-100"}`} />
              {([-1, 1] as const).map((dir) => {
                const hidden = dir === -1 ? edges.start : edges.end;
                return (
                  <button
                    key={dir}
                    type="button"
                    onClick={() => slide(dir)}
                    aria-label={dir === -1 ? "Previous packages" : "More packages"}
                    tabIndex={hidden ? -1 : 0}
                    className={`absolute top-[calc(50%-24px)] z-10 grid size-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-accent text-white shadow-[0_12px_28px_-8px_rgba(25,92,241,0.65)] ring-4 ring-bg-alt transition-[opacity,transform,background-color] duration-300 hover:scale-105 hover:bg-accent-lift ${
                      dir === -1 ? "left-0 sm:-left-2" : "right-0 sm:-right-2"
                    } ${hidden ? "pointer-events-none scale-75 opacity-0" : "opacity-100"} ${!hidden && dir === 1 && edges.start ? "animate-[wi-nudge_1.6s_ease-in-out_infinite] hover:[animation-play-state:paused]" : ""}`}
                  >
                    <svg viewBox="0 0 24 24" className={`size-5 ${dir === -1 ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </button>
                );
              })}
              <p className="mt-1 text-center font-mono text-[12px] tracking-[0.08em] text-ink-faint uppercase">
                {TABS[tab].items.length} packages — {edges.end ? "you've seen them all" : "slide for more →"}
              </p>
              <style>{`@keyframes wi-nudge{0%,100%{translate:0 0}50%{translate:6px 0}}`}</style>
            </>
          )}
        </div>
      </div>

      <ConsultationModal packageName={consultFor} onClose={close} />
    </section>
  );
}
