import nodemailer from "nodemailer";

/**
 * Receives every website form (contact page, lead popup, pricing
 * consultation, newsletter) and emails it to the Web Inventers inbox through
 * Hostinger SMTP. Credentials come only from environment variables set in
 * hPanel (Websites → Environment variables), never from the repository.
 *
 *   SMTP_HOST  smtp.hostinger.com
 *   SMTP_PORT  465
 *   SMTP_USER  info@webinventers.com
 *   SMTP_PASS  (the mailbox password)
 *   MAIL_TO    info@webinventers.com   (optional, defaults to SMTP_USER)
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX = 4000;

// Light abuse guard: at most 5 submissions per IP per 10 minutes.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Hidden "website" field: real visitors never fill it, bots usually do.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return Response.json({ ok: true });
  }

  const form = String(body.form ?? "Website form").slice(0, 80);
  const email = String(body.email ?? "").trim().slice(0, 254);
  if (!EMAIL_RE.test(email)) {
    return Response.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(ip)) {
    return Response.json({ ok: false, error: "Too many messages. Please try again in a few minutes." }, { status: 429 });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error("Contact form: SMTP environment variables are missing.");
    return Response.json({ ok: false, error: "Our form is temporarily unavailable. Please email info@webinventers.com." }, { status: 500 });
  }

  // Every other field, in the order sent, as label/value rows.
  const skip = new Set(["form", "website"]);
  const rows = Object.entries(body)
    .filter(([k, v]) => !skip.has(k) && v !== undefined && v !== null && String(v).trim() !== "")
    .map(([k, v]) => [k.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^./, (c) => c.toUpperCase()), String(v).slice(0, MAX)]);

  const name = String(body.name ?? "").trim() || email;
  const text = `New ${form} submission\n\n` + rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#0b1120">
<h2 style="margin:0 0 12px;color:#1b5af0">New ${esc(form)} submission</h2>
<table cellpadding="8" style="border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="background:#f4f6fb;font-weight:bold;vertical-align:top">${esc(k)}</td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join("")}</table>
<p style="color:#606b7d;font-size:13px">Sent from webinventers.com. Reply to this email to answer ${esc(name)} directly.</p></div>`;

  try {
    const port = Number(SMTP_PORT || 465);
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    await transporter.sendMail({
      from: `"Web Inventers Website" <${SMTP_USER}>`,
      to: MAIL_TO || SMTP_USER,
      replyTo: `"${name.replace(/"/g, "")}" <${email}>`,
      subject: `${form}: ${name}`,
      text,
      html,
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Contact form: sending failed", err);
    return Response.json({ ok: false, error: "We couldn't send your message. Please try again or email info@webinventers.com." }, { status: 502 });
  }
}
