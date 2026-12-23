"use client";

import React, { useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Sparkles, CheckCircle2 } from "lucide-react";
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

export default function ServiceDetailHeroNagorik({
  service,
  mediaConfig,
}: {
  service: Service;
  mediaConfig: ServiceMediaConfig;
}) {
  const displayTitle = serviceTitles[service.slug] || `${service.name} Services`;
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setMousePos((prev) => ({ ...prev, active: false }));
  }, []);

  const topMetrics = (mediaConfig.metrics ?? []).slice(0, 3);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#edf6ff] via-[#f8fbff] to-white pt-5 pb-8 sm:pt-7 sm:pb-10 lg:pt-8 lg:pb-12 border-b border-sky-100/80">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Sculpted Interactive Hero Card */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative overflow-hidden rounded-[28px] sm:rounded-[34px] border border-[#c8dff5] bg-gradient-to-br from-[#f3f9ff] via-white to-[#eaf4ff] shadow-[0_24px_64px_-24px_rgba(6,28,50,0.18)]"
        >
          {/* Subtle Architectural Dot Grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(rgba(0, 114, 188, 0.16) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Cursor-Following Border Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[28px] sm:rounded-[34px] transition-opacity duration-300"
            style={{
              opacity: mousePos.active ? 1 : 0,
              background: `radial-gradient(420px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0, 114, 188, 0.12), transparent 65%)`,
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.08fr_1fr] items-center gap-7 lg:gap-10 p-6 sm:p-8 lg:p-11">
            {/* LEFT COLUMN: Typography, Summary & CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="text-center lg:text-left"
            >
              {/* Eyebrow Pill */}
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#0072bc]/20 bg-white/95 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#0072bc] shadow-xs">
                <span className="size-1.5 rounded-full bg-[#0072bc]" />
                <span>{mediaConfig.categoryTag || "Enterprise Service"}</span>
              </div>

              {/* Headline */}
              <h1 className="!m-0 text-[26px] sm:text-[34px] lg:text-[42px] font-black leading-[1.12] tracking-[-0.03em] text-[#061c32]">
                {displayTitle}
                <span className="mt-1.5 block text-[#0072bc]">
                  {service.headline[0]} {service.headline[1]}
                </span>
              </h1>

              {/* Summary */}
              <p className="mx-auto lg:mx-0 mt-4 mb-6 max-w-[530px] text-sm sm:text-[15.5px] leading-[1.72] text-[#334155]">
                {service.summary}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <Link
                  href={`/contact-sales?solution=${service.slug}`}
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0072bc] to-[#0284c7] hover:from-[#005a96] hover:to-[#0072bc] px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-lg shadow-[#0072bc]/25 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span>Request Project Proposal</span>
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>

                <a
                  href="#service-capabilities"
                  className="group inline-flex items-center gap-2 rounded-full border border-[#0072bc]/20 bg-white px-5 py-3 text-xs sm:text-sm font-bold text-[#061c32] hover:border-[#0072bc]/45 hover:text-[#0072bc] shadow-xs hover:-translate-y-0.5 transition-all duration-300"
                >
                  <Sparkles size={14} className="text-[#0072bc]" />
                  <span>Explore Capabilities</span>
                </a>
              </div>

              {/* Clean Trust Indicators */}
              <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 border-t border-sky-200/70 pt-4 text-[12px] font-semibold text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#0072bc]" />
                  ISO 9001 &amp; 27001 Certified
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#0072bc]" />
                  100% IP Ownership
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#0072bc]" />
                  24/7 Enterprise SLA
                </span>
              </div>
            </motion.div>

            {/* RIGHT COLUMN: Sleek Landscape Display Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col"
            >
              <div className="relative rounded-[24px] sm:rounded-[28px] bg-gradient-to-b from-[#cbd5e1] via-[#94a3b8] to-[#64748b] p-[2px] shadow-[0_24px_56px_-18px_rgba(6,28,50,0.38)]">
                <div className="relative overflow-hidden rounded-[22px] sm:rounded-[26px] bg-[#09111d] p-2.5 sm:p-3">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] bg-[#0f172a] ring-1 ring-white/10">
                    <Image
                      src={mediaConfig.heroImage}
                      alt={displayTitle}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 560px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Compact 3-Metric Strip Beneath Visual */}
              {topMetrics.length > 0 && (
                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  {topMetrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl border border-[#cde0f3]/90 bg-white/90 px-3 py-2.5 text-center shadow-2xs backdrop-blur-sm"
                    >
                      <div className="text-sm sm:text-base font-black text-[#0072bc] leading-tight">
                        {m.value}
                      </div>
                      <div className="mt-0.5 text-[10.5px] sm:text-[11px] font-bold text-[#334155] truncate">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
