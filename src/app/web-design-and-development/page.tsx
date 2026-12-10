import type { Metadata } from "next";
import { TrustBadges } from "../components/WhyUs";
import { LpHeader, LpMobileBar, PHONE_DISPLAY, PHONE_HREF, QuoteButton } from "../lp/LpChrome";
import LpFaq from "../lp/LpFaq";
import LpIncluded from "../lp/LpIncluded";
import LpWork from "../lp/LpWork";
import LpProcess from "../lp/LpProcess";
import HeroLines from "../lp/HeroLines";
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
  title: "Custom Website Design Starting at $99 — Web Inventers",
  description:
    "Get a professional, mobile-friendly website from Web Inventers. Custom design, initial concepts in 48 hours, 100% ownership and no hidden fees.",
  robots: { index: false, follow: false },
};


/** Hero spec matrix — every value comes from the package sheet. Icons are
 *  2px rounded strokes on a 24px box, per the guide. */
const SPECS = [
  { label: "Delivery", big: "48", unit: "HRS", desc: "to your first design concepts", icon: "M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z" },
  { label: "Ownership", big: "100", unit: "%", desc: "yours, with full source files", icon: "M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7zM9 12l2 2 4-4" },
  { label: "Hidden fees", big: "$0", unit: "", desc: "no monthly or surprise charges", icon: "M4 7h16v10H4zM4 11h16M8 15h3" },
  { label: "Support", big: "1:1", unit: "", desc: "a dedicated project manager", icon: "M4 17l6-6-6-6M12 19h8" },
];


export default function WebsiteDesignLanding() {
  return (
    <div className="relative w-full bg-bg pb-[68px] md:pb-0">
      <LpHeader />

      <main>
        {/* ── Hero — built to the Web Inventers Brand Guide (v1.0):
             flat Deep Void (#0D111C) canvas, heavy uppercase Unbounded headline, Geist Mono "//" labels,
             Agency Blue used only for the price and the main action, 2px
             rounded-stroke icons, hairline frames. No gradients or glows. ── */}
        <section className="relative overflow-hidden bg-[#0D111C] pt-28 pb-16 text-white lg:pt-32 lg:pb-20">
          <HeroLines />
          <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-8">

            <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
              <div>

                <h1 className="font-display text-[clamp(32px,4.7vw,62px)] leading-[1] font-extrabold tracking-[-0.025em] uppercase">
                  Websites
                  <br />
                  that work.
                  <span className="mt-1 flex items-center gap-3 whitespace-nowrap sm:gap-4">
                    <span>
                      From <span className="text-accent-lift">$99</span>
                    </span>
                    <span className="flex flex-col text-[max(14px,0.3em)] leading-[1.05] tracking-normal normal-case">
                      <span className="font-bold text-white/55">
                        <span className="sr-only">Regular price </span>
                        <s className="decoration-[#ff6b6b] decoration-[0.08em]">$189</s>
                      </span>
                      <span className="font-extrabold text-white">only</span>
                    </span>
                  </span>
                </h1>

                <p className="mt-5 max-w-[540px] text-[16.5px] leading-[1.7] text-white/70">
                  We design and develop fast, mobile-ready websites for your business — engineered properly, priced clearly, and 100% yours when we launch.
                </p>

                {/* Key numbers — Unbounded for numerical highlights, 2px stroke
                    icons and a glowing hover state, per the brand guide */}
                <dl className="mt-6 grid max-w-[500px] grid-cols-2 gap-2">
                  {SPECS.map((spec) => (
                    <div
                      key={spec.label}
                      className="group rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 transition-[border-color,box-shadow,transform,background-color] duration-300 hover:-translate-y-0.5 hover:border-accent/70 hover:bg-accent/[0.08] hover:shadow-[0_0_0_1px_rgba(25,92,241,0.4),0_14px_30px_-16px_rgba(25,92,241,0.7)] sm:px-3.5"
                    >
                      <div className="flex items-center justify-between">
                        <dt className="font-mono text-[10px] tracking-[0.1em] text-white/55 uppercase">{spec.label}</dt>
                        <span className="grid size-6 place-items-center rounded-md bg-accent/15 text-accent-lift transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                          <svg viewBox="0 0 24 24" className="size-[13px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d={spec.icon} />
                          </svg>
                        </span>
                      </div>
                      <dd className="mt-1">
                        <span className="font-display text-[clamp(20px,1.9vw,24px)] leading-none font-extrabold tracking-[-0.02em] text-white">
                          {spec.big}
                          {spec.unit && <span className="ml-1 text-[0.5em] text-accent-lift">{spec.unit}</span>}
                        </span>
                        <span className="mt-1 block text-[12.5px] leading-[1.35] text-white/70">{spec.desc}</span>
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <QuoteButton className="inline-flex cursor-pointer items-center rounded-[10px] bg-accent px-5 py-3.5 font-mono text-[13px] font-semibold tracking-[0.06em] text-white uppercase transition-[background-color,box-shadow] duration-300 hover:bg-accent-lift hover:shadow-[0_0_0_4px_rgba(25,92,241,0.25)]">
                    Get a free quote
                  </QuoteButton>
                  <a href="#packages" className="inline-flex items-center rounded-[10px] border border-white/25 px-5 py-3.5 font-mono text-[13px] font-semibold tracking-[0.06em] text-white uppercase transition-colors hover:border-white/60">
                    View packages
                  </a>
                </div>
              </div>

              <div id="quote" className="scroll-mt-6 text-ink">
                <LpLeadForm placement="Hero" title="Get your free quote" />
              </div>
            </div>
          </div>
        </section>

        {/* ── Trust: review cards + moving award badges (same as the home page) ── */}
        <section className="bg-bg-alt pt-16 pb-6 lg:pt-24 lg:pb-8">
          <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
            <div className="mx-auto mb-12 max-w-[820px] text-center lg:mb-14">
              <p className="mb-4 font-mono text-[12.5px] tracking-[0.1em] text-accent uppercase">// Trusted &amp; recognised</p>
              <h2 className="mb-4 font-display text-[clamp(26px,3.6vw,44px)] leading-[1.1] font-extrabold tracking-[-0.02em] text-ink">
                Boost your online presence with <span className="text-accent">expert web design services</span>
              </h2>
              <p className="text-[16.5px] leading-[1.7] text-ink-dim">
                We design and develop captivating websites made for your business. Whether you&apos;re a startup or an established company, we&apos;ll make sure your website stands out, engages visitors and turns them into customers.
              </p>
            </div>
            <TrustBadges />
          </div>
        </section>

        {/* ── What's included — bento grid with built-in visuals ──── */}
        <LpIncluded />

        {/* ── Packages ─────────────────────────────────────────────── */}
        <LpPackages />

        {/* ── Our work — interactive showcase of real client projects ── */}
        <LpWork />

        {/* ── Process — build pipeline that fills as you scroll ────── */}
        <LpProcess />

        {/* ── FAQ ─────────────────────────────────────────────────── */}
        <LpFaq />

        {/* ── Get Free Consultancy — wide form, to the brand guide ─── */}
        <section id="start-project" className="bg-[#0D111C] py-20 text-white lg:py-24">
          <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">

            <div className="mx-auto mb-10 max-w-[760px] text-center">
              <p className="mb-4 font-mono text-[13px] font-medium tracking-[0.06em] text-accent-lift uppercase">// Talk to a specialist</p>
              <h2 className="font-display text-[clamp(30px,4.4vw,56px)] leading-[1.02] font-extrabold tracking-[-0.02em] uppercase">
                Get free consultancy
              </h2>
              <p className="mt-5 text-[16.5px] leading-[1.7] text-white/70">
                Ready to talk about your project? Fill in the form and the right person from our team will contact you — or call us on{" "}
                <a href={PHONE_HREF} className="font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">{PHONE_DISPLAY}</a>.
              </p>
            </div>

            <LpConsultForm placement="Bottom" />
          </div>
        </section>
      </main>

      {/* Minimal footer: legal links only, no site navigation */}
      <footer className="border-t border-white/10 bg-[#0D111C] py-7 font-mono text-[11.5px] tracking-[0.08em] text-white/55 uppercase">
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
