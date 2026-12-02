import nodemailer from "nodemailer";

// Sends contact-form submissions to the site owner's inbox via Gmail SMTP.
// The mail is sent FROM the owner's own Gmail account TO itself, so Gmail
// treats it as trusted (it never lands in spam). The visitor's address is
// set as Reply-To so hitting "Reply" answers them directly.
//
// Required environment variables (set in .env.local and in Vercel):
//   GMAIL_USER          – the Gmail address, e.g. bishtakshat64@gmail.com
//   GMAIL_APP_PASSWORD  – a 16-character Google App Password (not the normal password)
//   CONTACT_TO_EMAIL    – optional, where to deliver (defaults to GMAIL_USER)

const REASONS = new Set([
  "Full-Time Opportunity",
  "Interview / Hiring Process",
  "Project Collaboration",
  "Technical Discussion",
  "Other",
]);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Best-effort per-IP throttle. Serverless instances don't share memory, so this
// only slows down bursts hitting the same instance; the honeypot does most of the work.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Header values must not contain line breaks (prevents header injection).
function oneLine(s: string): string {
  return s.replace(/[\r\n]+/g, " ").trim();
}

function str(v: unknown, max: number): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  const to = process.env.CONTACT_TO_EMAIL || user;

  if (!user || !pass || !to) {
    console.error("Contact form: GMAIL_USER / GMAIL_APP_PASSWORD are not configured.");
    return Response.json(
      { ok: false, error: "The contact form is not configured yet. Please email me directly." },
      { status: 500 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real users never see or fill this field; bots usually do.
  // Pretend success so bots don't retry.
  if (str(body.website, 200)) {
    return Response.json({ ok: true });
  }

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) {
    return Response.json(
      { ok: false, error: "Too many messages. Please try again in a few minutes." },
      { status: 429 }
    );
  }

  const name = oneLine(str(body.name, 100));
  const email = oneLine(str(body.email, 200));
  const company = oneLine(str(body.company, 150));
  const reasonRaw = oneLine(str(body.reason, 100));
  const reason = REASONS.has(reasonRaw) ? reasonRaw : "Other";
  const message = str(body.message, 5000);

  if (name.length < 2) {
    return Response.json({ ok: false, error: "Please enter your name." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return Response.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }
  if (message.length < 10) {
    return Response.json(
      { ok: false, error: "Please write a slightly longer message (at least 10 characters)." },
      { status: 400 }
    );
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
  });

  const subject = `Portfolio: ${reason} — ${name}${company ? ` (${company})` : ""}`;

  const text = [
    `New message from your portfolio contact form`,
    ``,
    `Name:    ${name}`,
    `Email:   ${email}`,
    `Company: ${company || "-"}`,
    `Reason:  ${reason}`,
    ``,
    `Message:`,
    message,
  ].join("\n");

  const row = (label: string, value: string) =>
    `<tr><td style="padding:6px 12px 6px 0;color:#6b7280;white-space:nowrap;vertical-align:top">${label}</td><td style="padding:6px 0;color:#111827">${value}</td></tr>`;

  const html = `
  <div style="font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;max-width:600px;margin:0 auto;color:#111827">
    <h2 style="margin:0 0 4px;font-size:18px">New portfolio message</h2>
    <p style="margin:0 0 16px;color:#6b7280;font-size:13px">Reply to this email to answer ${escapeHtml(name)} directly.</p>
    <table style="border-collapse:collapse;font-size:14px;margin-bottom:16px">
      ${row("Name", escapeHtml(name))}
      ${row("Email", `<a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>`)}
      ${row("Company", escapeHtml(company || "-"))}
      ${row("Reason", escapeHtml(reason))}
    </table>
    <div style="padding:14px 16px;background:#f3f4f6;border-radius:8px;font-size:14px;line-height:1.6;white-space:pre-wrap">${escapeHtml(message)}</div>
  </div>`;

  try {
    await transporter.sendMail({
      from: { name: "Portfolio Contact Form", address: user },
      to,
      replyTo: { name, address: email },
      subject,
      text,
      html,
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Contact form: failed to send email", err);
    return Response.json(
      { ok: false, error: "Could not send your message right now. Please email me directly." },
      { status: 502 }
    );
  }
}
