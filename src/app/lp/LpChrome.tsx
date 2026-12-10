"use client";

import Image from "next/image";
import { useEffect } from "react";
import { captureTracking } from "../lib/tracking";
import { openLeadPopup } from "../components/LeadPopup";

export const PHONE_DISPLAY = "(832) 402-1715";
export const PHONE_HREF = "tel:+18324021715";

function PhoneIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}

/**
 * Ad landing page header: logo, phone, and buttons that jump to parts of
 * this page (Packages, Portfolio, Get a Free Quote) — no links to the rest of
 * the site, so ad visitors stay on the offer. It sits on top of the hero and
 * scrolls away with it (not fixed). The logo is not a link for the
 * same reason. Also saves the ad's UTM/gclid parameters on arrival.
 */
export function LpHeader() {
  useEffect(() => {
    captureTracking();
  }, []);

  return (
    <header
      className="absolute inset-x-0 top-0 z-50 bg-[#0D111C] py-4"
    >
      <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8">
        <span className="relative block h-8 w-[140px] shrink-0 sm:h-9 sm:w-[170px]">
          <Image src="/logos/web-inventers-logo-light.png" alt="Web Inventers" fill sizes="180px" priority className="object-contain object-left" />
        </span>

        <nav aria-label="Page sections" className="flex items-center gap-2.5 lg:gap-3">
          <a
            href={PHONE_HREF}
            className="mr-2 hidden items-center gap-2 font-mono text-[14px] font-semibold tracking-[0.03em] whitespace-nowrap text-white transition-colors hover:text-white/80 lg:inline-flex xl:mr-4"
          >
            <PhoneIcon className="size-4 text-accent-lift" />
            <span className="text-white/60">Call us</span> {PHONE_DISPLAY}
          </a>
          {[
            { href: "#packages", label: "Packages" },
            { href: "#work", label: "Portfolio" },
          ].map((l) => (
            <a key={l.label} href={l.href} className="hidden rounded-[10px] border border-white/25 px-4 py-2.5 font-mono text-[12.5px] font-semibold tracking-[0.06em] whitespace-nowrap text-white uppercase transition-colors hover:border-white/70 md:inline-flex">
              {l.label}
            </a>
          ))}
          {/* "Live Chat" opens the quote popup (the site has no chat tool). */}
          <QuoteButton className="cursor-pointer hidden rounded-[10px] border border-white/25 px-4 py-2.5 font-mono text-[12.5px] font-semibold tracking-[0.06em] whitespace-nowrap text-white uppercase transition-colors hover:border-white/70 md:inline-flex">Live chat</QuoteButton>
          <QuoteButton className="inline-flex cursor-pointer items-center rounded-[10px] border border-accent bg-accent px-4 py-2.5 font-mono text-[12.5px] font-semibold tracking-[0.06em] whitespace-nowrap text-white uppercase transition-colors hover:bg-accent-lift sm:px-5">
            Get a free quote
          </QuoteButton>
        </nav>
      </div>
    </header>
  );
}

/** Phones only: a bar pinned to the bottom with Call and Get Quote. */
export function LpMobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-border bg-white/95 p-2.5 backdrop-blur md:hidden">
      <a href={PHONE_HREF} className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-border-strong py-3 font-mono text-[13px] font-semibold tracking-[0.04em] text-ink uppercase">
        <PhoneIcon className="size-4 text-accent" /> Call Us
      </a>
      <QuoteButton className="inline-flex cursor-pointer items-center justify-center rounded-[10px] bg-accent py-3 font-mono text-[13px] font-semibold tracking-[0.04em] text-white uppercase">
        Free quote
      </QuoteButton>
    </div>
  );
}

/** A "Get a free quote" button that opens the lead popup (the same popup as
 *  the rest of the site), like the reference landing page. */
export function QuoteButton({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <button type="button" onClick={openLeadPopup} aria-haspopup="dialog" className={className}>
      {children}
    </button>
  );
}

export { PhoneIcon };
