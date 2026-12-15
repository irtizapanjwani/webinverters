import type { Metadata } from "next";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Button from "./components/Button";

export const metadata: Metadata = {
  title: "Page not found | Web Inventers",
  robots: { index: false },
};

const LINKS = [
  { label: "Services", href: "/services/" },
  { label: "Portfolio", href: "/portfolio/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "About Us", href: "/about/" },
];

/** The site-wide 404: the normal menu and footer, a way home, and the main
 *  pages, so a broken link never leaves a visitor stuck. */
export default function NotFound() {
  return (
    <div className="relative w-full bg-bg">
      <Nav onLight />

      <main id="top" className="mx-auto flex w-full max-w-[720px] flex-col items-center px-5 pt-20 pb-28 text-center sm:px-8 lg:pt-28 lg:pb-36">
        <p className="mb-4 font-display text-[15px] font-bold tracking-[0.08em] text-accent uppercase">Error 404</p>
        <h1 className="mb-5 font-display text-[clamp(30px,4.6vw,52px)] leading-[1.08] font-extrabold tracking-[-0.02em] text-ink">
          We couldn&apos;t find that page
        </h1>
        <p className="mb-10 max-w-[520px] text-[16.5px] leading-[1.7] text-ink-dim">
          The link may be old or mistyped. Head back to the homepage, or try one of these pages.
        </p>

        <div className="mb-12 flex flex-wrap justify-center gap-3">
          <Button href="/">Back to homepage</Button>
          <Button href="/contact/" variant="ghost">Contact us</Button>
        </div>

        <ul className="flex flex-wrap justify-center gap-x-7 gap-y-3 text-[15px] font-semibold">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-ink-dim underline-offset-4 transition-colors hover:text-accent hover:underline">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </main>

      <Footer />
    </div>
  );
}
