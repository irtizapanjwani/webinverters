"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { PRIMARY_SURFACE, TRANSITION } from "./Button";
import { sendLead } from "../lib/sendLead";

/* ---------- When it shows ----------
   FIRST_DELAY_MS after the visitor lands, then again REPEAT_DELAY_MS after each
   time they close it (a visitor who switches tabs and comes back will usually
   find it waiting). At most MAX_PER_SESSION times per visit, never on the
   Contact page, and never again once they have sent the form. */
const FIRST_DELAY_MS = 12_000;
const REPEAT_DELAY_MS = 60_000;
const MAX_PER_SESSION = 3;
const COUNT_KEY = "wi-lead-popup-count";
const DONE_KEY = "wi-lead-popup-submitted";

/** Budget stops, from the cheapest package ($99) up to $50,000+. The small
 *  end follows the package prices so each one can be picked exactly; a plain
 *  even step would make $99–$1,000 a sliver of the track. */
const BUDGET_STEPS = [
  99, 199, 349, 599, 799, 999, 1499, 1999, 2500, 3000, 4000, 5000, 7500,
  10000, 15000, 20000, 25000, 30000, 40000, 50000,
];
const BUDGET_MIN = BUDGET_STEPS[0];
const BUDGET_MAX = BUDGET_STEPS[BUDGET_STEPS.length - 1];

const EASE = [0.22, 1, 0.36, 1] as const;

/** Laptop and phone picture in the blue panel. Already sized and compressed
 *  (800px webp), so it is served as is rather than through the image
 *  optimizer, and fetched ahead of time so it is ready when the popup opens. */
const DEVICES_SRC = "/lead-popup/devices.webp";
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([type="hidden"]), textarea, [tabindex]:not([tabindex="-1"])';

type Errors = Partial<Record<"name" | "email" | "phone" | "consent", string>>;

function store(kind: "session" | "local") {
  try {
    return kind === "session" ? window.sessionStorage : window.localStorage;
  } catch {
    return null;
  }
}

/** Opens the popup from anywhere, e.g. a "Get a free quote" button. */
const OPEN_EVENT = "wi:open-lead-popup";
export function openLeadPopup() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

const money = (n: number) => `$${n.toLocaleString("en-US")}`;

export default function LeadPopup() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const id = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [v, setV] = useState({ name: "", email: "", phone: "", budget: BUDGET_MIN, message: "", consent: false });

  /* Schedule the popup: first show, then again after each close. */
  const [closedAt, setClosedAt] = useState(0);
  useEffect(() => {
    if (open || pathname?.startsWith("/contact") || pathname?.startsWith("/lp") || pathname?.toLowerCase().startsWith("/web-design-and-development")) return;
    if (store("local")?.getItem(DONE_KEY)) return;
    const count = Number(store("session")?.getItem(COUNT_KEY) || 0);
    if (count >= MAX_PER_SESSION) return;

    const delay = closedAt ? REPEAT_DELAY_MS : count === 0 ? FIRST_DELAY_MS : REPEAT_DELAY_MS;
    let t = 0;
    const tryOpen = () => {
      // Never stack on top of another open dialog (e.g. the pricing popup);
      // try again a little later instead.
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) {
        t = window.setTimeout(tryOpen, 10_000);
        return;
      }
      store("session")?.setItem(COUNT_KEY, String(count + 1));
      setSent(false);
      setOpen(true);
    };
    t = window.setTimeout(tryOpen, delay);
    return () => window.clearTimeout(t);
  }, [pathname, open, closedAt]);

  const close = useCallback(() => {
    setOpen(false);
    setClosedAt(Date.now());
  }, []);

  /* Fetch and decode the device picture while the visitor reads the page, so
     it shows at once when the popup opens. The panel that holds it only
     appears from the md breakpoint, so phones skip the download. */
  useEffect(() => {
    if (!window.matchMedia("(min-width: 768px)").matches) return;
    let done = false;
    const load = () => {
      if (done) return;
      done = true;
      const img = new window.Image();
      img.src = DEVICES_SRC;
      img.decode?.().catch(() => {});
    };
    const hasIdle = "requestIdleCallback" in window;
    const idle = hasIdle ? window.requestIdleCallback(load, { timeout: 4000 }) : window.setTimeout(load, 2000);
    window.addEventListener(OPEN_EVENT, load);
    return () => {
      if (hasIdle) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      window.removeEventListener(OPEN_EVENT, load);
    };
  }, []);

  /* Opened on demand by openLeadPopup() — the landing page's quote buttons.
     This works on every page, including where the timed popup is off. */
  useEffect(() => {
    const onOpen = () => {
      setSent(false);
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  /* Modal behaviour: scroll lock, focus in, Escape, focus trap, focus back. */
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => panel?.querySelector<HTMLElement>("input")?.focus(), 50);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab" || !panel) return;
      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      opener?.focus?.();
    };
  }, [open, close]);

  const set = <K extends keyof typeof v>(k: K, val: (typeof v)[K]) => {
    setV((s) => ({ ...s, [k]: val }));
    if (k in errors) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next: Errors = {};
    if (!v.name.trim()) next.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) next.email = "Enter a valid email.";
    if (v.phone.trim() && v.phone.replace(/\D/g, "").length < 7) next.phone = "Enter a valid number.";
    if (!v.consent) next.consent = "Please tick the box so we can contact you.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setSending(true);
    setSendError(null);
    const res = await sendLead({
      form: "Website popup",
      name: v.name.trim(),
      email: v.email.trim(),
      phone: v.phone.trim(),
      projectBudget: `${money(v.budget)}${v.budget >= BUDGET_MAX ? "+" : ""}`,
      message: v.message.trim(),
      page: typeof window !== "undefined" ? window.location.pathname : "",
      website: trap,
    });
    setSending(false);
    if (res.ok) {
      setSent(true);
      store("local")?.setItem(DONE_KEY, "1");
    }
    else setSendError(res.error);
  }

  const budgetIndex = Math.max(0, BUDGET_STEPS.indexOf(v.budget));
  const pct = (budgetIndex / (BUDGET_STEPS.length - 1)) * 100;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.3 }}
        >
          <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={close} aria-hidden="true" />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${id}-title`}
            className="relative grid max-h-[calc(100dvh-2rem)] w-full max-w-[920px] overflow-y-auto rounded-[28px] border border-border bg-white text-ink shadow-[0_40px_100px_-30px_rgba(11,17,32,0.45)] md:grid-cols-[1fr_1.05fr] md:overflow-hidden"
            initial={reduce ? false : { opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute top-4 right-4 z-20 grid size-10 cursor-pointer place-items-center rounded-xl border border-border bg-bg-alt text-ink-dim transition-colors hover:bg-surface-2 hover:text-ink"
            >
              <svg viewBox="0 0 16 16" className="size-4" fill="none" aria-hidden="true">
                <path d="M3.5 3.5l9 9m0-9l-9 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>

            {/* ---- Left: brand panel ---- */}
            <div
              data-surface="dark"
              className="relative hidden overflow-hidden p-10 text-white md:flex md:flex-col"
              style={{
                background:
                  "repeating-linear-gradient(90deg, rgba(255,255,255,0.06) 0 1px, transparent 1px 46px), linear-gradient(160deg, #4a78f5 0%, #1b5af0 55%, #1446c4 100%)",
              }}
            >
              <div aria-hidden="true" className="absolute -bottom-24 -left-16 size-[360px] rounded-full bg-white opacity-20 blur-[90px]" />
              <h2
                id={`${id}-title`}
                className="relative font-display text-[clamp(32px,3.6vw,44px)] leading-[1.02] font-extrabold tracking-[-0.03em]"
              >
                <span className="bg-gradient-to-b from-white/60 to-white bg-clip-text text-transparent">Shape your idea</span>{" "}
                <span className="text-white">with us</span>
              </h2>
              <p className="relative mt-5 max-w-[320px] text-[17px] leading-[1.55] text-white/90">
                We&apos;ll reach out shortly to arrange a conversation about your goals and how we can support them.
              </p>
              {/* Laptop and phone showing the Web Inventers site itself */}
              <motion.div
                className="relative mt-auto -mr-5 pt-8"
                animate={reduce ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              >
                <Image
                  src={DEVICES_SRC}
                  alt="The Web Inventers website on a laptop and a phone"
                  width={800}
                  height={549}
                  unoptimized
                  className="h-auto w-full"
                />
              </motion.div>
            </div>

            {/* ---- Right: form ---- */}
            <div className="relative px-6 pt-14 pb-7 sm:px-9 md:pt-12">
              {/* Mobile heading (the brand panel is hidden on small screens) */}
              <p className="mb-6 font-display text-[24px] leading-[1.1] font-extrabold tracking-[-0.02em] md:hidden">
                Shape your idea with us
              </p>

              {sent ? (
                <div className="flex min-h-[420px] flex-col items-start justify-center gap-4">
                  <span className="grid size-14 place-items-center rounded-full bg-accent/10 text-2xl text-accent">✓</span>
                  <h3 className="font-display text-[24px] font-extrabold">Thank you!</h3>
                  <p className="max-w-[360px] text-[15.5px] leading-[1.6] text-ink-dim">
                    We&apos;ve received your message and will get back to you within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={close}
                    className="mt-2 cursor-pointer rounded-full border border-border-strong px-6 py-2.5 text-sm font-bold transition-colors hover:bg-bg-alt"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="flex flex-col gap-6">
                  <Field label="Full Name" error={errors.name}>
                    <input
                      autoComplete="name"
                      value={v.name}
                      onChange={(e) => set("name", e.target.value)}
                      aria-invalid={!!errors.name}
                      className={inputCls}
                      placeholder="Full Name"
                    />
                  </Field>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <Field label="Email" error={errors.email}>
                      <input
                        type="email"
                        autoComplete="email"
                        value={v.email}
                        onChange={(e) => set("email", e.target.value)}
                        aria-invalid={!!errors.email}
                        className={inputCls}
                        placeholder="Email"
                      />
                    </Field>
                    <Field label="Number" error={errors.phone}>
                      <input
                        type="tel"
                        autoComplete="tel"
                        value={v.phone}
                        onChange={(e) => set("phone", e.target.value)}
                        aria-invalid={!!errors.phone}
                        className={inputCls}
                        placeholder="Number"
                      />
                    </Field>
                  </div>

                  <div>
                    <div className="mb-4 flex items-start justify-between gap-4">
                      <div>
                        <label htmlFor={`${id}-budget`} className="block text-[15px] font-semibold">
                          Project Budget
                        </label>
                        <span className="text-[13px] text-ink-faint">Starting from $99 and goes to $50,000</span>
                      </div>
                      <output htmlFor={`${id}-budget`} className="font-display text-[19px] font-bold text-accent">
                        {money(v.budget)}
                        {v.budget >= BUDGET_MAX ? "+" : ""}
                      </output>
                    </div>
                    <input
                      id={`${id}-budget`}
                      type="range"
                      min={0}
                      max={BUDGET_STEPS.length - 1}
                      step={1}
                      value={budgetIndex}
                      aria-valuetext={`${money(v.budget)}${v.budget >= BUDGET_MAX ? "+" : ""}`}
                      onChange={(e) => set("budget", BUDGET_STEPS[Number(e.target.value)])}
                      className="h-1.5 w-full cursor-pointer appearance-none rounded-full [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-[4px] [&::-moz-range-thumb]:border-accent [&::-moz-range-thumb]:bg-white [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-[4px] [&::-webkit-slider-thumb]:border-accent [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-[0_0_0_6px_rgba(27,90,240,0.25)]"
                      style={{
                        background: `linear-gradient(90deg, var(--color-accent-lift) 0%, var(--color-accent) ${pct}%, #e3e8f2 ${pct}%)`,
                      }}
                    />
                    <div className="mt-3 flex justify-between text-[14px] text-ink-faint">
                      <span>{money(BUDGET_MIN)}</span>
                      <span>{money(BUDGET_MAX)}+</span>
                    </div>
                  </div>

                  <Field label="Message">
                    <textarea
                      rows={3}
                      value={v.message}
                      onChange={(e) => set("message", e.target.value)}
                      className={`${inputCls} resize-none`}
                      placeholder="Message"
                    />
                  </Field>

                  <div>
                    <label className="flex cursor-pointer items-start gap-3 text-[12.5px] leading-[1.55] text-ink-dim">
                      <input
                        type="checkbox"
                        checked={v.consent}
                        onChange={(e) => set("consent", e.target.checked)}
                        aria-invalid={!!errors.consent}
                        className="mt-0.5 size-[18px] shrink-0 cursor-pointer rounded accent-[var(--color-accent)]"
                      />
                      <span>
                        By submitting this form, you agree to be contacted by Web Inventers by email, phone or text
                        about your enquiry. Consent is not a condition of purchase. Message and data rates may apply.
                        See our{" "}
                        <a href="/privacy-policy/" className="font-semibold text-ink underline underline-offset-2">
                          Privacy Policy
                        </a>
                        .
                      </span>
                    </label>
                    {errors.consent && <p className="mt-2 text-[13px] text-[#dc2626]">{errors.consent}</p>}
                  </div>

                  {/* Hidden from people; bots that fill it are ignored. */}
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={trap}
                    onChange={(e) => setTrap(e.target.value)}
                    className="hidden"
                    aria-hidden="true"
                  />
                  {sendError && (
                    <p role="alert" className="-mb-2 text-[13.5px] text-[#dc2626]">
                      {sendError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={sending}
                    className={`group flex h-14 w-full cursor-pointer items-center justify-center gap-3 rounded-full text-[16px] font-bold disabled:cursor-wait disabled:opacity-70 ${PRIMARY_SURFACE} ${TRANSITION}`}
                  >
                    {sending ? "Sending…" : "Get In Touch"}
                    <span className="grid size-6 place-items-center rounded-full border-2 border-white transition-transform duration-300 group-hover:translate-x-1">
                      <svg viewBox="0 0 16 16" className="size-3" fill="none" aria-hidden="true">
                        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const inputCls =
  "peer w-full bg-transparent pb-3 text-[16px] text-ink placeholder:text-ink-faint focus:outline-none focus-visible:outline-none";

/** Underlined field whose brand-blue line grows from the left on focus. */
function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="group relative block">
        <span className="sr-only">{label}</span>
        {children}
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-black/15" />
        <span
          aria-hidden="true"
          className={`absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r transition-transform duration-500 ease-[cubic-bezier(.2,.7,.3,1)] group-focus-within:scale-x-100 ${
            error ? "scale-x-100 from-[#dc2626] to-[#dc2626]" : "scale-x-[0.3] from-accent-lift to-accent"
          }`}
        />
      </label>
      {error && <p className="mt-2 text-[13px] text-[#dc2626]">{error}</p>}
    </div>
  );
}

/** The Web Inventers "W" mark, extruded into 3D with stacked layers and a
 *  gentle float — the brand version of the reference's green 3D logo. */
export function BrandMark3D({ reduce, className = "relative mt-auto w-[78%] max-w-[300px] pt-10", dot = "#0b1120" }: { reduce: boolean; className?: string; dot?: string }) {
  const stroke = "M0 3 L52 8 L77 55 L45 90 Z";
  const depth = 9;
  return (
    <motion.div
      className={className}
      animate={reduce ? undefined : { y: [0, -10, 0], rotate: [-2, 1, -2] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg viewBox="-6 -10 190 120" className="w-full drop-shadow-[0_30px_40px_rgba(8,30,100,0.45)]" aria-hidden="true">
        <defs>
          <linearGradient id="wi3d-face" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.5" stopColor="#e6edff" />
            <stop offset="1" stopColor="#bcd0ff" />
          </linearGradient>
        </defs>
        {Array.from({ length: depth }).map((_, i) => {
          const o = (depth - i) * 0.9;
          return (
            <g key={i} transform={`translate(${o} ${o})`} fill={i < 2 ? "#0a2a80" : "#1240b8"}>
              <path d={stroke} strokeLinejoin="round" stroke={i < 2 ? "#0a2a80" : "#1240b8"} strokeWidth="9" />
              <path d={stroke} transform="translate(66 0)" strokeLinejoin="round" stroke={i < 2 ? "#0a2a80" : "#1240b8"} strokeWidth="9" />
              <circle cx="164" cy="8" r="9" />
            </g>
          );
        })}
        <g fill="url(#wi3d-face)" stroke="url(#wi3d-face)" strokeWidth="9" strokeLinejoin="round">
          <path d={stroke} />
          <path d={stroke} transform="translate(66 0)" />
        </g>
        <circle cx="164" cy="8" r="9" fill={dot} />
        <path d="M4 6 L48 10" stroke="white" strokeOpacity=".9" strokeWidth="2" strokeLinecap="round" />
        <path d="M70 6 L114 10" stroke="white" strokeOpacity=".9" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </motion.div>
  );
}
