import type { Metadata } from "next";
import localFont from "next/font/local";

/**
 * Concept sites — /showcase/<project>/
 *
 * Full websites for the concept projects in portfolio/portfolioData.ts. They
 * are shown, scaled down, in the "Our work" grid on the ad landing page (see
 * lp/LpWork.tsx), and open on their own from that grid's "View site" button.
 * Each site has its own look, so none of the Web Inventers chrome is used
 * here. Hidden from search engines; not linked from the main navigation.
 */
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

const inter = localFont({ variable: "--font-inter", src: "../../fonts/Inter-latin.woff2", weight: "400 800", display: "swap" });

/* Inside the landing page's preview frames the page scrolls without a
   visible scrollbar, so the preview looks like a clean screenshot. The
   script adds a <style> to <head> instead of a class on <html>, because
   changing <html> before React hydrates causes a hydration mismatch; React
   skips extra tags in <head>. */
const EMBED_CSS = "html{scrollbar-width:none}html::-webkit-scrollbar{display:none}";
const EMBED_SCRIPT = `if(window.self!==window.top){var s=document.createElement("style");s.textContent=${JSON.stringify(EMBED_CSS)};document.head.appendChild(s)}`;

export default function ShowcaseLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${inter.variable} w-full`} style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
      <script dangerouslySetInnerHTML={{ __html: EMBED_SCRIPT }} />
      {children}
    </div>
  );
}
