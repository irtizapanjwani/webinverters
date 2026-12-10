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
  subtitle = "Leave your details and we'll call you back about your project.",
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
        <h3 className="font-display text-[clamp(19px,1.5vw,22px)] leading-[1.2] font-bold tracking-[-0.01em] text-ink">{title}</h3>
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
        className="mt-4 w-full cursor-pointer rounded-[12px] bg-accent py-3.5 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-accent-lift disabled:cursor-wait disabled:opacity-70"
      >
        {status === "sending" ? "Sending…" : "Get My Free Quote"}
      </button>

      {status === "error" && (
        <p role="alert" className="mt-3 text-center text-[13px] font-medium text-red-600">{sendError}</p>
      )}

      <p className="mt-3 text-center text-[11px] leading-[1.5] text-ink-faint">
        By submitting, you agree that Web Inventers may contact you about your project. We don't share your details.
      </p>
    </form>
  );
}

const consultInput =
  "w-full rounded-[12px] border border-border-strong bg-bg-alt/60 px-4 py-3 text-[15px] text-ink placeholder:text-ink-faint/80 outline-none transition-[border-color,box-shadow,background-color] focus:border-accent focus:bg-white focus:shadow-[0_0_0_4px_rgba(27,90,240,0.12)]";

/**
 * "Get Free Consultancy" — the wide form at the bottom of the landing page:
 * name, email and phone in one row, the project description below, and a
 * centred pill submit. A white card on the brand blue section.
 */
export function LpConsultForm({ placement }: { placement: string }) {
  const id = useId();
  const { v, set, trap, setTrap, errors, status, sendError, onSubmit } = useLeadForm(placement);

  if (status === "sent") {
    return (
      <div role="status" className="mx-auto max-w-[560px] rounded-[22px] bg-white px-8 py-12 text-center shadow-[0_30px_60px_-30px_rgba(11,17,32,0.45)]">
        <h3 className="font-display text-[24px] font-extrabold text-ink">Thank you!</h3>
        <p className="mt-3 text-[15.5px] leading-[1.6] text-ink-dim">A Web Inventers specialist will contact you shortly.</p>
      </div>
    );
  }

  const field = (k: "name" | "email" | "phone", label: string, type: string, auto: string) => (
    <div>
      <label htmlFor={`${id}-${k}`} className="mb-2 block text-[14px] font-semibold text-ink">
        {label} <span className="text-accent">*</span>
      </label>
      <input
        id={`${id}-${k}`}
        type={type}
        autoComplete={auto}
        value={v[k]}
        onChange={set(k)}
        className={consultInput}
        aria-invalid={!!errors[k]}
        aria-describedby={errors[k] ? `${id}-${k}-err` : undefined}
      />
      {errors[k] && (
        <p id={`${id}-${k}-err`} className="mt-1.5 text-[12.5px] font-medium text-[#d92d20]">{errors[k]}</p>
      )}
    </div>
  );

  return (
    <form noValidate onSubmit={onSubmit} className="mx-auto w-full max-w-[860px] rounded-[22px] bg-white p-5 shadow-[0_30px_70px_-30px_rgba(11,17,32,0.5)] sm:p-7">
      <input type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} className="absolute -left-[9999px] size-px opacity-0" aria-hidden="true" />

      <div className="grid gap-4 md:grid-cols-3">
        {field("name", "Name", "text", "name")}
        {field("email", "Email address", "email", "email")}
        {field("phone", "Phone number", "tel", "tel")}
      </div>

      <div className="mt-4">
        <label htmlFor={`${id}-msg`} className="mb-2 block text-[14px] font-semibold text-ink">
          Project brief
        </label>
        <textarea
          id={`${id}-msg`}
          rows={3}
          value={v.message}
          onChange={set("message")}
          placeholder="What kind of website do you need? Anything you already have, like a logo or an old site?"
          className={`${consultInput} resize-y`}
        />
      </div>

      <div className="mt-6 flex flex-col items-center gap-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full max-w-[300px] cursor-pointer rounded-full bg-accent py-3.5 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-accent-lift disabled:cursor-wait disabled:opacity-70"
        >
          {status === "sending" ? "Sending…" : "Submit"}
        </button>
        {status === "error" && <p role="alert" className="text-[13px] font-medium text-[#d92d20]">{sendError}</p>}
        <p className="text-center text-[12.5px] text-ink-faint">
          By submitting, you agree that Web Inventers may contact you about your project. We don't share your details.
        </p>
      </div>
    </form>
  );
}
