"use client";

import { useCallback, useState } from "react";
import ConsultationModal from "../components/ConsultationModal";
import PackageCard from "../components/PackageCard";
import { PACKAGES_BY_CATEGORY } from "../components/pricingData";

/** Every department, in the same order as the Pricing page. */
const TABS = [
  "Web Development",
  "Ecommerce",
  "Mobile Apps",
  "SEO",
  "Branding",
  "Digital Marketing",
].map((label) => ({ label, items: PACKAGES_BY_CATEGORY[label] ?? [] }));


/** "Select Your Ideal Package" — every Web Inventers package (all
 *  departments, from pricingData) with the site's package cards and
 *  consultation popup. */
export default function LpPackages() {
  const [tab, setTab] = useState(0);
  const [consultFor, setConsultFor] = useState<string | null>(null);
  const close = useCallback(() => setConsultFor(null), []);

  return (
    <section id="packages" className="bg-bg-alt pt-12 pb-16 lg:pt-16 lg:pb-20">
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
        <div className="mx-auto mb-10 max-w-[720px] text-center">
          <h2 className="mb-4 font-display text-[clamp(26px,3.6vw,44px)] leading-[1.1] font-extrabold tracking-[-0.02em] text-ink">
            Select Your <span className="text-accent">Ideal Package</span>
          </h2>
          <p className="text-[16.5px] leading-[1.7] text-ink-dim">
            Prices for websites, online stores, mobile apps, SEO, branding and digital marketing. Not sure which one fits? Ask for a free consultation and we&apos;ll suggest one.
          </p>
        </div>

        <div role="tablist" aria-label="Package type" className="mx-auto mb-12 flex max-w-full w-fit gap-1 overflow-x-auto rounded-[14px] border border-border-strong bg-white p-1 [scrollbar-width:none]">
          {TABS.map((t, i) => (
            <button
              key={t.label}
              role="tab"
              aria-selected={tab === i}
              onClick={() => setTab(i)}
              className={`shrink-0 cursor-pointer rounded-[10px] whitespace-nowrap px-4 py-2.5 text-[14.5px] font-semibold transition-colors sm:px-5 ${
                tab === i ? "bg-accent text-white" : "text-ink-dim hover:text-ink"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Grid, not a carousel: three cards per row on desktop (two on
            tablet, one on phones). A short last row is centred. */}
        <div role="tabpanel" className="mx-auto flex max-w-[1200px] flex-wrap justify-center gap-6">
          {TABS[tab].items.map((pkg) => (
            <div
              key={pkg.name}
              className="w-full sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)]"
            >
              <PackageCard landing pkg={pkg} onStartProject={() => setConsultFor(pkg.name)} />
            </div>
          ))}
        </div>
      </div>

      <ConsultationModal packageName={consultFor} onClose={close} />
    </section>
  );
}
