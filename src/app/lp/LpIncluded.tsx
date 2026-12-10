/**
 * "Everything your website needs, included" — a bento grid in which every
 * card shows its point with a small built-in visual rather than an icon:
 * a browser wireframe, three screen sizes, a search result, a project
 * timeline, a terminal and a receipt.
 *
 * Brand guide: Deep Void / Absolute Light / Off-White cards, Agency Blue only
 * as the accent, Success Green for completed states, Geist Mono for system
 * details, Unbounded for titles, glowing hover on interactive surfaces.
 * Every fact shown comes from the package sheet (prices, ownership, source
 * files, project manager, sitemap, responsive, concepts in 48 hours).
 */

const card =
  "group relative overflow-hidden rounded-[22px] border transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1";
const lightCard = `${card} border-border-strong bg-white hover:border-accent/50 hover:shadow-[0_24px_50px_-30px_rgba(25,92,241,0.55)]`;
const darkCard = `${card} border-white/10 bg-[#0D111C] text-white hover:border-accent/70 hover:shadow-[0_0_0_1px_rgba(25,92,241,0.35),0_24px_50px_-24px_rgba(25,92,241,0.7)]`;

function Label({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`mb-3 font-mono text-[11.5px] tracking-[0.1em] uppercase ${dark ? "text-accent-lift" : "text-accent"}`}>
      // {children}
    </p>
  );
}

function Title({ children }: { children: React.ReactNode }) {
  return <h3 className="font-display text-[clamp(18px,1.6vw,22px)] leading-[1.2] font-bold tracking-[-0.01em]">{children}</h3>;
}

function Body({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return <p className={`mt-2 max-w-[440px] text-[14.5px] leading-[1.6] ${dark ? "text-white/70" : "text-ink-dim"}`}>{children}</p>;
}

/* ── Visuals ─────────────────────────────────────────────────────────── */

function BrowserWireframe() {
  return (
    <div aria-hidden="true" className="rounded-[14px] border border-white/10 bg-white/[0.04] p-2.5">
      <div className="mb-2.5 flex items-center gap-1.5 px-1">
        <span className="size-2 rounded-full bg-[#ff5f57]" />
        <span className="size-2 rounded-full bg-[#febc2e]" />
        <span className="size-2 rounded-full bg-[#28c840]" />
        <span className="ml-2 h-4 flex-1 rounded-md bg-white/[0.07] px-2 font-mono text-[9.5px] leading-4 text-white/45">yourbusiness.com</span>
      </div>
      <div className="rounded-[10px] bg-white/[0.03] p-3">
        <div className="mb-3 flex items-center justify-between">
          <span className="h-2 w-12 rounded-full bg-accent" />
          <span className="flex gap-1.5">
            <span className="h-1.5 w-6 rounded-full bg-white/20" />
            <span className="h-1.5 w-6 rounded-full bg-white/20" />
            <span className="h-1.5 w-6 rounded-full bg-white/20" />
          </span>
        </div>
        <div className="grid grid-cols-[1.3fr_1fr] gap-3">
          <div className="flex flex-col justify-center gap-1.5">
            <span className="h-3 w-[90%] rounded bg-white/85" />
            <span className="h-3 w-[65%] rounded bg-white/85" />
            <span className="mt-1 h-1.5 w-[80%] rounded-full bg-white/25" />
            <span className="h-1.5 w-[60%] rounded-full bg-white/25" />
            <span className="mt-2 h-4 w-16 rounded-md bg-accent transition-colors duration-300 group-hover:bg-accent-lift" />
          </div>
          <div className="aspect-[4/3] rounded-lg bg-gradient-to-br from-accent/70 to-accent/20 ring-1 ring-white/10" />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-8 rounded-md border border-white/10 bg-white/[0.04]" />
          ))}
        </div>
      </div>
    </div>
  );
}

function ScreenSizes() {
  const screens = [
    { w: "w-[22%]", h: "h-16", label: "375" },
    { w: "w-[30%]", h: "h-20", label: "768" },
    { w: "w-[48%]", h: "h-24", label: "1440" },
  ];
  return (
    <div aria-hidden="true" className="flex items-end justify-center gap-2.5">
      {screens.map((s) => (
        <div key={s.label} className={`${s.w} flex flex-col items-center gap-1.5`}>
          <div className={`${s.h} w-full rounded-lg border-2 border-ink/80 bg-bg-alt p-1.5 transition-colors duration-300 group-hover:border-accent`}>
            <span className="block h-1.5 w-1/2 rounded-full bg-accent" />
            <span className="mt-1 block h-1 w-3/4 rounded-full bg-ink/15" />
            <span className="mt-1 block h-1 w-2/3 rounded-full bg-ink/15" />
          </div>
          <span className="font-mono text-[10px] text-ink-faint">{s.label}px</span>
        </div>
      ))}
    </div>
  );
}

function SearchResult() {
  return (
    <div aria-hidden="true" className="rounded-[14px] border border-border bg-bg-alt p-4">
      <div className="mb-3 flex items-center gap-2 rounded-full border border-border-strong bg-white px-3 py-1.5">
        <svg viewBox="0 0 24 24" className="size-3.5 text-ink-faint" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>
        <span className="font-mono text-[11px] text-ink-dim">web design near me</span>
      </div>
      <p className="font-mono text-[10.5px] text-ink-faint">yourbusiness.com › services</p>
      <p className="mt-0.5 text-[14px] font-semibold text-[#1a0dab] underline-offset-2 group-hover:underline">Your Business — Services &amp; Contact</p>
      <span className="mt-1.5 block h-1.5 w-[92%] rounded-full bg-ink/10" />
      <span className="mt-1 block h-1.5 w-[70%] rounded-full bg-ink/10" />
    </div>
  );
}

function Timeline() {
  const steps = [
    { label: "Brief", done: true },
    { label: "Concepts", done: true, note: "48 hrs" },
    { label: "Build", active: true },
    { label: "Launch" },
  ];
  return (
    <div aria-hidden="true">
      <div className="mb-5 flex items-start gap-3 rounded-[14px] border border-border bg-bg-alt p-3.5">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent font-mono text-[12px] font-semibold text-white">PM</span>
        <div>
          <p className="font-mono text-[10.5px] tracking-[0.06em] text-ink-faint uppercase">Your project manager</p>
          <p className="mt-0.5 text-[14px] text-ink">Your homepage concepts are ready for review.</p>
        </div>
      </div>
      <ol className="grid grid-cols-4 gap-2">
        {steps.map((s) => (
          <li key={s.label} className="flex flex-col gap-2">
            <span
              className={`h-1.5 rounded-full ${s.done ? "bg-[#10B981]" : s.active ? "bg-accent" : "bg-ink/10"} ${s.active ? "animate-pulse" : ""}`}
            />
            <span className="font-mono text-[11px] text-ink-dim">
              {s.done ? "✓ " : ""}
              {s.label}
            </span>
            {s.note && <span className="-mt-1.5 font-mono text-[10px] text-[#0f9b6e]">{s.note}</span>}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Terminal() {
  return (
    <div aria-hidden="true" className="rounded-[14px] border border-white/10 bg-black/40 font-mono text-[12.5px] leading-[1.9]">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3.5 py-2.5">
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="ml-2 text-[10.5px] text-white/40">handover.sh</span>
      </div>
      <div className="px-4 py-3">
        <p className="text-white/85"><span className="text-accent-lift">$</span> handover --project your-website</p>
        <p className="text-[#10B981]">✓ complete source files transferred</p>
        <p className="text-[#10B981]">✓ website designed &amp; deployed</p>
        <p className="text-[#10B981]">✓ ownership rights: 100% yours</p>
        <p className="text-white/85">
          <span className="text-accent-lift">$</span> <span className="inline-block h-[1.05em] w-2 translate-y-[3px] bg-white/80 animate-pulse" />
        </p>
      </div>
    </div>
  );
}

function Receipt() {
  const rows = [
    ["Basic website package", "$99"],
    ["Monthly fees", "$0"],
    ["Hidden charges", "$0"],
  ];
  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-[300px] rotate-[-1.5deg] rounded-[10px] border-b-2 border-dashed border-ink/20 bg-white px-5 pt-5 pb-5 font-mono text-[12px] text-ink shadow-[0_18px_40px_-20px_rgba(11,17,32,0.45)] ring-1 ring-black/5 transition-transform duration-300 group-hover:rotate-0">
      <p className="mb-3 text-center text-[10.5px] tracking-[0.14em] text-ink-faint uppercase">Web Inventers — Invoice</p>
      {rows.map(([k, v]) => (
        <p key={k} className="flex justify-between border-b border-dashed border-ink/15 py-1.5">
          <span className="text-ink-dim">{k}</span>
          <span>{v}</span>
        </p>
      ))}
      <p className="mt-2 flex justify-between font-semibold">
        <span>Total, one-time</span>
        <span className="text-accent">$99</span>
      </p>
    </div>
  );
}

/* ── Section ─────────────────────────────────────────────────────────── */

export default function LpIncluded() {
  return (
    <section className="bg-bg-alt pt-12 pb-8 lg:pt-16 lg:pb-10">
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        <div className="mb-12 grid gap-6 lg:mb-14 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="mb-4 font-mono text-[12.5px] tracking-[0.1em] text-accent uppercase">// What&apos;s included</p>
            <h2 className="font-display text-[clamp(28px,3.8vw,48px)] leading-[1.05] font-extrabold tracking-[-0.02em] text-ink">
              Everything your website needs, <span className="text-accent">included</span>
            </h2>
          </div>
          <p className="text-[16.5px] leading-[1.7] text-ink-dim lg:pb-1">
            Your website is often the first impression customers get. We make sure it&apos;s a great one — and that it brings you enquiries.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {/* 1 — Design (wide, dark) */}
          <article className={`${darkCard} grid gap-6 p-6 sm:p-7 md:col-span-2 md:grid-cols-[0.9fr_1.1fr] md:items-center`}>
            <div>
              <Label dark>Design</Label>
              <Title>Custom, on-brand design</Title>
              <Body dark>A layout designed around your business and customers — not a template — with banners and a favicon included.</Body>
            </div>
            <BrowserWireframe />
          </article>

          {/* 2 — Responsive */}
          <article className={`${lightCard} flex flex-col justify-between gap-6 p-6 sm:p-7`}>
            <div>
              <Label>Responsive</Label>
              <Title>Mobile-first &amp; fast</Title>
              <Body>Pages that look right and load quickly on every screen, tested across browsers.</Body>
            </div>
            <ScreenSizes />
          </article>

          {/* 3 — SEO */}
          <article className={`${lightCard} flex flex-col justify-between gap-6 p-6 sm:p-7`}>
            <div>
              <Label>SEO ready</Label>
              <Title>Built to be found</Title>
              <Body>Clean, standards-compliant code and a Google-friendly sitemap give your site a strong start in search.</Body>
            </div>
            <SearchResult />
          </article>

          {/* 4 — Project manager (wide) */}
          <article className={`${lightCard} grid gap-6 p-6 sm:p-7 md:col-span-2 md:grid-cols-[0.9fr_1.1fr] md:items-center`}>
            <div>
              <Label>Support</Label>
              <Title>A dedicated project manager</Title>
              <Body>One person who knows your project and keeps you updated — from the brief to launch day.</Body>
            </div>
            <Timeline />
          </article>

          {/* 5 — Ownership (wide, dark) */}
          <article className={`${darkCard} grid gap-6 p-6 sm:p-7 md:col-span-2 md:grid-cols-[0.9fr_1.1fr] md:items-center`}>
            <div>
              <Label dark>Ownership</Label>
              <Title>100% yours, source files and all</Title>
              <Body dark>When we launch, everything is handed over. Full ownership rights and complete source files — no lock-in.</Body>
            </div>
            <Terminal />
          </article>

          {/* 6 — Pricing */}
          <article className={`${lightCard} flex flex-col justify-between gap-6 p-6 sm:p-7`}>
            <div>
              <Label>Pricing</Label>
              <Title>No hidden fees</Title>
              <Body>One clear price for your website. No monthly charges and nothing added later.</Body>
            </div>
            <Receipt />
          </article>
        </div>
      </div>
    </section>
  );
}
