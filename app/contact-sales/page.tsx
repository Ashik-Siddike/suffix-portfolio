"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { site } from "@/lib/site";
import {
  Phone,
  Mail,
  Check,
  Copy,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Lock,
  MapPin,
  Building2,
  ExternalLink,
} from "lucide-react";

const salesTeam = [
  {
    id: "sales-1",
    name: "Engr. Tanvir Morshed",
    role: "Head of Business Development",
    specialty: "Enterprise ERP, HCM & AI Automation",
    phone: site.phone,
    phoneHref: site.phoneHref,
    email: "sales@suffixit.com",
    image: "/assets/images/executive-tanvir.jpg",
    status: "Available for Sales Calls",
  },
  {
    id: "sales-2",
    name: "Kazi Rafsanul Haque",
    role: "Lead Solution Architect",
    specialty: "AI Systems, IoT & Cloud Architecture",
    phone: site.phone,
    phoneHref: site.phoneHref,
    email: site.email,
    image: "/assets/images/executive-rafsanul.jpg",
    status: "Technical Scoping & Demos",
  },
];

const solutionOptions: Record<string, string> = {
  "ai-chatbot": "AI Chatbot & Virtual Assistant",
  "ai-bi": "AI Business Intelligence (AI BI)",
  "ai-call-center": "AI Call Center Software",
  "ai-predictive": "AI Predictive Maintenance",
  "ai-agents": "AI Agent & Workflow Automation",
};

function ContactSalesContent() {
  const searchParams = useSearchParams();
  const initialSolution =
    solutionOptions[searchParams.get("solution") ?? ""] ??
    "AI Chatbot & Virtual Assistant";

  const [selectedSolution, setSelectedSolution] = useState(initialSolution);
  const [submitted, setSubmitted] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (value: string, key: string) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="relative flex-1 bg-[#f8fbff] pt-8 pb-14 sm:pt-12 sm:pb-20 overflow-x-hidden">
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-35"
          style={{
            backgroundImage: "radial-gradient(#0072bc 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="max-w-3xl mb-7 sm:mb-9">
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight text-[#061c32] leading-[1.15]">
              Connect directly with our{" "}
              <span className="text-[#0072bc]">Enterprise Sales</span> team
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-2xl">
              Speak with our business development and solution architecture leaders for tailored pricing, live AI &amp; ERP walkthroughs, and deployment timelines.
            </p>
          </div>

          {/* 2-Column Split: Sales Inquiry Form (Left) + Salespersons Portraits (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start">
            {/* Left: Sales Inquiry Form */}
            <div className="lg:col-span-7 rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-[0_20px_60px_-15px_rgba(0,114,188,0.12)]">
              <div className="mb-5 pb-4 border-b border-slate-100">
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#061c32]">
                  Request Commercial Proposal
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Share your requirements and our sales lead will connect with you shortly.
                </p>
              </div>

              {submitted ? (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-8 text-center">
                  <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-emerald-500 text-white">
                    <CheckCircle2 className="size-6" />
                  </div>
                  <h3 className="text-lg font-extrabold text-[#061c32]">
                    Sales Inquiry Received
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600">
                    Thank you! Our sales team will reach out shortly with tailored options for{" "}
                    <strong className="text-[#0072bc]">{selectedSolution}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#0072bc] px-5 py-2 text-xs font-bold text-white hover:bg-[#005a96] transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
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
                        Solution Interest *
                      </label>
                      <select
                        value={selectedSolution}
                        onChange={(e) => setSelectedSolution(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#0072bc] focus:bg-white focus:ring-4 focus:ring-[#0072bc]/10 transition-all"
                      >
                        <option>AI Chatbot &amp; Virtual Assistant</option>
                        <option>AI Business Intelligence (AI BI)</option>
                        <option>AI Call Center Software</option>
                        <option>AI Predictive Maintenance</option>
                        <option>AI Agent &amp; Workflow Automation</option>
                        <option>Rupantar ERP &amp; Rupantar HCM</option>
                        <option>Field Force Management (FFMS)</option>
                        <option>IoT &amp; Energy Monitoring</option>
                        <option>Custom Software Development</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Company &amp; Project Scope *
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Tell us about your team size, target timeline, and commercial goals..."
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#0072bc] focus:bg-white focus:ring-4 focus:ring-[#0072bc]/10 transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-demo-reflect relative w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#004e89] via-[#0072bc] to-[#0284c7] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_12px_28px_-6px_rgba(0,114,188,0.45)] hover:shadow-[0_16px_34px_-6px_rgba(0,114,188,0.65)] hover:-translate-y-0.5 transition-all cursor-pointer"
                  >
                    <span>Connect With Sales</span>
                    <ArrowRight className="size-4" />
                  </button>
                </form>
              )}
            </div>

            {/* Right: Salespersons Cards Beside the Form */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              {salesTeam.map((person) => (
                <div
                  key={person.id}
                  className="group rounded-3xl border border-[#0072bc]/15 bg-gradient-to-br from-white via-[#fafdff] to-[#f0f7fe] p-5 sm:p-6 shadow-[0_14px_36px_-12px_rgba(0,114,188,0.14)] hover:border-[#0072bc]/35 hover:shadow-[0_20px_44px_-12px_rgba(0,114,188,0.22)] transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="relative w-24 h-28 sm:w-28 sm:h-32 shrink-0 overflow-hidden rounded-2xl border border-white shadow-md">
                      <Image
                        src={person.image}
                        alt={person.name}
                        fill
                        sizes="112px"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg font-extrabold text-[#061c32] leading-snug">
                        {person.name}
                      </h3>
                      <p className="text-xs font-bold text-[#0072bc] mt-0.5">
                        {person.role}
                      </p>
                      <p className="text-[11px] text-slate-600 mt-1">
                        {person.specialty}
                      </p>

                      <div className="mt-3 space-y-1.5">
                        <div className="flex items-center justify-between gap-2 rounded-xl bg-white/90 border border-slate-200/80 px-3 py-1.5 text-xs">
                          <a
                            href={person.phoneHref}
                            className="inline-flex items-center gap-1.5 font-semibold text-slate-800 hover:text-[#0072bc] truncate"
                          >
                            <Phone className="size-3.5 text-[#0072bc] shrink-0" />
                            <span>{person.phone}</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => handleCopy(person.phone, `${person.id}-phone`)}
                            className="text-slate-400 hover:text-[#0072bc] cursor-pointer"
                            aria-label="Copy phone number"
                          >
                            {copiedKey === `${person.id}-phone` ? (
                              <Check className="size-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="size-3.5" />
                            )}
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-2 rounded-xl bg-white/90 border border-slate-200/80 px-3 py-1.5 text-xs">
                          <a
                            href={`mailto:${person.email}`}
                            className="inline-flex items-center gap-1.5 font-semibold text-slate-800 hover:text-[#0072bc] truncate"
                          >
                            <Mail className="size-3.5 text-[#0072bc] shrink-0" />
                            <span className="truncate">{person.email}</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => handleCopy(person.email, `${person.id}-email`)}
                            className="text-slate-400 hover:text-[#0072bc] cursor-pointer"
                            aria-label="Copy email address"
                          >
                            {copiedKey === `${person.id}-email` ? (
                              <Check className="size-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="size-3.5" />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Office Quick Info */}
              <div className="rounded-2xl border border-[#0072bc]/15 bg-white p-5 shadow-xs flex items-start gap-3.5 text-xs text-slate-600">
                <div className="size-10 rounded-xl bg-sky-50 border border-sky-100 text-[#0072bc] flex items-center justify-center shrink-0">
                  <MapPin className="size-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-extrabold text-sm text-[#061c32]">{site.name}</span>
                    <a
                      href="https://maps.google.com/?q=Rupayan+Millennium+Square,+North+Badda,+Dhaka"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0072bc] hover:underline shrink-0"
                    >
                      <span>Directions</span>
                      <ExternalLink className="size-3" />
                    </a>
                  </div>
                  <p className="mt-1 leading-relaxed text-slate-600">{site.address}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Office Location & Interactive Google Map */}
          <div className="mt-14 sm:mt-16 rounded-3xl bg-white border border-slate-200/90 shadow-[0_20px_60px_-15px_rgba(0,114,188,0.1)] overflow-hidden">
            <div className="p-6 sm:p-8 border-b border-slate-100 flex flex-wrap items-center justify-between gap-4 bg-slate-50/70">
              <div className="flex items-center gap-3.5">
                <div className="size-12 rounded-2xl bg-white border border-sky-100 flex items-center justify-center text-[#0072bc] shadow-xs">
                  <Building2 className="size-6" />
                </div>
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#0072bc]">
                    Headquarters Location
                  </span>
                  <h2 className="text-lg sm:text-xl font-bold text-[#061c32]">
                    {site.name}
                  </h2>
                </div>
              </div>

              <a
                href="https://maps.google.com/?q=Rupayan+Millennium+Square,+North+Badda,+Dhaka"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#0072bc]/25 bg-white px-4 py-2 text-xs font-bold text-[#0072bc] hover:bg-[#0072bc] hover:text-white transition-colors"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="size-3.5" />
              </a>
            </div>

            <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 border-b border-slate-100 bg-white">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Office Address
                </span>
                <p className="mt-1.5 text-sm font-medium text-slate-700 leading-relaxed">
                  {site.address}
                </p>
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Sales &amp; Support Line
                </span>
                <p className="mt-1.5 text-sm font-bold text-slate-900">
                  <a href={site.phoneHref} className="hover:text-[#0072bc] transition-colors">
                    {site.phone}
                  </a>
                </p>
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Official Email
                </span>
                <p className="mt-1.5 text-sm font-bold text-slate-900">
                  <a href={`mailto:${site.email}`} className="hover:text-[#0072bc] transition-colors">
                    {site.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="relative w-full h-[340px] sm:h-[400px] bg-slate-100">
              <iframe
                title="Suffix IT Limited Headquarters"
                src="https://maps.google.com/maps?q=Rupayan+Millennium+Square,+North+Badda,+Dhaka&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function ContactSalesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <ContactSalesContent />
    </Suspense>
  );
}
