"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { site } from "@/lib/site";
import UnifiedInquiryForm from "@/components/forms/UnifiedInquiryForm";
import ContactQRCode from "@/components/ui/ContactQRCode";
import {
  Phone,
  Mail,
  MessageCircle,
  Check,
  Copy,
  Building2,
  ExternalLink,
} from "lucide-react";

const salesTeam = [
  {
    id: "sales-support",
    name: "Suffix IT Official Desk",
    role: "Corporate Inquiry & Support",
    phone: site.phone,
    phoneHref: site.phoneHref,
    email: site.email,
    image: "/assets/about/suffix-it-corporate-day.webp",
    imagePosition: "object-center",
    status: "Available for Sales Calls",
  },
  {
    id: "sales-1",
    name: "Md. Tarifuzzaman",
    role: "Director - Technical",
    phone: "+88 01914 600003",
    phoneHref: "tel:+8801914600003",
    email: "tarif@suffixit.com",
    image: "/assets/images/Tarifuzzaman.png",
    imagePosition: "object-top",
    status: "Available for Sales Calls",
  },
  {
    id: "sales-2",
    name: "Khan Saifullah-Al-Faysal",
    role: "Head of Business Development",
    phone: "+88 01958 424023",
    phoneHref: "tel:+8801958424023",
    whatsapp: "+88 01580 320612",
    whatsappHref: "https://wa.me/8801580320612",
    email: "khansaifullah@suffixit.com",
    image: "/assets/images/Khan Saifullah-Al-Faysal.jpeg",
    imagePosition: "object-top",
    status: "Technical Scoping & Demos",
  },
];

function ContactSalesContent() {
  const searchParams = useSearchParams();
  const initialSolution = searchParams.get("solution") ?? "";
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (value: string, key: string) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="relative flex-1 bg-[#f8fbff] pt-6 pb-8 sm:pt-8 sm:pb-10 md:pt-10 md:pb-12 overflow-x-hidden">
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-35"
          style={{
            backgroundImage: "radial-gradient(#0072bc 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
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
          <div className="grid grid-cols-1 lg:grid-cols-[6.6fr_5.4fr] gap-7 lg:gap-8 xl:gap-9 items-start">
            {/* Left: Sales Inquiry Form */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-[0_20px_60px_-15px_rgba(0,114,188,0.12)]">
              <div className="mb-5 pb-4 border-b border-slate-100">
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#061c32]">
                  Request Commercial Proposal
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Share your requirements and our sales lead will connect with you shortly.
                </p>
              </div>

              <UnifiedInquiryForm
                initialSolution={initialSolution}
                submitLabel="Connect With Sales"
                successTitle="Sales Inquiry Received"
                successSubtitle="Thank you! Our sales team will reach out shortly with tailored options."
              />
            </div>

            {/* Right: Salespersons Cards Beside the Form */}
            <div className="flex flex-col gap-5">
              {salesTeam.map((person) => (
                <div
                  key={person.id}
                  className="group rounded-3xl border border-[#0072bc]/15 bg-gradient-to-br from-white via-[#fafdff] to-[#f0f7fe] p-5 sm:p-6 shadow-[0_14px_36px_-12px_rgba(0,114,188,0.14)] hover:border-[#0072bc]/35 hover:shadow-[0_20px_44px_-12px_rgba(0,114,188,0.22)] transition-all duration-300"
                >
                  <div className="flex flex-col sm:flex-row items-start gap-4">
                    <div className="relative w-24 h-28 sm:w-28 sm:h-32 shrink-0 overflow-hidden rounded-2xl border border-white shadow-md">
                      <Image
                        src={person.image}
                        alt={person.name}
                        fill
                        sizes="112px"
                        className={`object-cover ${person.imagePosition} transition-transform duration-500 group-hover:scale-105`}
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2.5">
                        <div className="min-w-0">
                          <h3 className="text-lg font-extrabold text-[#061c32] leading-snug">
                            {person.name}
                          </h3>
                          <p className="text-xs font-bold text-[#0072bc] mt-0.5 whitespace-nowrap">
                            {person.role}
                          </p>

                        </div>
                        <ContactQRCode
                          name={person.name}
                          role={person.role}
                          phone={person.phone}
                          email={person.email}
                          size={76}
                        />
                      </div>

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

                        {"whatsapp" in person && person.whatsapp && (
                          <div className="flex items-center justify-between gap-2 rounded-xl bg-white/90 border border-slate-200/80 px-3 py-1.5 text-xs">
                            <a
                              href={person.whatsappHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 font-semibold text-slate-800 hover:text-emerald-600 truncate"
                            >
                              <MessageCircle className="size-3.5 text-emerald-600 shrink-0" />
                              <span>{person.whatsapp}</span>
                            </a>
                            <button
                              type="button"
                              onClick={() => handleCopy(person.whatsapp!, `${person.id}-whatsapp`)}
                              className="text-slate-400 hover:text-emerald-600 cursor-pointer"
                              aria-label="Copy WhatsApp number"
                            >
                              {copiedKey === `${person.id}-whatsapp` ? (
                                <Check className="size-3.5 text-emerald-600" />
                              ) : (
                                <Copy className="size-3.5" />
                              )}
                            </button>
                          </div>
                        )}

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
                href="https://maps.google.com/?q=Suffix+IT,+North+Badda,+Dhaka"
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
                  <a href={`mailto:${site.email}`} className="block hover:text-[#0072bc] transition-colors">
                    {site.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="relative w-full h-[340px] sm:h-[400px] bg-slate-100">
              <iframe
                title="Suffix IT Limited Headquarters"
                src="https://maps.google.com/maps?q=Suffix+IT,+North+Badda,+Dhaka&t=&z=16&ie=UTF8&iwloc=&output=embed"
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
