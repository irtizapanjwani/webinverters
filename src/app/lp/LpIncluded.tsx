/**
 * "What every package includes": the five value-added services that come with
 * every website package (VALUE_ADDED in pricingData), shown as illustrated
 * pillars, then a strip of standard features found in every website package.
 * Every point comes from the package sheet.
 */

const A = "#195CF1"; // brand blue
const L = "#e3ebff"; // light blue tint

/** Five-point star centred on (cx, cy). */
function star(cx: number, cy: number, r: number) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(2)},${(cy + rad * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(" ");
}

const PILLARS = [
  {
    title: "Dedicated Project Manager",
    body: "One person runs your project and keeps you updated, from the first call until your site is live.",
    art: (
      <>
        <path d="M9 57c0-10 7.6-16.5 17-16.5S43 47 43 57z" fill={A} />
        <circle cx="26" cy="23" r="9" fill={L} stroke={A} strokeWidth="2.5" />
        <path d="M14 24a12 12 0 0 1 24 0" fill="none" stroke={A} strokeWidth="3" strokeLinecap="round" />
        <rect x="11" y="22" width="5" height="8" rx="2" fill={A} />
        <rect x="36" y="22" width="5" height="8" rx="2" fill={A} />
        <path d="M38.5 30c0 4.5-3.5 6.5-8.5 6.5" fill="none" stroke={A} strokeWidth="2.5" strokeLinecap="round" />
        <rect x="42" y="5" width="19" height="13" rx="4" fill={A} />
        <path d="M46 18l-1.5 5 6-5z" fill={A} />
        <circle cx="47.5" cy="11.5" r="1.5" fill="#fff" />
        <circle cx="51.5" cy="11.5" r="1.5" fill="#fff" />
        <circle cx="55.5" cy="11.5" r="1.5" fill="#fff" />
      </>
    ),
  },
  {
    title: "100% Ownership Rights",
    body: "When your website goes live, it belongs to you, not to us.",
    art: (
      <>
        <rect x="11" y="5" width="32" height="44" rx="4" fill={L} stroke={A} strokeWidth="2.5" />
        <path d="M18 15h18M18 22h18M18 29h11" stroke={A} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M38 50l-3 10 6-3 4 5 2-11zM50 50l3 10-6-3-4 5-2-11z" fill={A} />
        <circle cx="44" cy="44" r="12" fill={A} stroke="#fff" strokeWidth="2.5" />
        <path d="M38.5 44l3.8 3.8 7.2-7.6" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    title: "Complete Source Files",
    body: "You get every design and code file, so you can change or move your site whenever you like.",
    art: (
      <>
        <path d="M5 15a4 4 0 0 1 4-4h14l5 5h27a4 4 0 0 1 4 4v8H5z" fill={A} />
        <rect x="5" y="22" width="54" height="34" rx="4" fill={L} stroke={A} strokeWidth="2.5" />
        <path d="M24 32l-6 7 6 7M40 32l6 7-6 7M35 30l-6 18" fill="none" stroke={A} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    title: "100% Satisfaction Guarantee",
    body: "We stand behind our work and want you to be happy with the website we deliver.",
    art: (
      <>
        <rect x="7" y="32" width="10" height="25" rx="2.5" fill={A} />
        <path
          d="M17 34l8.5-13c1.6-2.4 5.5-1.6 5.5 1.5V31h12.5a4.5 4.5 0 0 1 4.4 5.3l-2.6 14.4A5 5 0 0 1 40.4 55H17z"
          fill={L}
          stroke={A}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <polygon points={star(20, 9, 6)} fill={A} />
        <polygon points={star(35, 7, 7)} fill={A} />
        <polygon points={star(50, 11, 6)} fill={A} />
      </>
    ),
  },
  {
    title: "100% Money Back Guarantee",
    body: "Every website package is covered by our money back guarantee.",
    art: (
      <>
        <path d="M32 4l22 8v15c0 14-9.5 24.5-22 31C19.5 51.5 10 41 10 27V12z" fill={L} stroke={A} strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="32" cy="29" r="12" fill={A} />
        <path
          d="M36 23.5h-5.5a3 3 0 0 0 0 6h3a3 3 0 0 1 0 6H28M32 20.5v3M32 35.5v3"
          fill="none"
          stroke="#fff"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
  },
];

/** Standard features that appear in every website package. */
const STANDARD = [
  {
    title: "Custom layout",
    body: "Designed around your business, not a template.",
    icon: "M4 5h16v11H4zM8 20h8M12 16v4",
  },
  {
    title: "Banner designs",
    body: "Every package comes with banner designs for your pages.",
    icon: "M3 5h18v14H3zM3 15l5-5 4 4 3-3 6 6M15.5 9.5h.01",
  },
  {
    title: "W3C certified HTML",
    body: "Clean, standards-compliant code on every page.",
    icon: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",
  },
  {
    title: "No monthly fees",
    body: "A one-time price with no hidden fees, from $99.",
    icon: "M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
  },
];

export default function LpIncluded() {
  return (
    <section className="bg-bg-alt pt-16 pb-10 lg:pt-20 lg:pb-12">
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
        <div className="mx-auto max-w-[760px] text-center">
          <h2 className="font-display text-[clamp(28px,3.4vw,44px)] leading-[1.08] font-extrabold tracking-[-0.02em] text-ink">
            What every package <span className="text-accent">includes</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[640px] text-[16.5px] leading-[1.7] text-ink-dim">
            Your website is often the first thing a new customer sees. Whichever website package you pick, from the $99 Basic up, these come as standard.
          </p>
        </div>

        <ul className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 md:grid-cols-3 lg:mt-14 lg:grid-cols-5 lg:gap-x-6">
          {PILLARS.map((p) => (
            <li key={p.title} className="group flex flex-col items-center text-center">
              <span className="grid size-[104px] place-items-center rounded-full bg-white shadow-[0_10px_30px_-14px_rgba(11,17,32,0.25)] ring-1 ring-border transition-transform duration-300 group-hover:-translate-y-1">
                <svg viewBox="0 0 64 64" className="size-[60px]" aria-hidden="true">
                  {p.art}
                </svg>
              </span>
              <h3 className="mt-5 max-w-[220px] text-[17.5px] leading-[1.3] font-bold text-ink">{p.title}</h3>
              <p className="mt-2 max-w-[240px] text-[15px] leading-[1.6] text-ink-dim">{p.body}</p>
            </li>
          ))}
        </ul>

        <ul className="mt-14 grid overflow-hidden rounded-[20px] border border-border-strong bg-white sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {STANDARD.map((it, i) => (
            <li
              key={it.title}
              className={`flex gap-4 p-6 ${i > 0 ? "border-t border-border" : ""} ${i === 1 ? "sm:border-t-0" : ""} ${
                i % 2 === 1 ? "sm:border-l" : ""
              } ${i >= 2 ? "lg:border-t-0 lg:border-l" : ""}`}
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">
                <svg viewBox="0 0 24 24" className="size-[22px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={it.icon} />
                </svg>
              </span>
              <div>
                <h3 className="text-[16px] font-bold text-ink">{it.title}</h3>
                <p className="mt-1 text-[14.5px] leading-[1.55] text-ink-dim">{it.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
