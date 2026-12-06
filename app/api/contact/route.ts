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
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: ContactPayload;
  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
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
            `Inquiry ID: ${inquiryId}`,
            `Source: ${source}`,
            `Name: ${name}`,
            `Email: ${email}`,
            phone ? `Phone: ${phone}` : null,
            company ? `Organization: ${company}` : null,
            solution ? `Solution: ${solution}` : null,
            details ? `\nDetails:\n${details}` : null,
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
