import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { site } from "@/lib/site";

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  solution?: string;
  details?: string;
  source?: string;
  website?: string; // honeypot anti-spam field
  recaptchaToken?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildInquiryEmailHtml(data: {
  name: string;
  company: string;
  phone: string;
  email: string;
  solution: string;
  details: string;
  inquiryId: string;
  source: string;
  submittedAt: string;
}): string {
  const rows: { label: string; value: string; href?: string }[] = [
    { label: "Name", value: data.name },
    ...(data.company ? [{ label: "Organization", value: data.company }] : []),
    ...(data.phone
      ? [{ label: "Phone", value: data.phone, href: `tel:${data.phone.replace(/\s+/g, "")}` }]
      : []),
    { label: "Email", value: data.email, href: `mailto:${data.email}` },
    ...(data.solution ? [{ label: "Solution / Service", value: data.solution }] : []),
  ];

  const rowsHtml = rows
    .map(
      (row, idx) => `
      <tr>
        <td style="padding:12px 16px;background-color:${idx % 2 === 0 ? "#f8fbff" : "#ffffff"};border-bottom:${idx === rows.length - 1 ? "none" : "1px solid #e4edf6"};">
          <div style="font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#5a738b;margin-bottom:3px;line-height:1.3;">
            ${escapeHtml(row.label)}
          </div>
          <div style="font-size:15px;font-weight:600;color:#061c32;line-height:1.45;overflow-wrap:anywhere;">
            ${
              row.href
                ? `<a href="${escapeHtml(row.href)}" style="color:#0072bc;text-decoration:none;font-weight:600;">${escapeHtml(row.value)}</a>`
                : escapeHtml(row.value)
            }
          </div>
        </td>
      </tr>`,
    )
    .join("");

  const detailsBlock = data.details
    ? `
      <tr>
        <td style="padding:0 20px 22px 20px;" class="email-pad">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
            <tr>
              <td style="font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#5a738b;padding-bottom:8px;">
                Project Scope / Message
              </td>
            </tr>
            <tr>
              <td style="padding:14px 16px;background-color:#f8fbff;border:1px solid #dce8f5;border-left:4px solid #0072bc;border-radius:8px;font-size:14px;line-height:1.65;color:#172b4d;white-space:pre-line;overflow-wrap:anywhere;">
                ${escapeHtml(data.details)}
              </td>
            </tr>
          </table>
        </td>
      </tr>`
    : "";

  const replySubject = encodeURIComponent(
    `Re: Inquiry${data.solution ? ` — ${data.solution}` : ""} | Suffix IT Limited`,
  );

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Website Inquiry — Suffix IT Limited</title>
  <style>
    @media only screen and (min-width: 520px) {
      .email-pad { padding-left: 32px !important; padding-right: 32px !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:#eef4fa;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#061c32;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#eef4fa;padding:18px 10px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;background-color:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #d8e5f2;">
          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#062b43 0%,#005b96 55%,#0072bc 100%);background-color:#0072bc;padding:22px 20px;" class="email-pad">
              <div style="font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#a8dbff;margin-bottom:6px;">
                Suffix IT Limited &middot; Website Lead
              </div>
              <h1 style="margin:0;font-size:21px;font-weight:800;line-height:1.25;color:#ffffff;">
                New Inquiry Received
              </h1>
            </td>
          </tr>

          <!-- Intro -->
          <tr>
            <td style="padding:20px 20px 14px 20px;" class="email-pad">
              <p style="margin:0;font-size:14px;line-height:1.6;color:#3d566e;">
                A new inquiry has been submitted through the <strong style="color:#061c32;">Suffix IT</strong> website. You can reply directly to this email to respond to <strong style="color:#061c32;">${escapeHtml(data.name)}</strong>.
              </p>
            </td>
          </tr>

          <!-- Details Table (Single-Column Stacked for Mobile & Desktop) -->
          <tr>
            <td style="padding:0 20px 20px 20px;" class="email-pad">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border:1px solid #dce8f5;border-radius:10px;overflow:hidden;">
                ${rowsHtml}
              </table>
            </td>
          </tr>

          <!-- Message / Scope -->
          ${detailsBlock}

          <!-- Action Buttons -->
          <tr>
            <td style="padding:0 20px 24px 20px;" class="email-pad">
              <a href="mailto:${escapeHtml(data.email)}?subject=${replySubject}" style="display:inline-block;margin:0 8px 8px 0;padding:11px 20px;font-size:13px;font-weight:700;color:#ffffff;background-color:#0072bc;text-decoration:none;border-radius:8px;">
                Reply to ${escapeHtml(data.name)} &rarr;
              </a>
              ${
                data.phone
                  ? `<a href="tel:${escapeHtml(data.phone.replace(/\s+/g, ""))}" style="display:inline-block;margin:0 0 8px 0;padding:10px 18px;font-size:13px;font-weight:700;color:#0072bc;text-decoration:none;border:1px solid #bdd8f0;background-color:#f0f7fe;border-radius:8px;">
                       Call Now
                     </a>`
                  : ""
              }
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#f5f9fd;border-top:1px solid #e4edf6;padding:16px 20px;" class="email-pad">
              <div style="font-size:12px;color:#5d748a;line-height:1.6;">
                <strong style="color:#061c32;">Source:</strong> ${escapeHtml(data.source)} &nbsp;&bull;&nbsp;
                <strong style="color:#061c32;">Received:</strong> ${escapeHtml(data.submittedAt)}<br />
                Sent automatically via Suffix IT Website Contact System &middot; <a href="https://suffixit.com" style="color:#0072bc;text-decoration:none;">suffixit.com</a><br />
                <span style="font-size:11px;color:#8fa3b8;">Ref: ${escapeHtml(data.inquiryId)}</span>
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

// Lightweight per-IP rate limiter (max 5 submissions per 10 minutes)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX;
}

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many inquiries submitted. Please wait a few minutes or call +88 01958 424000." },
      { status: 429 },
    );
  }

  let body: ContactPayload;
  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  // Honeypot trap: silently accept bot submissions without sending emails
  if ((body.website ?? "").trim().length > 0) {
    return NextResponse.json({ ok: true, id: `inq_${Date.now().toString(36)}` });
  }

  // Server-side Google reCAPTCHA v2 verification
  if (process.env.RECAPTCHA_SECRET_KEY) {
    const token = (body.recaptchaToken ?? "").trim();
    if (!token) {
      return NextResponse.json(
        { error: "Please complete the Google reCAPTCHA verification." },
        { status: 400 },
      );
    }
    try {
      const verifyRes = await fetch("https://www.google.com/recaptcha/api/siteverify", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          secret: process.env.RECAPTCHA_SECRET_KEY,
          response: token,
        }).toString(),
      });
      const verifyData = (await verifyRes.json()) as { success?: boolean };
      if (!verifyData.success) {
        return NextResponse.json(
          { error: "reCAPTCHA verification failed. Please try again." },
          { status: 400 },
        );
      }
    } catch (err) {
      console.error("[contact-api] reCAPTCHA verify error:", err);
      return NextResponse.json(
        { error: "Unable to verify reCAPTCHA right now. Please try again." },
        { status: 502 },
      );
    }
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const company = (body.company ?? "").trim();
  const solution = (body.solution ?? "").trim();
  const details = (body.details ?? "").trim();
  const source = (body.source ?? "website").trim();

  if (!name || !email || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Please provide a valid name and work email." },
      { status: 400 },
    );
  }

  const inquiryId = `inq_${Date.now().toString(36)}`;
  const receiverEmail = process.env.CONTACT_TO_EMAIL || site.email;
  const submittedAt = new Date().toLocaleString("en-US", {
    timeZone: "Asia/Dhaka",
    dateStyle: "medium",
    timeStyle: "short",
  });

  const emailBody = [
    `Name: ${name}`,
    company ? `Organization: ${company}` : null,
    phone ? `Phone: ${phone}` : null,
    `Email: ${email}`,
    solution ? `Solution: ${solution}` : null,
    details ? `\nDetails:\n${details}` : null,
    `\n---`,
    `Inquiry ID: ${inquiryId}`,
    `Source: ${source}`,
    `Received: ${submittedAt} (GMT+6)`,
  ]
    .filter(Boolean)
    .join("\n");

  const emailHtml = buildInquiryEmailHtml({
    name,
    company,
    phone,
    email,
    solution,
    details,
    inquiryId,
    source,
    submittedAt: `${submittedAt} (GMT+6)`,
  });

  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (smtpHost && smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465, // true for 465 (SSL), false for 587 (STARTTLS)
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"Suffix IT Website" <${smtpUser}>`,
        to: receiverEmail,
        replyTo: email,
        subject: `[Suffix IT] New Inquiry${solution ? ` — ${solution}` : ""} (${name})`,
        text: emailBody,
        html: emailHtml,
      });
    } catch (err) {
      console.error("[contact-api] Direct SMTP send failed:", err);
      return NextResponse.json(
        { error: "Unable to dispatch email right now. Please check SMTP settings or email info@suffixit.com." },
        { status: 502 },
      );
    }
  } else {
    console.info(
      "[contact-api] Inquiry received (set SMTP_HOST, SMTP_USER, SMTP_PASS, CONTACT_TO_EMAIL in .env for direct SMTP delivery):",
      { id: inquiryId, name, company, phone, email, solution, details, source },
    );
  }

  return NextResponse.json({ ok: true, id: inquiryId });
}
