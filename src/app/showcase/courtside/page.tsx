import type { Metadata } from "next";
import localFont from "next/font/local";

/** Courtside — concept booking site and app for pickleball and padel courts. */

export const metadata: Metadata = {
  title: "Courtside — Book a pickleball or padel court in under a minute",
  description: "Live court availability, instant booking and text reminders. No phone calls.",
};

const archivo = localFont({
  variable: "--font-archivo",
  src: "../../../fonts/Archivo-latin.woff2",
  weight: "100 900",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

const wide = "font-[family-name:var(--font-archivo)] font-black uppercase";
const WIDE = { fontStretch: "125%" } as const;

const BALL = "#D8F24A";
const NIGHT = "#0F1512";
const COURT = "#1F5E47";

const TIMES = ["5 PM", "6 PM", "7 PM", "8 PM", "9 PM", "10 PM"];
const COURTS = [
  { name: "Court 1", kind: "Pickleball · Outdoor", slots: [1, 0, 0, 1, 1, 1] },
  { name: "Court 2", kind: "Pickleball · Outdoor", slots: [1, 1, 0, 0, 1, 1] },
  { name: "Court 3", kind: "Padel · Indoor", slots: [0, 1, 1, 2, 0, 1] },
  { name: "Court 4", kind: "Padel · Indoor", slots: [0, 0, 1, 1, 0, 0] },
];

function Phone({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`w-[290px] rounded-[44px] border-[9px] border-[#05080A] bg-[#121A16] p-5 text-white shadow-[0_50px_90px_-30px_rgba(0,0,0,0.85)] ${className}`}>
      <div className="mb-5 flex items-center justify-between px-2 text-[12px] font-semibold">
        <span>9:41</span>
        <span className="h-6 w-24 rounded-full bg-black" />
        <span>5G</span>
      </div>
      {children}
    </div>
  );
}

export default function CourtsideSite() {
  return (
    <div className={`${archivo.variable} min-h-screen bg-[#F4F7EC] text-[#0F1512]`}>
      <div className="relative overflow-hidden text-[#F4F7EC]" style={{ background: `radial-gradient(1000px 600px at 85% 30%, ${COURT} 0%, ${NIGHT} 70%)` }}>
        <header className="relative mx-auto flex max-w-[1320px] items-center justify-between px-5 py-6 lg:px-10">
          <span className={`${wide} text-[28px] leading-none`} style={WIDE}>
            Court<span style={{ color: BALL }}>side</span>
          </span>
          <nav className="hidden gap-9 text-[15px] font-medium text-[#C8D6CC] lg:flex">
            <a href="#courts">Find a court</a>
            <a href="#how">How it works</a>
            <a href="#owners">For clubs</a>
            <a href="#app">The app</a>
          </nav>
          <a href="#courts" className="rounded-full px-6 py-3 text-[14.5px] font-bold text-[#0F1512]" style={{ background: BALL }}>
            Book a court
          </a>
        </header>

        <section className="relative mx-auto grid max-w-[1320px] items-center gap-10 px-5 pt-10 pb-24 lg:grid-cols-[1.05fr_1fr] lg:px-10">
          <div>
            <p className="mb-6 text-[13px] font-bold tracking-[0.2em] uppercase" style={{ color: BALL }}>
              Pickleball · Padel · Tennis
            </p>
            <h1 className={`${wide} text-[clamp(54px,6.4vw,96px)] leading-[0.9]`} style={WIDE}>
              Book a court in under a <span style={{ color: BALL }}>minute</span>
            </h1>
            <p className="mt-7 max-w-[480px] text-[18px] leading-[1.6] text-[#B5C6BA]">
              See every free slot at the clubs near you, book and pay in a few taps, and get a text before you play. No phone calls, no group chats.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#courts" className="rounded-full px-8 py-4 text-[15.5px] font-bold text-[#0F1512]" style={{ background: BALL }}>
                Find a free court
              </a>
              <a href="#app" className="rounded-full border border-white/25 px-8 py-4 text-[15.5px] font-bold">
                Get the app
              </a>
            </div>
            <div className="mt-12 flex gap-4">
              {[
                ["<1 min", "to book a court"],
                ["Live", "slot availability"],
                ["SMS", "reminder before you play"],
              ].map(([n, l]) => (
                <div key={l} className="rounded-[16px] border border-white/12 bg-white/[0.04] px-5 py-4">
                  <b className={`${wide} block text-[26px] leading-none`} style={{ ...WIDE, color: BALL }}>
                    {n}
                  </b>
                  <span className="mt-1.5 block text-[13px] text-[#B5C6BA]">{l}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative hidden h-[640px] lg:block">
            <Phone className="absolute top-16 left-0 rotate-[-5deg]">
              <p className="text-[12px] text-white/55">Today · Thu 17</p>
              <p className={`${wide} mt-1 text-[24px] leading-none`} style={WIDE}>
                Pick a time
              </p>
              <div className="mt-4 flex gap-2 text-[12px] font-semibold">
                <span className="rounded-full px-3 py-1.5 text-[#0F1512]" style={{ background: BALL }}>
                  Padel
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1.5">Pickleball</span>
                <span className="rounded-full bg-white/10 px-3 py-1.5">Tennis</span>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[13px] font-semibold">
                {["5 PM", "6 PM", "7 PM", "8 PM", "9 PM", "10 PM", "6 PM", "7 PM", "8 PM"].map((t, i) => (
                  <span
                    key={i}
                    className={`rounded-[10px] py-2.5 ${i === 3 ? "text-[#0F1512]" : i === 1 || i === 7 ? "text-white/25 line-through" : "bg-white/[0.07]"}`}
                    style={i === 3 ? { background: BALL } : undefined}
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-4 rounded-[14px] bg-white/[0.07] p-4">
                <div className="flex justify-between">
                  <b className="text-[16px]">Court 3</b>
                  <b style={{ color: BALL }}>$48</b>
                </div>
                <span className="text-[12.5px] text-white/55">Indoor padel · 60 min · Floodlit</span>
              </div>
            </Phone>
            <Phone className="absolute top-0 right-0 rotate-[4deg]">
              <div className="grid h-36 place-items-center rounded-[18px]" style={{ background: `linear-gradient(135deg, #2E8B4F, ${BALL})` }}>
                <div className="relative h-[86px] w-[150px] border-2 border-white/85">
                  <span className="absolute inset-y-0 left-1/2 border-l-2 border-white/85" />
                </div>
              </div>
              <p className={`${wide} mt-4 text-[22px] leading-none`} style={WIDE}>
                Riverside Padel Club
              </p>
              <p className="mt-1.5 text-[12.5px] text-white/55">2.1 mi away · ★ 4.8</p>
              <div className="mt-4 flex gap-2 text-[12px] font-semibold">
                <span className="rounded-full px-3 py-1.5 text-[#0F1512]" style={{ background: BALL }}>
                  Tonight
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1.5">Tomorrow</span>
                <span className="rounded-full bg-white/10 px-3 py-1.5">Sat</span>
              </div>
              <div className="mt-4 flex justify-between rounded-[14px] bg-white/[0.07] p-4">
                <span>
                  <b className="block text-[15px]">Court 3</b>
                  <span className="text-[12px] text-white/55">8:00 – 9:00 PM</span>
                </span>
                <b className="self-center" style={{ color: BALL }}>
                  $48
                </b>
              </div>
              <div className="mt-4 rounded-full py-3.5 text-center text-[15px] font-bold text-[#0F1512]" style={{ background: BALL }}>
                Book &amp; pay
              </div>
            </Phone>
          </div>
        </section>
      </div>

      <main>
        {/* Live slot grid */}
        <section id="courts" className="mx-auto max-w-[1320px] px-5 py-24 lg:px-10">
          <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className={`${wide} text-[clamp(38px,4.4vw,64px)] leading-[0.92]`} style={WIDE}>
                Tonight at Riverside
              </h2>
              <p className="mt-4 text-[17px] text-[#4A5B50]">Slots update live, so two players can never book the same court.</p>
            </div>
            <div className="flex gap-5 text-[13.5px] font-medium">
              <span className="flex items-center gap-2">
                <i className="size-3.5 rounded-[4px]" style={{ background: COURT }} /> Free
              </span>
              <span className="flex items-center gap-2">
                <i className="size-3.5 rounded-[4px] bg-[#DDE4D6]" /> Booked
              </span>
              <span className="flex items-center gap-2">
                <i className="size-3.5 rounded-[4px]" style={{ background: BALL }} /> Your pick
              </span>
            </div>
          </div>
          <div className="overflow-x-auto rounded-[22px] border border-black/10 bg-white p-6">
            <div className="grid min-w-[820px] grid-cols-[200px_repeat(6,1fr)] gap-2.5">
              <span />
              {TIMES.map((t) => (
                <span key={t} className="pb-1 text-center text-[13px] font-semibold text-[#4A5B50]">
                  {t}
                </span>
              ))}
              {COURTS.map((c) => (
                <div key={c.name} className="contents">
                  <span className="self-center">
                    <b className="block text-[16px]">{c.name}</b>
                    <span className="text-[13px] text-[#4A5B50]">{c.kind}</span>
                  </span>
                  {c.slots.map((s, i) => (
                    <span
                      key={i}
                      className={`grid h-14 place-items-center rounded-[12px] text-[13px] font-semibold ${s === 0 ? "bg-[#DDE4D6] text-[#8A978E]" : s === 2 ? "text-[#0F1512]" : "text-white"}`}
                      style={s === 1 ? { background: COURT } : s === 2 ? { background: BALL } : undefined}
                    >
                      {s === 0 ? "Booked" : s === 2 ? "✓ Yours" : c.kind.includes("Padel") ? "$48" : "$24"}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" style={{ background: COURT }} className="text-[#F4F7EC]">
          <div className="mx-auto max-w-[1320px] px-5 py-24 lg:px-10">
            <h2 className={`${wide} max-w-[800px] text-[clamp(38px,4.4vw,64px)] leading-[0.92]`} style={WIDE}>
              Three taps from couch to court
            </h2>
            <ol className="mt-14 grid gap-6 lg:grid-cols-3">
              {[
                ["Pick a sport and time", "See every free slot at nearby clubs on one screen, not club by club."],
                ["Book and pay", "Pay your share, or split the court with friends by link. Confirmation comes straight away."],
                ["Get a text, then play", "An SMS before every game with the court number, so nobody forgets."],
              ].map(([t, b], i) => (
                <li key={t} className="rounded-[22px] bg-[#0F1512]/30 p-8">
                  <span className={`${wide} grid size-14 place-items-center rounded-full text-[24px] text-[#0F1512]`} style={{ ...WIDE, background: BALL }}>
                    {i + 1}
                  </span>
                  <h3 className="mt-7 text-[21px] font-bold">{t}</h3>
                  <p className="mt-3 text-[15.5px] leading-[1.6] text-[#C8D6CC]">{b}</p>
                </li>
              ))}
            </ol>
            <div className="mt-14 flex max-w-[520px] items-start gap-4 rounded-[20px] bg-[#F4F7EC] p-5 text-[#0F1512]">
              <span className="mt-1 size-9 shrink-0 rounded-full" style={{ background: BALL }} />
              <span>
                <b className="block text-[14px]">Courtside · Text message</b>
                <span className="text-[15px]">Reminder: Court 3 at Riverside is yours tonight at 8:00 PM. Reply C to cancel. See you on the court!</span>
              </span>
            </div>
          </div>
        </section>

        {/* For owners */}
        <section id="owners" className="mx-auto grid max-w-[1320px] items-center gap-14 px-5 py-24 lg:grid-cols-[1fr_1.15fr] lg:px-10">
          <div>
            <p className="mb-4 text-[13px] font-bold tracking-[0.2em] text-[#1F5E47] uppercase">For club owners</p>
            <h2 className={`${wide} text-[clamp(38px,4.4vw,64px)] leading-[0.92]`} style={WIDE}>
              Fill the empty slots
            </h2>
            <p className="mt-5 max-w-[480px] text-[17.5px] leading-[1.65] text-[#4A5B50]">
              See the week&apos;s bookings and gaps at a glance. Reminders and one-tap cancellations cut no-shows, and freed slots go straight back on sale.
            </p>
            <ul className="mt-8 space-y-3.5 text-[16px]">
              {["Payments land in your account weekly", "Set peak and off-peak prices", "Block courts for lessons and leagues"].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="grid size-6 place-items-center rounded-full text-[12px] font-bold" style={{ background: BALL }}>
                    ✓
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[24px] p-7 text-[#F4F7EC]" style={{ background: NIGHT }}>
            <div className="flex items-center justify-between">
              <b className="text-[18px]">This week · Riverside</b>
              <span className="rounded-full bg-white/10 px-3 py-1 text-[12.5px]">Dec 14 – 20</span>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3">
              {[
                ["86%", "Courts booked"],
                ["$9,420", "Bookings"],
                ["3", "No-shows"],
              ].map(([n, l], i) => (
                <div key={l} className="rounded-[16px] bg-white/[0.06] p-4">
                  <b className={`${wide} block text-[28px] leading-none`} style={{ ...WIDE, color: i === 0 ? BALL : undefined }}>
                    {n}
                  </b>
                  <span className="mt-2 block text-[12.5px] text-white/55">{l}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex h-40 items-end gap-3">
              {[62, 74, 70, 88, 96, 100, 92].map((h, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-2">
                  <span className="w-full rounded-[8px]" style={{ height: `${h}%`, background: i === 5 ? BALL : COURT }} />
                  <span className="text-[11.5px] text-white/50">{["M", "T", "W", "T", "F", "S", "S"][i]}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-[14px] bg-white/[0.06] p-4 text-[14px]">
              <b>2 empty slots tomorrow</b> <span className="text-white/55">· Court 4, 5 PM and 6 PM</span>
            </div>
          </div>
        </section>

        {/* App CTA */}
        <section id="app" className="px-5 pb-24 lg:px-10">
          <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-8 rounded-[28px] px-8 py-14 lg:flex-row lg:items-center lg:px-14" style={{ background: BALL }}>
            <div>
              <h2 className={`${wide} text-[clamp(38px,4.4vw,64px)] leading-[0.92]`} style={WIDE}>
                Your next game is waiting
              </h2>
              <p className="mt-4 text-[17px] text-[#2B3A30]">Free on iPhone and Android. Book your first court tonight.</p>
            </div>
            <div className="flex flex-wrap gap-3 text-[14.5px] font-bold">
              <span className="rounded-[14px] px-6 py-4 text-white" style={{ background: NIGHT }}>
                App Store
              </span>
              <span className="rounded-[14px] border-2 border-[#0F1512] px-6 py-[14px]">Google Play</span>
            </div>
          </div>
        </section>
      </main>

      <footer style={{ background: NIGHT }} className="text-[#B5C6BA]">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-6 px-5 py-10 text-[14px] lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <span className={`${wide} text-[24px] leading-none text-[#F4F7EC]`} style={WIDE}>
            Court<span style={{ color: BALL }}>side</span>
          </span>
          <div className="flex flex-wrap gap-8">
            <span>Find a court</span>
            <span>For clubs</span>
            <span>Help</span>
            <span>Terms</span>
          </div>
          <span>© 2026 Courtside</span>
        </div>
      </footer>
    </div>
  );
}
