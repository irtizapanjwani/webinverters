import type { CSSProperties, ReactNode } from "react";
import type { Project } from "../portfolio/portfolioData";

/**
 * Project thumbnails, drawn in code rather than photographed: a brand-tinted
 * stage with stylised device mock-ups of each product. Everything is sized in
 * container units (cqw), so one component stays crisp from a phone card to a
 * full-width case-study hero.
 */
export default function ProjectThumb({
  project,
  className = "",
}: {
  project: Project;
  className?: string;
}) {
  const { theme } = project;

  // Real projects: the finished scene image is the whole thumbnail.
  if (project.cover) {
    return (
      <div className={`relative size-full overflow-hidden bg-ink ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.cover}
          alt={project.coverAlt ?? `${project.title} website shown on a laptop and phone`}
          loading="lazy"
          decoding="async"
          className="block size-full object-cover"
        />
      </div>
    );
  }
  const vars = {
    "--a": theme.accent,
    "--g": theme.glow,
    background: `linear-gradient(135deg, ${theme.from} 0%, ${theme.to} 100%)`,
  } as CSSProperties;

  return (
    <div
      className={`@container relative isolate size-full overflow-hidden select-none ${className}`}
      style={vars}
      aria-hidden="true"
    >
      {/* Glow + fine grid */}
      <div
        className="absolute -top-[30%] -right-[20%] -z-10 size-[80%] rounded-full opacity-60 blur-[8cqw]"
        style={{ background: theme.glow }}
      />
      <div
        className="absolute -bottom-[35%] -left-[25%] -z-10 size-[70%] rounded-full opacity-30 blur-[10cqw]"
        style={{ background: theme.accent }}
      />
      <div
        className="absolute inset-0 -z-10 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
          backgroundSize: "6cqw 6cqw",
          maskImage: "radial-gradient(ellipse at 60% 40%, black 20%, transparent 75%)",
        }}
      />

      {/* Wordmark */}
      <div className="absolute top-[5.5%] left-[5%] z-20 flex items-center gap-[1.4cqw]">
        <span
          className="grid size-[5.2cqw] place-items-center rounded-[1.4cqw] font-display text-[2.6cqw] font-extrabold text-black/80"
          style={{ background: theme.accent }}
        >
          {project.title.charAt(0)}
        </span>
        <span className="font-display text-[2.7cqw] font-bold tracking-[-0.01em] text-white">
          {project.title}
        </span>
      </div>
      {project.concept && (
        <span className="absolute top-[6%] right-[5%] z-20 rounded-full border border-white/25 bg-white/10 px-[1.8cqw] py-[0.6cqw] text-[1.6cqw] font-semibold tracking-[0.12em] text-white/90 uppercase backdrop-blur">
          Concept
        </span>
      )}

      {project.shots ? (
        <Shots shots={project.shots} title={project.title} />
      ) : project.mock ? (
        <Mock kind={project.mock} />
      ) : null}
    </div>
  );
}

/* ---------- Building blocks ---------- */

function Browser({ className, style, children }: { className: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <div
      className={`absolute overflow-hidden rounded-[1.6cqw] bg-white shadow-[0_3cqw_6cqw_-1cqw_rgba(0,0,0,0.45)] ring-1 ring-black/5 ${className}`}
      style={style}
    >
      <div className="flex h-[3.6cqw] items-center gap-[0.8cqw] border-b border-black/5 bg-[#f3f5f9] px-[1.6cqw]">
        <i className="size-[0.9cqw] rounded-full bg-[#ff5f57]" />
        <i className="size-[0.9cqw] rounded-full bg-[#febc2e]" />
        <i className="size-[0.9cqw] rounded-full bg-[#28c840]" />
        <i className="ml-[2cqw] h-[1.6cqw] w-[35%] rounded-full bg-black/[0.06]" />
      </div>
      <div className="relative h-[calc(100%-3.6cqw)]">{children}</div>
    </div>
  );
}

function Phone({ className, style, children }: { className: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <div
      className={`absolute rounded-[3.4cqw] bg-[#0b0f19] p-[0.9cqw] shadow-[0_3cqw_6cqw_-1cqw_rgba(0,0,0,0.55)] ring-1 ring-white/10 ${className}`}
      style={style}
    >
      <div className="relative size-full overflow-hidden rounded-[2.6cqw] bg-white">
        <i className="absolute top-[1.2%] left-1/2 z-10 h-[3.2%] w-[34%] -translate-x-1/2 rounded-full bg-[#0b0f19]" />
        {children}
      </div>
    </div>
  );
}

/** Grey placeholder line, like text in a wireframe. */
function Line({ w, className = "", dark = false }: { w: string; className?: string; dark?: boolean }) {
  return (
    <i
      className={`block h-[1cqw] rounded-full ${dark ? "bg-white/25" : "bg-black/10"} ${className}`}
      style={{ width: w }}
    />
  );
}

function Chip({ className, children }: { className: string; children: ReactNode }) {
  return (
    <div
      className={`absolute z-10 flex items-center gap-[1cqw] rounded-[1.4cqw] bg-white/95 px-[1.8cqw] py-[1.2cqw] text-[1.7cqw] font-semibold text-[#0b1120] shadow-[0_2cqw_4cqw_-1cqw_rgba(0,0,0,0.4)] backdrop-blur ${className}`}
    >
      {children}
    </div>
  );
}

function Dot() {
  return <i className="size-[1.4cqw] shrink-0 rounded-full" style={{ background: "var(--g)" }} />;
}

/* ---------- One mock per product type ---------- */

function Mock({ kind }: { kind: NonNullable<Project["mock"]> }) {
  switch (kind) {
    case "lms":
      return (
        <>
          <Browser className="top-[19%] left-[5%] h-[72%] w-[74%] -rotate-[1.5deg]">
            <div className="flex size-full">
              <div className="flex w-[22%] flex-col gap-[1.4cqw] bg-[#0f1c4d] p-[1.8cqw]">
                <i className="mb-[1cqw] h-[2.2cqw] w-[60%] rounded-[0.6cqw]" style={{ background: "var(--a)" }} />
                {["80%", "60%", "70%", "50%", "65%"].map((w, i) => (
                  <Line key={i} w={w} dark />
                ))}
              </div>
              <div className="flex flex-1 flex-col gap-[1.6cqw] p-[2cqw]">
                <div className="relative h-[46%] overflow-hidden rounded-[1.2cqw]" style={{ background: "linear-gradient(120deg,#1b5af0,#0f1c4d)" }}>
                  <span className="absolute top-1/2 left-1/2 grid size-[5cqw] -translate-1/2 place-items-center rounded-full bg-white/95">
                    <i className="ml-[0.4cqw] size-0 border-y-[1cqw] border-l-[1.6cqw] border-y-transparent border-l-[#1b5af0]" />
                  </span>
                  <i className="absolute right-[4%] bottom-[8%] left-[4%] h-[0.7cqw] rounded-full bg-white/25">
                    <i className="block h-full w-[42%] rounded-full bg-white" />
                  </i>
                </div>
                <div className="grid flex-1 grid-cols-3 gap-[1.4cqw]">
                  {[72, 40, 90].map((p, i) => (
                    <div key={i} className="flex flex-col justify-between rounded-[1cqw] border border-black/5 bg-[#f6f8fd] p-[1.2cqw]">
                      <i className="h-[3.6cqw] rounded-[0.6cqw]" style={{ background: ["#c7d7ff", "#ffe2c7", "#d2f5e3"][i] }} />
                      <Line w="80%" />
                      <i className="h-[0.7cqw] rounded-full bg-black/10">
                        <i className="block h-full rounded-full bg-[#1b5af0]" style={{ width: `${p}%` }} />
                      </i>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Browser>
          <div className="absolute right-[5%] bottom-[12%] z-10 flex w-[26%] flex-col items-center gap-[1cqw] rounded-[1.8cqw] bg-white p-[2cqw] shadow-[0_3cqw_6cqw_-1cqw_rgba(0,0,0,0.5)]">
            <div className="relative grid size-[11cqw] place-items-center rounded-full" style={{ background: "conic-gradient(#1b5af0 0 72%, #e5ebf8 0)" }}>
              <span className="grid size-[8.4cqw] place-items-center rounded-full bg-white font-display text-[2.4cqw] font-bold text-[#0b1120]">72%</span>
            </div>
            <span className="text-[1.6cqw] font-semibold text-[#4a5568]">Course progress</span>
          </div>
          <Chip className="top-[15%] right-[8%]">
            <Dot /> New lesson unlocked
          </Chip>
        </>
      );

    case "corporate":
      return (
        <>
          <Browser className="top-[18%] left-[6%] h-[76%] w-[88%]">
            <div className="flex h-[44%] flex-col justify-center gap-[1.4cqw] px-[4%]" style={{ background: "linear-gradient(110deg,#052e2b,#0f766e)" }}>
              <i className="h-[0.9cqw] w-[14%] rounded-full" style={{ background: "var(--a)" }} />
              <i className="h-[2.6cqw] w-[52%] rounded-[0.6cqw] bg-white" />
              <i className="h-[2.6cqw] w-[38%] rounded-[0.6cqw] bg-white/80" />
              <div className="mt-[0.6cqw] flex gap-[1.2cqw]">
                <i className="h-[3cqw] w-[13%] rounded-full" style={{ background: "var(--a)" }} />
                <i className="h-[3cqw] w-[13%] rounded-full border border-white/50" />
              </div>
            </div>
            <div className="grid h-[56%] grid-cols-4 grid-rows-2 gap-[1.4cqw] p-[2.4cqw]">
              {["#ccfbf1", "#fef3c7", "#e0e7ff", "#fce7f3", "#dcfce7", "#e0f2fe", "#fee2e2", "#f3e8ff"].map((c, i) => (
                <div key={i} className="flex flex-col justify-between rounded-[1cqw] border border-black/5 p-[1.2cqw]">
                  <i className="size-[3.2cqw] rounded-[0.8cqw]" style={{ background: c }} />
                  <Line w="75%" />
                </div>
              ))}
            </div>
          </Browser>
          <Chip className="right-[3%] bottom-[8%]">
            <Dot /> 8 business areas
          </Chip>
        </>
      );

    case "coop":
      return (
        <>
          <Browser className="top-[22%] left-[5%] h-[60%] w-[58%] opacity-95">
            <div className="flex h-full flex-col gap-[1.4cqw] p-[2.4cqw]">
              <i className="h-[2.4cqw] w-[60%] rounded-[0.6cqw] bg-[#3b1d06]" />
              <Line w="80%" />
              <Line w="65%" />
              <div className="mt-auto grid grid-cols-2 gap-[1.2cqw]">
                {["Abuja FCT", "Edo State"].map((c) => (
                  <div key={c} className="rounded-[1cqw] bg-[#fff7ed] p-[1.4cqw] text-[1.5cqw] font-semibold text-[#9a3412]">
                    {c}
                    <Line w="70%" className="mt-[1cqw]" />
                  </div>
                ))}
              </div>
            </div>
          </Browser>
          <Phone className="top-[12%] right-[9%] h-[84%] w-[31%] rotate-[4deg]">
            <div className="flex h-full flex-col gap-[1.4cqw] px-[1.8cqw] pt-[4.5cqw]">
              <span className="text-[1.5cqw] font-semibold text-[#6b7280]">My savings</span>
              <div className="relative mx-auto grid size-[13cqw] place-items-center rounded-full" style={{ background: "conic-gradient(#f97316 0 64%, #ffedd5 0)" }}>
                <span className="grid size-[10cqw] place-items-center rounded-full bg-white font-display text-[2.2cqw] font-bold text-[#3b1d06]">64%</span>
              </div>
              <span className="mx-auto text-[1.3cqw] text-[#6b7280]">of cohort goal</span>
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex items-center gap-[1cqw] rounded-[1cqw] bg-[#fff7ed] p-[1cqw]">
                  <i className="size-[2.6cqw] rounded-full" style={{ background: ["#fdba74", "#fb923c", "#fed7aa"][i] }} />
                  <Line w="50%" />
                </div>
              ))}
            </div>
          </Phone>
          <Chip className="bottom-[9%] left-[8%]">
            <Dot /> Cohort · Abuja FCT
          </Chip>
        </>
      );

    case "pharmacy":
      return (
        <>
          <Browser className="top-[18%] left-[5%] h-[74%] w-[80%] rotate-[1deg]">
            <div className="grid h-full grid-cols-[1.1fr_1fr] gap-[2cqw] p-[2.4cqw]">
              <div className="flex flex-col gap-[1.2cqw]">
                <i className="h-[2.2cqw] w-[70%] rounded-[0.6cqw] bg-[#063b3f]" />
                <Line w="55%" />
                <div className="mt-[0.6cqw] grid flex-1 grid-cols-4 gap-[0.9cqw]">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <i
                      key={i}
                      className="rounded-[0.7cqw] border border-black/5"
                      style={{ background: i === 6 ? "#0e7490" : i % 5 === 0 ? "#f1f5f9" : "#ecfeff" }}
                    />
                  ))}
                </div>
                <i className="h-[3.2cqw] rounded-full bg-[#0e7490]" />
              </div>
              <div className="grid grid-rows-2 gap-[1.4cqw]">
                {["#cffafe", "#e0f2fe"].map((c, i) => (
                  <div key={i} className="flex gap-[1.2cqw] rounded-[1.2cqw] border border-black/5 p-[1.2cqw]">
                    <i className="w-[38%] rounded-[0.8cqw]" style={{ background: c }} />
                    <div className="flex flex-1 flex-col justify-center gap-[1cqw]">
                      <Line w="85%" />
                      <Line w="55%" />
                      <i className="h-[2.2cqw] w-[60%] rounded-full bg-[#063b3f]" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Browser>
          <Chip className="right-[4%] bottom-[14%]">
            <span className="grid size-[2.4cqw] place-items-center rounded-full bg-[#10b981] text-[1.4cqw] text-white">✓</span>
            Appointment confirmed
          </Chip>
          <Chip className="top-[16%] right-[6%]">
            <Dot /> GPhC registered
          </Chip>
        </>
      );

    case "booking":
      return (
        <>
          <Phone className="top-[16%] left-[14%] h-[82%] w-[30%] -rotate-[6deg]">
            <div className="flex h-full flex-col gap-[1.2cqw] bg-[#0b1120] px-[1.8cqw] pt-[4.5cqw]">
              <i className="h-[2cqw] w-[70%] rounded-[0.6cqw] bg-white" />
              <div className="grid flex-1 grid-cols-3 content-start gap-[0.9cqw]">
                {Array.from({ length: 15 }).map((_, i) => (
                  <i
                    key={i}
                    className="h-[3.4cqw] rounded-[0.7cqw]"
                    style={{ background: i === 4 ? "var(--a)" : i % 4 === 1 ? "#1e293b" : "#334155" }}
                  />
                ))}
              </div>
            </div>
          </Phone>
          <Phone className="top-[10%] right-[16%] h-[84%] w-[30%] rotate-[5deg]">
            <div className="flex h-full flex-col gap-[1.2cqw] px-[1.8cqw] pt-[4.5cqw]">
              <i className="h-[11cqw] rounded-[1.2cqw]" style={{ background: "linear-gradient(135deg,#365314,#84cc16)" }} />
              <i className="h-[1.8cqw] w-[70%] rounded-[0.6cqw] bg-[#0b1120]" />
              <Line w="55%" />
              <div className="mt-[0.6cqw] flex gap-[0.8cqw]">
                {["7PM", "8PM", "9PM"].map((t, i) => (
                  <span
                    key={t}
                    className="flex-1 rounded-[0.8cqw] py-[0.8cqw] text-center text-[1.4cqw] font-bold"
                    style={{ background: i === 1 ? "var(--a)" : "#f1f5f9", color: "#0b1120" }}
                  >
                    {t}
                  </span>
                ))}
              </div>
              <i className="mt-auto mb-[2cqw] h-[3.4cqw] rounded-full bg-[#0b1120]" />
            </div>
          </Phone>
          <Chip className="bottom-[10%] left-[42%]">
            <Dot /> Court 3 booked · 8PM
          </Chip>
        </>
      );

    case "fintech":
      return (
        <>
          <Browser className="top-[18%] left-[5%] h-[76%] w-[90%]">
            <div className="grid h-full grid-cols-[1fr_2.2fr] gap-[1.8cqw] bg-[#faf9ff] p-[2.2cqw]">
              <div className="flex flex-col gap-[1.4cqw]">
                {["Cash in", "Cash out", "Overdue"].map((l, i) => (
                  <div key={l} className="flex-1 rounded-[1.2cqw] border border-black/5 bg-white p-[1.4cqw]">
                    <span className="text-[1.3cqw] font-semibold text-[#6b7280]">{l}</span>
                    <i className="mt-[0.8cqw] block h-[2cqw] w-[70%] rounded-[0.5cqw]" style={{ background: ["#6d28d9", "#a78bfa", "#f43f5e"][i] }} />
                  </div>
                ))}
              </div>
              <div className="flex flex-col rounded-[1.2cqw] border border-black/5 bg-white p-[1.8cqw]">
                <Line w="30%" />
                <svg viewBox="0 0 200 90" preserveAspectRatio="none" className="mt-[1.4cqw] w-full flex-1">
                  <defs>
                    <linearGradient id="fin-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#8b5cf6" stopOpacity=".35" />
                      <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0 70 C20 60 30 66 50 52 S80 40 100 44 S140 20 160 26 S190 10 200 8 V90 H0Z" fill="url(#fin-fill)" />
                  <path d="M0 70 C20 60 30 66 50 52 S80 40 100 44 S140 20 160 26 S190 10 200 8" fill="none" stroke="#6d28d9" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
                </svg>
                <div className="mt-[1cqw] flex h-[22%] items-end gap-[1cqw]">
                  {[40, 65, 50, 80, 60, 90, 70].map((h, i) => (
                    <i key={i} className="flex-1 rounded-t-[0.5cqw]" style={{ height: `${h}%`, background: i === 5 ? "#6d28d9" : "#ddd6fe" }} />
                  ))}
                </div>
              </div>
            </div>
          </Browser>
          <Chip className="right-[3%] bottom-[7%]">
            <Dot /> Cash flow up this month
          </Chip>
        </>
      );

    case "restaurant":
      return (
        <>
          <Browser className="top-[18%] left-[5%] h-[76%] w-[84%] -rotate-[1deg]">
            <div className="flex h-full flex-col gap-[1.6cqw] bg-[#fffbf5] p-[2.2cqw]">
              <div className="flex gap-[1cqw]">
                {["Starters", "Mains", "Desserts", "Drinks"].map((t, i) => (
                  <span
                    key={t}
                    className="rounded-full px-[1.6cqw] py-[0.6cqw] text-[1.4cqw] font-semibold"
                    style={{ background: i === 1 ? "#b45309" : "#fef3c7", color: i === 1 ? "#fff" : "#78350f" }}
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="grid flex-1 grid-cols-3 gap-[1.6cqw]">
                {[
                  "radial-gradient(circle at 40% 40%,#fde68a,#f59e0b 45%,#7c2d12 80%)",
                  "radial-gradient(circle at 40% 40%,#fecaca,#ef4444 45%,#7f1d1d 80%)",
                  "radial-gradient(circle at 40% 40%,#d9f99d,#65a30d 45%,#365314 80%)",
                ].map((bg, i) => (
                  <div key={i} className="flex flex-col items-center gap-[1cqw] rounded-[1.4cqw] bg-white p-[1.4cqw] shadow-[0_1cqw_2cqw_-1cqw_rgba(0,0,0,0.2)]">
                    <i className="aspect-square w-[78%] rounded-full shadow-[inset_0_-0.6cqw_1cqw_rgba(0,0,0,0.25)]" style={{ background: bg }} />
                    <Line w="80%" />
                    <div className="mt-auto flex w-full items-center justify-between">
                      <i className="h-[1.4cqw] w-[30%] rounded-full bg-[#78350f]/70" />
                      <span className="grid size-[2.6cqw] place-items-center rounded-full bg-[#b45309] text-[1.6cqw] font-bold text-white">+</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Browser>
          <Chip className="right-[3%] bottom-[10%]">
            <Dot /> Order #2041 is ready
          </Chip>
        </>
      );
  }
}

/* ---------- Real screenshots in device frames ---------- */

function Shots({ shots, title }: { shots: NonNullable<Project["shots"]>; title: string }) {
  // No rotation here: tilting a screenshot makes the browser resample it and
  // small text goes soft. Frames take the image's own height, so nothing is
  // cropped at the sides.
  return (
    <>
      <Browser className={`top-[21%] left-[5%] ${shots.mobile ? "w-[72%]" : "w-[90%]"}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={shots.desktop} alt={`${title} website`} loading="lazy" decoding="async" className="block h-auto w-full" />
      </Browser>
      {shots.mobile && (
        <Phone className="top-[13%] right-[4%] w-[29%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={shots.mobile} alt={`${title} on mobile`} loading="lazy" decoding="async" className="block h-auto w-full" />
        </Phone>
      )}
    </>
  );
}
