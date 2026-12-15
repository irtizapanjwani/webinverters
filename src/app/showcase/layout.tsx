import type { Metadata } from "next";
import { Inter } from "next/font/google";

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

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

/* Inside the landing page's preview frames the page scrolls without a
   visible scrollbar, so the preview looks like a clean screenshot. */
const EMBED_SCRIPT = `if(window.self!==window.top)document.documentElement.classList.add("is-embedded")`;

export default function ShowcaseLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${inter.variable} w-full`} style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
      <script dangerouslySetInnerHTML={{ __html: EMBED_SCRIPT }} />
      {children}
    </div>
  );
}
