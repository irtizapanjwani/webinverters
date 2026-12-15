import type { Metadata } from "next";
import localFont from "next/font/local";
import Image from "next/image";

/** Saffron Table — concept restaurant website with direct ordering. */

export const metadata: Metadata = {
  title: "Saffron Table — Order direct, book a table",
  description: "A modern grill kitchen. Order for pickup or delivery, or book a table, with no marketplace fees.",
};

const serifFont = localFont({
  variable: "--font-instrument",
  src: [
    { path: "../../../fonts/InstrumentSerif-latin.woff2", weight: "400", style: "normal" },
    { path: "../../../fonts/InstrumentSerif-latin-italic.woff2", weight: "400", style: "italic" },
  ],
  display: "swap",
  adjustFontFallback: "Times New Roman",
});
const serif = "font-[family-name:var(--font-instrument)]";

const IMG = "/showcase/saffron";
const INK = "#3A0D09";
const SAFFRON = "#EAA43A";
const CREAM = "#FFF7EA";

const MENU = [
  { name: "Grilled Ribeye", desc: "Smashed potatoes, broccolini, chimichurri", price: 38, tag: "GF" },
  { name: "Double Smash Burger", desc: "American cheese, pickles, shoestring fries", price: 19 },
  { name: "Charred Half Chicken", desc: "Saffron yoghurt, lemon, herb salad", price: 26, tag: "GF" },
  { name: "Saffron Butter Cornbread", desc: "Baked to order, honey drizzle", price: 9, tag: "V" },
  { name: "Crispy Smashed Potatoes", desc: "Rosemary salt, garlic aioli", price: 8, tag: "V" },
  { name: "Burnt Honey Panna Cotta", desc: "Orange, pistachio crumb", price: 10, tag: "V" },
];

const DISHES = [
  { name: "Grilled Ribeye", price: 38, img: `${IMG}/ribeye.webp`, note: "Chef's pick" },
  { name: "Double Smash Burger", price: 19, img: `${IMG}/smash-burger.webp`, note: "Most ordered" },
  { name: "Crispy Smashed Potatoes", price: 8, img: `${IMG}/potatoes.webp` },
  { name: "Shoestring Fries", price: 6, img: `${IMG}/fries-close.webp` },
];

export default function SaffronSite() {
  return (
    <div className={`${serifFont.variable} min-h-screen text-[#3A0D09]`} style={{ background: CREAM }}>
      <div className="py-2.5 text-center text-[13px] font-medium text-[#FBE3BC]" style={{ background: INK }}>
        Open tonight 5 PM – 11 PM · Pickup ready in about 20 minutes
      </div>

      <div style={{ background: SAFFRON }}>
        <header className="mx-auto flex max-w-[1320px] items-center justify-between px-5 py-6 lg:px-10">
          <a href="#" className={`${serif} text-[36px] leading-none`}>
            Saffron <em>Table</em>
          </a>
          <nav className="hidden gap-9 text-[15px] font-medium lg:flex">
            <a href="#menu">Menu</a>
            <a href="#order">Order online</a>
            <a href="#reserve">Reservations</a>
            <a href="#story">Our story</a>
          </nav>
          <a href="#order" className="rounded-full px-6 py-3 text-[14.5px] font-semibold text-[#FFF7EA]" style={{ background: INK }}>
            Order now
          </a>
        </header>

        {/* Hero */}
        <section className="relative mx-auto grid max-w-[1320px] items-center gap-10 overflow-hidden px-5 pt-6 pb-20 lg:grid-cols-[1fr_1fr] lg:px-10 lg:pb-0">
          <div className="lg:pb-24">
            <p className="mb-6 text-[13px] font-semibold tracking-[0.16em] text-[#6E2A12] uppercase">Wood-fired grill · Since 2019</p>
            <h1 className={`${serif} text-[clamp(72px,8.4vw,132px)] leading-[0.88] tracking-[-0.02em]`}>
              Fire, butter <em>&amp; a little saffron</em>
            </h1>
            <p className="mt-7 max-w-[470px] text-[18px] leading-[1.6] text-[#5A1E0F]">
              Order straight from our kitchen for pickup or delivery, with no app fees added to your bill. Or book a table and eat it hot off the grill.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#order" className="rounded-full px-8 py-4 text-[15.5px] font-semibold text-[#FFF7EA]" style={{ background: INK }}>
                Order for pickup
              </a>
              <a href="#reserve" className="rounded-full border-2 border-[#3A0D09] px-8 py-[14px] text-[15.5px] font-semibold">
                Book a table
              </a>
            </div>
          </div>
          <div className="relative h-[560px] lg:h-[640px]">
            <div className="absolute top-4 -right-40 size-[640px] overflow-hidden rounded-full shadow-[0_40px_80px_-30px_rgba(58,13,9,0.6)] lg:-right-56 lg:size-[720px]">
              <Image src={`${IMG}/ribeye.webp`} alt="Grilled ribeye with smashed potatoes and broccolini" fill priority sizes="720px" className="object-cover" />
            </div>
            <div className="absolute bottom-10 left-0 w-[310px] rounded-[18px] p-5 shadow-[0_30px_60px_-20px_rgba(58,13,9,0.55)] lg:left-6" style={{ background: CREAM }}>
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold tracking-[0.12em] text-[#6E2A12] uppercase">Pickup order</span>
                <span className="rounded-full bg-[#E3F1E4] px-2.5 py-1 text-[12px] font-semibold text-[#2E6B3A]">Ready 7:40 PM</span>
              </div>
              {[
                ["Grilled Ribeye", "Medium rare · ×1", "$38", `${IMG}/ribeye-close.webp`],
                ["Smash Burger", "With fries · ×2", "$38", `${IMG}/smash-burger.webp`],
              ].map(([n, d, p, img]) => (
                <div key={n} className="mt-4 flex items-center gap-3 border-t border-black/[0.08] pt-4">
                  <span className="relative size-11 shrink-0 overflow-hidden rounded-[10px]">
                    <Image src={img} alt="" fill sizes="44px" className="object-cover" />
                  </span>
                  <span className="flex-1 text-[13px] text-[#6E2A12]">
                    <b className="block text-[15px] font-semibold text-[#3A0D09]">{n}</b>
                    {d}
                  </span>
                  <b className="text-[15px]">{p}</b>
                </div>
              ))}
              <div className="mt-4 flex justify-between border-t border-black/[0.08] pt-4 text-[16px] font-bold">
                <span>Total</span>
                <span>$76.00</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Info strip */}
      <section className="border-y border-[#3A0D09]/10">
        <div className="mx-auto grid max-w-[1320px] gap-6 px-5 py-8 text-[15px] sm:grid-cols-3 lg:px-10">
          {[
            ["Pickup in 20 minutes", "Order ahead and skip the wait"],
            ["Delivery within 3 miles", "Hot, by our own drivers"],
            ["No marketplace fees", "The price on the menu is the price"],
          ].map(([t, b]) => (
            <div key={t} className="flex items-center gap-4">
              <span className="size-2.5 shrink-0 rounded-full" style={{ background: SAFFRON }} />
              <span>
                <b className="block font-semibold">{t}</b>
                <span className="text-[#7A4A3A]">{b}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      <main>
        {/* Menu */}
        <section id="menu" className="mx-auto grid max-w-[1320px] gap-14 px-5 py-24 lg:grid-cols-[1fr_1.1fr] lg:px-10">
          <div>
            <h2 className={`${serif} text-[clamp(52px,5.6vw,84px)] leading-[0.92]`}>
              Tonight&apos;s <em>menu</em>
            </h2>
            <p className="mt-4 max-w-[420px] text-[17px] leading-[1.6] text-[#7A4A3A]">Everything is cooked over oak and finished to order. Dietary tags are marked on every dish.</p>
            <div className="mt-8 flex flex-wrap gap-2 text-[14px] font-semibold">
              {["Mains", "Sides", "Desserts", "Drinks"].map((t, i) => (
                <span key={t} className={`rounded-full px-5 py-2.5 ${i === 0 ? "text-[#FFF7EA]" : "border border-[#3A0D09]/20"}`} style={i === 0 ? { background: INK } : undefined}>
                  {t}
                </span>
              ))}
            </div>
            <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-[18px]">
              <Image src={`${IMG}/ribeye-close.webp`} alt="Sliced ribeye, medium rare" fill sizes="560px" className="object-cover" />
            </div>
          </div>
          <ul className="self-center">
            {MENU.map((m) => (
              <li key={m.name} className="border-b border-[#3A0D09]/15 py-6">
                <div className="flex items-baseline gap-4">
                  <span className={`${serif} text-[32px] leading-none`}>{m.name}</span>
                  {m.tag && <span className="rounded-full border border-[#3A0D09]/25 px-2 py-0.5 text-[11px] font-semibold">{m.tag}</span>}
                  <span className="mb-1.5 flex-1 border-b border-dotted border-[#3A0D09]/40" />
                  <b className="text-[17px]">${m.price}</b>
                </div>
                <p className="mt-2 text-[15px] text-[#7A4A3A]">{m.desc}</p>
              </li>
            ))}
            <li className="pt-5 text-[13.5px] text-[#7A4A3A]">GF gluten free · V vegetarian</li>
          </ul>
        </section>

        {/* Order online */}
        <section id="order" className="py-24 text-[#FFF7EA]" style={{ background: INK }}>
          <div className="mx-auto max-w-[1320px] px-5 lg:px-10">
            <div className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h2 className={`${serif} text-[clamp(52px,5.6vw,84px)] leading-[0.92]`}>
                  Order <em style={{ color: SAFFRON }}>direct</em>
                </h2>
                <p className="mt-4 max-w-[520px] text-[17px] text-[#E9C9A8]">Pick it up hot or have our drivers bring it over. Pay online in a few taps.</p>
              </div>
              <div className="flex rounded-full bg-white/10 p-1 text-[14px] font-semibold">
                <span className="rounded-full px-6 py-2.5 text-[#3A0D09]" style={{ background: SAFFRON }}>
                  Pickup
                </span>
                <span className="px-6 py-2.5">Delivery</span>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {DISHES.map((d) => (
                <article key={d.name} className="overflow-hidden rounded-[18px] bg-[#4A160F]">
                  <div className="relative aspect-square">
                    <Image src={d.img} alt={d.name} fill sizes="320px" className="object-cover" />
                    {d.note && (
                      <span className="absolute top-3 left-3 rounded-full px-3 py-1.5 text-[12px] font-semibold text-[#3A0D09]" style={{ background: SAFFRON }}>
                        {d.note}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between p-5">
                    <span>
                      <b className={`${serif} block text-[25px] leading-none font-normal`}>{d.name}</b>
                      <span className="mt-1.5 block text-[15px] text-[#E9C9A8]">${d.price}</span>
                    </span>
                    <span className="grid size-10 place-items-center rounded-full text-[22px] leading-none text-[#3A0D09]" style={{ background: SAFFRON }}>
                      +
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Reservations */}
        <section id="reserve" className="mx-auto grid max-w-[1320px] items-center gap-14 px-5 py-24 lg:grid-cols-2 lg:px-10">
          <div>
            <h2 className={`${serif} text-[clamp(52px,5.6vw,84px)] leading-[0.92]`}>
              Book a <em>table</em>
            </h2>
            <p className="mt-4 max-w-[460px] text-[17px] leading-[1.6] text-[#7A4A3A]">
              Tables for up to eight online. For bigger groups or the private room, give us a call and we will sort it out.
            </p>
            <dl className="mt-10 grid grid-cols-2 gap-6 text-[15px]">
              <div>
                <dt className="font-semibold">Dinner</dt>
                <dd className="text-[#7A4A3A]">Tue – Sun, 5 PM – 11 PM</dd>
              </div>
              <div>
                <dt className="font-semibold">Weekend brunch</dt>
                <dd className="text-[#7A4A3A]">Sat – Sun, 10 AM – 2 PM</dd>
              </div>
            </dl>
          </div>
          <div className="rounded-[24px] bg-white p-8 shadow-[0_30px_60px_-35px_rgba(58,13,9,0.45)]">
            <div className="grid grid-cols-2 gap-4">
              {[
                ["Date", "Fri, Dec 18"],
                ["Party size", "4 people"],
              ].map(([l, v]) => (
                <div key={l} className="rounded-[14px] border border-[#3A0D09]/15 px-4 py-3">
                  <span className="block text-[12px] font-semibold tracking-[0.08em] text-[#7A4A3A] uppercase">{l}</span>
                  <b className="text-[17px] font-semibold">{v}</b>
                </div>
              ))}
            </div>
            <p className="mt-7 mb-3 text-[14px] font-semibold">Available times</p>
            <div className="grid grid-cols-4 gap-2.5 text-[14.5px] font-semibold">
              {["5:30", "6:00", "6:45", "7:15", "7:30", "8:15", "9:00", "9:30"].map((t) => (
                <span
                  key={t}
                  className={`rounded-[12px] py-3 text-center ${t === "7:30" ? "text-[#3A0D09]" : t === "6:45" ? "text-[#3A0D09]/30 line-through" : "border border-[#3A0D09]/15"}`}
                  style={t === "7:30" ? { background: SAFFRON } : undefined}
                >
                  {t} PM
                </span>
              ))}
            </div>
            <div className="mt-7 rounded-full py-4 text-center text-[15.5px] font-semibold text-[#FFF7EA]" style={{ background: INK }}>
              Reserve for 7:30 PM
            </div>
            <p className="mt-3 text-center text-[13px] text-[#7A4A3A]">Free to cancel up to 2 hours before</p>
          </div>
        </section>

        {/* Story */}
        <section id="story" style={{ background: SAFFRON }}>
          <div className="mx-auto grid max-w-[1320px] items-center gap-14 px-5 py-24 lg:grid-cols-[1fr_1.1fr] lg:px-10">
            <div className="relative aspect-square overflow-hidden rounded-full">
              <Image src={`${IMG}/smash-burger.webp`} alt="Double smash burger with fries" fill sizes="600px" className="object-cover" />
            </div>
            <div>
              <h2 className={`${serif} text-[clamp(52px,5.6vw,84px)] leading-[0.92]`}>
                A small kitchen with <em>a big grill</em>
              </h2>
              <p className="mt-6 max-w-[520px] text-[17.5px] leading-[1.7] text-[#5A1E0F]">
                Saffron Table started as a weekend pop-up with one grill and a cornbread recipe. Six years on, the grill is bigger, the cornbread is the same, and we still cook every order ourselves.
              </p>
              <div className="mt-10 grid gap-5 sm:grid-cols-3">
                {[
                  ["“The ribeye is the best in the city, and ordering direct is cheaper than the apps.”", "Maya T."],
                  ["“Booked at 6, eating by 7. The cornbread alone is worth the trip.”", "Chris D."],
                  ["“Pickup was ready on the minute. Still hot when I got home.”", "Sam K."],
                ].map(([q, n]) => (
                  <figure key={n} className="rounded-[18px] p-5" style={{ background: CREAM }}>
                    <blockquote className={`${serif} text-[20px] leading-[1.25]`}>{q}</blockquote>
                    <figcaption className="mt-3 text-[13.5px] font-semibold">★★★★★ {n}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="text-[#FBE3BC]" style={{ background: INK }}>
        <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-10">
          <div>
            <span className={`${serif} text-[42px] leading-none text-[#FFF7EA]`}>
              Saffron <em>Table</em>
            </span>
            <p className="mt-4 max-w-[280px] text-[15px] text-[#E9C9A8]">Wood-fired grill. Order direct, no marketplace fees.</p>
          </div>
          <div className="text-[15px]">
            <b className="mb-3 block text-[#FFF7EA]">Hours</b>
            Tue – Sun, 5 – 11 PM
            <br />
            Brunch Sat – Sun, 10 AM – 2 PM
          </div>
          <div className="text-[15px]">
            <b className="mb-3 block text-[#FFF7EA]">Order</b>
            Pickup
            <br />
            Delivery
            <br />
            Gift cards
          </div>
          <div className="text-[15px]">
            <b className="mb-3 block text-[#FFF7EA]">Follow</b>
            Instagram
            <br />
            TikTok
          </div>
        </div>
        <div className="mx-auto max-w-[1320px] border-t border-white/10 px-5 py-6 text-[13px] text-[#E9C9A8] lg:px-10">© 2026 Saffron Table</div>
      </footer>
    </div>
  );
}
