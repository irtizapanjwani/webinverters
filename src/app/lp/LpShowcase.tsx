"use client";

import Image from "next/image";
import { useRef } from "react";
import { HandArrow, HandNote } from "./Hand";

/** Real client sites, layered like prints on a desk. `depth` sets how far a
 *  layer drifts with the mouse: the front layers move more than the back. */
const DESKTOPS = [
  { src: "/portfolio/bwaraat-desktop.webp", alt: "Bwaraat Academy website", cls: "left-[2%] top-[14%] w-[46%] -rotate-[5deg] z-10", depth: 10 },
  { src: "/portfolio/vekat-desktop.webp", alt: "VEKAT Group website", cls: "right-[2%] top-[14%] w-[46%] rotate-[5deg] z-10", depth: 10 },
  { src: "/portfolio/jrapha-desktop.webp", alt: "Jrapha Care pharmacy website", cls: "left-[23%] top-0 w-[54%] z-20", depth: 18 },
];
const PHONES = [
  { src: "/portfolio/homebridge-mobile.webp", alt: "Home Bridge Cooperative on a phone", cls: "left-[12%] bottom-0 w-[13%] -rotate-[8deg] z-30", depth: 30 },
  { src: "/portfolio/vekat-mobile.webp", alt: "VEKAT Group on a phone", cls: "right-[12%] bottom-0 w-[13%] rotate-[7deg] z-30", depth: 30 },
];

/**
 * A spread of real client websites (desktop and phone) placed right under
 * the hero, straddling the dark hero and the light page. The layers drift a
 * little with the mouse; with reduced motion they stay still.
 */
export default function LpShowcase() {
  const stage = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = stage.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--mx", x.toFixed(3));
    el.style.setProperty("--my", y.toFixed(3));
  };
  const onLeave = () => {
    stage.current?.style.setProperty("--mx", "0");
    stage.current?.style.setProperty("--my", "0");
  };

  const drift = (d: number) => ({
    translate: `calc(var(--mx, 0) * ${d}px) calc(var(--my, 0) * ${d}px)`,
  });

  return (
    <section className="relative bg-[linear-gradient(to_bottom,#ffffff_0,#ffffff_45%,var(--color-bg-alt)_45%)] pb-6">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8">
        <div
          ref={stage}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          className="relative aspect-[16/6.6] w-full sm:aspect-[16/8.2]"
          aria-label="Websites we have built"
          role="img"
        >
          {DESKTOPS.map((d) => (
            <div
              key={d.src}
              className={`absolute ${d.cls} overflow-hidden rounded-[12px] bg-white shadow-[0_40px_70px_-30px_rgba(0,0,0,0.65)] ring-1 ring-black/10 transition-[translate] duration-300 ease-out`}
              style={drift(d.depth)}
            >
              <div className="relative aspect-[16/10]">
                <Image src={d.src} alt="" fill sizes="(min-width: 1024px) 560px, 50vw" className="object-cover object-left-top" />
              </div>
            </div>
          ))}
          {PHONES.map((p) => (
            <div
              key={p.src}
              className={`absolute ${p.cls} hidden overflow-hidden rounded-[18px] border-[5px] border-[#0D111C] bg-[#0D111C] shadow-[0_30px_50px_-20px_rgba(0,0,0,0.6)] transition-[translate] duration-300 ease-out sm:block`}
              style={drift(p.depth)}
            >
              <div className="relative aspect-[9/18] overflow-hidden rounded-[13px]">
                <Image src={p.src} alt="" fill sizes="160px" className="object-cover object-top" />
              </div>
            </div>
          ))}

          {/* Handwritten note */}
          <div className="pointer-events-none absolute -bottom-2 left-1/2 z-40 hidden -translate-x-1/2 translate-y-full items-start gap-1 lg:flex">
            <HandArrow className="h-12 w-16 -translate-y-6 rotate-[200deg] text-accent" />
            <HandNote className="text-[26px] text-[#195CF1]">real sites we&apos;ve designed &amp; built</HandNote>
          </div>
        </div>
      </div>
    </section>
  );
}
