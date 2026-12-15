import type { Metadata } from "next";
import localFont from "next/font/local";

/** Tempo — concept website and app for a boutique gym. */

export const metadata: Metadata = {
  title: "Tempo — Book the class, follow the session, see the progress",
  description: "A boutique gym with an app for booking classes, following workouts live and seeing your week.",
};

const anton = localFont({ variable: "--font-anton", src: "../../../fonts/Anton-latin.woff2", weight: "400", display: "swap" });
const display = "font-[family-name:var(--font-anton)] uppercase";

const RED = "#E1382B";
const INK = "#140B0A";

const DAYS = [
  ["Mon", "14"], ["Tue", "15"], ["Wed", "16"], ["Thu", "17"], ["Fri", "18"], ["Sat", "19"], ["Sun", "20"],
];

const CLASSES = [
  { time: "7:00", name: "Strength 45", coach: "Jess", room: "Studio A", spots: 4, state: "Booked" },
  { time: "8:15", name: "Spin Intervals", coach: "Tyler", room: "Bike room", spots: 0, state: "Full" },
  { time: "12:30", name: "Mobility 30", coach: "Elena", room: "Studio B", spots: 9, state: "Book" },
  { time: "18:00", name: "HIIT Engine", coach: "Marcus", room: "Studio A", spots: 2, state: "Book" },
  { time: "19:30", name: "Boxing Basics", coach: "Dana", room: "Ring", spots: 6, state: "Book" },
];

const COACHES = [
  { name: "Jess Moreno", role: "Strength & lifting", tone: "#E1382B" },
  { name: "Tyler Brooks", role: "Spin & endurance", tone: "#2A1715" },
  { name: "Elena Vasquez", role: "Mobility & recovery", tone: "#F2B8A8" },
  { name: "Dana Okafor", role: "Boxing & conditioning", tone: "#5A1510" },
];

function Phone({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`w-[300px] rounded-[46px] border-[10px] border-[#0B0B0C] bg-[#111113] p-5 text-white shadow-[0_50px_90px_-30px_rgba(20,11,10,0.75)] ${className}`}>
      <div className="mb-5 flex items-center justify-between px-2 text-[12px] font-semibold">
        <span>7:18</span>
        <span className="h-6 w-24 rounded-full bg-black" />
        <span>5G</span>
      </div>
      {children}
    </div>
  );
}

function ClassesScreen() {
  return (
    <>
      <div className="grid grid-cols-7 gap-1 text-center text-[10.5px] font-semibold text-white/55">
        {DAYS.map(([d, n]) => (
          <span key={d} className={`rounded-[10px] py-1.5 ${d === "Tue" ? "text-white" : ""}`} style={d === "Tue" ? { background: RED } : undefined}>
            {d.toUpperCase()}
            <b className="block text-[15px] text-white">{n}</b>
          </span>
        ))}
      </div>
      <p className={`${display} mt-5 text-[30px] leading-none`}>Today&apos;s classes</p>
      <ul className="mt-3 divide-y divide-white/10 border-t border-white/10">
        {CLASSES.slice(0, 4).map((c) => (
          <li key={c.name} className="flex items-center gap-3 py-3">
            <span className="w-11 text-[13px] font-semibold">{c.time}</span>
            <span className="min-w-0 flex-1">
              <b className="block truncate text-[14px]">{c.name}</b>
              <span className="text-[11.5px] text-white/50">
                {c.coach} · {c.spots ? `${c.spots} spots` : "Waitlist"}
              </span>
            </span>
            <span
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${c.state === "Booked" ? "text-white" : "bg-white/10 text-white/75"}`}
              style={c.state === "Booked" ? { background: RED } : undefined}
            >
              {c.state}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

function LiveScreen() {
  return (
    <>
      <p className="text-[11px] font-bold tracking-[0.12em]" style={{ color: RED }}>
        ● LIVE · STRENGTH 45
      </p>
      <p className={`${display} mt-2 text-[38px] leading-none`}>Back squat</p>
      <p className="mt-1 text-[13px] text-white/55">Set 3 of 5 · 8 reps · 135 lb</p>
      <p className={`${display} mt-4 text-[84px] leading-none`}>
        0:48<span className="text-white/35">/90</span>
      </p>
      <div className="mt-4 flex h-14 items-end gap-1.5">
        {[30, 55, 45, 70, 100, 18, 18].map((h, i) => (
          <span key={i} className="flex-1 rounded-[3px]" style={{ height: `${h}%`, background: i === 4 ? RED : i > 4 ? "rgba(255,255,255,.15)" : "#F3EEE9" }} />
        ))}
      </div>
      <div className="mt-2 flex justify-between text-[11px] text-white/50">
        <span>This week</span>
        <span>4 of 5 sessions</span>
      </div>
      <div className="mt-5 flex items-center justify-between rounded-full bg-[#F3EEE9] px-5 py-3.5 text-[13.5px] font-semibold text-[#140B0A]">
        Next: Romanian deadlift <span>→</span>
      </div>
    </>
  );
}

export default function TempoSite() {
  return (
    <div className={`${anton.variable} min-h-screen bg-[#F6F1EC] text-[#140B0A]`}>
      {/* Hero, header on the red ground */}
      <div className="relative overflow-hidden" style={{ background: RED }}>
        <span
          aria-hidden="true"
          className={`${display} pointer-events-none absolute -bottom-24 left-0 text-[440px] leading-none text-transparent`}
          style={{ WebkitTextStroke: "2px rgba(20,11,10,0.16)" }}
        >
          Tempo
        </span>
        <header className="relative mx-auto flex max-w-[1320px] items-center justify-between px-5 py-6 lg:px-10">
          <span className={`${display} text-[40px] leading-none`}>Tempo</span>
          <nav className="hidden gap-9 text-[15px] font-semibold lg:flex">
            <a href="#timetable">Timetable</a>
            <a href="#app">The app</a>
            <a href="#coaches">Coaches</a>
            <a href="#membership">Membership</a>
          </nav>
          <a href="#timetable" className="rounded-full px-6 py-3 text-[14.5px] font-bold text-white" style={{ background: INK }}>
            Book a class
          </a>
        </header>

        <section className="relative mx-auto grid max-w-[1320px] items-center gap-10 px-5 pt-8 pb-24 lg:grid-cols-[1.05fr_1fr] lg:px-10">
          <div>
            <p className="mb-5 inline-block rounded-full bg-[#140B0A] px-4 py-2 text-[12.5px] font-bold tracking-[0.08em] text-white uppercase">
              First class free · No contract
            </p>
            <h1 className={`${display} text-[clamp(72px,9vw,150px)] leading-[0.86]`}>
              Show up.
              <br />
              Lift heavy.
              <br />
              <span className="text-[#F6F1EC]">Keep score.</span>
            </h1>
            <p className="mt-7 max-w-[470px] text-[18px] leading-[1.6] text-[#3A1512]">
              Small classes with real coaches. Book your spot in one tap, follow the workout live on your phone, and see your week without a wall of charts.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#timetable" className="rounded-full px-8 py-4 text-[15.5px] font-bold text-white" style={{ background: INK }}>
                Claim a free class
              </a>
              <a href="#app" className="rounded-full border-2 border-[#140B0A] px-8 py-[14px] text-[15.5px] font-bold">
                Get the app
              </a>
            </div>
          </div>
          <div className="relative hidden h-[620px] lg:block">
            <Phone className="absolute top-20 left-0 rotate-[-4deg]">
              <ClassesScreen />
            </Phone>
            <Phone className="absolute top-0 right-0 rotate-[3deg]">
              <LiveScreen />
            </Phone>
          </div>
        </section>
      </div>

      {/* Numbers */}
      <section className="bg-[#140B0A] text-white">
        <div className="mx-auto grid max-w-[1320px] grid-cols-2 gap-y-8 px-5 py-12 lg:grid-cols-4 lg:px-10">
          {[
            ["38", "classes every week"],
            ["12", "people per class, at most"],
            ["6", "full-time coaches"],
            ["4.9", "app rating from members"],
          ].map(([n, l]) => (
            <div key={l}>
              <b className={`${display} block text-[60px] leading-none font-normal`} style={{ color: RED }}>
                {n}
              </b>
              <span className="mt-2 block text-[15px] text-white/65">{l}</span>
            </div>
          ))}
        </div>
      </section>

      <main>
        {/* Timetable */}
        <section id="timetable" className="mx-auto max-w-[1320px] px-5 py-24 lg:px-10">
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className={`${display} text-[clamp(52px,6vw,88px)] leading-[0.9]`}>This week</h2>
              <p className="mt-3 text-[17px] text-[#5A3B36]">Live spot counts, so you never turn up to a full class.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {DAYS.map(([d, n]) => (
                <span
                  key={d}
                  className={`w-[64px] rounded-[14px] border py-2.5 text-center text-[12px] font-semibold ${d === "Tue" ? "border-transparent text-white" : "border-black/15"}`}
                  style={d === "Tue" ? { background: RED } : undefined}
                >
                  {d.toUpperCase()}
                  <b className="block text-[20px]">{n}</b>
                </span>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-[22px] border border-black/10 bg-white">
            {CLASSES.map((c) => (
              <div key={c.name} className="grid grid-cols-[70px_1fr_auto] items-center gap-4 border-b border-black/[0.07] px-6 py-5 last:border-0 lg:grid-cols-[110px_1.4fr_1fr_1fr_auto] lg:px-8">
                <span className={`${display} text-[30px]`}>{c.time}</span>
                <span>
                  <b className="block text-[18px]">{c.name}</b>
                  <span className="text-[14px] text-[#7A5C57] lg:hidden">
                    {c.coach} · {c.room}
                  </span>
                </span>
                <span className="hidden text-[15px] text-[#5A3B36] lg:block">
                  with {c.coach} · {c.room}
                </span>
                <span className="hidden lg:block">
                  {c.spots ? (
                    <span className="text-[15px] font-semibold">
                      {c.spots} of 12 spots left
                    </span>
                  ) : (
                    <span className="text-[15px] font-semibold text-[#7A5C57]">Full · 3 on waitlist</span>
                  )}
                </span>
                <span
                  className={`rounded-full px-6 py-3 text-center text-[14px] font-bold ${
                    c.state === "Booked" ? "text-white" : c.state === "Full" ? "border-2 border-[#140B0A]" : "bg-[#140B0A] text-white"
                  }`}
                  style={c.state === "Booked" ? { background: RED } : undefined}
                >
                  {c.state === "Booked" ? "Booked ✓" : c.state === "Full" ? "Join waitlist" : "Book"}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* App */}
        <section id="app" className="bg-[#140B0A] text-white">
          <div className="mx-auto grid max-w-[1320px] items-center gap-16 px-5 py-24 lg:grid-cols-[1fr_1.1fr] lg:px-10">
            <div className="flex justify-center">
              <Phone>
                <LiveScreen />
              </Phone>
            </div>
            <div>
              <p className="mb-4 text-[13px] font-bold tracking-[0.14em] uppercase" style={{ color: RED }}>
                The Tempo app
              </p>
              <h2 className={`${display} text-[clamp(52px,6vw,88px)] leading-[0.9]`}>Readable from the squat rack</h2>
              <p className="mt-6 max-w-[520px] text-[17.5px] leading-[1.65] text-white/70">
                Phones in sweaty hands need huge type and big buttons. The live screen shows the current exercise, the set and the rest timer, and what comes next.
              </p>
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {[
                  ["One-tap booking", "Book or join the waitlist, with a reminder before class."],
                  ["Live session", "Your coach's plan, set by set, with a rest timer."],
                  ["Weekly summary", "Sessions, hours and personal bests at a glance."],
                ].map(([t, b]) => (
                  <div key={t} className="rounded-[18px] bg-white/[0.06] p-5">
                    <b className="block text-[16px]">{t}</b>
                    <span className="mt-2 block text-[14px] leading-[1.55] text-white/60">{b}</span>
                  </div>
                ))}
              </div>
              <div className="mt-9 flex flex-wrap gap-3 text-[14px] font-semibold">
                <span className="rounded-[12px] bg-white px-5 py-3 text-[#140B0A]">Download on the App Store</span>
                <span className="rounded-[12px] border border-white/25 px-5 py-3">Get it on Google Play</span>
              </div>
            </div>
          </div>
        </section>

        {/* Progress */}
        <section className="mx-auto grid max-w-[1320px] items-center gap-14 px-5 py-24 lg:grid-cols-2 lg:px-10">
          <div>
            <h2 className={`${display} text-[clamp(52px,6vw,88px)] leading-[0.9]`}>
              Progress,
              <br />
              <span style={{ color: RED }}>not pressure</span>
            </h2>
            <p className="mt-6 max-w-[500px] text-[17.5px] leading-[1.65] text-[#5A3B36]">
              Your week celebrates what you did, not what you missed. Four sessions out of five is a good week, and the app says so.
            </p>
          </div>
          <div className="rounded-[26px] bg-white p-8 shadow-[0_30px_60px_-35px_rgba(20,11,10,0.4)]">
            <div className="flex items-baseline justify-between">
              <b className="text-[18px]">Your week</b>
              <span className="text-[14px] text-[#7A5C57]">Dec 14 – 20</span>
            </div>
            <div className="mt-8 flex h-44 items-end gap-3">
              {[
                ["M", 55], ["T", 80], ["W", 0], ["T", 65], ["F", 100], ["S", 0], ["S", 0],
              ].map(([d, h], i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-2">
                  <span className="w-full rounded-[8px]" style={{ height: `${Math.max(Number(h), 6)}%`, background: Number(h) ? (i === 4 ? RED : INK) : "#EFE7E1" }} />
                  <span className="text-[12px] font-semibold text-[#7A5C57]">{d}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-black/10 pt-6">
              {[
                ["3:12", "Hours"],
                ["4", "Sessions"],
                ["+10 lb", "Squat PR"],
              ].map(([n, l]) => (
                <div key={l}>
                  <b className={`${display} block text-[40px] leading-none font-normal`}>{n}</b>
                  <span className="text-[13.5px] text-[#7A5C57]">{l}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Coaches */}
        <section id="coaches" className="border-t border-black/10 py-24">
          <div className="mx-auto max-w-[1320px] px-5 lg:px-10">
            <h2 className={`${display} mb-12 text-[clamp(52px,6vw,88px)] leading-[0.9]`}>Your coaches</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {COACHES.map((c) => (
                <div key={c.name}>
                  <div className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-[22px]" style={{ background: c.tone }}>
                    <span className={`${display} text-[150px] leading-none ${c.tone === "#F2B8A8" ? "text-[#140B0A]/85" : "text-white/90"}`}>
                      {c.name.split(" ").map((w) => w[0]).join("")}
                    </span>
                  </div>
                  <b className="mt-4 block text-[18px]">{c.name}</b>
                  <span className="text-[14.5px] text-[#7A5C57]">{c.role}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Membership */}
        <section id="membership" className="bg-white py-24">
          <div className="mx-auto max-w-[1320px] px-5 lg:px-10">
            <div className="mb-12 text-center">
              <h2 className={`${display} text-[clamp(52px,6vw,88px)] leading-[0.9]`}>Membership</h2>
              <p className="mt-3 text-[17px] text-[#5A3B36]">Your first class is free. Pause or cancel any month in the app.</p>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {[
                { name: "Class pack", price: "$110", per: "10 classes", items: ["Use within 3 months", "Any class, any coach", "Book in the app"] },
                { name: "Unlimited", price: "$149", per: "per month", items: ["Every class, every week", "Priority waitlist", "Free guest pass monthly"], hot: true },
                { name: "Off-peak", price: "$89", per: "per month", items: ["Classes 10 AM to 4 PM", "Weekend mornings", "Book in the app"] },
              ].map((p) => (
                <div key={p.name} className={`rounded-[26px] p-9 ${p.hot ? "text-white" : "border border-black/10"}`} style={p.hot ? { background: INK } : undefined}>
                  <div className="flex items-center justify-between">
                    <h3 className="text-[20px] font-bold">{p.name}</h3>
                    {p.hot && (
                      <span className="rounded-full px-3 py-1 text-[12px] font-bold" style={{ background: RED }}>
                        Most popular
                      </span>
                    )}
                  </div>
                  <p className="mt-6">
                    <span className={`${display} text-[72px] leading-none`}>{p.price}</span> <span className={p.hot ? "text-white/60" : "text-[#7A5C57]"}>{p.per}</span>
                  </p>
                  <ul className={`mt-7 space-y-3 border-t pt-6 text-[15.5px] ${p.hot ? "border-white/15" : "border-black/10"}`}>
                    {p.items.map((i) => (
                      <li key={i}>✓ {i}</li>
                    ))}
                  </ul>
                  <div className="mt-8 rounded-full py-4 text-center text-[15px] font-bold" style={p.hot ? { background: RED } : { background: INK, color: "#fff" }}>
                    Start today
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* CTA + footer */}
      <footer style={{ background: RED }}>
        <div className="mx-auto max-w-[1320px] px-5 py-20 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-8 border-b border-black/15 pb-16 lg:flex-row lg:items-end">
            <h2 className={`${display} text-[clamp(60px,8vw,128px)] leading-[0.86]`}>Your first class is on us</h2>
            <a href="#timetable" className="shrink-0 rounded-full px-9 py-5 text-[16px] font-bold text-white" style={{ background: INK }}>
              Pick a class
            </a>
          </div>
          <div className="mt-10 flex flex-col gap-6 text-[14.5px] font-medium text-[#3A1512] lg:flex-row lg:justify-between">
            <span className={`${display} text-[34px] leading-none text-[#140B0A]`}>Tempo</span>
            <span>Open 6 AM – 10 PM, seven days a week</span>
            <span>Instagram · TikTok · YouTube</span>
            <span>© 2026 Tempo</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
