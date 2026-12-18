"use client";

import Image from "next/image";
import { useEffect } from "react";
import { captureTracking } from "../lib/tracking";
import { openLeadPopup } from "../components/LeadPopup";

const EMAIL_HREF = "mailto:info@webinventers.com";

function MailIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </svg>
  );
}

/**
 * Ad landing page header: logo and buttons that jump to parts of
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
      className="absolute inset-x-0 top-0 z-50 py-4"
    >
      <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8">
        <span className="relative block h-8 w-[140px] shrink-0 sm:h-9 sm:w-[170px]">
          <Image src="/web-inverters-logo-dark.png" alt="Web Inventers" fill sizes="180px" priority className="object-contain object-left" />
        </span>

        <nav aria-label="Page sections" className="flex items-center gap-2.5 lg:gap-3">
          {[
            { href: "#packages", label: "Packages" },
            { href: "#work", label: "Portfolio" },
          ].map((l) => (
            <a key={l.label} href={l.href} className="hidden rounded-[10px] border border-border-strong bg-white px-4 py-2.5 text-[14px] font-semibold whitespace-nowrap text-ink transition-colors hover:border-accent hover:text-accent md:inline-flex">
              {l.label}
            </a>
          ))}
          {/* "Live Chat" opens the quote popup (the site has no chat tool). */}
          <QuoteButton className="cursor-pointer hidden rounded-[10px] border border-border-strong bg-white px-4 py-2.5 text-[14px] font-semibold whitespace-nowrap text-ink transition-colors hover:border-accent hover:text-accent md:inline-flex">Live Chat</QuoteButton>
          <QuoteButton className="inline-flex cursor-pointer items-center rounded-[10px] border border-accent bg-accent px-4 py-2.5 text-[14px] font-semibold whitespace-nowrap text-white transition-colors hover:bg-accent-lift sm:px-5">
            Get a Free Quote
          </QuoteButton>
        </nav>
      </div>
    </header>
  );
}

/** Phones only: a bar pinned to the bottom with Email and Get Quote. */
export function LpMobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-border bg-white/95 p-2.5 backdrop-blur md:hidden">
      <a href={EMAIL_HREF} className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-border-strong py-3 text-[14px] font-semibold text-ink">
        <MailIcon className="size-4 text-accent" /> Email us
      </a>
      <QuoteButton className="inline-flex cursor-pointer items-center justify-center rounded-[10px] bg-accent py-3 text-[14px] font-semibold text-white">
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

