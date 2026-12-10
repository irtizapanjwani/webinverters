/**
 * Hand-drawn touches for the landing page: a marker circle, an arrow and
 * handwritten notes in Caveat (self-hosted in /public/fonts, so the build
 * never fetches it from Google). Used sparingly — two or three per page.
 */

export function HandFont() {
  return (
    <style>{`@font-face{font-family:"Caveat Hand";src:url("/fonts/caveat-700.woff2") format("woff2");font-weight:700;font-display:swap}
@keyframes wi-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
.wi-draw{stroke-dasharray:1;stroke-dashoffset:1;animation:wi-draw 0.9s 0.4s ease-out forwards}
@media (prefers-reduced-motion:reduce){.wi-draw{animation:none;stroke-dashoffset:0}}`}</style>
  );
}

export function HandNote({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`font-bold whitespace-nowrap ${className}`} style={{ fontFamily: '"Caveat Hand", cursive' }}>
      {children}
    </span>
  );
}

/** A loose marker circle drawn around its parent (place inside a relative box). */
export function HandCircle({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 220 110" preserveAspectRatio="none" className={`pointer-events-none absolute ${className}`} fill="none">
      <path
        className="wi-draw"
        pathLength={1}
        d="M150 14C112 4 52 8 24 30 2 47 6 78 38 92c36 16 112 14 152-4 26-12 30-38 8-56C176 14 132 8 92 12"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** A short curved marker arrow pointing right. */
export function HandArrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 80 60" className={className} fill="none">
      <path d="M6 40C22 18 44 12 70 20" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M58 10l13 10-14 8" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
