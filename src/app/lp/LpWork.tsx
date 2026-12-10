import Image from "next/image";
import { PROJECTS } from "../portfolio/portfolioData";

/** Homepage screenshots, one per project. Concept projects keep their
 *  "Concept" label, as on the Portfolio page. */
const SHOTS: Record<string, string> = {
  "bwaraat-academy-lms": "/portfolio/bwaraat-desktop.webp",
  "vekat-group": "/portfolio/vekat-desktop.webp",
  "home-bridge-cooperative": "/portfolio/homebridge-desktop.webp",
  "jrapha-care-pharmacy": "/portfolio/jrapha-desktop.webp",
  "courtside-booking": "/portfolio/courtside-desktop.webp",
  "ledgerly-finance": "/portfolio/ledgerly-desktop.webp",
};
const WORK = PROJECTS.filter((p) => SHOTS[p.slug]);


/**
 * "Our work" — a gallery of homepage screenshots, three to a row, as plain
 * rounded cards. Hover lifts the card, zooms the screenshot and shows the
 * project name, its industry and (for live sites) a "Visit site" link.
 */
export default function LpWork() {
  return (
    <section id="work" className="border-b border-white/10 bg-[#0D111C] py-20 text-white lg:py-24">
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-4 font-mono text-[12.5px] tracking-[0.1em] text-accent-lift uppercase">// Our work</p>
            <h2 className="max-w-[640px] font-display text-[clamp(28px,3.8vw,48px)] leading-[1.05] font-extrabold tracking-[-0.02em]">
              Websites we&apos;ve <span className="text-accent-lift">designed &amp; built</span>
            </h2>
          </div>
          <p className="max-w-[360px] text-[15.5px] leading-[1.65] text-white/65">
            Healthcare, finance, education, retail and more — every site custom-designed for the business behind it.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {WORK.map((p) => {
            const url = p.concept ? undefined : p.client.url;
            return (
              <article
                key={p.slug}
                className="group relative aspect-[16/10] overflow-hidden rounded-[14px] bg-white shadow-[0_30px_60px_-40px_rgba(0,0,0,0.8)] ring-1 ring-white/10 transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1.5 hover:shadow-[0_0_0_2px_rgba(58,104,238,0.9),0_30px_60px_-30px_rgba(25,92,241,0.7)]"
              >
                <Image
                  src={SHOTS[p.slug]}
                  alt={`${p.title} homepage`}
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  className={`object-cover ${p.slug === "jrapha-care-pharmacy" ? "object-left-top" : "object-top"} transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]`}
                />

                {/* Hover: name, industry and a link to the live site */}
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#0D111C]/90 via-[#0D111C]/40 to-transparent p-5 opacity-0 transition-opacity duration-300 group-focus-within:opacity-100 group-hover:opacity-100">
                  <div className="flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-[17px] font-bold text-white">{p.title}</h3>
                      <p className="mt-0.5 truncate font-mono text-[11px] tracking-[0.06em] text-white/70 uppercase">
                        {p.tag}
                        {p.concept ? " · Concept" : ""}
                      </p>
                    </div>
                    {url && (
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-[10px] bg-accent px-3.5 py-2 font-mono text-[11px] font-semibold tracking-[0.06em] text-white uppercase transition-colors hover:bg-accent-lift"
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
