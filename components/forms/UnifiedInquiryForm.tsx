"use client";

import React, { useState, useEffect, useRef } from "react";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import SolutionSelector from "@/components/forms/SolutionSelector";

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      render: (
        container: HTMLElement,
        params: {
          sitekey: string;
          callback: (token: string) => void;
          "expired-callback": () => void;
          "error-callback": () => void;
        },
      ) => number;
      reset: (widgetId?: number) => void;
    };
  }
}

const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? "";

interface UnifiedInquiryFormProps {
  initialSolution?: string;
  submitLabel?: string;
  successTitle?: string;
  successSubtitle?: string;
  scopeLabel?: string;
  scopePlaceholder?: string;
}

export default function UnifiedInquiryForm({
  initialSolution,
  submitLabel = "Connect With Sales",
  successTitle = "Inquiry Received!",
  successSubtitle = "Thank you for reaching out to Suffix IT. Our team will review your requirements and connect with you shortly.",
  scopeLabel = "Company & Project Scope *",
  scopePlaceholder = "Tell us about your team size, workflow needs, target timeline, and goals...",
}: UnifiedInquiryFormProps) {
  const [selectedSolution, setSelectedSolution] = useState(initialSolution ?? "");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [details, setDetails] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [recaptchaToken, setRecaptchaToken] = useState("");
  const recaptchaRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<number | null>(null);
  const [inquiryId, setInquiryId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!RECAPTCHA_SITE_KEY || submitted) return;

    const renderWidget = () => {
      if (!recaptchaRef.current || !window.grecaptcha || widgetIdRef.current !== null) return;
      window.grecaptcha.ready(() => {
        if (!recaptchaRef.current || !window.grecaptcha || widgetIdRef.current !== null) return;
        widgetIdRef.current = window.grecaptcha.render(recaptchaRef.current, {
          sitekey: RECAPTCHA_SITE_KEY,
          callback: (token: string) => {
            setRecaptchaToken(token);
            setError(null);
          },
          "expired-callback": () => setRecaptchaToken(""),
          "error-callback": () => setRecaptchaToken(""),
        });
      });
    };

    if (window.grecaptcha) {
      renderWidget();
      return;
    }

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src*="google.com/recaptcha/api.js"]',
    );
    if (existingScript) {
      existingScript.addEventListener("load", renderWidget);
      return () => existingScript.removeEventListener("load", renderWidget);
    }

    const script = document.createElement("script");
    script.src = "https://www.google.com/recaptcha/api.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.addEventListener("load", renderWidget);
    document.head.appendChild(script);

    return () => {
      script.removeEventListener("load", renderWidget);
    };
  }, [submitted]);

  if (submitted) {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-[#0072bc]/20 bg-gradient-to-br from-[#f2f8ff] via-white to-[#e8f3fe] p-8 sm:p-10 text-center shadow-[0_18px_42px_-16px_rgba(0,114,188,0.18)]">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#004e89] via-[#0072bc] to-[#38bdf8]"
        />
        <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#004e89] via-[#0072bc] to-[#0284c7] text-white shadow-[0_10px_24px_-6px_rgba(0,114,188,0.5)]">
          <CheckCircle2 className="size-7" />
        </div>
        <h3 className="text-xl font-black tracking-tight text-[#061c32]">
          {successTitle}
        </h3>
        <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
          {successSubtitle}
          {selectedSolution ? (
            <>
              {" "}
              Selected solution:{" "}
              <strong className="text-[#0072bc]">{selectedSolution}</strong>.
            </>
          ) : null}
        </p>
        {inquiryId && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#0072bc]/20 bg-white px-4 py-1.5 text-xs font-semibold text-slate-600 shadow-2xs">
            <span>Reference ID:</span>
            <span className="font-mono font-bold text-[#0072bc]">{inquiryId}</span>
          </div>
        )}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setInquiryId(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#004e89] via-[#0072bc] to-[#0284c7] px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-[#0072bc]/25 hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            Send Another Inquiry
          </button>
          <a
            href="https://wa.me/8801580320612"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#0072bc]/25 bg-white px-5 py-2.5 text-xs font-bold text-[#061c32] hover:border-[#0072bc] hover:text-[#0072bc] transition-all"
          >
            <MessageCircle className="size-3.5 text-[#0072bc]" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (RECAPTCHA_SITE_KEY && !recaptchaToken) {
      setError("Please verify that you are not a robot.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "unified-inquiry-form",
          name,
          email,
          phone,
          company,
          solution: selectedSolution,
          details,
          website,
          recaptchaToken,
        }),
      });
      const data = (await res.json()) as { id?: string; error?: string };
      if (!res.ok) {
        setError(data.error || "Failed to send inquiry. Please try again.");
        if (window.grecaptcha && widgetIdRef.current !== null) {
          window.grecaptcha.reset(widgetIdRef.current);
          setRecaptchaToken("");
        }
        return;
      }
      setInquiryId(data.id ?? null);
      setName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setDetails("");
      setRecaptchaToken("");
      widgetIdRef.current = null;
      setSubmitted(true);
    } catch {
      setError("Network error. Please try again or email info@suffixit.com.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Honeypot anti-spam field (hidden from real users) */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Full Name"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#0072bc] focus:bg-white focus:ring-4 focus:ring-[#0072bc]/10 transition-all"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Work Email *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#0072bc] focus:bg-white focus:ring-4 focus:ring-[#0072bc]/10 transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Mobile / WhatsApp *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+880 1XXX-XXXXXX"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#0072bc] focus:bg-white focus:ring-4 focus:ring-[#0072bc]/10 transition-all"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Organization Name *
          </label>
          <input
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Your Organization Name"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#0072bc] focus:bg-white focus:ring-4 focus:ring-[#0072bc]/10 transition-all"
          />
        </div>
      </div>

      <SolutionSelector
        initialSolution={initialSolution}
        onSelectionChange={setSelectedSolution}
      />

      <div>
        <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
          {selectedSolution === "Other / Custom Requirement"
            ? "Your Custom Category & Project Requirement *"
            : scopeLabel}
        </label>
        <textarea
          rows={4}
          required
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder={
            selectedSolution === "Other / Custom Requirement"
              ? "Write your desired category, product/service name, team size, and requirements..."
              : scopePlaceholder
          }
          className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#0072bc] focus:bg-white focus:ring-4 focus:ring-[#0072bc]/10 transition-all resize-none"
        />
      </div>

      {/* Google reCAPTCHA v2 ("I'm not a robot") */}
      {RECAPTCHA_SITE_KEY && (
        <div className="pt-1">
          <div ref={recaptchaRef} />
        </div>
      )}

      {error ? (
        <p role="alert" className="text-xs font-semibold text-rose-600">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="btn-demo-reflect relative w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#004e89] via-[#0072bc] to-[#0284c7] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_12px_28px_-6px_rgba(0,114,188,0.45)] hover:shadow-[0_16px_34px_-6px_rgba(0,114,188,0.65)] hover:-translate-y-0.5 transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
      >
        <span>{submitting ? "Sending..." : submitLabel}</span>
        <ArrowRight className="size-4" />
      </button>
    </form>
  );
}
