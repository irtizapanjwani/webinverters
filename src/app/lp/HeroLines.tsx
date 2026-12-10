/**
 * Hero line art — two ribbons of fine flowing curves in Agency Blue and
 * electric cyan behind the quote form, with a few bright "signals" running
 * along them. The brand guide asks for structural line art and neon-cyan/blue
 * highlights on Deep Void; this is that, drawn in SVG (no images, no blur
 * blobs). The art fades out towards the left so the headline stays clean,
 * sways very slowly, and stands still for people who prefer reduced motion.
 * Shown on wide screens only — on phones it would run under the text.
 */

const N = 26;

/** One ribbon: N curves that fan out from a shared sweep. */
function ribbon(r: { x0: number; y0: number; c1: [number, number]; c2: [number, number]; end: [number, number]; fan: number }) {
  return Array.from({ length: N }, (_, i) => {
    const t = i / (N - 1) - 0.5; // -0.5 … 0.5 across the ribbon
    const f = r.fan;
    const p = (n: number) => n.toFixed(1);
    return (
      `M${p(r.x0 + t * f * 0.6)} ${p(r.y0 + t * f * 0.4)} ` +
      `C${p(r.c1[0] + t * f * 0.5)} ${p(r.c1[1] - t * f * 1.4)} ` +
      `${p(r.c2[0] - t * f * 0.9)} ${p(r.c2[1] + t * f * 1.1)} ` +
      `${p(r.end[0])} ${p(r.end[1] + t * f * 1.6)}`
    );
  });
}

// A: rises from the bottom, loops behind the form and leaves at the top right.
const RIBBON_A = ribbon({ x0: 380, y0: 980, c1: [760, 120], c2: [1080, 980], end: [1300, 140], fan: 260 });
// B: a counter-sweep from the top that crosses A low on the right.
const RIBBON_B = ribbon({ x0: 600, y0: -60, c1: [820, 700], c2: [1000, -40], end: [1320, 760], fan: 200 });

/** Paths that carry a moving bright signal. */
const SIGNALS_A = [
  { d: RIBBON_A[4], dur: "7s", delay: "0s" },
  { d: RIBBON_A[17], dur: "9s", delay: "2.5s" },
];
const SIGNALS_B = [
  { d: RIBBON_B[8], dur: "8s", delay: "1.2s" },
  { d: RIBBON_B[21], dur: "10s", delay: "4s" },
];

function Signals({ list }: { list: { d: string; dur: string; delay: string }[] }) {
  return (
    <g stroke="#7DE7FF" strokeWidth="2">
      {list.map((s, i) => (
        <path key={i} d={s.d} className="wi-s" style={{ animationDuration: s.dur, animationDelay: s.delay }} />
      ))}
    </g>
  );
}

export default function HeroLines() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block [mask-image:linear-gradient(90deg,transparent_28%,rgba(0,0,0,0.6)_50%,#000_68%)]"
    >
      <style>{`
        @keyframes wi-sway { 0%,100% { transform: translate3d(0,0,0) rotate(0deg) } 50% { transform: translate3d(-14px,10px,0) rotate(-1.2deg) } }
        @keyframes wi-sway-b { 0%,100% { transform: translate3d(0,0,0) rotate(0deg) } 50% { transform: translate3d(12px,-8px,0) rotate(1deg) } }
        @keyframes wi-signal { from { stroke-dashoffset: 1400 } to { stroke-dashoffset: 0 } }
        .wi-a { animation: wi-sway 16s ease-in-out infinite; transform-origin: 70% 50%; transform-box: fill-box }
        .wi-b { animation: wi-sway-b 20s ease-in-out infinite; transform-origin: 70% 50%; transform-box: fill-box }
        .wi-s { stroke-dasharray: 90 1310; animation: wi-signal linear infinite }
        @media (prefers-reduced-motion: reduce) { .wi-a, .wi-b, .wi-s { animation: none } .wi-s { stroke-dasharray: none; opacity: 0 } }
      `}</style>
      <svg viewBox="0 0 1280 900" preserveAspectRatio="xMaxYMid slice" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="wi-line-a" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#195CF1" stopOpacity="0" />
            <stop offset="0.45" stopColor="#195CF1" stopOpacity="0.9" />
            <stop offset="1" stopColor="#22D3EE" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="wi-line-b" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#22D3EE" stopOpacity="0" />
            <stop offset="0.5" stopColor="#3A68EE" stopOpacity="0.75" />
            <stop offset="1" stopColor="#195CF1" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id="wi-signal" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="1" stopColor="#7DE7FF" />
          </linearGradient>
        </defs>

        <g className="wi-a" fill="none" stroke="url(#wi-line-a)" strokeWidth="1.1" strokeLinecap="round" opacity="0.75">
          {RIBBON_A.map((d, i) => (
            <path key={i} d={d} />
          ))}
          <Signals list={SIGNALS_A} />
        </g>
        <g className="wi-b" fill="none" stroke="url(#wi-line-b)" strokeWidth="1" strokeLinecap="round" opacity="0.55">
          {RIBBON_B.map((d, i) => (
            <path key={i} d={d} />
          ))}
          <Signals list={SIGNALS_B} />
        </g>

      </svg>
    </div>
  );
}
