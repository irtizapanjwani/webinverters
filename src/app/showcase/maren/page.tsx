import type { Metadata } from "next";
import localFont from "next/font/local";
import Image from "next/image";

/** Maren — concept online store for a small clothing label. */

export const metadata: Metadata = {
  title: "Maren — Clothes made to be worn for years",
  description: "Coats, knitwear and everyday pieces in natural fibres, made in small batches.",
};

const bodoni = localFont({
  variable: "--font-bodoni",
  display: "swap",
  src: [
    { path: "../../../fonts/BodoniModa-latin.woff2", weight: "400 500", style: "normal" },
    { path: "../../../fonts/BodoniModa-latin-italic.woff2", weight: "400 500", style: "italic" },
  ],
  adjustFontFallback: "Times New Roman",
});

const serif = "font-[family-name:var(--font-bodoni)]";

const IMG = "/showcase/maren";

const PRODUCTS = [
  { name: "Long wool coat", price: 340, img: `${IMG}/coat-camel.webp`, badge: "New", swatches: ["#B88A5E", "#3B3936", "#6E7650"] },
  { name: "Chunky rib sweater", price: 145, img: `${IMG}/sweater-cream.webp`, swatches: ["#ECE6D9", "#D9C7A8", "#5B5752"] },
  { name: "Long wool coat, moss", price: 340, img: `${IMG}/coat-olive.webp`, badge: "Last sizes", swatches: ["#6E7650", "#B88A5E"] },
  { name: "Rib sweater, oat", price: 145, img: `${IMG}/sweater-oat.webp`, swatches: ["#D9C7A8", "#ECE6D9"] },
];

const CATEGORIES = [
  { name: "Coats", count: 9, img: `${IMG}/coat-charcoal.webp` },
  { name: "Knitwear", count: 14, img: `${IMG}/sweater-charcoal.webp` },
  { name: "Details", count: 6, img: `${IMG}/knit-detail.webp` },
];

const REVIEWS = [
  { quote: "The fit note said to size down if between sizes. I did, and the coat fits like it was made for me.", name: "Hannah L.", item: "Long wool coat" },
  { quote: "Heavier and softer than I expected. Two winters in and it still looks new.", name: "Priya S.", item: "Chunky rib sweater" },
  { quote: "Ordered on my phone in about a minute. It arrived in two days, wrapped in tissue, no plastic.", name: "Daniel R.", item: "Rib sweater, oat" },
];

function Bag() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M5 8h14l-1.2 12H6.2L5 8z" />
      <path d="M9 8V6a3 3 0 016 0v2" />
    </svg>
  );
}

function Stars() {
  return (
    <div className="flex gap-0.5 text-[#141311]" aria-label="5 out of 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="size-3.5" fill="currentColor" aria-hidden="true">
          <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8z" />
        </svg>
      ))}
    </div>
  );
}

export default function MarenSite() {
  return (
    <div className={`${bodoni.variable} min-h-screen bg-[#F7F5F1] text-[#141311]`}>
      {/* Announcement */}
      <div className="bg-[#141311] py-2.5 text-center text-[12.5px] font-medium tracking-[0.06em] text-[#E8E3DA]">
        Free shipping over $150 · Free returns within 30 days
      </div>

      {/* Header */}
      <header className="border-b border-black/10 bg-[#F7F5F1]">
        <div className="mx-auto grid max-w-[1320px] grid-cols-[1fr_auto_1fr] items-center px-5 lg:px-10 py-5">
          <nav className="hidden gap-8 text-[14px] font-medium lg:flex">
            <a href="#new">New in</a>
            <a href="#shop">Shop</a>
            <a href="#journal">Journal</a>
            <a href="#about">About</a>
          </nav>
          <a href="#" className={`${serif} text-center text-[38px] leading-none tracking-[-0.03em]`}>
            Mar<em>en</em>
          </a>
          <div className="flex items-center justify-end gap-7 text-[14px] font-medium">
            <span className="hidden lg:inline">Search</span>
            <span className="hidden lg:inline">Account</span>
            <span className="relative flex items-center gap-2">
              <Bag />
              Bag (2)
            </span>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto grid max-w-[1320px] grid-cols-1 items-stretch gap-10 lg:grid-cols-[1fr_1.05fr] px-5 lg:px-10 pt-10 pb-20">
          <div className="flex flex-col justify-between py-6">
            <div>
              <p className="mb-6 text-[12.5px] font-semibold tracking-[0.18em] text-[#6C665D] uppercase">Autumn / Winter 2026</p>
              <h1 className={`${serif} text-[clamp(56px,7.5vw,108px)] leading-[0.9] tracking-[-0.045em]`}>
                The Winter <em className="text-[#8A6A49]">Edit</em>
              </h1>
              <p className="mt-8 max-w-[440px] text-[17px] leading-[1.65] text-[#4A453E]">
                Twelve pieces in wool, cashmere and heavy cotton. Cut to layer, made in small batches, and built to be worn for years rather than a season.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href="#shop" className="rounded-full bg-[#141311] px-8 py-4 text-[14.5px] font-semibold text-white">Shop the edit</a>
                <a href="#journal" className="rounded-full border border-[#141311]/25 px-8 py-4 text-[14.5px] font-semibold">View the lookbook</a>
              </div>
            </div>
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-black/10 pt-6 text-[13.5px] text-[#4A453E]">
              <div><b className="block text-[15px] text-[#141311]">80% wool</b>20% cashmere blend</div>
              <div><b className="block text-[15px] text-[#141311]">Small batches</b>Made in Portugal</div>
              <div><b className="block text-[15px] text-[#141311]">Free repairs</b>For the first two years</div>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[6px] bg-[#E8E3DA] lg:aspect-auto">
            <Image src={`${IMG}/coat-camel.webp`} alt="Long wool coat in camel" fill priority sizes="660px" className="object-cover object-[center_35%]" />
            <div className="absolute bottom-6 left-6 flex items-center gap-4 rounded-full bg-[#F7F5F1]/95 py-2.5 pr-6 pl-2.5 shadow-sm">
              <span className="relative size-11 overflow-hidden rounded-full">
                <Image src={`${IMG}/coat-detail.webp`} alt="" fill sizes="44px" className="object-cover" />
              </span>
              <span className="text-[13.5px]">
                <b className="block font-semibold">Long wool coat</b>
                Camel · $340
              </span>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section id="shop" className="mx-auto max-w-[1320px] px-5 lg:px-10 pb-24">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
            <h2 className={`${serif} text-[clamp(32px,4vw,46px)] leading-none tracking-[-0.03em]`}>Shop by <em>category</em></h2>
            <a href="#" className="border-b border-[#141311] pb-1 text-[14px] font-semibold">All products</a>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            {CATEGORIES.map((c) => (
              <a key={c.name} href="#" className="group relative block aspect-[4/5] overflow-hidden rounded-[6px] bg-[#E8E3DA]">
                <Image src={c.img} alt={c.name} fill sizes="420px" className="object-cover" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/55 to-transparent p-6 text-white">
                  <span className={`${serif} text-[34px] leading-none`}>{c.name}</span>
                  <span className="text-[13px] font-medium">{c.count} pieces</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* New arrivals */}
        <section id="new" className="border-y border-black/10 bg-[#EFEBE4] py-20">
          <div className="mx-auto max-w-[1320px] px-5 lg:px-10">
            <div className="mb-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h2 className={`${serif} text-[clamp(32px,4vw,46px)] leading-none tracking-[-0.03em]`}>New <em>arrivals</em></h2>
                <p className="mt-3 text-[15px] text-[#6C665D]">24 pieces · showing what&apos;s in stock in your size</p>
              </div>
              <div className="flex flex-wrap gap-2 text-[13.5px] font-medium">
                {["All", "Coats", "Knitwear", "Size: S", "Colour"].map((f, i) => (
                  <span key={f} className={`rounded-full border px-4 py-2 ${i === 0 ? "border-[#141311] bg-[#141311] text-white" : "border-black/20"}`}>{f}</span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
              {PRODUCTS.map((p) => (
                <article key={p.name}>
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[6px] bg-[#E8E3DA]">
                    <Image src={p.img} alt={p.name} fill sizes="320px" className="object-cover" />
                    {p.badge && (
                      <span className="absolute top-3 left-3 rounded-full bg-[#F7F5F1] px-3 py-1.5 text-[11px] font-semibold tracking-[0.08em] uppercase">{p.badge}</span>
                    )}
                  </div>
                  <div className="mt-3.5 flex justify-between text-[15px] font-medium">
                    <span>{p.name}</span>
                    <span>${p.price}</span>
                  </div>
                  <div className="mt-2 flex gap-1.5">
                    {p.swatches.map((s) => (
                      <i key={s} className="size-3.5 rounded-full border border-black/15" style={{ background: s }} />
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Product spotlight */}
        <section className="mx-auto grid max-w-[1320px] grid-cols-1 gap-14 lg:grid-cols-[1.1fr_1fr] px-5 lg:px-10 py-24">
          <div className="grid grid-cols-2 gap-4">
            <div className="relative col-span-2 aspect-[16/11] overflow-hidden rounded-[6px] bg-[#E8E3DA]">
              <Image src={`${IMG}/coat-charcoal.webp`} alt="Long wool coat in charcoal" fill sizes="700px" className="object-cover object-[center_30%]" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-[6px]">
              <Image src={`${IMG}/coat-detail.webp`} alt="Coat lapel detail" fill sizes="340px" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-[6px]">
              <Image src={`${IMG}/knit-detail.webp`} alt="Knit texture detail" fill sizes="340px" className="object-cover" />
            </div>
          </div>
          <div className="self-center">
            <p className="mb-3 text-[12.5px] font-semibold tracking-[0.18em] text-[#6C665D] uppercase">Bestseller</p>
            <h2 className={`${serif} text-[clamp(40px,4.5vw,56px)] leading-[0.95] tracking-[-0.03em]`}>Long wool <em>coat</em></h2>
            <p className="mt-3 text-[22px] font-medium">$340</p>
            <p className="mt-5 max-w-[460px] text-[15.5px] leading-[1.7] text-[#4A453E]">
              A relaxed, ankle-length coat with dropped shoulders and deep flap pockets. Fully lined, with horn buttons that will outlast the fabric.
            </p>
            <p className="mt-7 mb-3 text-[13.5px] font-semibold">Colour: Charcoal</p>
            <div className="flex gap-2.5">
              {["#3B3936", "#B88A5E", "#6E7650"].map((c, i) => (
                <span key={c} className={`size-8 rounded-full border-2 ${i === 0 ? "border-[#141311]" : "border-transparent"} p-0.5`}>
                  <i className="block size-full rounded-full" style={{ background: c }} />
                </span>
              ))}
            </div>
            <div className="mt-7 mb-3 flex justify-between text-[13.5px]">
              <b className="font-semibold">Size</b>
              <span className="text-[#6C665D] underline">Size guide</span>
            </div>
            <div className="grid grid-cols-5 gap-2 text-[14px] font-medium">
              {["XS", "S", "M", "L", "XL"].map((s) => (
                <span
                  key={s}
                  className={`rounded-[8px] border py-3 text-center ${
                    s === "S" ? "border-[#141311] shadow-[inset_0_0_0_1px_#141311]" : s === "L" ? "border-black/10 text-[#B3ADA4] line-through" : "border-black/20"
                  }`}
                >
                  {s}
                </span>
              ))}
            </div>
            <p className="mt-3 text-[13px] text-[#6C665D]">Size L is sold out. We restock in about three weeks.</p>
            <div className="mt-6 rounded-full bg-[#141311] py-4 text-center text-[15px] font-semibold text-white">Add to bag</div>
            <div className="mt-6 divide-y divide-black/10 border-y border-black/10 text-[14.5px]">
              {[
                ["Fit", "Relaxed. If you are between sizes, take the smaller one."],
                ["Fabric & care", "80% wool, 20% cashmere. Dry clean only."],
                ["Delivery", "2 to 4 working days. Free over $150."],
              ].map(([t, b]) => (
                <div key={t} className="flex justify-between gap-8 py-4">
                  <b className="font-semibold">{t}</b>
                  <span className="max-w-[300px] text-right text-[#4A453E]">{b}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Journal / editorial */}
        <section id="journal" className="bg-[#141311] text-[#F1ECE3]">
          <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-16 lg:grid-cols-2 px-5 lg:px-10 py-24">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[6px]">
              <Image src={`${IMG}/knit-detail.webp`} alt="Close-up of hand-finished rib knit" fill sizes="640px" className="object-cover" />
            </div>
            <div>
              <p className="mb-5 text-[12.5px] font-semibold tracking-[0.18em] text-[#B7B0A5] uppercase">From the journal</p>
              <h2 className={`${serif} text-[clamp(40px,4.6vw,58px)] leading-[0.98] tracking-[-0.03em]`}>
                Made to be worn <em className="text-[#D9B892]">for years</em>
              </h2>
              <p className="mt-6 max-w-[480px] text-[16px] leading-[1.7] text-[#B7B0A5]">
                We work with two family-run mills and one knitting workshop. Every piece is made in runs of a few hundred, so nothing sits in a warehouse waiting for a sale.
              </p>
              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-white/15 pt-6">
                {[
                  ["3", "makers we work with"],
                  ["300", "pieces per run, at most"],
                  ["0", "plastic in our packaging"],
                ].map(([n, l]) => (
                  <div key={l}>
                    <b className={`${serif} block text-[44px] leading-none font-normal`}>{n}</b>
                    <span className="mt-2 block text-[13.5px] text-[#B7B0A5]">{l}</span>
                  </div>
                ))}
              </div>
              <a href="#" className="mt-10 inline-block border-b border-[#F1ECE3] pb-1 text-[14px] font-semibold">Read the story</a>
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section id="about" className="mx-auto max-w-[1320px] px-5 lg:px-10 py-24">
          <div className="mb-10 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <h2 className={`${serif} text-[clamp(32px,4vw,46px)] leading-none tracking-[-0.03em]`}>
              In their <em>words</em>
            </h2>
            <span className="text-[14px] text-[#6C665D]">4.9 average from 1,280 reviews</span>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {REVIEWS.map((r) => (
              <figure key={r.name} className="rounded-[6px] border border-black/10 bg-white p-8">
                <Stars />
                <blockquote className={`${serif} mt-5 text-[23px] leading-[1.3] tracking-[-0.01em]`}>&ldquo;{r.quote}&rdquo;</blockquote>
                <figcaption className="mt-6 text-[13.5px] text-[#6C665D]">
                  <b className="font-semibold text-[#141311]">{r.name}</b> · bought the {r.item.toLowerCase()}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Newsletter */}
        <section className="mx-auto max-w-[1320px] px-5 lg:px-10 pb-24">
          <div className="grid items-center gap-10 rounded-[6px] bg-[#E8E3DA] px-6 py-10 lg:grid-cols-[1.2fr_1fr] lg:px-14 lg:py-14">
            <div>
              <h2 className={`${serif} text-[clamp(32px,3.6vw,44px)] leading-none tracking-[-0.03em]`}>
                First to know, <em>never spammed</em>
              </h2>
              <p className="mt-4 text-[15.5px] text-[#4A453E]">One email when a new collection lands, and one when sizes are restocked.</p>
            </div>
            <div className="flex rounded-full border border-black/20 bg-[#F7F5F1] p-1.5">
              <span className="flex-1 px-5 py-3 text-[14.5px] text-[#6C665D]">Your email address</span>
              <span className="rounded-full bg-[#141311] px-7 py-3 text-[14px] font-semibold text-white">Sign up</span>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-black/10">
        <div className="mx-auto grid max-w-[1320px] grid-cols-2 gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr] px-5 lg:px-10 py-14 text-[14px]">
          <div>
            <span className={`${serif} text-[40px] leading-none tracking-[-0.03em]`}>
              Mar<em>en</em>
            </span>
            <p className="mt-4 max-w-[260px] text-[#6C665D]">Clothes in natural fibres, made in small batches and built to last.</p>
          </div>
          {[
            ["Shop", ["New in", "Coats", "Knitwear", "Gift cards"]],
            ["Help", ["Delivery", "Returns", "Size guide", "Repairs"]],
            ["Maren", ["Our makers", "Journal", "Stockists", "Contact"]],
          ].map(([t, links]) => (
            <div key={t as string}>
              <b className="mb-4 block font-semibold">{t}</b>
              <ul className="space-y-2.5 text-[#6C665D]">
                {(links as string[]).map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mx-auto flex max-w-[1320px] flex-col gap-2 border-t sm:flex-row sm:justify-between border-black/10 px-5 lg:px-10 py-6 text-[12.5px] text-[#6C665D]">
          <span>© 2026 Maren</span>
          <span>Visa · Mastercard · Apple Pay · Google Pay</span>
        </div>
      </footer>
    </div>
  );
}
