"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Sparkles, TrendingUp } from "lucide-react";
import type { Service } from "@/lib/services";
import type { ServiceMediaConfig } from "../serviceDataMap";

const serviceTitles: Record<string, string> = {
  "web-ecommerce": "Web & E-Commerce Engineering",
  "mobile-apps": "Enterprise Mobile App Development",
  "custom-software": "Custom Software Engineering",
  "dedicated-teams": "Dedicated Engineering Teams",
  "iot-solutions": "Industrial IoT & Connected Solutions",
  "cloud-hosting": "Cloud Infrastructure & Managed Hosting",
  "hospital-management": "Hospital Management Systems",
  "learning-management": "Learning Management Systems",
  "video-conferencing": "Suffix Video Conferencing",
  "system-integration": "Consultancy & System Integration",
  "power-cooling": "Infrastructure Power & Cooling",
  "bulk-sms": "Bulk SMS & WebRTC Communication Services",
  "call-center-services": "Managed Call Center & Voice Services",
  "it-infrastructure": "IT Infrastructure Solutions",
  "it-ot-security": "IT & OT Cybersecurity Solutions",
  "industrial-energy-monitoring": "Industrial Energy Monitoring",
};

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function ServiceDetailHeroNagorik({
  service,
  mediaConfig,
}: {
  service: Service;
  mediaConfig: ServiceMediaConfig;
}) {
  const displayTitle = serviceTitles[service.slug] || `${service.name} Services`;
  const topMetrics = (mediaConfig.metrics ?? []).slice(0, 3);

  // Build 3 unique service images for the angled multi-image floating collage
  const uniqueImages = Array.from(
    new Set(
      [
        mediaConfig.heroImage,
        mediaConfig.spotlightImage,
        ...(mediaConfig.capabilityImages ?? []),
      ].filter(Boolean)
    )
  );
  const mainImage = uniqueImages[0] || mediaConfig.heroImage;
  const secondaryImage = uniqueImages[1] || mainImage;
  const tertiaryImage = uniqueImages[2] || secondaryImage;

  return (
    <section className="relative overflow-hidden bg-white pt-5 pb-8 sm:pt-7 sm:pb-10 lg:pt-8 lg:pb-11 border-b border-slate-100">
      {/* Soft Organic Curved Left Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-full lg:w-[64%] overflow-hidden"
      >
        <svg
          viewBox="0 0 900 720"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            d="M0 0H830C758 152 664 256 566 348C440 466 294 526 156 650C98 700 44 718 0 720V0Z"
            fill="url(#serviceHeroSoftBlob)"
          />
          <defs>
            <linearGradient
              id="serviceHeroSoftBlob"
              x1="0"
              y1="0"
              x2="780"
              y2="680"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#ebf5ff" />
              <stop offset="0.55" stopColor="#f3f9ff" />
              <stop offset="1" stopColor="#e5f2ff" stopOpacity="0.9" />
            </linearGradient>
          </defs>
        </svg>

        {/* Subtle Animated Ambient Glows */}
        <motion.div
          animate={{ x: [0, 24, 0], y: [0, -18, 0], opacity: [0.45, 0.7, 0.45] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#38bdf8]/20 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -20, 0], y: [0, 20, 0], opacity: [0.3, 0.55, 0.3] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-8 left-1/4 h-72 w-72 rounded-full bg-[#0072bc]/15 blur-3xl"
        />
      </div>

      {/* Right-Side Subtle Radial Glow Behind Collage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[6%] top-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-gradient-to-tr from-[#0072bc]/10 via-[#38bdf8]/10 to-transparent blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.04fr_0.96fr] items-center gap-8 lg:gap-9">
          {/* LEFT COLUMN: Choreographed Editorial Entrance */}
          <div className="text-center lg:text-left">
            {/* Animated Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#0072bc]/15 bg-white/90 px-3.5 py-1.5 text-[12px] font-bold tracking-[0.02em] text-[#0072bc] shadow-xs backdrop-blur-sm"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0072bc] opacity-50" />
                <span className="relative inline-flex size-2 rounded-full bg-[#0072bc]" />
              </span>
              <span>{mediaConfig.categoryTag || "Enterprise Service Solution"}</span>
            </motion.div>

            {/* Bold Editorial Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EASE_OUT_EXPO }}
              className="!m-0 text-[28px] sm:text-[36px] lg:text-[42px] font-black leading-[1.09] tracking-[-0.035em] text-[#061c32]"
            >
              {displayTitle}
              <span className="mt-1 block bg-gradient-to-r from-[#0072bc] via-[#0284c7] to-[#005a96] bg-clip-text text-transparent">
                {service.headline[0]} {service.headline[1]}
              </span>
            </motion.h1>

            {/* Clean Summary */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.13, ease: EASE_OUT_EXPO }}
              className="mx-auto lg:mx-0 mt-3.5 mb-6 max-w-[510px] text-[14.5px] sm:text-[15.5px] leading-[1.68] text-[#4b5b6c]"
            >
              {service.summary}
            </motion.p>

            {/* Clean Primary & Secondary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: EASE_OUT_EXPO }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5"
            >
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href={`/contact-sales?solution=${service.slug}`}
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#061c32] to-[#0c2d4d] hover:from-[#0072bc] hover:to-[#0284c7] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#061c32]/15 hover:shadow-[#0072bc]/25 transition-all duration-300"
                >
                  <span>Request Project Proposal</span>
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <a
                  href="#service-capabilities"
                  className="group inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/95 hover:border-[#0072bc]/40 px-6 py-3.5 text-sm font-bold text-[#061c32] hover:text-[#0072bc] shadow-sm transition-all duration-300"
                >
                  <Sparkles size={15} className="text-[#0072bc]" />
                  <span>Explore Capabilities</span>
                </a>
              </motion.div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Animated Angled Multi-Image Floating Collage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: EASE_OUT_EXPO }}
            className="relative mx-auto w-full max-w-[510px] py-2 sm:py-3"
          >
            {/* Floating Decorative Plus-Mark Cluster (Top Right) */}
            <motion.div
              aria-hidden="true"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -top-3 right-3 hidden sm:grid grid-cols-4 gap-2 text-[#0072bc]/25 select-none text-xs font-black"
            >
              {Array.from({ length: 12 }).map((_, i) => (
                <span key={i} className="leading-none">
                  +
                </span>
              ))}
            </motion.div>

            {/* Floating Decorative Dot Cluster (Bottom Left) */}
            <motion.div
              aria-hidden="true"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute bottom-1 left-1 hidden sm:grid grid-cols-4 gap-2 select-none"
            >
              {Array.from({ length: 12 }).map((_, i) => (
                <span
                  key={i}
                  className="size-1.5 rounded-full bg-[#0072bc]/25"
                />
              ))}
            </motion.div>

            {/* Tilted Isometric-Feel Multi-Image Bento */}
            <div className="relative lg:-rotate-[4deg] transition-transform duration-500 ease-out hover:lg:-rotate-[2deg]">
              {/* Top Row: Secondary Image Card + Metric Card */}
              <div className="mb-2.5 grid grid-cols-12 items-end gap-2.5 px-1 sm:px-3">
                {/* Image 2: Secondary Visual Card */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: [0, -4, 0] }}
                  transition={{
                    opacity: { duration: 0.5, delay: 0.2 },
                    y: { duration: 5.4, repeat: Infinity, ease: "easeInOut" },
                  }}
                  whileHover={{ y: -6, scale: 1.03 }}
                  className="col-span-7 group rounded-2xl bg-white p-1.5 shadow-[0_18px_40px_-14px_rgba(6,28,50,0.16)] ring-1 ring-slate-200/80"
                >
                  <div className="relative aspect-[16/8.5] w-full overflow-hidden rounded-xl bg-[#0f172a]">
                    <Image
                      src={secondaryImage}
                      alt={`${displayTitle} preview`}
                      fill
                      sizes="(max-width: 1024px) 60vw, 260px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </motion.div>

                {/* Top-Right Compact Metric Card */}
                {topMetrics[0] && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: [0, -5, 0] }}
                    transition={{
                      opacity: { duration: 0.5, delay: 0.3 },
                      y: {
                        duration: 6.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.5,
                      },
                    }}
                    whileHover={{ y: -6, scale: 1.03 }}
                    className="col-span-5 rounded-2xl bg-white/95 p-3 shadow-[0_18px_40px_-14px_rgba(6,28,50,0.16)] ring-1 ring-slate-200/75 backdrop-blur-md"
                  >
                    <div className="flex items-start justify-between gap-1.5">
                      <span className="text-[10.5px] font-semibold leading-snug text-slate-500 line-clamp-2">
                        {topMetrics[0].label}
                      </span>
                      <span className="inline-flex items-center gap-0.5 rounded-full bg-sky-50 px-1.5 py-0.5 text-[9.5px] font-bold text-[#0072bc] shrink-0">
                        <TrendingUp size={9} />
                        Live
                      </span>
                    </div>
                    <div className="mt-1 text-lg sm:text-xl font-black tracking-tight text-[#061c32]">
                      {topMetrics[0].value}
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "82%" }}
                        transition={{
                          duration: 1.1,
                          delay: 0.45,
                          ease: EASE_OUT_EXPO,
                        }}
                        className="h-full rounded-full bg-gradient-to-r from-[#0072bc] to-[#38bdf8]"
                      />
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Center Row: Main Hero Visual Card (Image 1) */}
              <motion.div
                whileHover={{ y: -3, scale: 1.015 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="group relative rounded-[20px] bg-white p-2 shadow-[0_26px_64px_-20px_rgba(6,28,50,0.22)] ring-1 ring-slate-200/90"
              >
                <div className="relative aspect-[16/8.5] w-full overflow-hidden rounded-[14px] bg-[#0f172a]">
                  <Image
                    src={mainImage}
                    alt={displayTitle}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 490px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              </motion.div>

              {/* Bottom Row: Overlapping 3rd Image Card + Metric Pill */}
              <div className="mt-2.5 grid grid-cols-12 items-start gap-2.5 px-1 sm:px-3">
                {/* Bottom-Left Metric Card */}
                {topMetrics[1] && (
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: [0, -4, 0] }}
                    transition={{
                      opacity: { duration: 0.5, delay: 0.34 },
                      y: {
                        duration: 5.8,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.3,
                      },
                    }}
                    whileHover={{ y: -5, scale: 1.03 }}
                    className="col-span-5 rounded-2xl bg-white/95 p-3 shadow-[0_18px_40px_-14px_rgba(6,28,50,0.16)] ring-1 ring-slate-200/80 backdrop-blur-md flex items-center gap-2.5"
                  >
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#e6f3ff] to-[#dbeefe] text-[#0072bc]">
                      <Sparkles size={15} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10.5px] font-semibold leading-snug text-slate-500 line-clamp-2">
                        {topMetrics[1].label}
                      </div>
                      <div className="mt-0.5 text-sm sm:text-base font-black text-[#061c32] leading-tight">
                        {topMetrics[1].value}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Image 3: Tertiary Visual Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: [0, -5, 0] }}
                  transition={{
                    opacity: { duration: 0.55, delay: 0.38 },
                    y: {
                      duration: 6.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 0.7,
                    },
                  }}
                  whileHover={{ y: -6, scale: 1.03 }}
                  className="col-span-7 group rounded-2xl bg-white p-1.5 shadow-[0_20px_46px_-14px_rgba(6,28,50,0.18)] ring-1 ring-slate-200/80 sm:-mt-6 z-20"
                >
                  <div className="relative aspect-[16/8] w-full overflow-hidden rounded-xl bg-[#0f172a]">
                    <Image
                      src={tertiaryImage}
                      alt={`${displayTitle} showcase`}
                      fill
                      sizes="(max-width: 1024px) 60vw, 260px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
