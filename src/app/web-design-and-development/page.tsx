import type { Metadata } from "next";
import { TrustBadges } from "../components/WhyUs";
import { LpHeader, LpMobileBar, PHONE_DISPLAY, PHONE_HREF, QuoteButton } from "../lp/LpChrome";
import LpFaq from "../lp/LpFaq";
import LpIncluded from "../lp/LpIncluded";
import LpWork from "../lp/LpWork";
import LpProcess from "../lp/LpProcess";
import { HandFont } from "../lp/Hand";
import RotatingWord from "../components/RotatingWord";
import { PRIMARY_SURFACE, TRANSITION } from "../components/Button";
import { ArrowRightIcon } from "../components/icons";
import HeroMark from "../lp/HeroMark";
import LpLeadForm, { LpConsultForm } from "../lp/LpLeadForm";
import LpPackages from "../lp/LpPackages";

/**
 * Ad campaign landing page — /Web-Design-And-Development/ (folder in small letters; next.config.mjs makes any capitals work)
 *
 * Reached only from ads: it is not linked from the site's navigation or
 * footer, and it is hidden from search engines (noindex), so organic visitors
 * never land here and the ad offer stays with ad traffic.
 */
export const metadata: Metadata = {
  title: "Custom Website Design from $99 | Web Inventers",
  description:
    "Get a professional, mobile-friendly website from Web Inventers. Custom design, initial concepts in 48 hours, 100% ownership and no hidden fees.",
  robots: { index: false, follow: false },
};


/** Hero selling points, all taken from the package sheet. */
const POINTS = [
  "First design concepts within 48 hours",
  "You own the site and its source files",
  "One-time price, no monthly fees",
  "One project manager from start to launch",
];


export default function WebsiteDesignLanding() {
  return (
    <div className="relative w-full bg-bg pb-[68px] md:pb-0">
      <HandFont />
      <LpHeader />

      <main>
        {/* ── Hero, in the Web Inventers style: the home page headline with
             the rotating blue word and pill buttons, on plain white like the
             main site; on the right, the brand-blue panel and
             3D W mark from the site's lead popup, holding the quote form. ── */}
        <section className="relative overflow-hidden bg-white pt-28 pb-16 text-ink lg:pt-32 lg:pb-20">

          <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-[60px]">
              <div>
                <h1 className="mb-4 font-display text-[clamp(28px,4.2vw,54px)] leading-[1.05] font-extrabold tracking-[-0.02em] text-ink">
                  Websites That Move Your Business{" "}
<RotatingWord />
                </h1>

                <p className="mb-5 inline-flex items-baseline gap-x-2 rounded-full bg-accent/[0.07] px-4 py-2 text-[14px] font-semibold whitespace-nowrap text-ink ring-1 ring-accent/20 sm:gap-x-2.5 sm:text-[16px]">
                  Custom website design from <span className="font-display text-[18px] font-extrabold text-accent sm:text-[20px]">$99</span>
                  <s className="text-ink-faint decoration-2">$189</s>
                </p>

                <p className="mb-6 max-w-[540px] text-[clamp(16px,1.5vw,18px)] leading-[1.65] text-ink-dim">
                  We design and build websites for small and growing businesses, with a custom layout, pages that work on phones and full ownership once the site is live.
                </p>

                <ul className="mb-8 grid max-w-[560px] gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {POINTS.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-[15px] leading-[1.45] text-ink">
                      <svg viewBox="0 0 24 24" className="mt-0.5 size-[18px] shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                      {pt}
                    </li>
                  ))}
                </ul>

                <div className="relative z-10 flex flex-wrap gap-4">
                  <QuoteButton className={`group inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full px-7 py-[15px] text-[15px] font-bold whitespace-nowrap ${PRIMARY_SURFACE} ${TRANSITION} active:scale-[0.97]`}>
                    Get a Free Quote
                    <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.75" />
                  </QuoteButton>
                  <a href="#work" className={`inline-flex items-center justify-center rounded-full border border-border-strong bg-black/[0.02] px-7 py-[15px] text-[15px] font-bold whitespace-nowrap text-ink hover:-translate-y-0.5 hover:border-black/20 hover:bg-black/[0.05] ${TRANSITION}`}>
                    View Our Work
                  </a>
                </div>
              </div>

              <div id="quote" className="relative scroll-mt-6 pt-10 text-ink lg:pt-0">
                {/* Brand-blue panel with the floating 3D W, as in the site popup */}
                <div className="relative rounded-[28px] bg-gradient-to-br from-accent-lift to-accent p-3 shadow-[0_40px_80px_-30px_rgba(27,90,240,0.55)] sm:p-4">
                  <HeroMark />
                  <div className="relative z-10">
                    <LpLeadForm placement="Hero" title="Get your free quote" />
                  </div>
                </div>
              </div>
            </div>
          </div>

        </section>

        {/* ── Trust: review cards + moving award badges (same as the home page) ── */}
        <section className="bg-bg-alt pt-20 pb-14 lg:pt-24 lg:pb-16">
          <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
            <div className="mx-auto mb-12 max-w-[820px] text-center lg:mb-14">
              <h2 className="mb-4 font-display text-[clamp(26px,3.6vw,44px)] leading-[1.1] font-extrabold tracking-[-0.02em] text-ink">
                Boost your online presence with <span className="text-accent">expert web design services</span>
              </h2>
              <p className="text-[16.5px] leading-[1.7] text-ink-dim">
                Whether you&apos;re launching your first site or replacing an old one, we design it around your business and the customers you want to reach.
              </p>
            </div>
            <TrustBadges />
          </div>
        </section>

        {/* ── Our work ────────────────────────────────────────────── */}
        <LpWork />

        {/* ── What's included ─────────────────────────────────────── */}
        <LpIncluded />

        {/* ── Packages ─────────────────────────────────────────────── */}
        <LpPackages />


        {/* ── Process ─────────────────────────────────────────────── */}
        <LpProcess />

        {/* ── FAQ ─────────────────────────────────────────────────── */}
        <LpFaq />

        {/* ── Get Free Consultancy: wide form ───────────────────────── */}
        <section id="start-project" className="bg-accent py-14 text-white lg:py-16">
          <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">

            <div className="mx-auto mb-8 max-w-[860px] text-center">
              <h2 className="font-display text-[clamp(26px,3.4vw,40px)] leading-[1.1] sm:whitespace-nowrap font-extrabold tracking-[-0.02em]">
                Get a free consultation
              </h2>
              <p className="mx-auto mt-3 max-w-[620px] text-[15.5px] leading-[1.65] text-white/85">
                Tell us about your project and we&apos;ll call you back to talk it through. Prefer to call? Our number is{" "}
                <a href={PHONE_HREF} className="font-semibold text-white underline decoration-white/50 underline-offset-4 hover:decoration-white">{PHONE_DISPLAY}</a>.
              </p>
            </div>

            <LpConsultForm placement="Bottom" />
          </div>
        </section>
      </main>

      {/* Minimal footer: legal links only, no site navigation */}
      <footer className="border-t border-white/10 bg-[#0D111C] py-7 text-[13.5px] text-white/55">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8">
          <p>© {new Date().getFullYear()} Web Inventers. All rights reserved.</p>
          <nav aria-label="Legal" className="flex gap-5">
            <a href="/privacy-policy/" className="hover:text-white">Privacy Policy</a>
            <a href="/terms-and-conditions/" className="hover:text-white">Terms</a>
            <a href="/refund-policy/" className="hover:text-white">Refund Policy</a>
          </nav>
        </div>
      </footer>

      <LpMobileBar />
    </div>
  );
}
