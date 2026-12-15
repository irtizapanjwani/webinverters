import type { Metadata } from "next";
import localFont from "next/font/local";

/** Ledgerly — concept product site for a small-business cash flow app. */

export const metadata: Metadata = {
  title: "Ledgerly — Cash flow for small businesses, finally easy to read",
  description: "Invoices, expenses and bank feeds in one calm view of where your money is going.",
};

const fraunces = localFont({
  variable: "--font-fraunces",
  src: [
    { path: "../../../fonts/Fraunces-latin.woff2", weight: "400 600", style: "normal" },
    { path: "../../../fonts/Fraunces-latin-italic.woff2", weight: "400 600", style: "italic" },
  ],
  display: "swap",
  adjustFontFallback: "Times New Roman",
});
const serif = "font-[family-name:var(--font-fraunces)]";

const INK = "#17140F";
const PAPER = "#ECE6DA";
const RED = "#D9442A";
const SOFT = "#F7F3EC";

const INVOICES = [
  { who: "Northline Studio", amount: "$4,200", state: "Paid" },
  { who: "Hartwell & Co", amount: "$1,850", state: "Due Dec 14" },
  { who: "Bluefin Retail", amount: "$2,340", state: "Overdue" },
  { who: "Oakridge Labs", amount: "$6,000", state: "Paid" },
  { who: "Maple Dental", amount: "$840", state: "Overdue" },
];

function Badge({ state }: { state: string }) {
  const cls = state === "Paid" ? "bg-[#E2EFE3] text-[#2E6B3A]" : state === "Overdue" ? "bg-[#F8DDD6] text-[#B23A21]" : "bg-[#F6ECD2] text-[#8A6516]";
  return <span className={`rounded-full px-2.5 py-1 text-[12px] font-semibold ${cls}`}>{state}</span>;
}

function CashChart() {
  return (
    <svg viewBox="0 0 520 200" className="h-[200px] w-full" aria-hidden="true">
      <defs>
        <linearGradient id="ledgerly-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={RED} stopOpacity="0.22" />
          <stop offset="1" stopColor={RED} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[40, 90, 140].map((y) => (
        <line key={y} x1="0" x2="520" y1={y} y2={y} stroke="#17140F" strokeOpacity="0.07" />
      ))}
      <path d="M0 150 C60 140 90 130 130 112 S200 88 240 96 S320 92 360 70 S440 52 520 30 V200 H0 Z" fill="url(#ledgerly-fill)" />
      <path d="M0 150 C60 140 90 130 130 112 S200 88 240 96 S320 92 360 70 S440 52 520 30" fill="none" stroke={RED} strokeWidth="3" />
      <path d="M0 160 C80 156 140 150 200 152 S320 144 380 146 S470 138 520 132" fill="none" stroke="#17140F" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="6 6" />
      <circle cx="360" cy="70" r="6" fill={RED} stroke="#fff" strokeWidth="3" />
    </svg>
  );
}

function Dashboard() {
  return (
    <div className="overflow-hidden rounded-[18px] border border-black/10 bg-white shadow-[0_50px_90px_-40px_rgba(23,20,15,0.5)]">
      <div className="flex">
        <aside className="hidden w-[180px] shrink-0 p-5 text-[13.5px] text-[#CFC7B8] md:block" style={{ background: INK }}>
          <span className={`${serif} block text-[22px] text-white`}>
            Ledgerly<em style={{ color: RED }}>.</em>
          </span>
          <ul className="mt-7 space-y-1">
            {["Overview", "Cash flow", "Invoices", "Expenses", "Reports", "Settings"].map((n, i) => (
              <li key={n} className={`rounded-[8px] px-3 py-2 ${i === 0 ? "bg-white/10 text-white" : ""}`}>
                {n}
              </li>
            ))}
          </ul>
        </aside>
        <div className="min-w-0 flex-1 p-6">
          <div className="flex items-center justify-between">
            <b className={`${serif} text-[24px] font-semibold`}>Good morning, Sara</b>
            <span className="rounded-full bg-[#F1ECE3] px-3 py-1.5 text-[12.5px] font-semibold">This month</span>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              ["Cash in", "$48,200", "▲ 12%", "text-[#2E6B3A]"],
              ["Cash out", "$31,750", "▲ 4%", "text-[#B23A21]"],
              ["Net", "$16,450", "▲ 28%", "text-[#2E6B3A]"],
              ["Overdue", "$3,180", "2 invoices", "text-[#B23A21]"],
            ].map(([l, v, d, c]) => (
              <div key={l} className="rounded-[12px] border border-black/[0.08] p-3.5">
                <span className="text-[12px] text-[#6B6255]">{l}</span>
                <b className="mt-1 block text-[21px] tracking-[-0.01em]">{v}</b>
                <span className={`text-[11.5px] font-semibold ${c}`}>{d}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 grid gap-3 lg:grid-cols-[1.4fr_1fr]">
            <div className="rounded-[12px] border border-black/[0.08] p-4">
              <div className="flex justify-between text-[13px]">
                <b>Cash flow</b>
                <span className="text-[#6B6255]">Last 6 months</span>
              </div>
              <CashChart />
            </div>
            <div className="rounded-[12px] border border-black/[0.08] p-4">
              <div className="mb-2 flex justify-between text-[13px]">
                <b>Invoices</b>
                <span style={{ color: RED }}>View all</span>
              </div>
              <ul className="divide-y divide-black/[0.06] text-[13px]">
                {INVOICES.slice(0, 4).map((i) => (
                  <li key={i.who} className="flex items-center justify-between py-2.5">
                    <span>{i.who}</span>
                    <Badge state={i.state} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LedgerlySite() {
  return (
    <div className={`${fraunces.variable} min-h-screen text-[#17140F]`} style={{ background: SOFT }}>
      <div style={{ background: PAPER, backgroundImage: "repeating-linear-gradient(to bottom, transparent 0 39px, rgba(23,20,15,0.06) 39px 40px)" }}>
        <header className="mx-auto flex max-w-[1320px] items-center justify-between px-5 py-6 lg:px-10">
          <span className={`${serif} text-[30px] leading-none font-semibold`}>
            Ledgerly<em style={{ color: RED }}>.</em>
          </span>
          <nav className="hidden gap-9 text-[15px] font-medium text-[#4A4337] lg:flex">
            <a href="#features">Features</a>
            <a href="#digest">Weekly digest</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">Questions</a>
          </nav>
          <div className="flex items-center gap-5 text-[14.5px] font-semibold">
            <span className="hidden sm:inline">Log in</span>
            <a href="#pricing" className="rounded-full px-6 py-3 text-white" style={{ background: INK }}>
              Start free
            </a>
          </div>
        </header>

        <section className="mx-auto max-w-[1320px] px-5 pt-12 pb-0 lg:px-10">
          <div className="mx-auto max-w-[900px] text-center">
            <p className="mb-6 inline-block rounded-full border border-black/15 bg-white/60 px-4 py-2 text-[13px] font-semibold">For owners who run the business from a spreadsheet</p>
            <h1 className={`${serif} text-[clamp(50px,6.2vw,92px)] leading-[0.98] tracking-[-0.03em]`}>
              Know where your money went, <em style={{ color: RED }}>in plain English</em>
            </h1>
            <p className="mx-auto mt-6 max-w-[600px] text-[18.5px] leading-[1.6] text-[#4A4337]">
              Ledgerly brings your invoices, expenses and bank feeds into one calm view, and tells you what needs your attention this week.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a href="#pricing" className="rounded-full px-8 py-4 text-[15.5px] font-semibold text-white" style={{ background: RED }}>
                Try it free for 30 days
              </a>
              <a href="#features" className="rounded-full border border-black/20 bg-white/50 px-8 py-4 text-[15.5px] font-semibold">
                See how it works
              </a>
            </div>
          </div>
          <div className="relative mx-auto mt-14 max-w-[1120px] translate-y-16">
            <Dashboard />
            <div className="absolute -top-8 -right-4 hidden w-[230px] rounded-[16px] p-4 text-white shadow-[0_30px_50px_-20px_rgba(23,20,15,0.6)] lg:block" style={{ background: INK }}>
              <span className="text-[12px] text-white/60">Weekly digest · Monday</span>
              <b className={`${serif} mt-1 block text-[32px] leading-none`}>+$4,120</b>
              <span className="text-[12.5px] text-white/70">net cash this week</span>
            </div>
          </div>
        </section>
      </div>

      <main className="pt-28">
        {/* Sources */}
        <section className="mx-auto max-w-[1320px] px-5 lg:px-10">
          <div className="flex flex-col items-center justify-between gap-5 border-y border-black/10 py-8 text-[15px] lg:flex-row">
            <span className="text-[#6B6255]">Brings everything into one timeline</span>
            <div className={`${serif} flex flex-wrap justify-center gap-x-10 gap-y-2 text-[22px] text-[#4A4337]`}>
              <span>Bank feeds</span>
              <span>Card payments</span>
              <span>Invoices</span>
              <span>Receipts</span>
              <span>Spreadsheets</span>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-[1320px] px-5 py-24 lg:px-10">
          <h2 className={`${serif} max-w-[760px] text-[clamp(40px,4.4vw,64px)] leading-[1.02] tracking-[-0.025em]`}>
            Answers, not <em style={{ color: RED }}>accounting terms</em>
          </h2>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Cash flow view", "Money in and money out over time, with one sentence on what changed."],
              ["Invoice tracking", "See what is paid, due and overdue, and send a polite reminder in one click."],
              ["Spending categories", "Expenses are grouped for you, so you can see where the month went."],
              ["Weekly digest", "A short email every Monday with the three things worth knowing."],
            ].map(([t, b], i) => (
              <div key={t} className="rounded-[18px] border border-black/10 bg-white p-7">
                <span className={`${serif} text-[44px] leading-none`} style={{ color: RED }}>
                  0{i + 1}
                </span>
                <h3 className="mt-6 text-[19px] font-bold">{t}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#4A4337]">{b}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Invoices */}
        <section className="text-white" style={{ background: INK }}>
          <div className="mx-auto grid max-w-[1320px] items-center gap-14 px-5 py-24 lg:grid-cols-2 lg:px-10">
            <div>
              <p className="mb-4 text-[13px] font-semibold tracking-[0.16em] uppercase" style={{ color: "#FF8A6E" }}>
                Needs attention
              </p>
              <h2 className={`${serif} text-[clamp(40px,4.4vw,64px)] leading-[1.02] tracking-[-0.025em]`}>
                Chase what&apos;s owed <em style={{ color: "#FF8A6E" }}>without the awkward email</em>
              </h2>
              <p className="mt-6 max-w-[480px] text-[17.5px] leading-[1.65] text-white/70">
                Overdue invoices rise to the top. Ledgerly drafts a friendly reminder, and you decide when it goes.
              </p>
            </div>
            <div className="rounded-[20px] bg-white p-6 text-[#17140F]">
              <div className="mb-3 flex items-center justify-between">
                <b className="text-[17px]">Invoices</b>
                <span className="text-[13px] text-[#6B6255]">5 this month</span>
              </div>
              <ul className="divide-y divide-black/[0.07]">
                {INVOICES.map((i) => (
                  <li key={i.who} className="flex items-center justify-between py-3.5 text-[15px]">
                    <span className="font-medium">{i.who}</span>
                    <span className="flex items-center gap-4">
                      <span className="text-[#4A4337]">{i.amount}</span>
                      <Badge state={i.state} />
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center justify-between rounded-[14px] bg-[#F8DDD6] p-4">
                <span className="text-[14px]">
                  <b className="block">2 overdue invoices</b>
                  Send a friendly reminder in one click
                </span>
                <span className="rounded-full px-4 py-2 text-[13px] font-semibold text-white" style={{ background: RED }}>
                  Review
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Digest */}
        <section id="digest" className="mx-auto grid max-w-[1320px] items-center gap-14 px-5 py-24 lg:grid-cols-[1fr_1fr] lg:px-10">
          <div className="order-2 rounded-[20px] border border-black/10 bg-white p-8 shadow-[0_30px_60px_-40px_rgba(23,20,15,0.45)] lg:order-1">
            <div className="flex justify-between border-b border-black/10 pb-4 text-[13.5px] text-[#6B6255]">
              <span>From: Ledgerly</span>
              <span>Monday, 8:00 AM</span>
            </div>
            <p className={`${serif} mt-6 text-[30px] leading-[1.1]`}>Your week in three lines</p>
            <ol className="mt-6 space-y-4 text-[16px] leading-[1.55]">
              <li>
                <b>You kept $4,120 more than you spent.</b> Most of it came from the Northline invoice.
              </li>
              <li>
                <b>Software costs are up 18%.</b> Two new subscriptions started this month.
              </li>
              <li>
                <b>Bluefin Retail is 12 days late.</b> A reminder is drafted and waiting for you.
              </li>
            </ol>
            <span className="mt-7 inline-block rounded-full px-5 py-2.5 text-[14px] font-semibold text-white" style={{ background: INK }}>
              Open my dashboard
            </span>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className={`${serif} text-[clamp(40px,4.4vw,64px)] leading-[1.02] tracking-[-0.025em]`}>
              Monday morning, <em style={{ color: RED }}>sorted</em>
            </h2>
            <p className="mt-6 max-w-[480px] text-[17.5px] leading-[1.65] text-[#4A4337]">
              No logging in to find out how the week went. One short email tells you what happened and what needs a decision.
            </p>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" style={{ background: PAPER }} className="py-24">
          <div className="mx-auto max-w-[1320px] px-5 lg:px-10">
            <div className="mb-12 text-center">
              <h2 className={`${serif} text-[clamp(40px,4.4vw,64px)] leading-[1.02] tracking-[-0.025em]`}>Simple pricing</h2>
              <p className="mt-3 text-[17px] text-[#4A4337]">30 days free. No card needed to start.</p>
            </div>
            <div className="mx-auto grid max-w-[1000px] gap-6 lg:grid-cols-2">
              {[
                { name: "Solo", price: "$12", items: ["One business", "Bank feeds and invoices", "Weekly digest"] },
                { name: "Team", price: "$29", items: ["Up to three businesses", "Invite your bookkeeper", "Reminders for overdue invoices", "Export for your accountant"], hot: true },
              ].map((p) => (
                <div key={p.name} className={`rounded-[22px] p-9 ${p.hot ? "text-white" : "bg-white"}`} style={p.hot ? { background: INK } : undefined}>
                  <h3 className="text-[20px] font-bold">{p.name}</h3>
                  <p className="mt-5">
                    <span className={`${serif} text-[64px] leading-none`}>{p.price}</span>{" "}
                    <span className={p.hot ? "text-white/60" : "text-[#6B6255]"}>per month</span>
                  </p>
                  <ul className={`mt-7 space-y-3 border-t pt-6 text-[15.5px] ${p.hot ? "border-white/15" : "border-black/10"}`}>
                    {p.items.map((i) => (
                      <li key={i}>✓ {i}</li>
                    ))}
                  </ul>
                  <div className="mt-8 rounded-full py-4 text-center text-[15px] font-semibold text-white" style={{ background: p.hot ? RED : INK }}>
                    Start free
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-[900px] px-5 py-24 lg:px-10">
          <h2 className={`${serif} mb-10 text-center text-[clamp(40px,4.4vw,64px)] leading-[1.02] tracking-[-0.025em]`}>Questions</h2>
          {[
            ["Do I need to know accounting?", "No. Every number comes with a sentence that says what it means for your business."],
            ["Does it replace my accountant?", "No. It keeps you informed between visits, and exports a tidy file for them at year end."],
            ["Is my data safe?", "Bank connections are read-only, and nobody at Ledgerly can move your money."],
          ].map(([q, a]) => (
            <div key={q} className="border-b border-black/10 py-6">
              <b className="text-[19px]">{q}</b>
              <p className="mt-2 text-[16px] leading-[1.6] text-[#4A4337]">{a}</p>
            </div>
          ))}
        </section>
      </main>

      <footer className="text-white/70" style={{ background: INK }}>
        <div className="mx-auto flex max-w-[1320px] flex-col gap-6 px-5 py-12 text-[14px] lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <span className={`${serif} text-[28px] font-semibold text-white`}>
            Ledgerly<em style={{ color: RED }}>.</em>
          </span>
          <div className="flex flex-wrap gap-8">
            <span>Features</span>
            <span>Pricing</span>
            <span>Security</span>
            <span>Contact</span>
          </div>
          <span>© 2026 Ledgerly</span>
        </div>
      </footer>
    </div>
  );
}
