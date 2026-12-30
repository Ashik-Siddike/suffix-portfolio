"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import EyebrowTitle from "@/components/ui/EyebrowTitle";
import { motion, useInView, useReducedMotion } from "motion/react";
import {
  Activity,
  ArrowUpRight,
  Building2,
  CalendarRange,
  CheckCircle2,
  Compass,
  Cpu,
  Layers3,
  Quote,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import {
  about,
  ceoMessage,
  fullSpectrumPillars,
  trustedStats,
} from "@/lib/about";

const easeOutLuxury = [0.16, 1, 0.3, 1] as const;

const pillarIcons = {
  layers: Layers3,
  sparkles: Sparkles,
  smartphone: Smartphone,
  cpu: Cpu,
} as const;

/* ─────────────────────────────────────────────────────────────────────────────
   Helper: Animated Numeric Counter for Trusted Metrics
   Parses values like "9+ Years", "50+", "99.9%", "3 ISO" smoothly on viewport entry
   ───────────────────────────────────────────────────────────────────────────── */
function AnimatedMetricValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!isInView || prefersReduced) return;

    const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!match) return;

    const target = parseFloat(match[1]);
    const suffix = match[2] ?? "";
    const decimals = match[1].includes(".") ? match[1].split(".")[1].length : 0;
    const duration = 1250;
    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = target * eased;
      const formatted =
        decimals > 0 ? current.toFixed(decimals) : String(Math.round(current));
      setDisplay(`${formatted}${suffix}`);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, prefersReduced, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefersReduced ? value : display}
    </span>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   Helper: Interactive Pointer-Tracking Spotlight Wrapper
   ───────────────────────────────────────────────────────────────────────────── */
function SpotlightSurface({
  children,
  className = "",
  spotlightColor = "rgba(0, 114, 188, 0.12)",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={() => setPos((p) => ({ ...p, active: false }))}
      style={style}
      className={`relative overflow-hidden ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${pos.x}% ${pos.y}%, ${spotlightColor}, transparent 70%)`,
        }}
      />
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   1. STORY JOURNEY MILESTONES + EDITORIAL VISION & MISSION (Light + Deep Navy Contrast)
   ───────────────────────────────────────────────────────────────────────────── */
const journeyMilestones = [
  { year: "2017", label: "Company Founded", note: "Started with enterprise software & ICT engineering" },
  { year: "2019", label: "Rupantar Product Suite", note: "Launched ERP, HCM, Payroll & Field Force platforms" },
  { year: "2022", label: "ISO Triple Certified", note: "ISO 9001, ISO 27001 & ISO 20000-1 standards" },
  { year: "Now", label: "AI, IoT & Global Scale", note: "Enterprise AI agents, industrial telemetry & cloud" },
];

export function AboutVisionMissionSection() {
  const prefersReduced = useReducedMotion();

  return (
    <div id="our-vision" className="mt-12 md:mt-16 scroll-mt-24 space-y-8 md:space-y-10">
      {/* Horizontal Architectural Journey Timeline Strip — Self-Drawing Rail + Spring Nodes */}
      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: easeOutLuxury }}
        className="relative overflow-hidden rounded-[28px] border border-[#cfe0f2] bg-gradient-to-br from-[#f6faff] via-white to-[#eaf3fe] p-7 sm:p-9 shadow-[0_22px_50px_-22px_rgba(0,114,188,0.22)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0072bc] via-[#38bdf8] to-[#0072bc]"
        />
        {/* Self-drawing horizontal timeline connector line on desktop */}
        <motion.div
          aria-hidden="true"
          initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.95, delay: 0.12, ease: easeOutLuxury }}
          className="pointer-events-none absolute left-12 right-12 top-[68px] hidden h-[2px] origin-left bg-gradient-to-r from-[#0072bc]/35 via-[#38bdf8]/65 to-[#0072bc]/35 lg:block"
        />

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {journeyMilestones.map((item, idx) => (
            <motion.div
              key={item.year}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: prefersReduced ? 0 : 0.14 + idx * 0.14, ease: easeOutLuxury }}
              className="group relative rounded-2xl border border-[#dce9f6]/80 bg-white/80 p-5 shadow-[0_10px_24px_-18px_rgba(6,28,50,0.16)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0072bc]/45 hover:bg-white hover:shadow-[0_18px_36px_-16px_rgba(0,114,188,0.24)]"
            >
              <div className="flex items-center gap-3">
                <motion.span
                  initial={prefersReduced ? { scale: 1 } : { scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    type: "spring",
                    stiffness: 420,
                    damping: 18,
                    delay: prefersReduced ? 0 : 0.18 + idx * 0.14,
                  }}
                  className="relative flex size-7 shrink-0 items-center justify-center rounded-full bg-white ring-2 ring-[#0072bc]/30 shadow-sm transition-transform duration-300 group-hover:scale-110"
                >
                  <span className="size-3 rounded-full bg-gradient-to-br from-[#0072bc] to-[#38bdf8]" />
                </motion.span>
                <span className="inline-flex items-center justify-center rounded-xl border border-[#0072bc]/20 bg-[#eef7ff] px-4 py-1 text-xl sm:text-2xl font-black tracking-tight text-[#0072bc] tabular-nums">
                  {item.year}
                </span>
                <span className="h-px flex-1 bg-gradient-to-r from-[#0072bc]/25 to-transparent lg:hidden" />
              </div>
              <h3 className="mt-4 text-lg sm:text-[19px] font-extrabold tracking-tight text-[#061c32] leading-snug">
                {item.label}
              </h3>
              <p className="mt-2 text-sm sm:text-[14.5px] leading-[1.68] text-[#334155]">
                {item.note}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* High-Contrast Editorial Vision & Mission — Opposing 3D Book-Spread Entry */}
      <div
        className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6"
        style={{ perspective: "1100px" }}
      >
        {/* Vision — Swings in smoothly from the left */}
        <motion.div
          initial={
            prefersReduced
              ? { opacity: 1 }
              : { opacity: 0, x: -46, rotateY: 8, scale: 0.96 }
          }
          whileInView={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: easeOutLuxury }}
          className="lg:col-span-6"
        >
          <SpotlightSurface
            spotlightColor="rgba(0, 114, 188, 0.14)"
            className="group h-full rounded-[30px] border border-[#0072bc]/20 bg-gradient-to-br from-[#eaf4ff] via-white to-[#f4f9ff] p-7 sm:p-9 md:p-10 shadow-[0_22px_52px_-20px_rgba(0,114,188,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0072bc]/45"
          >
            {/* Signature top gradient bar */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#0072bc] via-[#38bdf8] to-[#0072bc]"
            />

            {/* Ghost editorial numeral */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -top-6 select-none font-serif italic text-[130px] leading-none text-[#0072bc]/[0.06]"
            >
              01
            </span>

            <div className="relative z-10 flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#0072bc]/20 bg-white/95 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0072bc] shadow-sm">
                    <Compass size={13} />
                    Our Vision
                  </span>
                  <span className="flex size-10 items-center justify-center rounded-2xl bg-[#0072bc]/10 text-[#0072bc] transition-transform duration-300 group-hover:rotate-12">
                    <Compass size={19} />
                  </span>
                </div>

                <h3 className="mt-6 text-2xl sm:text-[30px] font-extrabold leading-[1.18] tracking-[-0.03em] text-[#061c32]">
                  Technology that{" "}
                  <span className="font-serif italic font-normal text-[#0072bc]">
                    serves society
                  </span>
                </h3>
                <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.82] text-[#2c475d] font-medium">
                  {about.vision}
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-[#0072bc]/[0.12] flex items-center justify-between text-xs font-bold text-[#0072bc]">
                <span>Global ICT Recognition</span>
                <span className="h-1.5 w-10 rounded-full bg-gradient-to-r from-[#0072bc] to-[#38bdf8]" />
              </div>
            </div>
          </SpotlightSurface>
        </motion.div>

        {/* Mission — Swings symmetrically in from the right */}
        <motion.div
          initial={
            prefersReduced
              ? { opacity: 1 }
              : { opacity: 0, x: 46, rotateY: -8, scale: 0.96 }
          }
          whileInView={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: prefersReduced ? 0 : 0.1, ease: easeOutLuxury }}
          className="lg:col-span-6"
        >
          <SpotlightSurface
            spotlightColor="rgba(56, 189, 248, 0.22)"
            className="group h-full rounded-[30px] border border-[#0ea5e9]/25 bg-gradient-to-br from-[#061c32] via-[#093258] to-[#005796] p-7 sm:p-9 md:p-10 text-white shadow-[0_26px_60px_-20px_rgba(6,28,50,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-[#38bdf8]/50"
          >
            {/* Subtle atmospheric architectural visual layer */}
            <Image
              src="/assets/about/suffix-office-team-mentorship.jpg"
              alt=""
              aria-hidden="true"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="pointer-events-none object-cover opacity-20 mix-blend-luminosity transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#061c32]/90 via-[#093258]/80 to-[#005796]/85"
            />

            {/* Ghost editorial numeral */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -top-6 select-none font-serif italic text-[130px] leading-none text-white/[0.06]"
            >
              02
            </span>

            <div className="relative z-10 flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-sky-200 backdrop-blur-md">
                    <Target size={13} />
                    Our Mission
                  </span>
                  <span className="flex size-10 items-center justify-center rounded-2xl bg-white/10 text-sky-300 ring-1 ring-white/15 transition-transform duration-300 group-hover:scale-110">
                    <Target size={19} />
                  </span>
                </div>

                <h3 className="mt-6 text-2xl sm:text-[30px] font-extrabold leading-[1.18] tracking-[-0.03em] text-white">
                  Empowering{" "}
                  <span className="font-serif italic font-normal !text-sky-300">
                    clients &amp; people
                  </span>
                </h3>
                <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.82] text-sky-100/85 font-normal">
                  {about.mission}
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-white/15 flex items-center justify-between text-xs font-bold text-sky-200">
                <span>Client Success · People Growth · Community</span>
                <span className="h-1.5 w-10 rounded-full bg-gradient-to-r from-sky-300 to-cyan-200" />
              </div>
            </div>
          </SpotlightSurface>
        </motion.div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   2. TRUSTED ALL OVER — Animated Counter Monoliths + Industry Proof Ribbon
   ───────────────────────────────────────────────────────────────────────────── */
const statDesign = [
  {
    icon: CalendarRange,
    accent: "#0072bc",
    tint: "#eef7ff",
    border: "rgba(0, 114, 188, 0.24)",
    glow: "rgba(0, 114, 188, 0.16)",
    ghost: "01",
  },
  {
    icon: Building2,
    accent: "#0d9488",
    tint: "#edfcf9",
    border: "rgba(13, 148, 136, 0.24)",
    glow: "rgba(13, 148, 136, 0.15)",
    ghost: "02",
  },
  {
    icon: Activity,
    accent: "#4f46e5",
    tint: "#f2f1ff",
    border: "rgba(79, 70, 229, 0.22)",
    glow: "rgba(79, 70, 229, 0.15)",
    ghost: "03",
  },
  {
    icon: ShieldCheck,
    accent: "#0284c7",
    tint: "#edf9ff",
    border: "rgba(2, 132, 199, 0.24)",
    glow: "rgba(2, 132, 199, 0.16)",
    ghost: "04",
  },
];

const sectorProof = [
  "Government & Public Sector",
  "Telecom Operators",
  "Power & Utilities",
  "Enterprise Conglomerates",
  "FMCG & Distribution",
  "Apparel & Manufacturing",
  "Hospitality",
];

export function AboutTrustedSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="trusted-all-over"
      data-about-self-animated
      className="relative overflow-hidden border-y border-[#d4e6f9] bg-gradient-to-b from-[#edf5fd] via-[#f6faff] to-[#ebf4fc] !py-9 sm:!py-10 md:!py-12 scroll-mt-20"
      aria-labelledby="trusted-title"
    >
      {/* Top luminous hairline sweep */}
      <motion.div
        aria-hidden="true"
        initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: easeOutLuxury }}
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-center bg-gradient-to-r from-transparent via-[#0072bc]/50 to-transparent"
      />

      {/* Radial-masked blueprint dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(rgba(0, 114, 188, 0.16) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 50%, #000 55%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 50%, #000 55%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto w-[calc(100%-32px)] max-w-[1240px] md:w-[calc(100%-64px)]">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 md:mb-12">
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: easeOutLuxury }}
            className="mx-auto max-w-2xl text-center"
          >
            <div className="flex justify-center">
              <EyebrowTitle text="Trusted All Over" />
            </div>
            <h2
              id="trusted-title"
              className="mt-4 text-[clamp(30px,4.2vw,50px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#061c32]"
            >
              Proven reliability across{" "}
              <span className="font-serif italic font-normal text-[#0072bc]">
                critical industries.
              </span>
            </h2>
          </motion.div>
          <motion.p
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: prefersReduced ? 0 : 0.08, ease: easeOutLuxury }}
            className="max-w-[440px] text-sm sm:text-[15px] leading-[1.78] text-[#355269] font-medium"
          >
            From manufacturing conglomerates and telecom carriers to retail
            networks and public-sector agencies, organizations depend on Suffix
            IT for mission-critical daily operations.
          </motion.p>
        </div>

        {/* 4 Sculptural Animated Counter Cards — 3D Perspective Tilt-Up Cascade */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          style={{ perspective: "1000px" }}
        >
          {trustedStats.map((stat, idx) => {
            const design = statDesign[idx % statDesign.length];
            const StatIcon = design.icon;
            return (
              <motion.div
                key={stat.label}
                initial={
                  prefersReduced
                    ? { opacity: 1 }
                    : { opacity: 0, y: 42, rotateX: 26, scale: 0.92 }
                }
                whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.72,
                  delay: prefersReduced ? 0 : idx * 0.09,
                  ease: easeOutLuxury,
                }}
                style={{ transformOrigin: "bottom center" }}
              >
                <SpotlightSurface
                  spotlightColor={design.glow}
                  style={{
                    background: `linear-gradient(170deg, #ffffff 0%, #ffffff 55%, ${design.tint} 100%)`,
                    borderTopColor: design.border,
                    borderRightColor: design.border,
                    borderLeftColor: design.border,
                    borderBottomColor: design.accent,
                  }}
                  className="group h-full rounded-[24px] border-[1.5px] border-b-[3.5px] p-6 sm:p-7 shadow-[0_16px_38px_-16px_rgba(0,114,188,0.18)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_52px_-16px_rgba(0,114,188,0.28)]"
                >
                  <span
                    aria-hidden="true"
                    style={{ color: design.accent }}
                    className="pointer-events-none absolute -right-2 -top-4 select-none font-serif italic text-[82px] leading-none opacity-[0.07]"
                  >
                    {design.ghost}
                  </span>

                  <div className="relative z-10 flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          style={{
                            backgroundColor: design.tint,
                            color: design.accent,
                            borderColor: design.border,
                          }}
                          className="flex size-11 items-center justify-center rounded-2xl border shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
                        >
                          <StatIcon size={20} strokeWidth={2.1} />
                        </span>
                      </div>

                      <div
                        style={{ color: design.accent }}
                        className="mt-5 text-[36px] sm:text-[42px] font-black leading-none tracking-[-0.03em]"
                      >
                        <AnimatedMetricValue value={stat.value} />
                      </div>

                      <h3 className="mt-3 text-[16px] font-extrabold tracking-tight text-[#061c32]">
                        {stat.label}
                      </h3>
                      <p className="mt-1.5 text-[12.5px] sm:text-[13px] leading-[1.65] text-[#4b657a] font-medium">
                        {stat.detail}
                      </p>
                    </div>
                  </div>
                </SpotlightSurface>
              </motion.div>
            );
          })}
        </div>

        {/* Sector Presence Proof Ribbon — Staggered Pill Wave */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: prefersReduced ? 0 : 0.2, ease: easeOutLuxury }}
          className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 rounded-2xl border border-[#cfe2f7] bg-white/80 px-4 py-3.5 backdrop-blur-md shadow-[0_10px_28px_-16px_rgba(0,114,188,0.16)]"
        >
          <span className="mr-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0072bc]">
            Sectors Served:
          </span>
          {sectorProof.map((sector, sIdx) => (
            <motion.span
              key={sector}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.85, y: 8 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                type: "spring",
                stiffness: 360,
                damping: 22,
                delay: prefersReduced ? 0 : 0.26 + sIdx * 0.045,
              }}
              className="rounded-full border border-[#d6e7f7] bg-[#f4f9ff] px-3 py-1 text-[11.5px] font-semibold text-[#1e3a5f]"
            >
              {sector}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   3. FULL-SPECTRUM ECOSYSTEMS — Book-A-Demo Radiant Canvas + 12-Col Bento
   ───────────────────────────────────────────────────────────────────────────── */
const pillarExtras: Record<
  string,
  {
    span: string;
    chips: string[];
    accent: string;
    barGradient: string;
    cornerGlow: string;
    spotlight: string;
    num: string;
  }
> = {
  "Enterprise Software & ERP": {
    span: "lg:col-span-7",
    chips: ["Rupantar ERP", "HCM & Payroll", "Field Force (FFMS)", "Smart POS"],
    accent: "#0068B5",
    barGradient: "linear-gradient(90deg, #0068B5, #38BDF8, #0068B5)",
    cornerGlow: "rgba(56, 189, 248, 0.16)",
    spotlight: "rgba(0, 104, 181, 0.10)",
    num: "01",
  },
  "Enterprise AI & Automation": {
    span: "lg:col-span-5",
    chips: ["Multilingual Chatbots", "AI BI Forecasting", "AI Call Center", "Workflow Agents"],
    accent: "#6d28d9",
    barGradient: "linear-gradient(90deg, #6d28d9, #a78bfa, #0068B5)",
    cornerGlow: "rgba(139, 92, 246, 0.14)",
    spotlight: "rgba(109, 40, 217, 0.09)",
    num: "02",
  },
  "Web, Mobile & Telecom": {
    span: "lg:col-span-5",
    chips: ["Next.js Portals", "Flutter Mobile", "ICX Billing", "EzyComm Voice"],
    accent: "#0d9488",
    barGradient: "linear-gradient(90deg, #0d9488, #34d399, #0068B5)",
    cornerGlow: "rgba(16, 185, 129, 0.14)",
    spotlight: "rgba(13, 148, 136, 0.09)",
    num: "03",
  },
  "Industrial IoT, Cloud & Security": {
    span: "lg:col-span-7",
    chips: ["Transformer Telemetry", "Energy Monitoring", "Managed Cloud", "IT & OT Zero-Trust"],
    accent: "#0284c7",
    barGradient: "linear-gradient(90deg, #0284c7, #38BDF8, #0068B5)",
    cornerGlow: "rgba(14, 165, 233, 0.16)",
    spotlight: "rgba(2, 132, 199, 0.10)",
    num: "04",
  },
};

export function AboutFullSpectrumSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="what-we-build"
      data-about-self-animated
      className="relative overflow-hidden border-y border-slate-200/80 bg-[#F8FAFC] !py-9 sm:!py-10 md:!py-12 text-[#061c32] scroll-mt-20"
      aria-labelledby="spectrum-title"
    >
      {/* Book A Demo Ambient Geometric Shapes & Lighting System */}
      {/* 1. Tech Dot Grid Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-40"
        style={{
          backgroundImage: "radial-gradient(#0068B5 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* 2. Top-Center Radiant Ocean-Blue Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] opacity-45 select-none blur-3xl z-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0, 104, 181, 0.22) 0%, rgba(56, 189, 248, 0.12) 45%, transparent 75%)",
        }}
      />

      {/* 3. Bottom-Right Mint & Cyan Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/4 right-[-10%] w-[600px] h-[600px] opacity-35 select-none blur-3xl z-0 animate-float-reverse"
        style={{
          background:
            "radial-gradient(circle, rgba(16, 185, 129, 0.14) 0%, rgba(0, 104, 181, 0.08) 50%, transparent 75%)",
        }}
      />

      {/* 4. Large Silver-Sky Orbital Decorative Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[650px] h-[650px] rounded-full border border-sky-400/15 border-dashed animate-orbit-spin z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-12 w-[420px] h-[420px] rounded-full border border-sky-500/10 z-0"
      />

      <div className="relative z-10 mx-auto w-[calc(100%-32px)] max-w-[1240px] md:w-[calc(100%-64px)]">
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: easeOutLuxury }}
          className="flex flex-col items-center text-center gap-5 mb-12 md:mb-14"
        >
          <div className="mx-auto max-w-3xl text-center">
            <div className="flex justify-center">
              <EyebrowTitle text="Full-Spectrum Technology Partner" />
            </div>
            <h2
              id="spectrum-title"
              className="mt-4 text-[clamp(30px,4.3vw,52px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#061c32]"
            >
              Beyond code: Software, AI, IoT{" "}
              <span className="font-serif italic font-normal text-[#0068B5]">
                &amp; cloud ecosystems.
              </span>
            </h2>
          </div>
          <p className="max-w-[440px] text-sm sm:text-[15.5px] leading-[1.78] text-[#355269] font-medium">
            We are a full-stack technology partner—building enterprise
            software, AI automation, web &amp; mobile apps, industrial IoT, and
            resilient cloud infrastructure under one roof.
          </p>
        </motion.div>

        {/* Asymmetric 12-Column Interactive Spotlight Bento Grid — Corner-Converging Blueprint Assembly */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6">
          {fullSpectrumPillars.map((pillar, idx) => {
            const IconComp = pillarIcons[pillar.icon];
            const extra = pillarExtras[pillar.title] ?? {
              span: "lg:col-span-6",
              chips: [],
              accent: "#0068B5",
              barGradient: "linear-gradient(90deg, #0068B5, #38BDF8, #0068B5)",
              cornerGlow: "rgba(56, 189, 248, 0.16)",
              spotlight: "rgba(0, 104, 181, 0.10)",
              num: `0${idx + 1}`,
            };

            const quadrantOffsets = [
              { x: -42, y: -24 },
              { x: 42, y: -24 },
              { x: -42, y: 28 },
              { x: 42, y: 28 },
            ];
            const offset = quadrantOffsets[idx % quadrantOffsets.length];

            return (
              <motion.div
                key={pillar.title}
                initial={
                  prefersReduced
                    ? { opacity: 1 }
                    : { opacity: 0, x: offset.x, y: offset.y, scale: 0.94 }
                }
                whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{
                  duration: 0.78,
                  delay: prefersReduced ? 0 : idx * 0.08,
                  ease: easeOutLuxury,
                }}
                className={extra.span}
              >
                <Link href={pillar.href} className="block h-full">
                  <SpotlightSurface
                    spotlightColor={extra.spotlight}
                    className="group flex h-full min-h-[270px] flex-col justify-between rounded-[28px] border border-slate-200/90 bg-white/95 p-7 sm:p-8 md:p-9 shadow-[0_22px_54px_-18px_rgba(0,104,181,0.12),0_4px_16px_rgba(15,23,42,0.04)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0068B5]/35 hover:shadow-[0_28px_64px_-18px_rgba(0,104,181,0.22)]"
                  >
                    {/* Top signature gradient bar — draws left-to-right on entry */}
                    <motion.div
                      aria-hidden="true"
                      initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{
                        duration: 0.85,
                        delay: prefersReduced ? 0 : 0.25 + idx * 0.08,
                        ease: easeOutLuxury,
                      }}
                      className="pointer-events-none absolute top-0 inset-x-0 h-[3px] origin-left"
                      style={{ background: extra.barGradient }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-20 -right-20 h-52 w-52 rounded-full blur-2xl"
                      style={{
                        background: `radial-gradient(circle, ${extra.cornerGlow} 0%, transparent 72%)`,
                      }}
                    />

                    {/* Subtle oversized ghost index */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-2 -bottom-6 select-none font-serif italic text-[128px] leading-none text-[#0068B5]/[0.05] transition-transform duration-500 group-hover:scale-105"
                    >
                      {extra.num}
                    </span>

                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span
                            style={{
                              color: extra.accent,
                              backgroundColor: `${extra.accent}12`,
                              borderColor: `${extra.accent}2e`,
                            }}
                            className="flex size-11 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-110"
                          >
                            <IconComp size={20} />
                          </span>
                          <span
                            style={{ color: extra.accent }}
                            className="text-[11px] font-extrabold uppercase tracking-[0.15em]"
                          >
                            {pillar.tag}
                          </span>
                        </div>

                        <span className="flex size-10 items-center justify-center rounded-full border border-slate-200 bg-[#F8FAFC] text-[#061c32] transition-all duration-300 group-hover:border-[#0068B5] group-hover:bg-[#0068B5] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                          <ArrowUpRight size={17} />
                        </span>
                      </div>

                      <h3 className="mt-6 text-xl sm:text-[25px] font-extrabold tracking-[-0.02em] text-[#061c32] leading-snug">
                        {pillar.title}
                      </h3>
                      <p className="mt-3 max-w-[540px] text-[14px] sm:text-[15px] leading-[1.78] text-[#475569]">
                        {pillar.text}
                      </p>
                    </div>

                    {/* Capability tags + Explore cue */}
                    <div className="relative z-10 mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-5">
                      <div className="flex flex-wrap gap-2">
                        {extra.chips.map((chip) => (
                          <span
                            key={chip}
                            className="rounded-lg border border-slate-200/90 bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-semibold text-[#1e3a5f] transition-colors duration-200 group-hover:border-[#0068B5]/25 group-hover:bg-[#eef7ff]"
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                      <span
                        style={{ color: extra.accent }}
                        className="text-xs font-bold tracking-wide opacity-90 group-hover:opacity-100"
                      >
                        Explore →
                      </span>
                    </div>
                  </SpotlightSurface>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   4. MESSAGE FROM OUR FOUNDER & CEO — Magazine-Grade Editorial Leadership Spread
   ───────────────────────────────────────────────────────────────────────────── */
export function AboutCeoMessageSection() {
  const prefersReduced = useReducedMotion();

  const quoteSentences = ceoMessage.quote.split(". ");
  const leadSentence = quoteSentences[0] + ".";
  const restQuote = quoteSentences.slice(1).join(". ");

  return (
    <section
      id="ceo-message"
      data-about-self-animated
      className="relative overflow-hidden bg-white !py-9 sm:!py-10 md:!py-12 border-b border-[#e5eef8] scroll-mt-20"
      aria-labelledby="ceo-title"
    >
      {/* Quiet architectural light wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 h-[520px] w-[520px] rounded-full bg-gradient-to-bl from-[#e6f3ff] via-[#f4f9ff] to-transparent blur-3xl opacity-80"
      />

      <div className="relative z-10 mx-auto w-[calc(100%-32px)] max-w-[1240px] md:w-[calc(100%-64px)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Sculptural Editorial Portrait Frame — Bottom-Up Magazine Cover Curtain Unmask */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[420px] lg:max-w-none">
              {/* Architectural offset backdrop plate glides diagonally behind portrait */}
              <motion.div
                aria-hidden="true"
                initial={
                  prefersReduced
                    ? { opacity: 1 }
                    : { opacity: 0, x: -24, y: 24 }
                }
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.85, delay: 0.15, ease: easeOutLuxury }}
                className="pointer-events-none absolute -bottom-4 -left-4 right-5 top-5 rounded-[30px] bg-gradient-to-br from-[#0072bc]/18 via-[#38bdf8]/12 to-[#e8f3fc] border border-[#0072bc]/15"
              />

              <motion.div
                initial={
                  prefersReduced
                    ? { opacity: 1 }
                    : {
                        opacity: 0,
                        clipPath: "inset(100% 0% 0% 0% round 28px)",
                      }
                }
                whileInView={{
                  opacity: 1,
                  clipPath: "inset(0% 0% 0% 0% round 28px)",
                }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.95, ease: easeOutLuxury }}
                className="group relative overflow-hidden rounded-[28px] border border-[#0072bc]/20 bg-[#061c32] shadow-[0_30px_70px_-24px_rgba(6,28,50,0.34)]"
              >
                <motion.div
                  initial={prefersReduced ? { scale: 1 } : { scale: 1.12 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 1.1, ease: easeOutLuxury }}
                  className="relative aspect-[4/5] w-full overflow-hidden"
                >
                  <Image
                    src={ceoMessage.image}
                    alt={`${ceoMessage.name} — ${ceoMessage.role}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  {/* Editorial dark gradient bottom scrim */}
                  <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#041426]/95 via-[#041426]/55 to-transparent" />

                  {/* Top-Right Est. Stamp */}
                  <div className="absolute right-4 top-4 rounded-full border border-white/25 bg-[#041426]/50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-sky-200 backdrop-blur-md">
                    Since 2017
                  </div>

                  {/* Frosted Editorial Nameplate */}
                  <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/18 bg-white/10 p-4 text-white backdrop-blur-md">
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-sky-300">
                      Managing Director &amp; CEO
                    </p>
                    <p className="mt-1 text-lg sm:text-xl font-extrabold tracking-tight text-white leading-tight">
                      {ceoMessage.name}
                    </p>
                    <p className="mt-0.5 text-xs text-sky-100/80">
                      Suffix IT Limited
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Right: Editorial Pull-Quote & Wet-Ink Calligraphic Signature */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: prefersReduced ? 0 : 0.12, ease: easeOutLuxury }}
            className="lg:col-span-7 relative"
          >
            {/* Large decorative Instrument Serif quotation mark rotates gently in */}
            <motion.span
              aria-hidden="true"
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.55, rotate: -16 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, delay: 0.18, ease: easeOutLuxury }}
              className="pointer-events-none absolute -left-3 -top-10 select-none font-serif italic text-[140px] leading-none text-[#0072bc]/[0.08]"
            >
              &ldquo;
            </motion.span>

            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#0072bc]/20 bg-[#f0f7fe] px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0072bc]">
                <Quote size={12} />
                Founder&apos;s Note
              </span>

              <h2
                id="ceo-title"
                className="mt-4 text-[clamp(30px,4vw,46px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#061c32]"
              >
                Message from our{" "}
                <span className="font-serif italic font-normal text-[#0072bc]">
                  Founder &amp; CEO
                </span>
              </h2>

              {/* Lead Pull-Quote */}
              <blockquote className="mt-6 space-y-4">
                <p className="text-[20px] sm:text-[23px] font-bold leading-[1.45] tracking-[-0.015em] text-[#061c32]">
                  &ldquo;{leadSentence}
                </p>
                <p className="text-[15.5px] sm:text-[16.5px] leading-[1.85] text-[#3c566b] font-medium">
                  {restQuote}&rdquo;
                </p>
              </blockquote>

              {/* Editorial Calligraphic Signature — Left-to-Right Ink Unmask */}
              <div className="mt-7 flex flex-wrap items-end justify-between gap-4 border-t border-[#e2edf7] pt-6">
                <div>
                  <motion.div
                    initial={
                      prefersReduced
                        ? { opacity: 1 }
                        : { clipPath: "inset(0 100% 0 0)", opacity: 0 }
                    }
                    whileInView={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.95, delay: prefersReduced ? 0 : 0.22, ease: easeOutLuxury }}
                    className="font-serif italic text-[30px] sm:text-[34px] leading-none text-[#0072bc]"
                  >
                    {ceoMessage.name}
                  </motion.div>
                  <div className="mt-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#60778a]">
                    {ceoMessage.role}
                  </div>
                </div>
              </div>

              {/* Clean Architectural Credential Strip — Staggered Spring Tiles */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {ceoMessage.highlights.map((item, cIdx) => (
                  <motion.div
                    key={item}
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.94 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.55,
                      delay: prefersReduced ? 0 : 0.28 + cIdx * 0.08,
                      ease: easeOutLuxury,
                    }}
                    className="flex items-start gap-2.5 rounded-2xl border border-[#dce9f6] bg-[#f8fbff] p-3.5"
                  >
                    <CheckCircle2
                      size={16}
                      className="mt-0.5 shrink-0 text-[#0072bc]"
                    />
                    <span className="text-xs font-semibold leading-snug text-[#17334a]">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   5. LIFE AT SUFFIX IT — Cinematic Multi-Photo Editorial Culture Mosaic
   ───────────────────────────────────────────────────────────────────────────── */
const culturePillars = [
  {
    title: "Collaborative Craft",
    text: "Engineers, designers, and domain leads sit together to solve real business problems.",
  },
  {
    title: "Shared Learning",
    text: "Weekly architecture reviews, curiosity-driven R&D, and open mentorship across squads.",
  },
  {
    title: "Built to Belong",
    text: "Long-term careers, celebrated milestones, and a culture where every voice shapes the product.",
  },
];

export function AboutLifeSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="culture"
      data-about-self-animated
      className="relative overflow-hidden bg-gradient-to-b from-[#f3f8ff] via-[#eef6fe] to-[#f7fbff] border-b border-[#dce9f6] !py-9 sm:!py-10 md:!py-12 scroll-mt-20"
      aria-labelledby="culture-title"
    >
      <div className="relative z-10 mx-auto w-[calc(100%-32px)] max-w-[1240px] md:w-[calc(100%-64px)]">
        {/* Top Editorial Header */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: easeOutLuxury }}
          className="mb-10 md:mb-12 flex flex-col items-center text-center gap-5"
        >
          <div className="mx-auto max-w-3xl text-center">
            <div className="flex justify-center">
              <EyebrowTitle text="Life at Suffix IT" />
            </div>
            <h2
              id="culture-title"
              className="mt-4 text-[clamp(30px,4.4vw,52px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#061c32]"
            >
              Good solutions start{" "}
              <span className="font-serif italic font-normal text-[#0072bc]">
                with the right people.
              </span>
            </h2>
          </div>

          <p className="max-w-[440px] text-sm sm:text-[15px] leading-[1.78] text-[#3d586e] font-medium">
            Our work brings software, engineering, and client support together.
            We value practical thinking, shared learning, and a deep
            understanding of the people who rely on our systems every day.
          </p>
        </motion.div>

        {/* Asymmetric Award-Winning Culture Bento Mosaic — Widescreen Cinema Shutter + Counter-Tilt Deck */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6">
          {/* Main Hero Team Panorama (8 Cols) — Center-Out Widescreen Aperture Unmask */}
          <motion.figure
            initial={
              prefersReduced
                ? { opacity: 1 }
                : {
                    opacity: 0,
                    clipPath: "inset(10% 8% 10% 8% round 30px)",
                    scale: 0.96,
                  }
            }
            whileInView={{
              opacity: 1,
              clipPath: "inset(0% 0% 0% 0% round 30px)",
              scale: 1,
            }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.95, ease: easeOutLuxury }}
            className="group relative lg:col-span-8 m-0 overflow-hidden rounded-[30px] border border-[#0072bc]/15 bg-[#061c32] shadow-[0_26px_64px_-22px_rgba(6,28,50,0.28)]"
          >
            <div className="relative flex flex-col w-full lg:h-full lg:min-h-[450px]">
              <div className="relative aspect-[7/5] sm:aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[450px] w-full overflow-hidden">
                <Image
                  src="/assets/about/suffix-it-team-culture.jpg"
                  alt="Suffix IT team together — One Team, Shared Ambition"
                  fill
                  sizes="(max-width: 1024px) 100vw, 68vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />

                {/* Top-Left Real Moment Badge */}
                <div className="absolute left-3 top-3 sm:left-5 sm:top-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#041426]/55 px-3 py-1 sm:px-3.5 sm:py-1.5 text-[10px] sm:text-[11px] font-bold text-white backdrop-blur-md">
                  <span className="size-1.5 sm:size-2 rounded-full bg-emerald-400" />
                  <span>Life at Suffix IT</span>
                </div>
              </div>

              {/* Mobile: sits cleanly BELOW the photo so no faces are covered. Tablet/Desktop: floating glass caption */}
              <figcaption
                style={{ backgroundColor: "rgba(4, 20, 38, 0.92)" }}
                className="flex flex-col sm:absolute sm:inset-x-5 sm:bottom-5 sm:flex-row sm:items-end sm:justify-between gap-2 sm:gap-3 border-t border-white/15 sm:border sm:rounded-2xl p-4 sm:p-5 text-white sm:backdrop-blur-md sm:shadow-lg"
              >
                <div>
                  <span className="block text-sm sm:text-base font-extrabold tracking-tight text-white">
                    One Team. Shared Ambition.
                  </span>
                  <span className="mt-0.5 block text-xs text-sky-100/80">
                    Suffix IT Limited · Engineering &amp; Delivery Team
                  </span>
                </div>
                <span className="font-serif italic text-lg sm:text-2xl text-sky-200 leading-tight">
                  Practical craft. Shared progress.
                </span>
              </figcaption>
            </div>
          </motion.figure>

          {/* Right Column: Royal-Blue Culture Manifesto Card (4 Cols) — Editorial Tilt Slide */}
          <motion.div
            initial={
              prefersReduced
                ? { opacity: 1 }
                : { opacity: 0, x: 42, rotate: 2, scale: 0.95 }
            }
            whileInView={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.82, delay: prefersReduced ? 0 : 0.1, ease: easeOutLuxury }}
            className="lg:col-span-4 flex flex-col justify-between rounded-[30px] border border-[#0284c7]/30 bg-gradient-to-br from-[#061c32] via-[#004e89] to-[#0072bc] p-7 sm:p-8 text-white shadow-[0_26px_60px_-20px_rgba(0,114,188,0.4)] relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full bg-sky-300/20 blur-3xl"
            />
            <div className="relative z-10">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-sky-200">
                Our Culture Code
              </span>
              <h3 className="mt-3 text-2xl sm:text-[26px] font-extrabold leading-[1.18] tracking-tight text-white">
                Working together.{" "}
                <span className="font-serif italic font-normal !text-sky-200">
                  Growing together.
                </span>
              </h3>

              <div className="mt-6 space-y-4">
                {culturePillars.map((pillar, i) => (
                  <motion.div
                    key={pillar.title}
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: 22 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.55,
                      delay: prefersReduced ? 0 : 0.22 + i * 0.09,
                      ease: easeOutLuxury,
                    }}
                    className="rounded-2xl border border-white/[0.12] bg-white/[0.07] p-4 backdrop-blur-sm"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-[11px] font-extrabold text-sky-300">
                        0{i + 1}
                      </span>
                      <span className="text-sm font-bold text-white">
                        {pillar.title}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-sky-100/80">
                      {pillar.text}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            <Link
              href="/career"
              className="relative z-10 mt-6 inline-flex items-center justify-between rounded-full border border-white/25 bg-white/[0.12] px-5 py-3 text-xs font-bold text-white transition-all duration-300 hover:bg-white hover:text-[#0072bc]"
            >
              <span>Join our engineering team</span>
              <ArrowUpRight size={16} />
            </Link>
          </motion.div>

          {/* Bottom Secondary Photography Strip (6 + 6 Cols) — Opposing Editorial Counter-Tilt */}
          <motion.figure
            initial={
              prefersReduced
                ? { opacity: 1 }
                : { opacity: 0, x: -38, rotate: -2.2, scale: 0.96 }
            }
            whileInView={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.78, delay: prefersReduced ? 0 : 0.08, ease: easeOutLuxury }}
            className="group relative lg:col-span-6 m-0 h-[240px] sm:h-[280px] overflow-hidden rounded-[26px] border border-[#0072bc]/15 bg-[#dce8f5] shadow-[0_18px_44px_-18px_rgba(6,28,50,0.18)]"
          >
            <Image
              src={about.images.collaboration}
              alt="Suffix IT engineers collaborating on product architecture"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#041426]/85 via-[#041426]/45 to-transparent" />
            <figcaption className="absolute inset-x-5 bottom-4 flex items-center justify-between text-white [text-shadow:0_2px_8px_rgba(0,0,0,0.85)]">
              <div>
                <span className="block text-sm font-bold">Cross-Functional Squads</span>
                <span className="text-[11px] text-sky-100/80">
                  Software, AI, IoT &amp; delivery aligned daily
                </span>
              </div>
              <span className="rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm">
                Collaboration
              </span>
            </figcaption>
          </motion.figure>

          <motion.figure
            initial={
              prefersReduced
                ? { opacity: 1 }
                : { opacity: 0, x: 38, rotate: 2.2, scale: 0.96 }
            }
            whileInView={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.78, delay: prefersReduced ? 0 : 0.16, ease: easeOutLuxury }}
            className="group relative lg:col-span-6 m-0 h-[240px] sm:h-[280px] overflow-hidden rounded-[26px] border border-[#0072bc]/15 bg-[#dce8f5] shadow-[0_18px_44px_-18px_rgba(6,28,50,0.18)]"
          >
            <Image
              src={about.images.detail}
              alt="Craft and engineering precision in every Suffix IT build"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#041426]/85 via-[#041426]/45 to-transparent" />
            <figcaption className="absolute inset-x-5 bottom-4 flex items-center justify-between text-white [text-shadow:0_2px_8px_rgba(0,0,0,0.85)]">
              <div>
                <span className="block text-sm font-bold">Hardware &amp; IoT R&amp;D Lab</span>
                <span className="text-[11px] text-sky-100/80">
                  Embedded sensors, edge gateways &amp; rigorous QA
                </span>
              </div>
              <span className="rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm">
                IoT &amp; Engineering
              </span>
            </figcaption>
          </motion.figure>

          {/* Third Row: 4-Photo Real Office Culture Strip */}
          <div className="lg:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                src: "/assets/about/IMG_1854.JPG",
                title: "Building Brands That Matter",
                tag: "Product Craft",
              },
              {
                src: "/assets/about/IMG_1912.JPG",
                title: "Mentorship & Code Reviews",
                tag: "Leadership",
              },
              {
                src: "/assets/about/IMG_1921.JPG",
                title: "Think Outside The Box",
                tag: "Culture",
              },
              {
                src: "/assets/about/suffix-office-build-whats-next.jpg",
                title: "Together We Build What's Next",
                tag: "Teamwork",
              },
            ].map((photo) => (
              <figure
                key={photo.src}
                className="group relative m-0 h-[210px] overflow-hidden rounded-[22px] border border-[#0072bc]/15 bg-[#dce8f5] shadow-[0_14px_34px_-16px_rgba(6,28,50,0.18)]"
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#041426]/85 via-[#041426]/45 to-transparent" />
                <figcaption className="absolute inset-x-4 bottom-3.5 text-white [text-shadow:0_2px_8px_rgba(0,0,0,0.85)]">
                  <span className="inline-block rounded-full border border-white/25 bg-white/15 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wider backdrop-blur-sm mb-1">
                    {photo.tag}
                  </span>
                  <span className="block text-xs sm:text-[13px] font-bold leading-snug">
                    {photo.title}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
