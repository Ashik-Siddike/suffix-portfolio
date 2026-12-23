"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Cpu,
  Monitor,
  Wrench,
  Activity,
  ShieldCheck,
  CircuitBoard,
  Thermometer,
  Zap,
  Waves,
  Bell,
  PowerOff,
  MapPin,
  Truck,
  Route,
  Fuel,
  ClipboardCheck,
  type LucideIcon,
} from "lucide-react";

export interface IotHeroPreset {
  eyebrow: string;
  headlineTop: string;
  headlineBottom: string;
  summary: string;
  bgImage: string;
  browserHost: string;
  railLabel: string;
  exploreLabel: string;
  targetSectionId: string;
  slides: {
    id: string;
    label: string;
    caption: string;
    image: string;
    contain?: boolean;
  }[];
  featureCards: {
    title: string;
    sub: string;
    moduleIdx: number;
    icon: LucideIcon;
    accent: string;
    ring: string;
  }[];
  stats: {
    value: string;
    highlight: string;
    label: string;
  }[];
}

export const IOT_HERO_PRESETS: Record<string, IotHeroPreset> = {
  "iot-solutions": {
    eyebrow: "Industrial Automation & Connected IoT",
    headlineTop: "Automate Factories,",
    headlineBottom: "Monitor Every Machine Live",
    summary:
      "End-to-end PLC programming, WinCC SCADA, legacy machine retrofits, condition monitoring, smart parking, and turnstile access—unified in one real-time IoT platform.",
    bgImage: "/assets/services/v2/factory-automation-control-room-df27e54d.jpg",
    browserHost: "iot.suffixit.com",
    railLabel: "INDUSTRIAL AUTOMATION · IOT",
    exploreLabel: "Explore 9 Modules",
    targetSectionId: "service-capabilities",
    slides: [
      {
        id: "plc",
        label: "PLC & Panels",
        caption: "Siemens S7-300/400/1500 PLC Programming & Control Panel Design",
        image: "/assets/products/iot-solutions/cap-01-plc-panels.jpg",
      },
      {
        id: "scada",
        label: "WinCC SCADA",
        caption: "Real-Time Process Animation, Trend Views, Recipes & Alarm Logging",
        image: "/assets/products/iot-solutions/cap-02-wincc-scada.jpg",
      },
      {
        id: "oee",
        label: "OEE & ETP",
        caption: "Live Machine Condition Monitoring, OEE & Environmental Compliance",
        image: "/assets/products/iot-solutions/cap-04-oee-etp.jpg",
      },
      {
        id: "gates",
        label: "Access & Gates",
        caption: "Turnstile Barrier Gates, Smart Parking & Security Access Control",
        image: "/assets/products/iot-solutions/cap-06-parking-turnstiles.jpg",
      },
    ],
    featureCards: [
      {
        title: "PLC Programming",
        sub: "Siemens S7 & Interlocks",
        moduleIdx: 0,
        icon: Cpu,
        accent: "bg-[#0072bc] text-white",
        ring: "hover:border-[#0072bc]/45",
      },
      {
        title: "WinCC SCADA",
        sub: "Live HMI & Alarm Logs",
        moduleIdx: 1,
        icon: Monitor,
        accent: "bg-sky-500 text-white",
        ring: "hover:border-sky-400/50",
      },
      {
        title: "Machine Retrofit",
        sub: "Legacy Sensors & Modbus",
        moduleIdx: 2,
        icon: Wrench,
        accent: "bg-teal-600 text-white",
        ring: "hover:border-teal-400/50",
      },
      {
        title: "OEE & Condition",
        sub: "Real-Time Plant Health",
        moduleIdx: 3,
        icon: Activity,
        accent: "bg-amber-500 text-white",
        ring: "hover:border-amber-400/50",
      },
      {
        title: "Parking & Gates",
        sub: "Turnstiles & Access",
        moduleIdx: 5,
        icon: ShieldCheck,
        accent: "bg-indigo-600 text-white",
        ring: "hover:border-indigo-400/50",
      },
      {
        title: "Custom IoT PCB",
        sub: "Edge Gateways & ERP",
        moduleIdx: 6,
        icon: CircuitBoard,
        accent: "bg-emerald-600 text-white",
        ring: "hover:border-emerald-400/50",
      },
    ],
    stats: [
      { value: "24/7", highlight: "Live", label: "PLC, SCADA & Industrial Sensor Telemetry" },
      { value: "9+", highlight: "Systems", label: "Automation, Condition, Parking, Gates & ERP Sync" },
      { value: "99.9%", highlight: "Uptime", label: "RS-485 Modbus, MQTT & Remote Emergency Support" },
    ],
  },

  "transformer-monitoring": {
    eyebrow: "Suffix IT · Transformer Monitoring System",
    headlineTop: "Protect Transformers,",
    headlineBottom: "Prevent Grid Outages Live",
    summary:
      "Retrofit analog power transformers with real-time oil temperature, oil level, 3-phase voltage/current, power factor, harmonics, and instant overload/phase-loss alarms.",
    bgImage: "/assets/products/transformer-monitoring/hero-bg.jpg",
    browserHost: "stms.suffixit.com",
    railLabel: "TRANSFORMER · LIVE TELEMETRY",
    exploreLabel: "Explore 8 Modules",
    targetSectionId: "modules-workbench",
    slides: [
      {
        id: "telemetry",
        label: "Live Telemetry",
        caption: "Real-Time Oil Temperature, Oil Level, 3-Phase Voltage, Current & Power Factor",
        image: "/assets/products/transformer-monitoring/real-live-telemetry.png",
        contain: true,
      },
      {
        id: "history",
        label: "History Trends",
        caption: "Multi-Phase Voltage, Current, Frequency & Power Factor Historical Graphs",
        image: "/assets/products/transformer-monitoring/real-history-charts.png",
        contain: true,
      },
      {
        id: "alarms",
        label: "Remote Alarms",
        caption: "Instant Overload, Power Factor & Phase-Loss Notification Alerts",
        image: "/assets/products/transformer-monitoring/real-alarm-notifications.png",
        contain: true,
      },
      {
        id: "load",
        label: "3-Phase & PF",
        caption: "Continuous Load Balancing, Active/Reactive Energy & Thermal Protection",
        image: "/assets/products/transformer-monitoring/mod-02-3phase-load-pf.jpg",
      },
    ],
    featureCards: [
      {
        title: "Oil Temp & Level",
        sub: "Thermal & Fluid Sensors",
        moduleIdx: 0,
        icon: Thermometer,
        accent: "bg-[#0072bc] text-white",
        ring: "hover:border-[#0072bc]/45",
      },
      {
        title: "3-Phase & PF",
        sub: "Voltage · Current · kW",
        moduleIdx: 1,
        icon: Zap,
        accent: "bg-sky-500 text-white",
        ring: "hover:border-sky-400/50",
      },
      {
        title: "Harmonics & THD",
        sub: "Power Quality Analysis",
        moduleIdx: 2,
        icon: Waves,
        accent: "bg-teal-600 text-white",
        ring: "hover:border-teal-400/50",
      },
      {
        title: "Remote Alarms",
        sub: "Overload & Phase Loss",
        moduleIdx: 3,
        icon: Bell,
        accent: "bg-amber-500 text-white",
        ring: "hover:border-amber-400/50",
      },
      {
        title: "Outage Alerts",
        sub: "Last-Gasp Power Loss",
        moduleIdx: 4,
        icon: PowerOff,
        accent: "bg-indigo-600 text-white",
        ring: "hover:border-indigo-400/50",
      },
      {
        title: "Fleet & SCADA",
        sub: "Multi-Site GIS View",
        moduleIdx: 7,
        icon: MapPin,
        accent: "bg-emerald-600 text-white",
        ring: "hover:border-emerald-400/50",
      },
    ],
    stats: [
      { value: "24/7", highlight: "Live", label: "Oil Temp, Level, 3-Phase Load & PF Telemetry" },
      { value: "Instant", highlight: "Alarms", label: "Overload, Phase Loss & Thermal Threshold Alerts" },
      { value: "Multi-Site", highlight: "PC & Mobile", label: "Monitor Unlimited Analog Transformers Remotely" },
    ],
  },

  "vehicle-management": {
    eyebrow: "Suffix IT · ANPR Vehicle Management System (VMS)",
    headlineTop: "Automate Vehicle Entry",
    headlineBottom: "With Real-Time ANPR AI",
    summary:
      "AI-powered Automatic Number Plate Recognition (ANPR) & Vehicle Management System—capturing license plates in real time for automated gate entry/exit, authorized & unauthorized alerts, gate passes, and security analytics.",
    bgImage: "/assets/products/vehicle-management/real-03-live-anpr-tracking.jpg",
    browserHost: "vms.suffixit.com",
    railLabel: "ANPR · VEHICLE MANAGEMENT",
    exploreLabel: "Explore 7 Modules",
    targetSectionId: "modules-workbench",
    slides: [
      {
        id: "live-tracking",
        label: "Live ANPR",
        caption: "Live Entry & Exit Gate Cameras with Real-Time Bangla/EN Number Plate OCR",
        image: "/assets/products/vehicle-management/real-03-live-anpr-tracking.jpg",
        contain: true,
      },
      {
        id: "dashboard",
        label: "Dashboard",
        caption: "Real-Time Entry/Exit Counts, Stickered, Authorized & Unauthorized Vehicles",
        image: "/assets/products/vehicle-management/real-02-anpr-dashboard.jpg",
        contain: true,
      },
      {
        id: "logs",
        label: "Vehicle Logs",
        caption: "Searchable Plate Crops, Vehicle Images, Confidence Scores & Gate Pass Actions",
        image: "/assets/products/vehicle-management/real-04-vehicles-logs-gatepass.jpg",
        contain: true,
      },
      {
        id: "zones",
        label: "Multi-Zone",
        caption: "Scalable Multi-Zone Deployment & Downloadable Entry/Exit & Gate Pass Reports",
        image: "/assets/products/vehicle-management/real-01-multi-zone-selector.jpg",
        contain: true,
      },
    ],
    featureCards: [
      {
        title: "High Accuracy AI",
        sub: "Low-Light & Blur OCR",
        moduleIdx: 0,
        icon: Cpu,
        accent: "bg-[#0072bc] text-white",
        ring: "hover:border-[#0072bc]/45",
      },
      {
        title: "Real-Time Gate",
        sub: "Live Entry & Exit Capture",
        moduleIdx: 1,
        icon: Activity,
        accent: "bg-sky-500 text-white",
        ring: "hover:border-sky-400/50",
      },
      {
        title: "Smart Filtering",
        sub: "Vehicle & Plate Focus",
        moduleIdx: 2,
        icon: ShieldCheck,
        accent: "bg-teal-600 text-white",
        ring: "hover:border-teal-400/50",
      },
      {
        title: "Data & Gate Pass",
        sub: "Searchable Logs & Archive",
        moduleIdx: 3,
        icon: ClipboardCheck,
        accent: "bg-amber-500 text-white",
        ring: "hover:border-amber-400/50",
      },
      {
        title: "Instant Alerts",
        sub: "Unauthorized & Stolen",
        moduleIdx: 4,
        icon: Bell,
        accent: "bg-indigo-600 text-white",
        ring: "hover:border-indigo-400/50",
      },
      {
        title: "Multi-Zone Scale",
        sub: "Cameras, Gates & Reports",
        moduleIdx: 5,
        icon: Monitor,
        accent: "bg-emerald-600 text-white",
        ring: "hover:border-emerald-400/50",
      },
    ],
    stats: [
      { value: "Real-Time", highlight: "ANPR OCR", label: "Automatic License Plate Recognition in Any Weather" },
      { value: "Instant", highlight: "Alerts", label: "Unauthorized, Stolen Vehicle & Custom Rule Alarms" },
      { value: "Multi-Zone", highlight: "Scalable", label: "Fixed & Mobile ANPR Cameras, Gate Pass & Reports" },
    ],
  },
};

export default function IotSculptedHero({
  slug,
  onSelectModule,
}: {
  slug: string;
  onSelectModule?: (idx: number) => void;
}) {
  const preset = IOT_HERO_PRESETS[slug];
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [glowPos, setGlowPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  useEffect(() => {
    if (!preset || paused) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % preset.slides.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [paused, preset]);

  if (!preset) return null;

  const activeSlide = preset.slides[slideIdx] ?? preset.slides[0];
  const prevSlide = () =>
    setSlideIdx((prev) => (prev - 1 + preset.slides.length) % preset.slides.length);
  const nextSlide = () => setSlideIdx((prev) => (prev + 1) % preset.slides.length);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    setGlowPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const handleFeatureClick = (e: React.MouseEvent, moduleIdx: number) => {
    e.preventDefault();
    if (onSelectModule) {
      onSelectModule(moduleIdx);
    } else {
      window.dispatchEvent(
        new CustomEvent("select-service-capability", { detail: moduleIdx })
      );
    }
    document
      .getElementById(preset.targetSectionId)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="sec-trans-section relative overflow-x-clip bg-gradient-to-b from-[#f3f8fe] via-white to-white !pt-4 !pb-8 sm:!pt-6 sm:!pb-10 lg:!pt-7 lg:!pb-12 border-b border-sky-100">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* 1. SCULPTED ARCHITECTURAL HERO CANVAS WITH INTERACTIVE BORDER GLOW */}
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
            {/* Meaningful Photorealistic Background */}
            <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
              <Image
                src={preset.bgImage}
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover object-right opacity-[0.22]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#f6fbff]/98 via-[#eef6fe]/90 to-[#dceeff]/74" />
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
              {/* LEFT COLUMN */}
              <div className="flex flex-col justify-center px-5 py-7 sm:px-8 sm:py-9 lg:pl-10 lg:pr-6 lg:py-11 text-center lg:text-left">
                <div className="mx-auto lg:mx-0 mb-3 inline-flex items-center gap-2 rounded-full border border-[#0072bc]/25 bg-white/95 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.13em] text-[#0072bc] shadow-2xs">
                  <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>{preset.eyebrow}</span>
                </div>

                <h1 className="!m-0 text-[clamp(21px,5.6vw,34px)] sm:text-[34px] lg:text-[clamp(28px,2.6vw,37px)] font-black leading-[1.12] tracking-[-0.03em] text-[#061c32]">
                  <span className="block whitespace-nowrap">{preset.headlineTop}</span>
                  <span className="block mt-1.5 whitespace-nowrap bg-gradient-to-r from-[#0072bc] via-[#0284c7] to-[#0ea5e9] bg-clip-text text-transparent">
                    {preset.headlineBottom}
                  </span>
                </h1>

                <p className="mx-auto lg:mx-0 mt-3.5 mb-6 max-w-[490px] text-sm sm:text-[15px] leading-[1.72] text-[#334155] font-medium">
                  {preset.summary}
                </p>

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
                    href={`#${preset.targetSectionId}`}
                    className="group inline-flex items-center gap-2 rounded-full bg-white/95 hover:bg-white text-[#061c32] hover:text-[#0072bc] border border-[#c5ddf5] hover:border-[#0072bc]/40 px-5 py-3 text-xs sm:text-sm font-bold shadow-2xs hover:shadow-sm hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <Sparkles size={14} className="text-[#0072bc]" />
                    <span>{preset.exploreLabel}</span>
                  </a>
                </div>
              </div>

              {/* CENTER/RIGHT COLUMN: Sleek Landscape Tablet Showcase */}
              <div className="flex flex-col justify-center px-5 pb-7 sm:px-8 lg:px-4 lg:py-9">
                {/* Tablet Metallic Outer Chassis */}
                <div className="relative rounded-[28px] sm:rounded-[34px] bg-gradient-to-b from-[#cbd5e1] via-[#94a3b8] to-[#64748b] p-[2.5px] shadow-[0_28px_64px_-18px_rgba(6,28,50,0.48),0_0_0_1px_rgba(255,255,255,0.6)]">
                  {/* Subtle Top Hardware Buttons (Volume / Power) */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-[3px] left-12 h-[3px] w-7 rounded-t-sm bg-slate-400"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-[3px] left-21 h-[3px] w-7 rounded-t-sm bg-slate-400"
                  />

                  {/* Dark Glass Tablet Bezel */}
                  <div className="relative flex items-center rounded-[26px] sm:rounded-[32px] bg-[#09111d] px-3.5 py-2.5 sm:px-5 sm:py-3">
                    {/* Left Bezel Front-Facing Camera Lens */}
                    <div
                      aria-hidden="true"
                      className="hidden sm:flex flex-col items-center justify-center mr-3 shrink-0"
                    >
                      <span className="flex size-2.5 items-center justify-center rounded-full bg-[#1e293b] ring-1 ring-white/15">
                        <span className="size-1 rounded-full bg-sky-400/70" />
                      </span>
                    </div>

                    {/* Tablet Display Screen */}
                    <div className="relative flex-1 overflow-hidden rounded-[14px] sm:rounded-[16px] bg-[#101927] ring-1 ring-white/10">
                      <div className="relative aspect-[16/8.8] w-full overflow-hidden bg-[#18202c]">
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
                              className={
                                activeSlide.contain
                                  ? "object-contain bg-white"
                                  : "object-cover"
                              }
                            />
                          </motion.div>
                        </AnimatePresence>
                      </div>

                      {/* Subtle Tablet Home Gesture Indicator */}
                      <div className="flex justify-center bg-[#0c1624] py-1.5">
                        <span className="h-1 w-20 rounded-full bg-white/25" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Slide Controls Beneath Tablet */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {preset.slides.map((s, i) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSlideIdx(i)}
                        className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all cursor-pointer ${
                          i === slideIdx
                            ? "bg-[#0072bc] text-white shadow-sm"
                            : "bg-white/90 text-[#1e3a5f] border border-[#0072bc]/15 hover:bg-white hover:border-[#0072bc]/35"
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
                      aria-label="Previous view"
                      className="flex size-7 items-center justify-center rounded-full bg-white/90 border border-[#0072bc]/15 text-[#061c32] hover:bg-[#0072bc] hover:text-white transition-colors cursor-pointer"
                    >
                      <ChevronLeft size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={nextSlide}
                      aria-label="Next view"
                      className="flex size-7 items-center justify-center rounded-full bg-white/90 border border-[#0072bc]/15 text-[#061c32] hover:bg-[#0072bc] hover:text-white transition-colors cursor-pointer"
                    >
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>

                <p className="mt-2 text-center text-[11.5px] font-semibold text-[#334155]">
                  {activeSlide.caption}
                </p>
              </div>

              {/* RIGHT VERTICAL BRAND ACCENT RAIL */}
              <div className="hidden lg:flex flex-col items-center justify-between bg-gradient-to-b from-[#061c32] via-[#005a96] to-[#0072bc] py-7 text-white select-none">
                <div className="flex flex-col items-center gap-1.5">
                  {preset.slides.map((s, i) => (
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
                  {preset.railLabel}
                </div>

                <div className="text-[11px] font-mono font-bold text-sky-200">
                  0{slideIdx + 1}/0{preset.slides.length}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. SIX CLICKABLE MAIN FEATURE CARDS */}
        <div className="relative z-20 -mt-5 sm:-mt-6 mx-auto max-w-[1200px] px-2 sm:px-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
            {preset.featureCards.map((card) => {
              const IconComp = card.icon;
              return (
                <a
                  key={card.title}
                  href={`#${preset.targetSectionId}`}
                  onClick={(e) => handleFeatureClick(e, card.moduleIdx)}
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
                    <div className="text-xs sm:text-[13px] font-extrabold text-[#061c32] leading-snug whitespace-nowrap group-hover:text-[#0072bc] transition-colors">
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

        {/* 3. BOTTOM 3-COLUMN EXECUTIVE STAT STRIP */}
        <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0 sm:divide-x divide-slate-200/80 border-t border-slate-100 pt-6 text-center">
          {preset.stats.map((st) => (
            <div key={st.label} className="px-4">
              <div className="text-2xl sm:text-3xl font-black tracking-tight text-[#061c32]">
                {st.value} <span className="text-[#0072bc]">{st.highlight}</span>
              </div>
              <div className="mt-1 text-xs font-medium text-slate-500">{st.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
