"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";
import { navbarServicesList } from "./servicesData";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type PracticeFilter = "all" | "software-apps" | "enterprise-systems" | "cloud-infra";

interface FilterTab {
  key: PracticeFilter;
  label: string;
  count: number;
}

const filterTabs: FilterTab[] = [
  { key: "all", label: "All Services", count: navbarServicesList.length },
  {
    key: "software-apps",
    label: "Software & Digital",
    count: navbarServicesList.filter((s) => s.category === "software-apps").length,
  },
  {
    key: "enterprise-systems",
    label: "Enterprise & Industry",
    count: navbarServicesList.filter((s) => s.category === "enterprise-systems").length,
  },
  {
    key: "cloud-infra",
    label: "Cloud, Infrastructure & Security",
    count: navbarServicesList.filter((s) => s.category === "cloud-infra").length,
  },
];

function getSpheresConfig(index: string) {
  switch (index) {
    case "01":
    case "09":
      return {
        sphere1: "linear-gradient(135deg, #0072bc, #38bdf8)",
        sphere2: "linear-gradient(90deg, #0284c7, #38bdf8)",
      };
    case "02":
    case "10":
      return {
        sphere1: "linear-gradient(135deg, #ff8c00, #ff0080)",
        sphere2: "linear-gradient(90deg, #ff8c00, #ff0080)",
      };
    case "03":
    case "11":
      return {
        sphere1: "linear-gradient(135deg, #2563eb, #00c6ff)",
        sphere2: "linear-gradient(90deg, #1d4ed8, #60a5fa)",
      };
    case "04":
    case "12":
      return {
        sphere1: "linear-gradient(135deg, #7c3aed, #ff0080)",
        sphere2: "linear-gradient(90deg, #6d28d9, #ec4899)",
      };
    case "05":
      return {
        sphere1: "linear-gradient(135deg, #0072bc, #00f2fe)",
        sphere2: "linear-gradient(90deg, #0284c7, #38bdf8)",
      };
    case "06":
      return {
        sphere1: "linear-gradient(135deg, #059669, #38bdf8)",
        sphere2: "linear-gradient(90deg, #10b981, #06b6d4)",
      };
    case "07":
      return {
        sphere1: "linear-gradient(135deg, #4f46e5, #00f2fe)",
        sphere2: "linear-gradient(90deg, #6366f1, #38bdf8)",
      };
    case "08":
      return {
        sphere1: "linear-gradient(135deg, #0284c7, #38bdf8)",
        sphere2: "linear-gradient(90deg, #0369a1, #0ea5e9)",
      };
    default:
      return {
        sphere1: "linear-gradient(135deg, #0072bc, #38bdf8)",
        sphere2: "linear-gradient(90deg, #0284c7, #38bdf8)",
      };
  }
}

interface TiltGlassCardProps {
  children: React.ReactNode;
  maxTilt?: number;
  scale?: number;
  glare?: number;
  className?: string;
}

function TiltGlassCard({
  children,
  maxTilt = 7.5,
  scale = 1.02,
  glare = 0.24,
  className = "",
}: TiltGlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);

  const onMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - rect.left) / rect.width - 0.5;
      const dy = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(1200px) rotateX(${-(dy * 2) * maxTilt}deg) rotateY(${dx * 2 * maxTilt}deg) scale(${scale})`;
      if (glareRef.current) {
        glareRef.current.style.background = `radial-gradient(45% 55% at ${(dx + 0.5) * 100}% ${(dy + 0.5) * 100}%, rgba(255,255,255,${glare}) 0%, rgba(255,255,255,0) 70%)`;
      }
    },
    [maxTilt, scale, glare]
  );

  const onLeave = useCallback(() => {
    setHovering(false);
    if (cardRef.current) {
      cardRef.current.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg) scale(1)";
    }
    if (glareRef.current) {
      glareRef.current.style.background = "transparent";
    }
  }, []);

  return (
    <div
      ref={cardRef}
      onPointerEnter={() => setHovering(true)}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`relative w-full h-full will-change-transform ${className}`}
      style={{
        transition: hovering ? "none" : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
        transform: "perspective(1200px) rotateX(0deg) rotateY(0deg) scale(1)",
        transformStyle: "preserve-3d",
      }}
    >
      {children}
      {glare > 0 && (
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 rounded-[24px]"
          style={{
            transition: hovering ? "none" : "background 420ms ease-out",
          }}
        />
      )}
    </div>
  );
}

export default function ServicesSpecializedPractices() {
  const trackRef = useRef<HTMLElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState<PracticeFilter>("all");

  const filteredServices = useMemo(() => {
    if (activeFilter === "all") return navbarServicesList;
    return navbarServicesList.filter((svc) => svc.category === activeFilter);
  }, [activeFilter]);

  // Optimized non-blocking circular reveal: fast, GPU-smooth, zero scroll-pinning delay
  useEffect(() => {
    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth < 768;
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isMobile || prefersReduced) {
        if (portalRef.current) portalRef.current.style.clipPath = "none";
        if (contentRef.current) {
          contentRef.current.style.transform = "none";
          contentRef.current.style.opacity = "1";
        }
        return;
      }

      gsap.fromTo(
        portalRef.current,
        { clipPath: "circle(18% at 50% 24%)" },
        {
          clipPath: "circle(150% at 50% 24%)",
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: trackRef.current,
            start: "top 82%",
            once: true,
          },
          onComplete: () => {
            if (portalRef.current) portalRef.current.style.clipPath = "none";
          },
        }
      );

      gsap.fromTo(
        contentRef.current,
        { y: 24, opacity: 0.85 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: trackRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, trackRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="specialized-practices"
      ref={trackRef}
      className="relative w-full bg-[#e8edf2] scroll-mt-20"
    >
      <div
        ref={portalRef}
        className="relative z-10 w-full bg-[#e8edf2] will-change-[clip-path] py-8 sm:py-10 md:py-12"
      >
        <div
          ref={contentRef}
          className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 will-change-transform"
        >
          {/* Clean Section Header */}
          <div className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-[#cbd9e7] pb-6">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 mb-2">
                <span className="size-2 rounded-full bg-[#0072bc] animate-pulse" />
                <span className="text-[11px] font-bold tracking-[0.16em] text-[#0072bc] uppercase block">
                  All Services
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl leading-tight font-black text-slate-900 tracking-tight">
                Enterprise Services{" "}
                <span className="font-serif italic font-normal text-[#0072bc]">
                  Engineered for Scale
                </span>
              </h2>
            </div>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div className="mb-8 flex flex-wrap items-center gap-2">
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveFilter(tab.key)}
                  className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer rounded-xl ${
                    isActive
                      ? "bg-[#0072bc] text-white shadow-md shadow-[#0072bc]/25"
                      : "bg-white/75 backdrop-blur-xs text-slate-700 border border-white/80 hover:border-[#0072bc]/50 hover:bg-white"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono text-[10.5px] px-1.5 py-0.2 rounded-full ${
                      isActive ? "bg-white/20 text-white" : "bg-slate-200/80 text-slate-600"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 4-Column Luxury Glass Cards Grid (All 12 Navbar Services) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {filteredServices.map((service, idx) => {
              const { sphere1, sphere2 } = getSpheresConfig(service.index);
              const colIndex = idx % 4;
              const detailHref = service.href ?? `/services/${service.slug}`;

              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 26, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                    delay: colIndex * 0.06,
                  }}
                  className="flex flex-col"
                >
                  <TiltGlassCard
                    maxTilt={7.5}
                    scale={1.02}
                    glare={0.24}
                    className="group relative isolate flex flex-col h-full"
                  >
                    {/* Top-Right Vibrant Gradient Orb */}
                    <div
                      className="pointer-events-none absolute size-[125px] sm:size-[140px] rounded-full z-0 transition-transform duration-700 group-hover:scale-105"
                      style={{
                        top: "-14px",
                        right: "-14px",
                        backgroundImage: sphere1,
                        border: "2px solid rgba(255, 255, 255, 0.75)",
                        boxShadow: "inset 8px 0px 18px #ffffff, 0 12px 28px rgba(0, 0, 0, 0.14)",
                        animation: "ani 24s ease-in-out infinite",
                      }}
                      aria-hidden="true"
                    />

                    {/* Bottom-Left Smaller Gradient Orb */}
                    <div
                      className="pointer-events-none absolute size-[76px] sm:size-[88px] rounded-full z-0 transition-transform duration-700 group-hover:scale-110"
                      style={{
                        bottom: "-12px",
                        left: "-12px",
                        backgroundImage: sphere2,
                        border: "2px solid rgba(255, 255, 255, 0.75)",
                        boxShadow: "inset 6px 0px 14px #ffffff, 0 8px 22px rgba(0, 0, 0, 0.1)",
                      }}
                      aria-hidden="true"
                    />

                    {/* Frosted Glassmorphic Card Container */}
                    <div className="relative z-10 w-full min-h-[390px] overflow-hidden flex flex-1 flex-col justify-between rounded-[24px] p-5 sm:p-6 backdrop-blur-[18px] bg-white/45 border border-white/80 shadow-[inset_2px_1px_6px_rgba(255,255,255,0.7),0_18px_44px_-12px_rgba(0,0,0,0.08)] transition-shadow duration-300 group-hover:border-white group-hover:shadow-[inset_2px_1px_8px_rgba(255,255,255,0.95),0_24px_54px_-12px_rgba(0,114,188,0.2)]">
                      <div
                        className="pointer-events-none absolute w-[170%] h-7 -rotate-45 blur-[14px] bg-white/75 z-20"
                        style={{ animation: "shine 9s ease-in-out infinite" }}
                        aria-hidden="true"
                      />

                      <div>
                        {/* Clean Category Pill Only (No #index/14 or 99.9% telemetry badges) */}
                        <div className="flex items-center pb-3 border-b border-white/55">
                          <span className="border border-white/80 bg-white/70 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#062033] backdrop-blur-xs rounded-full">
                            {service.categoryLabel}
                          </span>
                        </div>

                        {/* Service Title */}
                        <h3 className="text-lg sm:text-[19px] font-black tracking-tight leading-[1.2] text-[#111827] mt-4 group-hover:text-[#0072bc] transition-colors">
                          {service.name}
                        </h3>

                        {/* Description */}
                        <p className="mt-2.5 text-[13px] text-[#1e293b] leading-[1.65] font-medium line-clamp-3">
                          {service.summary}
                        </p>

                        {/* Capabilities 4-Pill Checklist Grid */}
                        <div className="mt-4 grid grid-cols-1 gap-1.5">
                          {service.capabilities.slice(0, 3).map((cap) => (
                            <div
                              key={cap}
                              className="flex items-center gap-1.5 border border-white/80 bg-white/70 backdrop-blur-xs px-2.5 py-1.5 text-[11px] font-semibold text-slate-800 rounded-xl shadow-2xs truncate"
                            >
                              <CheckCircle2 size={12} className="text-[#0072bc] shrink-0" />
                              <span className="truncate">{cap}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Card Footer Action Links */}
                      <div className="mt-5 flex items-center justify-between border-t border-white/55 pt-3">
                        <Link
                          href={detailHref}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0072bc] hover:text-[#005a96] transition-colors"
                        >
                          <span>Explore Service</span>
                          <ArrowUpRight size={14} />
                        </Link>
                        <Link
                          href="/contact"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-[#0072bc] transition-colors"
                        >
                          <span>Consult</span>
                          <ArrowRight size={13} />
                        </Link>
                      </div>
                    </div>
                  </TiltGlassCard>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Trust Banner */}
          <div className="mt-10 lg:mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-white/80 bg-white/65 backdrop-blur-md px-6 py-4 shadow-[inset_2px_1px_6px_rgba(255,255,255,0.7),0_10px_25px_rgba(0,0,0,0.05)]">
            <div className="flex items-center gap-3.5">
              <span className="grid size-10 place-items-center rounded-xl bg-white/85 text-[#0072bc] border border-white/90 shadow-2xs">
                <Sparkles size={18} />
              </span>
              <div>
                <h4 className="text-sm font-bold text-[#062033]">
                  Need a customized hybrid deployment across multiple practices?
                </h4>
                <p className="text-xs text-slate-600">
                  Our enterprise architects conduct technical discovery sprints to blueprint tailored solutions.
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-[#0072bc] hover:bg-[#005a96] text-white px-5 py-2.5 text-xs font-bold shadow-md transition-all hover:shadow-lg"
            >
              <span>Schedule Architecture Audit</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
