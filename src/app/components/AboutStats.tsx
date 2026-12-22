"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/**
 * The About page's track record, rebuilt around the numbers.
 *
 * Each figure gets its own small instrument instead of a generic icon tile:
 * a timeline for the years, a 100-dot crew grid for the people, a 100-tick
 * dial for the projects and a split readout bar for repeat revenue. The
 * instruments draw in once, as the section scrolls into view, alongside the
 * count-up.
 *
 * Figures are Web Inventers' own. The body copy is a placeholder until the
 * client sends final text (Dec 2026) — swap it in STATS without touching
 * the figures.
 */
const STATS = [
  {
    value: 4,
    suffix: "+",
    label: "Years in IT",
    body: "Our journey began in 2023, when our team started working in the industry and building valuable experience. After years of dedication and growth, we launched our brand in 2024 to deliver our services with a clear vision and professional identity.",
  },
  {
    value: 100,
    suffix: "+",
    label: "Professionals",
    body: "All successful deliveries depend on dedicated teams that work together to achieve their goals. Our 100+ professionals bring deep expertise and relentless dedication to every project, no matter the scale, complexity, or deadline.",
  },
  {
    value: 100,
    suffix: "+",
    label: "Success Stories",
    body: "We have delivered 100+ projects across multiple industries, consistently exceeding client expectations. Every success story in our portfolio is a testament to the trust our clients place in us.",
  },
  {
    value: 85,
    suffix: "%",
    label: "Revenue from Long-Term Clients",
    body: "Our clients establish ongoing relationships with us because they contract our services multiple times. The work we produce generates positive results while our long-term partnerships account for 85% of our revenue.",
  },
] as const;

type Phase = "final" | "rewound" | "playing";

const EASE = "cubic-bezier(.2,.7,.3,1)";

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Drives the count-up and the instruments together.
 *
 * Starts in "final" (real figures, instruments fully drawn) so server HTML,
 * no-JS and reduced motion all show the truth. Only when motion is allowed is
 * it rewound before paint, and it plays once when the grid is a third in view.
 */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("final");
  const [values, setValues] = useState<number[]>(() => STATS.map((s) => s.value));

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;

    setPhase("rewound");
    setValues(STATS.map(() => 0));

    let started = false;
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (started || !entries.some((e) => e.isIntersecting)) return;
        started = true;
        io.disconnect();
        setPhase("playing");
        const dur = 1600;
        let start: number | null = null;
        const step = (ts: number) => {
          if (start === null) start = ts;
          const p = Math.min((ts - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setValues(STATS.map((s) => Math.round(eased * s.value)));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return { ref, phase, values };
}

/** Only the one-time reveal animates; at rest and while rewound there is no
 *  transition, so the rewind is invisible. */
function tr(phase: Phase, props: string, ms: number, delay = 0): CSSProperties {
  return phase === "playing" ? { transition: `${props} ${ms}ms ${EASE} ${delay}ms` } : { transition: "none" };
}

/* ── Instruments ──────────────────────────────────────────────────────── */

/** 2023 → 2024 → today, with a Signal Blue line drawing across the track. */
function Timeline({ phase }: { phase: Phase }) {
  const on = phase !== "rewound";
  const stops = [
    { year: "2023", note: "Team forms", at: 0, align: "left" },
    { year: "2024", note: "Brand launches", at: 40, align: "center" },
    { year: "Today", note: "Still building", at: 100, align: "right" },
  ] as const;
  return (
    <div className="relative h-[64px]" aria-hidden="true">
      <div className="absolute top-[4px] right-0 left-0 h-[3px] rounded-full bg-surface-2" />
      <div
        className="absolute top-[4px] right-0 left-0 h-[3px] origin-left rounded-full bg-accent"
        style={{ transform: `scaleX(${on ? 1 : 0})`, ...tr(phase, "transform", 1500) }}
      />
      {stops.map((s, i) => {
        const delay = 150 + (s.at / 100) * 1350;
        const x = s.align === "left" ? "0%" : s.align === "right" ? "-100%" : "-50%";
        return (
          <div
            key={s.year}
            className={`absolute top-0 flex flex-col ${s.align === "left" ? "items-start" : s.align === "right" ? "items-end" : "items-center"}`}
            style={{ left: `${s.at}%`, transform: `translateX(${x})` }}
          >
            <span
              className={`block size-[11px] rounded-full border-2 border-accent ${i === stops.length - 1 ? "bg-accent" : "bg-bg"}`}
              style={{ transform: `scale(${on ? 1 : 0})`, ...tr(phase, "transform", 400, delay) }}
            />
            <span
              className={`mt-2.5 whitespace-nowrap ${s.align === "left" ? "text-left" : s.align === "right" ? "text-right" : "text-center"}`}
              style={{ opacity: on ? 1 : 0, ...tr(phase, "opacity", 500, delay + 100) }}
            >
              <span className="block font-mono text-[12px] font-medium text-ink">{s.year}</span>
              <span className="block text-[11.5px] text-ink-faint">{s.note}</span>
            </span>
          </div>
        );
      })}
    </div>
  );
}

/** One dot per person: 100 dots fill in a diagonal wave. */
function CrewGrid({ phase }: { phase: Phase }) {
  const on = phase !== "rewound";
  return (
    <div className="grid w-full max-w-[290px] grid-cols-[repeat(20,minmax(0,1fr))] gap-[4px] sm:gap-[5px]" aria-hidden="true">
      {Array.from({ length: 100 }, (_, i) => {
        const row = Math.floor(i / 20);
        const col = i % 20;
        return (
          <span
            key={i}
            className="aspect-square w-full rounded-full bg-accent"
            style={{
              opacity: on ? ((col * 3 + row * 5) % 11 === 4 ? 0.45 : 1) : 0.12,
              transform: `scale(${on ? 1 : 0.55})`,
              ...tr(phase, "opacity, transform", 320, (col + row * 2) * 30),
            }}
          />
        );
      })}
    </div>
  );
}

/** 100 ticks round a dial, one per delivered project, lighting clockwise. */
function ProjectDial({ phase, value }: { phase: Phase; value: number }) {
  const on = phase !== "rewound";
  return (
    <div className="relative size-[124px] shrink-0 sm:size-[136px]" aria-hidden="true">
      <svg viewBox="0 0 120 120" className="size-full">
        {Array.from({ length: 100 }, (_, i) => {
          const a = (i / 100) * Math.PI * 2 - Math.PI / 2;
          const long = i % 10 === 0;
          const r1 = long ? 43 : 47;
          const r2 = 55;
          return (
            <line
              key={i}
              x1={(60 + r1 * Math.cos(a)).toFixed(2)}
              y1={(60 + r1 * Math.sin(a)).toFixed(2)}
              x2={(60 + r2 * Math.cos(a)).toFixed(2)}
              y2={(60 + r2 * Math.sin(a)).toFixed(2)}
              strokeWidth={long ? 2 : 1.4}
              strokeLinecap="round"
              className="stroke-accent"
              style={{ opacity: on ? 1 : 0.14, ...tr(phase, "opacity", 220, 100 + i * 14) }}
            />
          );
        })}
      </svg>
      <span className="absolute inset-0 flex flex-col items-center justify-center">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-6 text-accent-2"
        >
          <path d="m5 12.5 4.5 4.5L19 7.5" />
        </svg>
        <span className="mt-1 font-mono text-[11px] tracking-[0.06em] text-ink-faint tabular-nums">
          {String(value).padStart(3, "0")}
        </span>
      </span>
    </div>
  );
}

/** A split readout: long-term clients' share of revenue against the rest. */
function RevenueBar({ phase }: { phase: Phase }) {
  const on = phase !== "rewound";
  return (
    <div aria-hidden="true">
      <div className="relative h-11 overflow-hidden rounded-[12px] border border-border bg-surface-2">
        <div
          className="absolute inset-y-0 left-0 w-[85%] origin-left rounded-[11px] bg-accent"
          style={{ transform: `scaleX(${on ? 1 : 0})`, ...tr(phase, "transform", 1500) }}
        />
        <span
          className="absolute inset-y-0 left-[85%] flex -translate-x-full items-center pr-3 font-mono text-[12px] font-medium text-white"
          style={{ opacity: on ? 1 : 0, ...tr(phase, "opacity", 400, 1300) }}
        >
          85%
        </span>
        <span className="absolute inset-y-0 right-0 flex w-[15%] items-center justify-center font-mono text-[12px] text-ink-faint">
          15%
        </span>
      </div>
      <div className="mt-2.5 flex justify-between text-[11.5px] text-ink-faint">
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-accent" /> Long-term clients
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-full border border-border-strong bg-surface-2" /> Everyone else
        </span>
      </div>
    </div>
  );
}

/* ── Section ──────────────────────────────────────────────────────────── */

function Figure({ value, suffix }: { value: number; suffix: string }) {
  return (
    <p className="font-display text-[clamp(52px,6.2vw,88px)] leading-[0.9] font-extrabold tracking-[-0.04em] text-ink tabular-nums">
      {value}
      <span className="text-accent-2">{suffix}</span>
    </p>
  );
}

function Card({
  index,
  label,
  body,
  className = "",
  children,
}: {
  index: number;
  label: string;
  body: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <article
      className={`group relative flex flex-col rounded-[18px] border border-border bg-bg p-6 transition-[transform,border-color] duration-300 ease-[cubic-bezier(.2,.7,.3,1)] hover:-translate-y-1 hover:border-border-strong sm:p-8 ${className}`}
    >
      <div className="mb-6 flex items-center gap-3">
        <span className="font-mono text-[12px] tracking-[0.06em] text-accent-2">{String(index + 1).padStart(2, "0")}</span>
        <span className="h-px w-6 bg-border-strong transition-[width,background-color] duration-300 group-hover:w-10 group-hover:bg-accent" />
        <h3 className="text-[13px] font-semibold tracking-[0.08em] text-ink uppercase">{label}</h3>
      </div>
      {children}
      <p className="mt-6 max-w-[580px] text-[14px] leading-[1.65] text-ink-dim">{body}</p>
    </article>
  );
}

export default function AboutStats() {
  const { ref, phase, values } = useReveal();
  const [years, people, projects, revenue] = STATS;

  return (
    <section className="bg-bg-alt py-16 lg:py-24" aria-labelledby="about-stats-heading">
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
        <div className="mx-auto mb-10 max-w-[760px] text-center lg:mb-14">
          <span className="mb-2.5 block text-xs font-bold tracking-[0.18em] text-accent-2 uppercase">Our Track Record</span>
          <h2
            id="about-stats-heading"
            className="font-display text-[clamp(23px,3.7vw,42px)] leading-[1.08] font-extrabold tracking-[-0.02em] text-ink"
          >
            Digits Don&apos;t Lie, <span className="text-accent">Here&apos;s What</span> We&apos;ve Built
          </h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          <Card index={0} label={years.label} body={years.body} className="lg:col-span-7">
            <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:gap-10">
              <Figure value={values[0]} suffix={years.suffix} />
              <div className="min-w-0 flex-1 sm:pb-1">
                <Timeline phase={phase} />
              </div>
            </div>
          </Card>

          <Card index={1} label={people.label} body={people.body} className="lg:col-span-5">
            <div className="flex flex-col gap-6">
              <Figure value={values[1]} suffix={people.suffix} />
              <CrewGrid phase={phase} />
            </div>
          </Card>

          <Card index={2} label={projects.label} body={projects.body} className="lg:col-span-5">
            <div className="flex items-center justify-between gap-6">
              <Figure value={values[2]} suffix={projects.suffix} />
              <ProjectDial phase={phase} value={values[2]} />
            </div>
          </Card>

          <Card index={3} label={revenue.label} body={revenue.body} className="lg:col-span-7">
            <div className="flex flex-col gap-7">
              <Figure value={values[3]} suffix={revenue.suffix} />
              <RevenueBar phase={phase} />
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
