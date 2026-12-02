"use client";

import React, { useState, useEffect, useRef } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SalesTeamLeadership from "@/components/sections/SalesTeamLeadership";
import { site } from "@/lib/site";
import UnifiedInquiryForm from "@/components/forms/UnifiedInquiryForm";
import {
  MapPin,
  Sun,
  Moon,
  Building2,
} from "lucide-react";
import gsap from "gsap";

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [dhakaTime, setDhakaTime] = useState("");
  const [isDayTime, setIsDayTime] = useState(true);

  // Animation Refs
  const pageContainerRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const architectCardRef = useRef<HTMLDivElement>(null);

  const formCardRef = useRef<HTMLDivElement>(null);
  const officeCardRef = useRef<HTMLDivElement>(null);

  // Live Dhaka Local Time (Asia/Dhaka GMT+6)
  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Dhaka",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(now);
        setDhakaTime(formatted);

        const dhakaHour = parseInt(
          new Intl.DateTimeFormat("en-US", {
            timeZone: "Asia/Dhaka",
            hour: "numeric",
            hour12: false,
          }).format(now),
          10
        );
        setIsDayTime(dhakaHour >= 6 && dhakaHour < 18);
      } catch {
        const now = new Date();
        setDhakaTime(now.toLocaleTimeString("en-US", { hour12: true }));
      }
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Automatic Arrival / Entrance Animation Sequence on Page Load
  useEffect(() => {
    if (!pageContainerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // 1. Ambient Background Shapes & Badges
      tl.fromTo(
        ".ambient-shape",
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 1.2, stagger: 0.15, ease: "power2.out" },
        0
      );

      // 2. Left Eyebrow Badge (Spring pop)
      if (badgeRef.current) {
        tl.fromTo(
          badgeRef.current,
          { y: -25, opacity: 0, scale: 0.9 },
          { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: "back.out(1.8)" },
          0.1
        );
      }

      // 3. Main Heading reveal with crisp kinetic slide-up (Zero text blur)
      if (headingRef.current) {
        tl.fromTo(
          headingRef.current,
          { y: 38, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: "power3.out" },
          0.15
        );
      }

      // 4. Subtitle
      if (subtitleRef.current) {
        tl.fromTo(
          subtitleRef.current,
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
          0.25
        );
      }

      // 5. SLA items stagger
      tl.fromTo(
        ".sla-item",
        { x: -30, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: "power2.out" },
        0.35
      );

      // 6. Lead Architect Card Glide
      if (architectCardRef.current) {
        tl.fromTo(
          architectCardRef.current,
          { x: -45, opacity: 0, scale: 0.96 },
          { x: 0, opacity: 1, scale: 1, duration: 0.75, ease: "power3.out" },
          0.45
        );
      }

      // 8. Right Form Card (Smooth glide entry from right)
      if (formCardRef.current) {
        tl.fromTo(
          formCardRef.current,
          { x: 45, opacity: 0, scale: 0.96 },
          { x: 0, opacity: 1, scale: 1, duration: 0.85, ease: "power3.out" },
          0.2
        );
      }

      // 9. Form Input Elements Cascade
      tl.fromTo(
        ".form-element",
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.05, ease: "power2.out" },
        0.4
      );

      // 10. Office Showcase & Map Card
      if (officeCardRef.current) {
        tl.fromTo(
          officeCardRef.current,
          { y: 45, opacity: 0, scale: 0.97 },
          { y: 0, opacity: 1, scale: 1, duration: 0.9, ease: "power3.out" },
          0.75
        );
      }
    }, pageContainerRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <>
      <Header />
      <main
        ref={pageContainerRef}
        id="main"
        className="relative min-h-screen bg-[#F8FAFC] pt-8 pb-12 sm:pt-12 sm:pb-18 overflow-x-hidden"
      >
        {/* ========================================================
            MODERN AMBIENT GEOMETRIC SHAPES & LIGHTING SYSTEM
           ======================================================== */}
        {/* 1. Tech Dot Grid Texture */}
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-40"
          style={{
            backgroundImage: "radial-gradient(#0068B5 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* 2. Top-Center Radiant Ocean-Blue Aura */}
        <div
          className="ambient-shape pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] opacity-45 select-none blur-3xl z-0"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(0, 104, 181, 0.22) 0%, rgba(56, 189, 248, 0.12) 45%, transparent 75%)",
          }}
        />

        {/* 3. Bottom-Right Mint & Cyan Ambient Glow */}
        <div
          className="ambient-shape pointer-events-none absolute bottom-1/4 right-[-10%] w-[600px] h-[600px] opacity-35 select-none blur-3xl z-0 animate-float-reverse"
          style={{
            background:
              "radial-gradient(circle, rgba(16, 185, 129, 0.14) 0%, rgba(0, 104, 181, 0.08) 50%, transparent 75%)",
          }}
        />

        {/* 4. Large Silver-Sky Orbital Decorative Rings */}
        <div className="ambient-shape pointer-events-none absolute -top-24 -left-24 w-[650px] h-[650px] rounded-full border border-sky-400/15 border-dashed animate-orbit-spin z-0" />
        <div className="ambient-shape pointer-events-none absolute top-12 left-12 w-[420px] h-[420px] rounded-full border border-sky-500/10 z-0" />

        <div className="w max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* ========================================================
              SECTION 1: SPLIT HERO + TAILORED CONSULTATION FORM
             ======================================================== */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-16 md:mb-24">
            {/* Left Column: Heading, Subtitle & Lead Architect Profile */}
            <div ref={leftColRef} className="lg:col-span-5 text-left pt-1">
              <h1
                ref={headingRef}
                className="text-3xl sm:text-4xl lg:text-[46px] font-black tracking-tight text-slate-900 leading-[1.15]"
              >
                Let&apos;s start the{" "}
                <span className="font-serif italic font-normal text-[#0068B5]">
                  dialogue now!
                </span>
              </h1>

              <p
                ref={subtitleRef}
                className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed font-normal"
              >
                Whether you need ready-made software like Field Force and ERP or custom enterprise development, our Dhaka engineering team is ready to analyze your requirements and deliver a detailed scoping blueprint within 24 hours.
              </p>

              {/* SLA Highlights with clean entrance */}
              {/* <div ref={slaContainerRef} className="mt-6 space-y-2.5">
                <div className="sla-item flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                  <div className="size-6 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 border border-amber-200/60">
                    <Zap className="size-3.5" />
                  </div>
                  <span>24-Hour Technical &amp; Commercial Scoping SLA</span>
                </div>
                <div className="sla-item flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                  <div className="size-6 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-200/60">
                    <ShieldCheck className="size-3.5" />
                  </div>
                  <span>Strict NDA Protection &amp; Complete IP Ownership</span>
                </div>
                <div className="sla-item flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                  <div className="size-6 rounded-lg bg-sky-50 text-[#0068B5] flex items-center justify-center shrink-0 border border-sky-200/60">
                    <Clock className="size-3.5" />
                  </div>
                  <span>Flexible Fixed-Price or Dedicated Engineering Squad</span>
                </div>
              </div> */}

              {/* Contact portraits are stacked beside the demo form. */}
              <div ref={architectCardRef} className="mt-8">
                <SalesTeamLeadership stacked showHeading={false} />
              </div>

              {/* Office Location Quick Card */}
              <div className="mt-4 p-4 sm:p-5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-[0_8px_30px_rgba(0,104,181,0.05)] flex items-start gap-3.5">
                <div className="size-10 rounded-xl bg-sky-50 border border-sky-100 text-[#0068B5] flex items-center justify-center shrink-0">
                  <MapPin className="size-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0068B5]">
                      Headquarters
                    </span>
                    <a
                      href="https://maps.google.com/?q=Rupayan+Millennium+Square,+North+Badda,+Dhaka"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-bold text-[#0068B5] hover:underline shrink-0"
                    >
                      Open Map →
                    </a>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed mt-1">
                    {site.address}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: High-End Enterprise Form Card (First on mobile for immediate access) */}
            <div className="order-first lg:order-none lg:col-span-7">
              <div
                ref={formCardRef}
                className="rounded-[30px] sm:rounded-[36px] bg-white border border-slate-200/90 shadow-[0_25px_60px_-15px_rgba(0,104,181,0.12),0_4px_16px_rgba(15,23,42,0.04)] p-7 sm:p-10 text-left transition-all duration-300 hover:border-slate-300 relative overflow-hidden"
              >
                {/* Top Luxury Gradient Accent Bar */}
                <div className="absolute top-0 inset-x-0 h-[3.5px] bg-gradient-to-r from-[#0068B5] via-[#38BDF8] to-[#0068B5]" />

                {/* Subtle Ambient Background Corner Light */}
                <div className="pointer-events-none absolute -top-24 -right-24 w-60 h-60 bg-gradient-to-bl from-sky-400/15 via-transparent to-transparent rounded-full blur-2xl" />

                <div className="mb-5 pb-3 border-b border-slate-100">
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    Project Inquiry &amp; Consultation
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Fill in your details below and we will prepare a tailored demonstration.
                  </p>
                </div>

                <UnifiedInquiryForm
                  submitLabel="Send Project Inquiry"
                  successTitle="Message Received!"
                  successSubtitle="Thank you for reaching out to Suffix IT. Our solutions architect will review your project requirements and connect back shortly."
                />
              </div>
            </div>
          </div>

          {/* ========================================================
              SECTION 3: OFFICE SHOWCASE, LIVE DHAKA TIMEZONE & MAP
             ======================================================== */}
          <div
            ref={officeCardRef}
            className="rounded-3xl bg-white border border-slate-200/90 shadow-[0_20px_60px_-15px_rgba(15,23,42,0.06)] overflow-hidden transition-all duration-300 hover:border-slate-300"
          >
            {/* Live Location Bar */}
            <div className="p-6 sm:p-8 border-b border-slate-100 flex flex-wrap items-center justify-between gap-4 bg-slate-50/60">
              <div className="flex items-center gap-3.5">
                <div className="size-12 rounded-2xl bg-white border border-sky-100 flex items-center justify-center text-[#0068B5] shadow-xs">
                  <Building2 className="size-6 text-[#0068B5]" />
                </div>
                <div className="text-left">
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#0068B5]">
                    Global Headquarters
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                    Suffix IT Limited
                  </h3>
                </div>
              </div>

              {/* Live Dhaka Clock (GMT+6) */}
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-xs">
                  {isDayTime ? (
                    <Sun className="size-3.5 text-amber-500 animate-spin-slow" />
                  ) : (
                    <Moon className="size-3.5 text-[#0068B5]" />
                  )}
                  <span className="font-mono text-xs font-bold text-slate-800">
                    {dhakaTime || "--:--:--"}
                  </span>
                  <span className="rounded bg-sky-100 px-1.5 py-0.5 text-[10px] font-bold text-[#0068B5]">
                    Dhaka (GMT+6)
                  </span>
                </div>

                <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-bold text-emerald-700">
                  <span className="size-2 rounded-full bg-emerald-500 animate-ping" />
                  <span>HQ Open</span>
                </div>
              </div>
            </div>

            {/* Address & Direct Details Grid */}
            <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-left border-b border-slate-100 bg-white">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Office Address
                </span>
                <p className="mt-1.5 text-sm font-medium text-slate-700 leading-relaxed">
                  Cha-70, 70/A, Rupayan Millennium Square (9A), Progoti Sharoni, North Badda, Gulshan, Dhaka-1212.
                </p>
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Direct Telephone
                </span>
                <p className="mt-1.5 text-sm font-bold text-slate-900">
                  <a href={site.phoneHref} className="hover:text-[#0068B5] transition-colors">
                    {site.phone}
                  </a>
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  General queries &amp; enterprise support
                </p>
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Official Communication
                </span>
                <p className="mt-1.5 text-sm font-bold text-slate-900">
                  <a href={`mailto:${site.email}`} className="hover:text-[#0068B5] transition-colors">
                    {site.email}
                  </a>
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  RFP &amp; enterprise proposals
                </p>
              </div>
            </div>

            {/* Embedded Stylized Interactive Google Map */}
            <div className="relative w-full h-[360px] sm:h-[420px] bg-slate-100">
              <iframe
                title="Suffix IT Limited Headquarters"
                src="https://maps.google.com/maps?q=Rupayan+Millennium+Square,+North+Badda,+Dhaka&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full filter contrast-105"
              />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
