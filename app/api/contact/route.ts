import { NextResponse } from "next/server";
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
  const recipient = process.env.CONTACT_TO_EMAIL || site.inquiryEmail;
  const record = {
    id: inquiryId,
    source,
    name,
    email,
    phone,
    company,
    solution,
    details,
    receivedAt: new Date().toISOString(),
  };

  // 1. Primary: Forward to Suffix IT's own Laravel / Spring Boot Backend API when configured
  if (process.env.BACKEND_CONTACT_API_URL) {
    try {
      const backendRes = await fetch(process.env.BACKEND_CONTACT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...record,
          recaptchaToken: body.recaptchaToken ?? "",
        }),
      });
      if (!backendRes.ok) {
        const errText = await backendRes.text();
        console.error("[contact-api] Backend API error:", backendRes.status, errText);
        return NextResponse.json(
          { error: "Unable to submit inquiry right now. Please try again or email info@suffixit.com." },
          { status: 502 },
        );
      }
      const backendData = (await backendRes.json().catch(() => ({}))) as { id?: string };
      return NextResponse.json({ ok: true, id: backendData.id || inquiryId });
    } catch (err) {
      console.error("[contact-api] Backend API request failed:", err);
      return NextResponse.json(
        { error: "Unable to reach backend server right now. Please try again." },
        { status: 502 },
      );
    }
  }

  // 2. Fallback (Current Testing Setup): Resend API -> Gmail
  if (process.env.RESEND_API_KEY) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || `Suffix IT Website <noreply@suffixit.com>`,
          to: [recipient],
          reply_to: email,
          subject: `[Suffix IT] New Inquiry${solution ? ` — ${solution}` : ""} (${name})`,
          text: [
            `Name: ${name}`,
            company ? `Organization: ${company}` : null,
            phone ? `Phone: ${phone}` : null,
            `Email: ${email}`,
            solution ? `Solution: ${solution}` : null,
            details ? `\nDetails:\n${details}` : null,
            `\n---`,
            `Inquiry ID: ${inquiryId}`,
            `Source: ${source}`,
          ]
            .filter(Boolean)
            .join("\n"),
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        console.error("[contact-api] Resend error:", res.status, errText);
        return NextResponse.json(
          { error: "Unable to dispatch email right now. Please try again or email info@suffixit.com." },
          { status: 502 },
        );
      }
    } catch (err) {
      console.error("[contact-api] Resend request failed:", err);
      return NextResponse.json(
        { error: "Unable to dispatch email right now. Please try again." },
        { status: 502 },
      );
    }
  } else if (process.env.CONTACT_WEBHOOK_URL) {
    try {
      const res = await fetch(process.env.CONTACT_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
      if (!res.ok) {
        console.error("[contact-api] Webhook error:", res.status);
      }
    } catch (err) {
      console.error("[contact-api] Webhook request failed:", err);
    }
  } else {
    console.info("[contact-api] Inquiry received (set RESEND_API_KEY or CONTACT_WEBHOOK_URL for email delivery):", record);
  }

  return NextResponse.json({ ok: true, id: inquiryId });
}
