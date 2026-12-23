"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Zap,
  Droplets,
  Wind,
  Flame,
  Thermometer,
  Power,
  Sparkles,
} from "lucide-react";
import type { Service } from "@/lib/services";

const HERO_SLIDES = [
  {
    id: "command",
    label: "Plant Command",
    caption: "Live Running Load · Electricity · Water · Steam · Carbon Footprint",
    image: "/assets/services/industrial-energy-monitoring/real-hero-ecometrix-dashboard.png",
  },
  {
    id: "electricity",
    label: "Electricity & MDB",
    caption: "Grid · Solar PV · Standby Generators · Floor-Wise MDB Distribution",
    image: "/assets/services/industrial-energy-monitoring/real-01-electricity-mdb.png",
  },
  {
    id: "water-boiler",
    label: "Boiler & Water",
    caption: "Live Boiler Steam (ton / kg/h) & Process Water Flow Telemetry",
    image: "/assets/services/industrial-energy-monitoring/real-04-boiler-steam.png",
  },
  {
    id: "bms",
    label: "BMS & Alerts",
    caption: "Zone Temperature (°C), Relative Humidity (%) & Instant Threshold Alarms",
    image: "/assets/services/industrial-energy-monitoring/real-06-bms-environment.png",
  },
];

const FEATURE_CARDS = [
  {
    title: "Electricity & MDBs",
    sub: "Grid · Solar · Generators",
    moduleIdx: 0,
    icon: Zap,
    accent: "bg-[#0072bc] text-white",
    ring: "hover:border-[#0072bc]/45",
  },
  {
    title: "Water Flow",
    sub: "Live m³ & m³/h Usage",
    moduleIdx: 3,
    icon: Droplets,
    accent: "bg-sky-500 text-white",
    ring: "hover:border-sky-400/50",
  },
  {
    title: "Air Compressor",
    sub: "Pressure bar & kW Curve",
    moduleIdx: 2,
    icon: Wind,
    accent: "bg-teal-600 text-white",
    ring: "hover:border-teal-400/50",
  },
  {
    title: "Boiler & Diesel",
    sub: "Steam kg/h & Fuel Flow",
    moduleIdx: 4,
    icon: Flame,
    accent: "bg-amber-500 text-white",
    ring: "hover:border-amber-400/50",
  },
  {
    title: "Temp & Humidity",
    sub: "Live BMS °C & % RH",
    moduleIdx: 6,
    icon: Thermometer,
    accent: "bg-indigo-600 text-white",
    ring: "hover:border-indigo-400/50",
  },
  {
    title: "Control & Alerts",
    sub: "Remote On/Off & Alarms",
    moduleIdx: 1,
    icon: Power,
    accent: "bg-emerald-600 text-white",
    ring: "hover:border-emerald-400/50",
  },
];

export default function EnergyMonitoringHero({ service }: { service: Service }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [glowPos, setGlowPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    setGlowPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const activeSlide = HERO_SLIDES[slideIdx];
  const prevSlide = () => setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section className="sec-trans-section relative overflow-x-clip bg-gradient-to-b from-[#f3f8fe] via-white to-white !pt-4 !pb-8 sm:!pt-6 sm:!pb-10 lg:!pt-7 lg:!pb-12 border-b border-sky-100">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* ─────────────────────────────────────────────────────────────
            1. SCULPTED ARCHITECTURAL HERO CANVAS (Inspired by Ref 1, 2 & 3)
            ───────────────────────────────────────────────────────────── */}
        <div
          className="group/hero relative rounded-[28px] lg:rounded-[34px] lg:rounded-bl-[74px] p-[2px] transition-all duration-500 shadow-[0_28px_70px_-28px_rgba(6,28,50,0.22)] hover:shadow-[0_0_0_1px_rgba(56,189,248,0.5),0_0_42px_-4px_rgba(0,114,188,0.45),0_28px_72px_-24px_rgba(6,28,50,0.28)]"
          style={{
            background: glowPos.active
              ? `radial-gradient(460px circle at ${glowPos.x}% ${glowPos.y}%, rgba(56, 189, 248, 0.95), rgba(0, 114, 188, 0.72) 40%, rgba(147, 197, 253, 0.45) 75%, rgba(205, 226, 247, 0.7) 100%)`
              : "linear-gradient(135deg, rgba(205, 226, 247, 0.95), rgba(186, 220, 248, 0.85))",
          }}
          onPointerMove={handleHeroPointerMove}
          onMouseEnter={() => {
            setPaused(true);
            setGlowPos((p) => ({ ...p, active: true }));
          }}
          onMouseLeave={() => {
            setPaused(false);
            setGlowPos((p) => ({ ...p, active: false }));
          }}
        >
          {/* Outer soft cyan/blue border aura on hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[3px] -z-10 rounded-[30px] lg:rounded-[36px] lg:rounded-bl-[76px] opacity-0 blur-md transition-opacity duration-500 group-hover/hero:opacity-100"
            style={{
              background: `radial-gradient(520px circle at ${glowPos.x}% ${glowPos.y}%, rgba(56, 189, 248, 0.65), rgba(0, 114, 188, 0.35) 55%, transparent 85%)`,
            }}
          />

          <div className="relative overflow-hidden rounded-[26px] lg:rounded-[32px] lg:rounded-bl-[72px] bg-[#edf6ff]">
          {/* Meaningful Photorealistic Industrial Energy & Solar Background */}
          <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
            <Image
              src="/assets/services/industrial-energy-monitoring/hero-industrial-bg.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-right opacity-[0.26]"
            />
            {/* Clean editorial gradient veil preserving high readability left + subtle industrial depth right */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#f6fbff]/98 via-[#eef6fe]/90 to-[#dceeff]/72" />
            <div
              className="absolute inset-0 opacity-[0.35]"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(0, 114, 188, 0.16) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.02fr_1.18fr_56px] items-stretch">
            {/* LEFT COLUMN: Editorial Headline + Practical Copy + Dual CTAs */}
            <div className="flex flex-col justify-center px-5 py-7 sm:px-8 sm:py-9 lg:pl-10 lg:pr-6 lg:py-11 text-center lg:text-left">
              <div className="mx-auto lg:mx-0 mb-3 inline-flex items-center gap-2 rounded-full border border-[#0072bc]/25 bg-white/95 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.13em] text-[#0072bc] shadow-2xs">
                <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>EcoMetrix · Industrial Energy Monitoring</span>
              </div>

              <h1 className="!m-0 text-[clamp(21px,5.6vw,34px)] sm:text-[34px] lg:text-[clamp(28px,2.6vw,37px)] font-black leading-[1.12] tracking-[-0.03em] text-[#061c32]">
                <span className="block whitespace-nowrap">{service.headline[0]}</span>
                <span className="block mt-1.5 whitespace-nowrap bg-gradient-to-r from-[#0072bc] via-[#0284c7] to-[#0ea5e9] bg-clip-text text-transparent">
                  {service.headline[1]}
                </span>
              </h1>

              <p className="mx-auto lg:mx-0 mt-3.5 mb-6 max-w-[490px] text-sm sm:text-[15px] leading-[1.72] text-[#334155] font-medium">
                {service.summary}
              </p>

              {/* Dual Action Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0072bc] to-[#0284c7] hover:from-[#005a96] hover:to-[#0072bc] text-white px-6 py-3 text-xs sm:text-sm font-bold shadow-lg shadow-[#0072bc]/25 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span>Request Live Demo</span>
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>

                <a
                  href="#service-capabilities"
                  className="group inline-flex items-center gap-2 rounded-full bg-white/95 hover:bg-white text-[#061c32] hover:text-[#0072bc] border border-[#c5ddf5] hover:border-[#0072bc]/40 px-5 py-3 text-xs sm:text-sm font-bold shadow-2xs hover:shadow-sm hover:-translate-y-0.5 transition-all duration-300"
                >
                  <Sparkles size={14} className="text-[#0072bc]" />
                  <span>Explore 9 Modules</span>
                </a>
              </div>
            </div>

            {/* CENTER/RIGHT COLUMN: Real Uncropped EcoMetrix Dashboard Stage + Switcher */}
            <div className="flex flex-col justify-center px-5 pb-7 sm:px-8 lg:px-4 lg:py-9">
              {/* Crisp Hardware/Browser Bezel showcasing real live screenshots with zero cropping */}
              <div className="relative rounded-[20px] border border-white/80 bg-[#0d1826] p-1.5 sm:p-2 shadow-[0_24px_60px_-20px_rgba(6,28,50,0.45)] ring-1 ring-[#0072bc]/20">
                {/* Compact Browser Chrome Bar */}
                <div className="flex items-center justify-between px-3 py-1.5 text-[10.5px] font-semibold text-slate-300 border-b border-white/10">
                  <div className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-rose-400/90" />
                    <span className="size-2 rounded-full bg-amber-400/90" />
                    <span className="size-2 rounded-full bg-emerald-400/90" />
                    <span className="ml-2 text-sky-300 font-bold tracking-wide">
                      ecometrix.suffixit.com
                    </span>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1.5 text-emerald-400 font-bold">
                    <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Live Telemetry
                  </span>
                </div>

                {/* Uncropped 16:8.6 Real Dashboard Frame */}
                <div className="relative aspect-[16/8.6] w-full overflow-hidden rounded-[13px] bg-[#18202c]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSlide.id}
                      initial={{ opacity: 0, scale: 1.015 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.32, ease: "easeOut" }}
                      className="absolute inset-0 size-full"
                    >
                      <Image
                        src={activeSlide.image}
                        alt={activeSlide.label}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 680px"
                        className="object-contain bg-[#18202c]"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Ref 2-Style Slide Controls & Caption Bar */}
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-2 pb-0.5">
                  <div className="flex items-center gap-1.5">
                    {HERO_SLIDES.map((s, i) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSlideIdx(i)}
                        className={`rounded-full px-2.5 py-1 text-[10.5px] font-bold transition-all cursor-pointer ${
                          i === slideIdx
                            ? "bg-[#0072bc] text-white shadow-sm"
                            : "bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white"
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={prevSlide}
                      aria-label="Previous dashboard view"
                      className="flex size-7 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#0072bc] transition-colors cursor-pointer"
                    >
                      <ChevronLeft size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={nextSlide}
                      aria-label="Next dashboard view"
                      className="flex size-7 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#0072bc] transition-colors cursor-pointer"
                    >
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </div>

              <p className="mt-2.5 text-center text-[11.5px] font-semibold text-[#334155]">
                {activeSlide.caption}
              </p>
            </div>

            {/* RIGHT VERTICAL BRAND ACCENT RAIL (Inspired by Ref 2 & Ref 3) */}
            <div className="hidden lg:flex flex-col items-center justify-between bg-gradient-to-b from-[#061c32] via-[#005a96] to-[#0072bc] py-7 text-white select-none">
              <div className="flex flex-col items-center gap-1.5">
                {HERO_SLIDES.map((s, i) => (
                  <button
                    key={`rail-${s.id}`}
                    type="button"
                    onClick={() => setSlideIdx(i)}
                    aria-label={`View ${s.label}`}
                    className={`rounded-full transition-all cursor-pointer ${
                      i === slideIdx
                        ? "h-6 w-2 bg-white"
                        : "size-2 bg-white/35 hover:bg-white/70"
                    }`}
                  />
                ))}
              </div>

              <div
                className="text-[10.5px] font-extrabold uppercase tracking-[0.26em] text-sky-100/90 whitespace-nowrap"
                style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
              >
                ECOMETRIX · LIVE TELEMETRY
              </div>

              <div className="text-[11px] font-mono font-bold text-sky-200">
                0{slideIdx + 1}/0{HERO_SLIDES.length}
              </div>
            </div>
          </div>
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            2. SIX MAIN FEATURE CARDS (Bridging Hero Into Capabilities)
            ───────────────────────────────────────────────────────────── */}
        <div className="relative z-20 -mt-5 sm:-mt-6 mx-auto max-w-[1200px] px-2 sm:px-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
            {FEATURE_CARDS.map((card) => {
              const IconComp = card.icon;
              return (
                <a
                  key={card.title}
                  href="#service-capabilities"
                  onClick={(e) => {
                    e.preventDefault();
                    window.dispatchEvent(
                      new CustomEvent("select-service-capability", { detail: card.moduleIdx })
                    );
                    document
                      .getElementById("service-capabilities")
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className={`group flex flex-col justify-between rounded-2xl border border-[#d6e6f7] bg-white p-3.5 sm:p-4 shadow-[0_12px_30px_-14px_rgba(6,28,50,0.16)] transition-all duration-200 hover:-translate-y-1 hover:ring-2 hover:ring-[#38bdf8]/35 hover:shadow-[0_0_24px_-4px_rgba(0,114,188,0.34)] ${card.ring}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`flex size-9 shrink-0 items-center justify-center rounded-xl shadow-xs ${card.accent}`}
                    >
                      <IconComp size={17} strokeWidth={2.1} />
                    </span>
                    <ArrowUpRight
                      size={14}
                      className="text-slate-300 group-hover:text-[#0072bc] transition-colors"
                    />
                  </div>
                  <div className="mt-3">
                    <div className="text-xs sm:text-[13px] font-extrabold text-[#061c32] leading-snug group-hover:text-[#0072bc] transition-colors">
                      {card.title}
                    </div>
                    <div className="mt-0.5 text-[11px] font-medium text-slate-500 leading-tight">
                      {card.sub}
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            3. BOTTOM EXECUTIVE METRIC STRIP (Ref 3 Inspired)
            ───────────────────────────────────────────────────────────── */}
        <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0 sm:divide-x divide-slate-200/80 border-t border-slate-100 pt-6 text-center">
          <div className="px-4">
            <div className="text-2xl sm:text-3xl font-black tracking-tight text-[#061c32]">
              24/7 <span className="text-[#0072bc]">Live</span>
            </div>
            <div className="mt-1 text-xs font-medium text-slate-500">
              Real-Time Monitoring, Controlling &amp; Instant Alerts
            </div>
          </div>
          <div className="px-4">
            <div className="text-2xl sm:text-3xl font-black tracking-tight text-[#061c32]">
              6+ <span className="text-[#0072bc]">Utilities</span>
            </div>
            <div className="mt-1 text-xs font-medium text-slate-500">
              Electricity, Water, Air Compressor, Boiler, Diesel &amp; BMS
            </div>
          </div>
          <div className="px-4">
            <div className="text-2xl sm:text-3xl font-black tracking-tight text-[#061c32]">
              1-Click <span className="text-[#0072bc]">Reports</span>
            </div>
            <div className="mt-1 text-xs font-medium text-slate-500">
              Automated Utility Billing, Carbon (t-CO2eq) &amp; Interval Logs
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
