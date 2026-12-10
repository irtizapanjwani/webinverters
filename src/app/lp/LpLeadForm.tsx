"use client";

import { useId, useState } from "react";
import { sendLead } from "../lib/sendLead";

export const LP_SERVICES = [
  "Business Website",
  "E-commerce Store",
  "Website Redesign",
  "Web App / Portal",
  "Landing Page",
  "Not sure yet",
] as const;

type Values = { name: string; email: string; phone: string; service: string; message: string };
const EMPTY: Values = { name: "", email: "", phone: "", service: "", message: "" };

const input =
  "w-full rounded-[10px] border border-border-strong bg-white px-3.5 py-2.5 text-[14px] text-ink placeholder:text-ink-faint/80 outline-none transition-[border-color,box-shadow] focus:border-accent focus:shadow-[0_0_0_4px_rgba(27,90,240,0.12)]";

/** Shared state, validation and sending for the landing page's forms. */
function useLeadForm(placement: string) {
  const [v, setV] = useState<Values>(EMPTY);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [sendError, setSendError] = useState("");

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setV((p) => ({ ...p, [k]: e.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (!v.name.trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) next.email = "Please enter a valid email.";
    if (v.phone.replace(/\D/g, "").length < 7) next.phone = "Please enter a phone number we can call.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    const res = await sendLead({
      form: "Ad landing page – Website design",
      placement,
      name: v.name.trim(),
      email: v.email.trim(),
      phone: v.phone.trim(),
      service: v.service || "Not specified",
      message: v.message.trim(),
      page: typeof window !== "undefined" ? window.location.pathname : "",
      website: trap,
    });
    if (res.ok) {
      setStatus("sent");
      setV(EMPTY);
    } else {
      setStatus("error");
      setSendError(res.error);
    }
  }

  return { v, set, trap, setTrap, errors, status, sendError, onSubmit };
}

/**
 * The landing page's lead form — "Get FREE Consultancy". Used in the hero and
 * again at the bottom of the page. Sends to /api/contact like every other form
 * on the site, tagged with the form's place on the page and any ad parameters.
 */
export default function LpLeadForm({
  placement,
  title = "Get a FREE Consultation",
  subtitle = "Submit your details & our specialist will call you back.",
}: {
  /** Which form on the page, shown in the email ("Hero", "Bottom"). */
  placement: string;
  title?: string;
  subtitle?: string;
}) {
  const id = useId();
  const { v, set, trap, setTrap, errors, status, sendError, onSubmit } = useLeadForm(placement);

  if (status === "sent") {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center rounded-[22px] bg-white p-8 text-center">
        <span className="mb-5 grid size-16 place-items-center rounded-full bg-accent/10 text-accent">
          <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <h3 className="mb-2 font-display text-[22px] font-bold text-ink">Thank you!</h3>
        <p className="max-w-[300px] text-[15px] leading-[1.6] text-ink-dim">
          We&apos;ve got your details. A Web Inventers specialist will contact you shortly.
        </p>
      </div>
    );
  }

  const err = (k: keyof Values) =>
    errors[k] ? (
      <p id={`${id}-${k}-err`} className="mt-1.5 text-[12.5px] font-medium text-red-600">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="rounded-[20px] bg-white p-5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] ring-1 ring-black/5 sm:p-6"
    >
      <div className="mb-4 border-b border-border pb-4">
        <p className="mb-2 font-mono text-[11px] font-medium tracking-[0.08em] text-accent uppercase">// Free consultation</p>
        <h3 className="font-display text-[clamp(18px,1.45vw,20px)] leading-[1.15] font-extrabold tracking-[-0.01em] text-ink uppercase">{title}</h3>
        <p className="mt-1.5 text-[13px] text-ink-dim">{subtitle}</p>
      </div>

      {/* Honeypot — hidden from people, filled in by bots. */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={trap}
        onChange={(e) => setTrap(e.target.value)}
        className="absolute -left-[9999px] size-px opacity-0"
        aria-hidden="true"
      />

      <div className="flex flex-col gap-2.5">
        <div>
          <label htmlFor={`${id}-name`} className="sr-only">Full name</label>
          <input id={`${id}-name`} className={input} placeholder="Full Name *" autoComplete="name" value={v.name} onChange={set("name")} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${id}-name-err` : undefined} />
          {err("name")}
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-email`} className="sr-only">Email address</label>
            <input id={`${id}-email`} type="email" className={input} placeholder="Email Address *" autoComplete="email" value={v.email} onChange={set("email")} aria-invalid={!!errors.email} aria-describedby={errors.email ? `${id}-email-err` : undefined} />
            {err("email")}
          </div>
          <div>
            <label htmlFor={`${id}-phone`} className="sr-only">Phone number</label>
            <input id={`${id}-phone`} type="tel" className={input} placeholder="Phone Number *" autoComplete="tel" value={v.phone} onChange={set("phone")} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${id}-phone-err` : undefined} />
            {err("phone")}
          </div>
        </div>
        <div>
          <label htmlFor={`${id}-service`} className="sr-only">What do you need?</label>
          <select id={`${id}-service`} className={`${input} cursor-pointer ${v.service ? "" : "text-ink-faint/80"}`} value={v.service} onChange={set("service")}>
            <option value="">What do you need?</option>
            {LP_SERVICES.map((s) => (
              <option key={s} value={s} className="text-ink">{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-msg`} className="sr-only">About your project</label>
          <textarea id={`${id}-msg`} rows={2} className={`${input} resize-none`} placeholder="Tell us briefly about your project" value={v.message} onChange={set("message")} />
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-4 w-full cursor-pointer rounded-[12px] bg-accent py-3.5 font-mono text-[13px] font-semibold tracking-[0.06em] text-white uppercase transition-[background-color,box-shadow] duration-300 hover:bg-accent-lift hover:shadow-[0_0_0_4px_rgba(25,92,241,0.2)] disabled:cursor-wait disabled:opacity-70"
      >
        {status === "sending" ? "Sending…" : "Get my free quote"}
      </button>

      {status === "error" && (
        <p role="alert" className="mt-3 text-center text-[13px] font-medium text-red-600">{sendError}</p>
      )}

      <p className="mt-3 text-center text-[11px] leading-[1.5] text-ink-faint">
        By submitting, you agree to be contacted by Web Inventers about your project. We never share your details.
      </p>
    </form>
  );
}

const darkInput =
  "w-full rounded-[10px] border border-white/15 bg-white/[0.03] px-4 py-3.5 text-[15px] text-white placeholder:text-white/45 outline-none transition-[border-color,box-shadow,background-color] focus:border-accent-lift focus:bg-white/[0.05] focus:shadow-[0_0_0_4px_rgba(25,92,241,0.25)]";

/**
 * "Get Free Consultancy" — the wide form at the bottom of the landing page:
 * name, email and phone in one row, the project description below, and a
 * centred submit. Dark, to the brand guide: Deep Void canvas, hairline
 * fields, Geist Mono labels, square Agency Blue button.
 */
export function LpConsultForm({ placement }: { placement: string }) {
  const id = useId();
  const { v, set, trap, setTrap, errors, status, sendError, onSubmit } = useLeadForm(placement);

  if (status === "sent") {
    return (
      <div role="status" className="mx-auto max-w-[560px] border border-white/15 px-8 py-12 text-center">
        <p className="mb-3 font-mono text-[12px] tracking-[0.08em] text-[#10B981] uppercase">// Request received</p>
        <h3 className="font-display text-[24px] font-extrabold text-white uppercase">Thank you</h3>
        <p className="mt-3 text-[15.5px] leading-[1.6] text-white/70">A Web Inventers specialist will contact you shortly.</p>
      </div>
    );
  }

  const field = (k: "name" | "email" | "phone", label: string, type: string, auto: string) => (
    <div>
      <label htmlFor={`${id}-${k}`} className="mb-2 block font-mono text-[11.5px] tracking-[0.08em] text-white/55 uppercase">
        {label} <span className="text-accent-lift">*</span>
      </label>
      <input
        id={`${id}-${k}`}
        type={type}
        autoComplete={auto}
        value={v[k]}
        onChange={set(k)}
        className={darkInput}
        aria-invalid={!!errors[k]}
        aria-describedby={errors[k] ? `${id}-${k}-err` : undefined}
      />
      {errors[k] && (
        <p id={`${id}-${k}-err`} className="mt-1.5 text-[12.5px] font-medium text-[#ff8a8a]">{errors[k]}</p>
      )}
    </div>
  );

  return (
    <form noValidate onSubmit={onSubmit} className="mx-auto w-full max-w-[1040px]">
      <input type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} className="absolute -left-[9999px] size-px opacity-0" aria-hidden="true" />

      <div className="grid gap-4 md:grid-cols-3">
        {field("name", "Name", "text", "name")}
        {field("email", "Email address", "email", "email")}
        {field("phone", "Phone number", "tel", "tel")}
      </div>

      <div className="mt-4">
        <label htmlFor={`${id}-msg`} className="mb-2 block font-mono text-[11.5px] tracking-[0.08em] text-white/55 uppercase">
          Project brief
        </label>
        <textarea
          id={`${id}-msg`}
          rows={5}
          value={v.message}
          onChange={set("message")}
          placeholder="To help us understand your needs, give us a brief description of your project."
          className={`${darkInput} resize-y`}
        />
      </div>

      <div className="mt-8 flex flex-col items-center gap-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full max-w-[340px] cursor-pointer rounded-[12px] bg-accent py-4 font-mono text-[14px] font-semibold tracking-[0.12em] text-white uppercase transition-[background-color,box-shadow] duration-300 hover:bg-accent-lift hover:shadow-[0_0_0_4px_rgba(25,92,241,0.3)] disabled:cursor-wait disabled:opacity-70"
        >
          {status === "sending" ? "Sending…" : "Submit"}
        </button>
        {status === "error" && <p role="alert" className="text-[13px] font-medium text-[#ff8a8a]">{sendError}</p>}
        <p className="text-center text-[12.5px] text-white/45">
          By submitting, you agree to be contacted by Web Inventers about your project. We never share your details.
        </p>
      </div>
    </form>
  );
}
