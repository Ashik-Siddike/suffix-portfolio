"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  CircleDot,
  Cpu,
  Layers3,
  MoveUpRight,
  Quote,
  Smartphone,
  Sparkles,
} from "lucide-react";
import {
  about,
  ceoMessage,
  fullSpectrumPillars,
  trustedStats,
} from "@/lib/about";

const easeOutLuxury = [0.22, 1, 0.36, 1] as const;

const pillarIcons = {
  layers: Layers3,
  sparkles: Sparkles,
  smartphone: Smartphone,
  cpu: Cpu,
} as const;

export function AboutVisionMissionSection() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      id="our-vision"
      className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 scroll-mt-24"
    >
      <motion.article
        initial={
          prefersReduced
            ? { opacity: 1 }
            : { opacity: 0, y: 26, scale: 0.96, filter: "blur(6px)" }
        }
        whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: easeOutLuxury }}
        whileHover={prefersReduced ? undefined : { y: -5 }}
        className="group relative overflow-hidden rounded-[28px] border border-[#0072bc]/18 bg-gradient-to-br from-[#eaf3fc] via-white to-[#f4f9ff] p-7 sm:p-9 shadow-[0_18px_44px_-18px_rgba(0,114,188,0.2)] transition-[border-color,box-shadow] duration-300 hover:border-[#0072bc]/40 hover:shadow-[0_24px_54px_-16px_rgba(0,114,188,0.28)]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-y-6 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/75 to-transparent opacity-0 transition-all duration-700 group-hover:left-[125%] group-hover:opacity-100"
        />
        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0072bc]/20 bg-white/90 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0072bc] shadow-2xs">
            <CircleDot size={13} />
            Our Vision
          </span>
          <h3 className="mt-4 text-2xl sm:text-[26px] font-extrabold tracking-[-0.025em] text-[#061c32]">
            Technology that{" "}
            <span className="font-serif italic font-normal text-[#0072bc]">
              serves society
            </span>
          </h3>
          <p className="mt-3 text-[15px] leading-[1.8] text-[#2a455a]">
            {about.vision}
          </p>
        </div>
      </motion.article>

      <motion.article
        initial={
          prefersReduced
            ? { opacity: 1 }
            : { opacity: 0, y: 26, scale: 0.96, filter: "blur(6px)" }
        }
        whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, delay: 0.1, ease: easeOutLuxury }}
        whileHover={prefersReduced ? undefined : { y: -5 }}
        className="group relative overflow-hidden rounded-[28px] border border-[#0072bc]/18 bg-gradient-to-br from-[#ede8fa]/70 via-white to-[#f0f7fe] p-7 sm:p-9 shadow-[0_18px_44px_-18px_rgba(0,114,188,0.18)] transition-[border-color,box-shadow] duration-300 hover:border-[#0072bc]/40 hover:shadow-[0_24px_54px_-16px_rgba(0,114,188,0.26)]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-y-6 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/75 to-transparent opacity-0 transition-all duration-700 group-hover:left-[125%] group-hover:opacity-100"
        />
        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#6d48e5]/20 bg-white/90 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#5b38d1] shadow-2xs">
            <MoveUpRight size={13} />
            Our Mission
          </span>
          <h3 className="mt-4 text-2xl sm:text-[26px] font-extrabold tracking-[-0.025em] text-[#061c32]">
            Empowering{" "}
            <span className="font-serif italic font-normal text-[#0072bc]">
              clients &amp; people
            </span>
          </h3>
          <p className="mt-3 text-[15px] leading-[1.8] text-[#2a455a]">
            {about.mission}
          </p>
        </div>
      </motion.article>
    </div>
  );
}

export function AboutTrustedSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="trusted-all-over"
      className="relative overflow-hidden border-y border-[#d2e3f6] bg-gradient-to-b from-[#eaf3fc] via-[#f3f8ff] to-[#e7f1fb] !py-8 sm:!py-10 md:!py-12 scroll-mt-20"
      aria-labelledby="trusted-title"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(0, 114, 188, 0.14) 1px, transparent 0)",
          backgroundSize: "30px 30px",
        }}
      />

      <div className="relative z-10 mx-auto w-[calc(100%-32px)] max-w-[1240px] md:w-[calc(100%-64px)]">
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: easeOutLuxury }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0072bc]/20 bg-white/90 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0072bc] shadow-xs">
              <span className="size-1.5 rounded-full bg-[#0072bc]" />
              Trusted All Over
            </span>
            <h2
              id="trusted-title"
              className="mt-3.5 text-[clamp(30px,4vw,48px)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#061c32]"
            >
              Proven reliability across{" "}
              <span className="font-serif italic font-normal text-[#0072bc]">
                critical industries.
              </span>
            </h2>
          </div>
          <p className="max-w-[440px] text-sm sm:text-[15px] leading-[1.75] text-[#2c485e] font-medium">
            From manufacturing conglomerates and telecom carriers to retail
            networks and public-sector agencies, organizations trust Suffix IT
            for mission-critical systems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {trustedStats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, y: 28, scale: 0.94, filter: "blur(6px)" }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: prefersReduced ? 0 : 0.07 * idx,
                ease: easeOutLuxury,
              }}
              whileHover={prefersReduced ? undefined : { y: -5 }}
              className="group relative overflow-hidden rounded-[24px] border border-[#cfe2f7] bg-white/95 p-6 sm:p-7 shadow-[0_14px_36px_-16px_rgba(0,114,188,0.18)] transition-[border-color,box-shadow] duration-300 hover:border-[#0072bc]/45 hover:shadow-[0_22px_48px_-14px_rgba(0,114,188,0.28)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#0072bc]/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <div className="flex items-center justify-between">
                <span className="text-3xl sm:text-[38px] font-extrabold tracking-tight text-[#0072bc] leading-none tabular-nums">
                  {stat.value}
                </span>
                <span className="flex size-9 items-center justify-center rounded-xl bg-[#e8f3fc] text-[#0072bc] transition-transform duration-300 group-hover:scale-110">
                  <Award size={18} />
                </span>
              </div>
              <h3 className="mt-4 text-base font-extrabold tracking-tight text-[#061c32]">
                {stat.label}
              </h3>
              <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#4f697d]">
                {stat.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutFullSpectrumSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="what-we-build"
      className="relative overflow-hidden bg-gradient-to-br from-[#061c32] via-[#004e89] to-[#0072bc] !py-8 sm:!py-10 md:!py-12 text-white scroll-mt-20"
      aria-labelledby="spectrum-title"
    >
      {/* Atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 size-[540px] rounded-full bg-[#38bdf8]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 size-[480px] rounded-full bg-[#0284c7]/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-[calc(100%-32px)] max-w-[1240px] md:w-[calc(100%-64px)]">
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: easeOutLuxury }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-sky-200 backdrop-blur-md">
              <span className="size-1.5 rounded-full bg-sky-300" />
              Full-Spectrum Software Company
            </span>
            <h2
              id="spectrum-title"
              className="mt-3.5 text-[clamp(30px,4vw,48px)] font-extrabold leading-[1.12] tracking-[-0.03em] text-white"
            >
              Beyond code: Software, AI, IoT{" "}
              <span className="font-serif italic font-normal text-sky-200">
                &amp; cloud ecosystems.
              </span>
            </h2>
          </div>
          <p className="max-w-[440px] text-sm sm:text-[15px] leading-[1.75] text-sky-100/85">
            We are a full-stack technology partner—building enterprise
            software, AI automation, web &amp; mobile apps, industrial IoT, and
            resilient cloud infrastructure under one roof.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {fullSpectrumPillars.map((pillar, idx) => {
            const IconComp = pillarIcons[pillar.icon];
            return (
              <motion.div
                key={pillar.title}
                initial={
                  prefersReduced
                    ? { opacity: 1 }
                    : { opacity: 0, y: 28, scale: 0.96 }
                }
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.6,
                  delay: prefersReduced ? 0 : 0.08 * idx,
                  ease: easeOutLuxury,
                }}
                whileHover={prefersReduced ? undefined : { y: -5 }}
              >
                <Link
                  href={pillar.href}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-white/15 bg-white/[0.08] p-7 sm:p-8 backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300 hover:border-sky-300/45 hover:bg-white/[0.13] hover:shadow-[0_24px_50px_-16px_rgba(0,0,0,0.35)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sky-200">
                        <IconComp size={13} />
                        {pillar.tag}
                      </span>
                      <span className="flex size-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all duration-300 group-hover:bg-white group-hover:text-[#0072bc] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight size={16} />
                      </span>
                    </div>
                    <h3 className="mt-5 text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.75] text-sky-100/80">
                      {pillar.text}
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function AboutCeoMessageSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="ceo-message"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#f7fbff] to-white !py-8 sm:!py-10 md:!py-12 border-b border-[#e5eef8] scroll-mt-20"
      aria-labelledby="ceo-title"
    >
      <div className="relative z-10 mx-auto w-[calc(100%-32px)] max-w-[1240px] md:w-[calc(100%-64px)]">
        <motion.div
          initial={
            prefersReduced ? { opacity: 1 } : { opacity: 0, y: 28, scale: 0.98 }
          }
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: easeOutLuxury }}
          className="relative overflow-hidden rounded-[32px] border border-[#0072bc]/18 bg-white p-6 sm:p-10 md:p-12 shadow-[0_24px_65px_-22px_rgba(0,114,188,0.2)]"
        >
          <div
            className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-[#0072bc]/8 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* CEO Portrait */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.08, ease: easeOutLuxury }}
              className="lg:col-span-4"
            >
              <div className="group relative overflow-hidden rounded-[26px] border border-[#0072bc]/20 bg-[#eaf3fc] p-2.5 shadow-[0_18px_40px_-16px_rgba(0,114,188,0.24)]">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[18px] bg-slate-100">
                  <Image
                    src={ceoMessage.image}
                    alt={`${ceoMessage.name} — ${ceoMessage.role}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 340px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061c32]/90 via-[#061c32]/50 to-transparent p-4 pt-12 text-white">
                    <span className="inline-block rounded-full bg-[#0072bc] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      MD &amp; CEO
                    </span>
                    <p className="mt-1.5 text-base font-extrabold leading-tight">
                      {ceoMessage.name}
                    </p>
                    <p className="text-[11px] text-sky-100/85">
                      Suffix IT Limited
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* CEO Message Copy */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.14, ease: easeOutLuxury }}
              className="lg:col-span-8"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#0072bc]/20 bg-[#f0f7fe] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0072bc]">
                <span className="size-1.5 rounded-full bg-[#0072bc]" />
                Leadership Perspective
              </span>
              <h2
                id="ceo-title"
                className="mt-3.5 text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-[-0.025em] text-[#061c32]"
              >
                Message from our{" "}
                <span className="font-serif italic font-normal text-[#0072bc]">
                  Founder &amp; CEO
                </span>
              </h2>

              <blockquote className="mt-5 relative pl-6 border-l-[3px] border-[#0072bc]">
                <Quote
                  size={22}
                  className="text-[#0072bc]/40 mb-2"
                  aria-hidden="true"
                />
                <p className="text-[15.5px] sm:text-[16.5px] leading-[1.85] text-[#1e3547] font-medium">
                  &ldquo;{ceoMessage.quote}&rdquo;
                </p>
              </blockquote>

              <div className="mt-6 pt-5 border-t border-slate-200/80 flex flex-wrap gap-3">
                {ceoMessage.highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#0072bc]/15 bg-[#f4f9fe] px-3.5 py-1.5 text-xs font-semibold text-[#062b43]"
                  >
                    <CheckCircle2 size={14} className="text-[#0072bc]" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
