"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SolutionSelector from "@/components/forms/SolutionSelector";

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
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-8 text-center">
        <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-emerald-500 text-white">
          <CheckCircle2 className="size-6" />
        </div>
        <h3 className="text-lg font-extrabold text-[#061c32]">{successTitle}</h3>
        <p className="mt-1.5 text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
          {successSubtitle}
          {selectedSolution ? (
            <>
              {" "}
              Selected solution:{" "}
              <strong className="text-[#0072bc]">{selectedSolution}</strong>.
            </>
          ) : null}
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#0072bc] px-5 py-2 text-xs font-bold text-white hover:bg-[#005a96] transition-colors cursor-pointer"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="space-y-4"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Rafiqul Islam"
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
            placeholder="+880 1700 000000"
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
            placeholder="e.g. Suffix IT Limited"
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
          {scopeLabel}
        </label>
        <textarea
          rows={4}
          required
          placeholder={scopePlaceholder}
          className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#0072bc] focus:bg-white focus:ring-4 focus:ring-[#0072bc]/10 transition-all resize-none"
        />
      </div>

      <button
        type="submit"
        className="btn-demo-reflect relative w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#004e89] via-[#0072bc] to-[#0284c7] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_12px_28px_-6px_rgba(0,114,188,0.45)] hover:shadow-[0_16px_34px_-6px_rgba(0,114,188,0.65)] hover:-translate-y-0.5 transition-all cursor-pointer"
      >
        <span>{submitLabel}</span>
        <ArrowRight className="size-4" />
      </button>
    </form>
  );
}
