"use client";

import React, { useRef, useState, useCallback, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import type { Service } from "@/lib/services";
import type { ServiceMediaConfig } from "../serviceDataMap";

const DISC = 44;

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
  const containerRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // 3D Perspective Tilt on Mouse Move
  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -y * 6, y: x * 8 });

    if (glareRef.current) {
      glareRef.current.style.background = `radial-gradient(45% 55% at ${(x + 0.5) * 100}% ${(y + 0.5) * 100}%, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 70%)`;
    }
  }, []);

  const handlePointerLeave = useCallback(() => {
    setIsHovering(false);
    setTilt({ x: 0, y: 0 });
    if (glareRef.current) {
      glareRef.current.style.background = "transparent";
    }
  }, []);

  return (
    <section className="sec-trans-section relative overflow-hidden !pt-6 !pb-8 sm:!pt-8 sm:!pb-10 md:!pt-10 md:!pb-12 bg-gradient-to-b from-[#edf6ff] via-[#f7fbff] to-[#f4f9fe] border-b border-sky-100/80">
      {/* ─────────────────────────────────────────────────────────────
          1. AMBIENT BACKGROUND GLOWS & GRID
          ───────────────────────────────────────────────────────────── */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35] -z-10"
        style={{
          backgroundImage:
            "radial-gradient(rgba(0, 114, 188, 0.14) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -top-40 right-10 size-[550px] rounded-full bg-gradient-to-br from-sky-300/30 via-blue-100/30 to-transparent blur-3xl -z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-20 size-[500px] rounded-full bg-gradient-to-tr from-[#0072bc]/10 via-sky-100/20 to-transparent blur-3xl -z-10"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* ─────────────────────────────────────────────────────────────
            2. TWO-COLUMN HERO GRID (Typography Left, Living Glass Bento Right)
            ───────────────────────────────────────────────────────────── */}
        <div className="grid items-center gap-5 sm:gap-8 lg:grid-cols-[1.02fr_1.18fr] lg:gap-10">
          {/* Left Column on Desktop; display:contents on mobile so Title -> Bento Visual -> Subtitle/Tags/CTAs */}
          <motion.div
            initial={isMobile ? { opacity: 0, y: 20 } : { opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="contents lg:block"
          >
            {/* Service Category Eyebrow */}
            <div className="order-1 lg:order-none mb-3 inline-flex items-center gap-2 rounded-full border border-[#0072bc]/20 bg-white/90 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0072bc] shadow-2xs backdrop-blur-sm">
              <span className="size-1.5 rounded-full bg-[#0072bc]" />
              <span>{mediaConfig.categoryTag || "Enterprise Engineering"}</span>
            </div>

            {/* Monolithic Title clearly stating Service + Purpose */}
            <h1 className="order-1 lg:order-none !m-0 text-[26px] sm:text-[clamp(28px,3.2vw,44px)] font-black leading-[1.1] tracking-[-0.03em] text-[#0f172a]">
              {displayTitle}
              <span className="block mt-1.5 bg-gradient-to-r from-[#0072bc] via-[#0284c7] to-[#38bdf8] bg-clip-text text-transparent">
                {service.headline[0]} {service.headline[1]}
              </span>
            </h1>

            <div className="order-3 lg:order-none">
              {/* Authoritative Subtitle */}
              <p className="mt-3 sm:mt-4 mb-6 max-w-[520px] text-sm sm:text-[15px] leading-[1.75] text-[#334155] font-normal text-justify">
                {service.summary} Engineered by senior specialists with guaranteed enterprise SLAs and 100% intellectual property ownership.
              </p>

              {/* Dual Action Buttons (Zero Yellow - 100% Royal Blue Luxury) */}
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0072bc] to-[#0284c7] hover:from-[#005a96] hover:to-[#0072bc] text-white px-6 py-3 text-xs sm:text-sm font-bold shadow-md shadow-[#0072bc]/25 hover:shadow-lg hover:shadow-[#0072bc]/35 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                >
                  <span>Request Project Proposal</span>
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>

                <a
                  href="#tech"
                  className="group inline-flex items-center gap-2 rounded-full bg-white/95 hover:bg-white text-slate-800 hover:text-[#0072bc] border border-slate-200/90 hover:border-[#0072bc]/30 px-6 py-3 text-xs sm:text-sm font-bold shadow-2xs hover:shadow-sm hover:-translate-y-0.5 backdrop-blur-md transition-all duration-300 cursor-pointer"
                >
                  <Sparkles
                    size={14}
                    className="text-[#0072bc] transition-transform duration-300 group-hover:rotate-12"
                  />
                  <span>Explore Architecture</span>
                </a>
              </div>

              {/* Compact Enterprise Trust Bar */}
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-sky-200/60 pt-4 text-[11.5px] font-semibold text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  ISO 9001 · 27001 · 20000-1
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-[#0072bc]" />
                  100% IP Ownership
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-[#0284c7]" />
                  Guaranteed Enterprise SLA
                </span>
              </div>
            </div>
          </motion.div>

          {/* ─────────────────────────────────────────────────────────────
              Right Column on Desktop; 2nd on Mobile: THE LIVING GLASS BENTO CONTROL GRID
              ───────────────────────────────────────────────────────────── */}
          <motion.div
            initial={isMobile ? { opacity: 0, y: 20, scale: 0.98 } : { opacity: 0, x: 60, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="order-2 lg:order-none relative"
          >
            {/* Subtle Architectural Ambient Glow */}
            <div
              className="pointer-events-none absolute -inset-4 rounded-[32px] bg-gradient-to-tr from-[#0072bc]/15 via-sky-300/15 to-transparent blur-2xl z-0"
              aria-hidden="true"
            />

            {/* 3D Perspective Tilt Bento Container */}
            <div
              ref={containerRef}
              onPointerEnter={() => setIsHovering(true)}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              className="relative z-10 w-full transition-transform duration-500 ease-out"
              style={{
                perspective: "1200px",
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transformStyle: "preserve-3d",
              }}
            >
              {/* Dynamic Glare Overlay */}
              <div
                ref={glareRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-30 rounded-[24px]"
                style={{
                  transition: isHovering ? "none" : "background 420ms ease-out",
                }}
              />

              {/* 4-Card Interconnected Bento Control Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 relative">
                {/* ─── BENTO CARD 1: CORE ARCHITECTURE VISUAL (Full-Width Top) ─── */}
                <div className="sm:col-span-3 relative overflow-hidden rounded-[20px] p-2 sm:p-2.5 bg-white/75 backdrop-blur-xl border border-white/90 shadow-[inset_2px_1px_6px_rgba(255,255,255,0.7),0_18px_45px_-10px_rgba(0,114,188,0.16)] group">
                  {/* Sweeping Diagonal Shine Reflection */}
                  <div
                    className="pointer-events-none absolute w-[170%] h-7 -rotate-45 blur-[16px] bg-white/80 z-20"
                    style={{ animation: "shine 9s ease-in-out infinite" }}
                    aria-hidden="true"
                  />

                  {/* Architecture Image Stage */}
                  <div className="relative aspect-[16/8.8] w-full overflow-hidden rounded-[16px] bg-slate-900 border border-slate-200/80 shadow-inner">
                    <Image
                      src={mediaConfig.heroImage}
                      alt={`${service.name} architecture and engineering`}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 560px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />

                    {/* Nested Action Disc */}
                    <Link
                      href="/contact"
                      aria-label={`Request proposal for ${service.name}`}
                      className="group/disc absolute bottom-2.5 right-2.5 z-10 flex items-center justify-center rounded-full bg-[#0072bc] text-white shadow-[0_8px_25px_rgba(0,114,188,0.4)] transition-all duration-300 hover:scale-110 hover:bg-[#005a96] cursor-pointer"
                      style={{ width: DISC, height: DISC }}
                    >
                      <ArrowUpRight className="size-4 text-white transition-transform duration-300 group-hover/disc:-translate-y-0.5 group-hover/disc:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
