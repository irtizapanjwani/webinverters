"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

/** The About page's track record. Figures and copy are Web Inventers' own,
 *  from the approved reference design — don't round them up or add more. */
const STATS: {
  value: number;
  suffix: string;
  label: string;
  body: string;
  icon: ReactNode;
}[] = [
  {
    value: 4,
    suffix: "+",
    label: "Years in IT",
    body: "Our journey began in 2023, when our team started working in the industry and building valuable experience. After years of dedication and growth, we launched our brand in 2024 to deliver our services with a clear vision and professional identity.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7.5V12l3 2" />
      </>
    ),
  },
  {
    value: 100,
    suffix: "+",
    label: "Professionals",
    body: "All successful deliveries depend on dedicated teams that work together to achieve their goals. Our 100+ professionals bring deep expertise and relentless dedication to every project, no matter the scale, complexity, or deadline.",
    icon: (
      <>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
        <path d="M16 4.6a3.5 3.5 0 0 1 0 6.8" />
        <path d="M18.5 14.2a6.5 6.5 0 0 1 3 5.8" />
      </>
    ),
  },
  {
    value: 100,
    suffix: "+",
    label: "Success Stories",
    body: "We have delivered 100+ projects across multiple industries, consistently exceeding client expectations. Every success story in our portfolio is a testament to the trust our clients place in us.",
    icon: (
      <>
        <path d="M7 4h10v5a5 5 0 0 1-10 0z" />
        <path d="M7 6H4.5v1.5A3 3 0 0 0 7.4 10.5" />
        <path d="M17 6h2.5v1.5a3 3 0 0 1-2.9 3" />
        <path d="M12 14v4" />
        <path d="M8.5 20.5h7" />
      </>
    ),
  },
  {
    value: 85,
    suffix: "%",
    label: "Revenue from Long-Term Clients",
    body: "Our clients establish ongoing relationships with us because they contract our services multiple times. The work we produce generates positive results while our long-term partnerships account for 85% of our revenue.",
    icon: (
      <>
        <path d="m3 17 6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </>
    ),
  },
];

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** Same count-up as the home page's Trust & Results: seeded with the real
 *  figures (so server HTML, no-JS and reduced motion all show the truth), and
 *  only rewound to zero once we know the count can actually run. */
function useCountUp() {
  const [values, setValues] = useState(() => STATS.map((s) => s.value));
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;

    setValues(STATS.map(() => 0));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || started.current) return;
          started.current = true;
          const dur = 1300;
          let start: number | null = null;
          const step = (ts: number) => {
            if (start === null) start = ts;
            const p = Math.min((ts - start) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setValues(STATS.map((s) => Math.round(eased * s.value)));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return { ref, values };
}

/**
 * "Digits Don't Lie" — four numbered stat cards on the Instrument Grey band.
 * Flat hairline cards in the band's own tone, a Signal Blue icon tile, the
 * figure in the display face with its suffix in Readout Teal (as on the home
 * page's stats), and a short blue rule above the supporting copy.
 */
export default function AboutStats() {
  const { ref, values } = useCountUp();

  return (
    <section className="bg-bg-alt py-16 lg:py-24" aria-labelledby="about-stats-heading">
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
        <div className="mx-auto mb-10 max-w-[760px] text-center lg:mb-14">
          <span className="mb-2.5 block text-xs font-bold tracking-[0.18em] text-accent-2 uppercase">
            Our Track Record
          </span>
          <h2
            id="about-stats-heading"
            className="font-display text-[clamp(23px,3.7vw,42px)] leading-[1.08] font-extrabold tracking-[-0.02em] text-ink"
          >
            Digits Don&apos;t Lie, <span className="text-accent">Here&apos;s What</span> We&apos;ve Built
          </h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {STATS.map((stat, i) => (
            <article
              key={stat.label}
              className="group flex flex-col rounded-[18px] border border-border bg-bg-alt p-6 transition-[transform,border-color] duration-300 ease-[cubic-bezier(.2,.7,.3,1)] hover:-translate-y-1 hover:border-accent/40 sm:p-7"
            >
              <div className="mb-6 flex items-start justify-between">
                <span className="flex size-11 items-center justify-center rounded-[12px] border border-accent/15 bg-accent/[0.07] text-accent">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="size-[22px]"
                  >
                    {stat.icon}
                  </svg>
                </span>
                <span className="font-mono text-[12.5px] tracking-[0.04em] text-ink-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <p className="font-display text-[clamp(34px,3.4vw,46px)] leading-none font-bold tracking-[-0.02em] text-ink tabular-nums">
                {values[i]}
                <span className="text-accent-2">{stat.suffix}</span>
              </p>
              <h3 className="mt-2.5 text-[15.5px] leading-[1.35] font-semibold text-ink">
                {stat.label}
              </h3>

              <span
                aria-hidden="true"
                className="my-5 block h-[2px] w-8 rounded-full bg-accent transition-[width] duration-300 ease-[cubic-bezier(.2,.7,.3,1)] group-hover:w-12"
              />

              <p className="text-[13.5px] leading-[1.6] text-ink-dim">{stat.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
