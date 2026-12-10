"use client";

import { useId, useState } from "react";
import { openLeadPopup } from "../components/LeadPopup";

/** Short FAQ for ad visitors. Answers only state what the site's own packages
 *  and policies already say — no invented timelines or guarantees. */
const FAQS = [
  {
    q: "How much does a website cost?",
    a: "Our website packages start at $99 for a 2-page website and go up to full custom builds. E-commerce stores start at $999. Website prices are one-time, with no monthly or hidden charges.",
  },
  {
    q: "How soon will I see my design?",
    a: "Initial design concepts are delivered within 48 hours of starting your project. You review them, we refine, and then we build and launch.",
  },
  {
    q: "Will my website work on mobile phones?",
    a: "Yes. Every website we build is responsive, so it looks and works properly on phones, tablets and desktops, and is tested across browsers.",
  },
  {
    q: "Who owns the website when it's finished?",
    a: "You do. You get 100% ownership rights and the complete source files, along with a dedicated project manager throughout the project.",
  },
  {
    q: "What if I'm not happy with the result?",
    a: "Your satisfaction comes first, and our packages include a money back guarantee. The details are set out in our refund policy.",
    link: { href: "/refund-policy/", label: "Read the refund policy" },
  },
  {
    q: "Do I need to have my content ready?",
    a: "It helps, but it isn't required. Send us what you have — text, logo, images — and packages include stock photos to fill the gaps. Your project manager will guide you on the rest.",
  },
];

/** One answer open at a time: opening a question closes the one before.
 *  The heading on the left stays in view while the list scrolls. */
export default function LpFaq() {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();

  return (
    <section className="bg-bg-alt py-20 lg:py-28">
      <div className="mx-auto grid w-full max-w-[1200px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-10 lg:self-start">
          <p className="mb-4 font-mono text-[12.5px] tracking-[0.1em] text-accent uppercase">// FAQ</p>
          <h2 className="mb-4 font-display text-[clamp(26px,3.4vw,42px)] leading-[1.1] font-extrabold tracking-[-0.02em] text-ink">
            Questions, <span className="text-accent">answered</span>
          </h2>
          <p className="text-[16px] leading-[1.7] text-ink-dim">
            Still wondering about something? Call us or send your details — a specialist will get back to you.
          </p>
          <button
            type="button"
            onClick={openLeadPopup}
            className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-[10px] bg-accent px-5 py-3 font-mono text-[12.5px] font-semibold tracking-[0.06em] text-white uppercase transition-[background-color,box-shadow] duration-300 hover:bg-accent-lift hover:shadow-[0_0_0_4px_rgba(25,92,241,0.2)]"
          >
            Ask us directly →
          </button>
        </div>

        <div className="flex flex-col gap-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={`rounded-2xl border bg-white transition-[border-color,box-shadow] duration-300 ${
                  isOpen ? "border-accent/40 shadow-[0_20px_40px_-30px_rgba(27,90,240,0.45)]" : "border-border-strong hover:border-accent/30"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    id={`${id}-q${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${id}-a${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full cursor-pointer items-center gap-4 px-6 py-5 text-left text-[16.5px] font-bold text-ink"
                  >
                    <span className={`font-mono text-[12px] font-medium transition-colors ${isOpen ? "text-accent" : "text-ink-faint"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1">{f.q}</span>
                    <span
                      aria-hidden="true"
                      className={`grid size-7 shrink-0 place-items-center rounded-full transition-[transform,background-color,color] duration-300 ${
                        isOpen ? "rotate-45 bg-accent text-white" : "bg-accent/10 text-accent"
                      }`}
                    >
                      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                    </span>
                  </button>
                </h3>
                <div
                  id={`${id}-a${i}`}
                  role="region"
                  aria-labelledby={`${id}-q${i}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 pl-[60px] text-[15px] leading-[1.7] text-ink-dim">
                      {f.a}{" "}
                      {f.link && <a href={f.link.href} className="font-semibold text-accent hover:underline">{f.link.label}</a>}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
