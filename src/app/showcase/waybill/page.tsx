import type { Metadata } from "next";
import localFont from "next/font/local";

/** Waybill — concept product site for a fleet and shipment tracking app. */

export const metadata: Metadata = {
  title: "Waybill — Every van, every parcel, one live map",
  description: "Live fleet and shipment tracking for regional delivery operators.",
};

const barlow = localFont({
  variable: "--font-barlow",
  src: [
    { path: "../../../fonts/BarlowCondensed-600-latin.woff2", weight: "600" },
    { path: "../../../fonts/BarlowCondensed-700-latin.woff2", weight: "700" },
    { path: "../../../fonts/BarlowCondensed-800-latin.woff2", weight: "800" },
  ],
  display: "swap",
});
const mono = localFont({ variable: "--font-jbm", src: "../../../fonts/JetBrainsMono-500-latin.woff2", weight: "500", display: "swap" });

const display = "font-[family-name:var(--font-barlow)] uppercase";
const monoCls = "font-[family-name:var(--font-jbm)]";

const ORANGE = "#FF6A1A";

const SHIPMENTS = [
  { id: "WB-20418", route: "Dallas DC → Uptown", van: "Van 07", stops: [14, 21], eta: "4:40 PM", state: "On time" },
  { id: "WB-20431", route: "Fort Worth Hub → Sundance Sq", van: "Van 12", stops: [18, 22], eta: "5:22 PM", state: "22 min late" },
  { id: "WB-20437", route: "Dallas DC → Deep Ellum", van: "Van 03", stops: [9, 16], eta: "5:05 PM", state: "On time" },
  { id: "WB-20442", route: "Plano Depot → Legacy West", van: "Van 19", stops: [20, 20], eta: "Done", state: "Delivered" },
  { id: "WB-20450", route: "Irving Hub → Las Colinas", van: "Van 22", stops: [6, 18], eta: "6:10 PM", state: "8 min late" },
];

const FEATURES = [
  { title: "Live fleet map", body: "Every vehicle and its route on one map, with the next stop and an honest ETA." },
  { title: "Shipment tracking", body: "Progress for each shipment, stop by stop, from the depot to the customer's door." },
  { title: "Exception alerts", body: "Late or failed drops rise to the top in orange the moment they slip." },
  { title: "Daily totals", body: "In transit, delivered and running late, counted for you all day." },
];

function Logo({ size = 34 }: { size?: number }) {
  return (
    <span className={`${display} font-extrabold tracking-[-0.01em]`} style={{ fontSize: size, lineHeight: 1 }}>
      Waybill<span style={{ color: ORANGE }}>/</span>
    </span>
  );
}

function Stripe() {
  return <div aria-hidden="true" className="h-4 w-full" style={{ background: `repeating-linear-gradient(-45deg, ${ORANGE} 0 18px, transparent 18px 36px)` }} />;
}

function MapMock() {
  return (
    <div className="relative h-full min-h-[460px] overflow-hidden rounded-[14px] border border-white/10 bg-[#1C1F23]">
      <svg viewBox="0 0 640 520" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {/* city blocks */}
        {[
          [30, 30, 140, 110], [200, 30, 120, 110], [350, 30, 260, 110],
          [30, 180, 140, 140], [200, 180, 150, 140], [380, 180, 110, 140], [520, 180, 100, 140],
          [30, 360, 200, 140], [260, 360, 120, 140], [410, 360, 210, 140],
        ].map(([x, y, w, h], i) => (
          <rect key={i} x={x} y={y} width={w} height={h} rx="6" fill={i === 4 ? "#1F2A22" : "#23272C"} />
        ))}
        {/* roads */}
        <g stroke="#2E3338" strokeWidth="14">
          <path d="M0 160H640M0 340H640M185 0V520M365 0V520M505 0V520" />
        </g>
        {/* route */}
        <path d="M100 160H185V340H365" fill="none" stroke={ORANGE} strokeWidth="5" strokeLinejoin="round" />
        <path d="M365 340H505V160H600" fill="none" stroke={ORANGE} strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" opacity="0.7" />
        <circle cx="365" cy="340" r="22" fill={ORANGE} opacity="0.18" />
        <circle cx="365" cy="340" r="9" fill={ORANGE} stroke="#16181B" strokeWidth="3" />
        <circle cx="185" cy="250" r="7" fill="none" stroke="#9A9890" strokeWidth="3" />
        <circle cx="505" cy="250" r="7" fill="none" stroke="#9A9890" strokeWidth="3" />
        <circle cx="560" cy="90" r="7" fill="#D7D5CF" />
        <circle cx="90" cy="440" r="7" fill="#D7D5CF" />
        <circle cx="300" cy="250" r="7" fill="#D7D5CF" />
      </svg>

      <div className="absolute top-5 right-5 w-[270px] rounded-[12px] p-4 text-[#16181B] shadow-[0_20px_40px_-12px_rgba(0,0,0,0.6)]" style={{ background: ORANGE }}>
        <p className={`${monoCls} text-[11px] tracking-[0.04em] text-[#16181B]/70`}>WB-20418 · VAN 07</p>
        <p className="mt-1 text-[17px] font-bold">Next: 2418 McKinney Ave</p>
        <div className="mt-3 flex justify-between border-t border-black/15 pt-2.5 text-[13px] font-semibold">
          <span>Driver: Marcus R.</span>
          <span>4 min</span>
        </div>
      </div>

      <div className="absolute bottom-5 left-5 w-[300px] rounded-[12px] bg-[#F3F1EC] p-4 text-[#16181B] shadow-[0_20px_40px_-12px_rgba(0,0,0,0.6)]">
        <div className={`${monoCls} flex justify-between text-[11px] text-[#5C5A55]`}>
          <span>WB-20431</span>
          <span>Van 12</span>
        </div>
        <p className="mt-1.5 text-[15px] font-semibold">Fort Worth Hub → Sundance Sq</p>
        <div className="mt-3 h-1.5 rounded-full bg-black/10">
          <div className="h-full w-[82%] rounded-full bg-[#16181B]" />
        </div>
        <div className="mt-2 flex justify-between text-[12.5px]">
          <span className="text-[#5C5A55]">18 of 22 stops</span>
          <span className="font-semibold text-[#C2361B]">22 min late</span>
        </div>
      </div>
    </div>
  );
}

export default function WaybillSite() {
  return (
    <div className={`${barlow.variable} ${mono.variable} min-h-screen bg-[#16181B] text-[#F3F1EC]`}>
      {/* Header */}
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 py-5 lg:px-10">
          <Logo />
          <nav className="hidden gap-9 text-[14.5px] font-medium text-[#C9C7C0] lg:flex">
            <a href="#product">Product</a>
            <a href="#how">How it works</a>
            <a href="#drivers">Driver app</a>
            <a href="#pricing">Pricing</a>
          </nav>
          <div className="flex items-center gap-5 text-[14.5px] font-semibold">
            <span className="hidden text-[#C9C7C0] sm:inline">Sign in</span>
            <a href="#demo" className="rounded-[8px] px-5 py-3 text-[#16181B]" style={{ background: ORANGE }}>
              Book a demo
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 pt-14 pb-20 lg:grid-cols-[1fr_1.15fr] lg:px-10">
          <div>
            <p className={`${monoCls} mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 px-4 py-2 text-[12px] tracking-[0.06em] text-[#C9C7C0]`}>
              <span className="size-2 rounded-full" style={{ background: ORANGE }} />
              LIVE · 148 VEHICLES TRACKED RIGHT NOW
            </p>
            <h1 className={`${display} text-[clamp(64px,7.4vw,112px)] leading-[0.88] font-extrabold tracking-[-0.01em]`}>
              Every van.
              <br />
              Every parcel.
              <br />
              <span style={{ color: ORANGE }}>One live map.</span>
            </h1>
            <p className="mt-7 max-w-[470px] text-[17.5px] leading-[1.6] text-[#B4B2AB]">
              Waybill replaces the group texts, phone calls and spreadsheet your dispatch team juggles today with one screen that shows what is happening right now.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#demo" className="rounded-[8px] px-7 py-4 text-[15px] font-bold text-[#16181B]" style={{ background: ORANGE }}>
                Book a 20-minute demo
              </a>
              <a href="#product" className="rounded-[8px] border border-white/20 px-7 py-4 text-[15px] font-bold">
                See the dashboard
              </a>
            </div>
            <dl className="mt-12 grid max-w-[460px] grid-cols-3 border-t border-white/10 pt-6">
              {[
                ["148", "In transit"],
                ["1,204", "Delivered today"],
                ["6", "Running late"],
              ].map(([n, l], i) => (
                <div key={l}>
                  <dd className={`${display} text-[40px] leading-none font-bold`} style={i === 0 ? { color: ORANGE } : undefined}>
                    {n}
                  </dd>
                  <dt className="mt-1.5 text-[13.5px] text-[#9A9890]">{l}</dt>
                </div>
              ))}
            </dl>
          </div>
          <MapMock />
        </section>
        <Stripe />

        {/* Trust */}
        <section className="border-b border-white/10 py-10">
          <div className="mx-auto flex max-w-[1320px] flex-col items-center gap-6 px-5 lg:flex-row lg:justify-between lg:px-10">
            <p className="text-[14px] text-[#9A9890]">Built for regional operators running 10 to 400 vehicles</p>
            <div className={`${display} flex flex-wrap justify-center gap-x-10 gap-y-2 text-[24px] font-bold tracking-[0.02em] text-[#8A8880]`}>
              <span>Positions every 10 s</span>
              <span>Any iPhone or Android</span>
              <span>Live in a week</span>
              <span>Cancel any month</span>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="product" className="mx-auto max-w-[1320px] px-5 py-24 lg:px-10">
          <div className="mb-14 max-w-[720px]">
            <p className={`${monoCls} mb-4 text-[12px] tracking-[0.08em]`} style={{ color: ORANGE }}>
              01 / THE DASHBOARD
            </p>
            <h2 className={`${display} text-[clamp(44px,5vw,72px)] leading-[0.92] font-extrabold`}>Problems used to hide in long lists</h2>
            <p className="mt-5 text-[17px] leading-[1.65] text-[#B4B2AB]">Now the late ones come to you. Dispatchers act on exceptions first and leave the on-time routes alone.</p>
          </div>
          <div className="grid gap-px overflow-hidden rounded-[14px] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f, i) => (
              <div key={f.title} className="bg-[#16181B] p-8">
                <span className={`${monoCls} text-[12px] text-[#9A9890]`}>0{i + 1}</span>
                <h3 className={`${display} mt-8 text-[30px] leading-none font-bold`}>{f.title}</h3>
                <p className="mt-4 text-[15px] leading-[1.6] text-[#B4B2AB]">{f.body}</p>
              </div>
            ))}
          </div>

          {/* Shipments table */}
          <div className="mt-16 overflow-hidden rounded-[14px] bg-[#F3F1EC] text-[#16181B]">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 px-7 py-5">
              <div className="flex items-center gap-4">
                <h3 className="text-[19px] font-bold">Shipments</h3>
                <span className="rounded-full bg-[#C2361B]/10 px-3 py-1 text-[12.5px] font-semibold text-[#C2361B]">2 running late</span>
              </div>
              <div className="flex gap-2 text-[13px] font-semibold">
                {["All 154", "Late 6", "Delivered 1,204"].map((t, i) => (
                  <span key={t} className={`rounded-[8px] px-3.5 py-2 ${i === 0 ? "bg-[#16181B] text-white" : "bg-black/5"}`}>{t}</span>
                ))}
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-[14.5px]">
                <thead className={`${monoCls} text-[11.5px] tracking-[0.04em] text-[#5C5A55] uppercase`}>
                  <tr>
                    <th className="px-7 py-3.5 font-medium">Shipment</th>
                    <th className="px-4 py-3.5 font-medium">Route</th>
                    <th className="px-4 py-3.5 font-medium">Vehicle</th>
                    <th className="px-4 py-3.5 font-medium">Progress</th>
                    <th className="px-4 py-3.5 font-medium">ETA</th>
                    <th className="px-7 py-3.5 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {SHIPMENTS.map((s) => {
                    const late = s.state.includes("late");
                    const done = s.state === "Delivered";
                    return (
                      <tr key={s.id} className="border-t border-black/[0.07]">
                        <td className={`${monoCls} px-7 py-4 text-[13px]`}>{s.id}</td>
                        <td className="px-4 py-4 font-semibold">{s.route}</td>
                        <td className="px-4 py-4 text-[#5C5A55]">{s.van}</td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <div className="h-1.5 w-28 rounded-full bg-black/10">
                              <div className="h-full rounded-full" style={{ width: `${(s.stops[0] / s.stops[1]) * 100}%`, background: late ? ORANGE : "#16181B" }} />
                            </div>
                            <span className="text-[12.5px] text-[#5C5A55]">
                              {s.stops[0]}/{s.stops[1]}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-4">{s.eta}</td>
                        <td className="px-7 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-[12.5px] font-semibold ${
                              late ? "bg-[#C2361B]/10 text-[#C2361B]" : done ? "bg-[#1E7A46]/10 text-[#1E7A46]" : "bg-black/5 text-[#16181B]"
                            }`}
                          >
                            {s.state}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Driver app */}
        <section id="drivers" className="border-y border-white/10 bg-[#1C1F23]">
          <div className="mx-auto grid max-w-[1320px] items-center gap-16 px-5 py-24 lg:grid-cols-2 lg:px-10">
            <div className="order-2 flex justify-center lg:order-1">
              <div className="w-[300px] rounded-[44px] border-[10px] border-[#0C0D0F] bg-[#F3F1EC] p-5 text-[#16181B] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
                <div className="mx-auto mb-5 h-6 w-24 rounded-full bg-[#0C0D0F]" />
                <p className={`${monoCls} text-[11px] text-[#5C5A55]`}>STOP 15 OF 21 · VAN 07</p>
                <p className={`${display} mt-2 text-[40px] leading-[0.9] font-extrabold`}>2418 McKinney Ave</p>
                <p className="mt-2 text-[14px] text-[#5C5A55]">Uptown, Dallas · Leave at reception</p>
                <div className="mt-5 grid grid-cols-2 gap-2 text-[13px]">
                  <div className="rounded-[10px] bg-black/5 p-3">
                    <b className="block text-[18px]">3</b>parcels
                  </div>
                  <div className="rounded-[10px] bg-black/5 p-3">
                    <b className="block text-[18px]">4 min</b>away
                  </div>
                </div>
                <div className="mt-5 rounded-[12px] py-4 text-center text-[16px] font-bold text-[#16181B]" style={{ background: ORANGE }}>
                  Mark as delivered
                </div>
                <div className="mt-2.5 rounded-[12px] border border-black/15 py-3.5 text-center text-[14px] font-semibold">Report a problem</div>
                <div className="mt-6 border-t border-black/10 pt-4 text-[13px] text-[#5C5A55]">
                  <p className="font-semibold text-[#16181B]">Next: 2600 Cedar Springs Rd</p>
                  6 min · 1 parcel
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <p className={`${monoCls} mb-4 text-[12px] tracking-[0.08em]`} style={{ color: ORANGE }}>
                02 / THE DRIVER APP
              </p>
              <h2 className={`${display} text-[clamp(44px,5vw,72px)] leading-[0.92] font-extrabold`}>Drivers are not office staff</h2>
              <p className="mt-5 max-w-[500px] text-[17px] leading-[1.65] text-[#B4B2AB]">
                So the driver side is one simple phone screen: the next stop, the address, and a big button to mark it done. No training day needed.
              </p>
              <ul className="mt-8 space-y-4 text-[15.5px]">
                {["Works with gloves on and in bright sun", "Photo proof of delivery in one tap", "Keeps working when the signal drops"].map((t) => (
                  <li key={t} className="flex items-center gap-3.5">
                    <span className="grid size-6 place-items-center rounded-full text-[#16181B]" style={{ background: ORANGE }}>
                      <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="mx-auto max-w-[1320px] px-5 py-24 lg:px-10">
          <p className={`${monoCls} mb-4 text-[12px] tracking-[0.08em]`} style={{ color: ORANGE }}>
            03 / GETTING STARTED
          </p>
          <h2 className={`${display} max-w-[760px] text-[clamp(44px,5vw,72px)] leading-[0.92] font-extrabold`}>Live in a week, not a quarter</h2>
          <ol className="mt-14 grid gap-6 lg:grid-cols-3">
            {[
              ["Connect your fleet", "Drivers install the app, or we read positions from the trackers you already have."],
              ["Import today's routes", "Upload a spreadsheet or connect your order system. Waybill builds the stops."],
              ["Dispatch from one screen", "Your team works from the map and the exception list from day one."],
            ].map(([t, b], i) => (
              <li key={t} className="rounded-[14px] border border-white/10 p-8">
                <span className={`${display} text-[64px] leading-none font-extrabold`} style={{ color: ORANGE }}>
                  {i + 1}
                </span>
                <h3 className="mt-6 text-[20px] font-bold">{t}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#B4B2AB]">{b}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Pricing */}
        <section id="pricing" className="border-t border-white/10 bg-[#1C1F23] py-24">
          <div className="mx-auto max-w-[1320px] px-5 lg:px-10">
            <div className="mb-14 text-center">
              <h2 className={`${display} text-[clamp(44px,5vw,72px)] leading-[0.92] font-extrabold`}>Priced per vehicle</h2>
              <p className="mt-4 text-[17px] text-[#B4B2AB]">No setup fee. Cancel any month.</p>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {[
                { name: "Starter", price: "$19", note: "Up to 25 vehicles", items: ["Live fleet map", "Driver app", "Email alerts"] },
                { name: "Operator", price: "$29", note: "Up to 150 vehicles", items: ["Everything in Starter", "Exception alerts by text", "Customer tracking links", "Daily reports"], hot: true },
                { name: "Network", price: "Custom", note: "150 vehicles and more", items: ["Everything in Operator", "Multiple depots", "API access", "Named account manager"] },
              ].map((p) => (
                <div key={p.name} className={`rounded-[14px] p-8 ${p.hot ? "text-[#16181B]" : "border border-white/10"}`} style={p.hot ? { background: ORANGE } : undefined}>
                  <h3 className={`${display} text-[28px] font-bold`}>{p.name}</h3>
                  <p className="mt-4">
                    <span className={`${display} text-[64px] leading-none font-extrabold`}>{p.price}</span>
                    {p.price !== "Custom" && <span className={p.hot ? "text-[#16181B]/75" : "text-[#9A9890]"}> / vehicle / month</span>}
                  </p>
                  <p className={`mt-2 text-[14px] ${p.hot ? "text-[#16181B]/75" : "text-[#9A9890]"}`}>{p.note}</p>
                  <ul className={`mt-7 space-y-3 border-t pt-6 text-[15px] ${p.hot ? "border-black/15" : "border-white/10"}`}>
                    {p.items.map((i) => (
                      <li key={i}>— {i}</li>
                    ))}
                  </ul>
                  <div className={`mt-8 rounded-[8px] py-3.5 text-center text-[15px] font-bold ${p.hot ? "bg-[#16181B] text-white" : "bg-white/10"}`}>
                    {p.price === "Custom" ? "Talk to sales" : "Start a free trial"}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quote + CTA */}
        <section id="demo" className="mx-auto max-w-[1320px] px-5 py-24 lg:px-10">
          <figure className="mx-auto max-w-[920px] text-center">
            <blockquote className={`${display} text-[clamp(34px,3.6vw,52px)] leading-[1] font-bold`}>
              &ldquo;We used to find out a van was late when the customer called. Now we call them first.&rdquo;
            </blockquote>
            <figcaption className="mt-6 text-[15px] text-[#9A9890]">Operations lead, regional parcel carrier · 64 vehicles</figcaption>
          </figure>
          <div className="mt-20 flex flex-col items-start justify-between gap-8 rounded-[14px] border border-white/10 p-10 lg:flex-row lg:items-center">
            <div>
              <h2 className={`${display} text-[clamp(40px,4vw,60px)] leading-[0.92] font-extrabold`}>See your own routes on the map</h2>
              <p className="mt-3 text-[16px] text-[#B4B2AB]">Send us one day of deliveries and we will show you what Waybill would have flagged.</p>
            </div>
            <a href="#" className="shrink-0 rounded-[8px] px-8 py-4 text-[15px] font-bold text-[#16181B]" style={{ background: ORANGE }}>
              Book a demo
            </a>
          </div>
        </section>
      </main>

      <Stripe />
      <footer className="mx-auto flex max-w-[1320px] flex-col gap-6 px-5 py-10 text-[14px] text-[#9A9890] lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <Logo size={28} />
        <div className="flex flex-wrap gap-8">
          <span>Product</span>
          <span>Pricing</span>
          <span>Security</span>
          <span>Status</span>
          <span>Contact</span>
        </div>
        <span>© 2026 Waybill</span>
      </footer>
    </div>
  );
}
