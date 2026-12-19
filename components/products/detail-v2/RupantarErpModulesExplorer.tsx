"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Workflow,
} from "lucide-react";
import { rupantarErpSuites } from "@/lib/content/rupantar-erp-modules";
import EyebrowTitle from "@/components/ui/EyebrowTitle";

const serifStyle: React.CSSProperties = {
  fontFamily: "var(--font-serif), Georgia, serif",
};

const suiteIcons: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  FMS: Building2,
  SCM: Layers,
  SDM: TrendingUp,
  HCM: Users,
  PPC: Cpu,
  PRD: Workflow,
  CRM: Sparkles,
  ADM: ShieldCheck,
  PS: Layers,
  CSC: Cpu,
};

export default function RupantarErpModulesExplorer() {
  const [activeSuiteIdx, setActiveSuiteIdx] = useState(0);
  const [activeSubIdx, setActiveSubIdx] = useState(0);

  const currentSuite = rupantarErpSuites[activeSuiteIdx] ?? rupantarErpSuites[0];
  const currentSub =
    currentSuite.subModules[activeSubIdx] ?? currentSuite.subModules[0];

  const handleSuiteChange = (idx: number) => {
    setActiveSuiteIdx(idx);
    setActiveSubIdx(0);
  };

  return (
    <section
      id="modules-workbench"
      className="scroll-mt-20 border-b border-[#d8e6f4] bg-gradient-to-b from-[#f4f9fe] to-[#eef5fc] py-8 sm:py-10"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header matching Suffix IT Editorial Style */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 flex justify-center">
            <EyebrowTitle text="ERP MODULES" />
          </div>
          <h2 className="!m-0 text-[clamp(1.75rem,3vw,2.55rem)] font-extrabold leading-[1.14] tracking-[-0.025em] text-[#061c32]">
            Rupantar ERP{" "}
            <span
              style={serifStyle}
              className="italic font-normal text-[#0072bc]"
            >
              Connected Suite Architecture
            </span>
          </h2>
          <p className="!mt-2.5 !mb-0 text-sm text-center sm:text-[15px] leading-[1.7] text-[#334155]">
            Explore 10 integrated enterprise suites engineered to unify finance, supply chain, sales, HR, production, CRM, projects, and core governance on one real-time database.
          </p>
        </div>

        {/* Top Level: 10 Equal-Width ERP Suite Tabs */}
        <div
          role="tablist"
          aria-label="Rupantar ERP Suites"
          className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-5 lg:grid-cols-10"
        >
          {rupantarErpSuites.map((suite, idx) => {
            const isActive = idx === activeSuiteIdx;
            const Icon = suiteIcons[suite.code] ?? Layers;
            return (
              <button
                key={suite.code}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSuiteChange(idx)}
                className={`relative flex flex-col items-center justify-center gap-1 rounded-xl border px-2.5 py-3 text-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0072bc] ${isActive
                  ? "border-[#0072bc] bg-[#0072bc] text-white shadow-[0_12px_26px_-10px_rgba(0,114,188,0.55)] -translate-y-0.5"
                  : "border-[#cfe0f2] bg-white/95 text-[#061c32] hover:border-[#0072bc]/50 hover:bg-white hover:text-[#0072bc]"
                  }`}
              >
                <Icon
                  size={15}
                  className={isActive ? "text-sky-200" : "text-[#0072bc]"}
                />
                <span className="text-xs font-extrabold tracking-tight leading-none">
                  {suite.code}
                </span>
                <span
                  className={`text-[10px] font-medium leading-none truncate max-w-full ${isActive ? "text-sky-100" : "text-[#64748b]"
                    }`}
                >
                  {suite.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main 2-Column Equal-Height Aligned Workbench */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-7">
          {/* Left Vertical Sub-Module Rail */}
          <div className="lg:col-span-4 flex flex-col rounded-[24px] border border-[#cfe0f2] bg-white p-4 shadow-[0_18px_42px_-22px_rgba(6,28,50,0.16)]">
            <div className="border-b border-[#e5eef8] px-2.5 pb-3.5 mb-3">
              <div className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#0072bc]">
                {currentSuite.code} Suite
              </div>
              <div className="mt-0.5 text-base font-extrabold text-[#061c32]">
                {currentSuite.title}
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-1.5" role="tablist" aria-label={currentSuite.title}>
              {currentSuite.subModules.map((sub, idx) => {
                const isSubActive = idx === activeSubIdx;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    role="tab"
                    aria-selected={isSubActive}
                    onMouseEnter={() => setActiveSubIdx(idx)}
                    onClick={() => setActiveSubIdx(idx)}
                    className={`group flex w-full items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-[13px] font-bold transition-all duration-200 cursor-pointer ${isSubActive
                      ? "bg-gradient-to-r from-[#eef7ff] to-[#e2f1fe] text-[#0072bc] border border-[#0072bc]/40 shadow-xs"
                      : "border border-transparent text-[#1e293b] hover:bg-[#f5faff] hover:text-[#0072bc]"
                      }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`size-2 shrink-0 rounded-full transition-colors ${isSubActive ? "bg-[#0072bc]" : "bg-[#cbd5e1] group-hover:bg-[#38bdf8]"
                          }`}
                      />
                      <span className="truncate">{sub.name}</span>
                    </span>
                    <ArrowRight
                      size={14}
                      className={`shrink-0 transition-transform duration-200 ${isSubActive
                        ? "translate-x-0.5 text-[#0072bc]"
                        : "text-[#94a3b8] group-hover:translate-x-0.5 group-hover:text-[#0072bc]"
                        }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Aligned Detail Panel */}
          <div className="lg:col-span-8 flex">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentSuite.code}-${currentSub.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="flex w-full flex-col overflow-hidden rounded-[24px] border border-[#c5dcf2] bg-white shadow-[0_22px_50px_-22px_rgba(6,28,50,0.18)]"
              >
                {/* Suffix IT Signature Layered Blue Wave Header Banner */}
                <div className="relative overflow-hidden bg-gradient-to-br from-[#005a9c] via-[#0072bc] to-[#269ee3] px-6 py-6 sm:px-8 sm:py-7 text-white">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 800 220"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    <path
                      d="M420 0 C540 40, 620 120, 800 70 L800 220 L260 220 C360 150, 380 60, 420 0 Z"
                      fill="rgba(255,255,255,0.08)"
                    />
                    <path
                      d="M540 0 C650 50, 710 130, 800 105 L800 220 L400 220 C490 150, 510 65, 540 0 Z"
                      fill="rgba(255,255,255,0.10)"
                    />
                    <path
                      d="M660 0 C730 55, 765 135, 800 140 L800 220 L550 220 C620 155, 640 70, 660 0 Z"
                      fill="rgba(125,211,252,0.16)"
                    />
                  </svg>
                  <div className="relative z-10">
                    <div className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/15 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                      <span>{currentSuite.code}</span>
                      <span>·</span>
                      <span>{currentSuite.title}</span>
                    </div>
                    <h3 className="!m-0 !mt-3 text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                      {currentSub.name}
                    </h3>
                    <p className="!mt-1.5 !mb-0 text-xs sm:text-sm font-medium text-sky-100">
                      {currentSub.tagline}
                    </p>
                  </div>
                </div>

                {/* Body: Overview + 2-Column Benefits & Core Features */}
                <div className="p-6 sm:p-8">
                  <p
                    lang="en"
                    className="!m-0 text-sm sm:text-[15px] leading-[1.78] text-[#334155] text-justify hyphens-auto"
                  >
                    {currentSub.overview}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-5 border-t border-[#e5eef8] pt-6 sm:grid-cols-2">
                    {/* Business Benefits */}
                    <div className="rounded-2xl border border-[#dce9f6] bg-[#f8fbff] p-5">
                      <h4 className="!m-0 text-xs font-extrabold uppercase tracking-[0.12em] text-[#0072bc]">
                        Business Benefits
                      </h4>
                      <ul className="!m-0 !mt-3.5 list-none space-y-2.5 p-0">
                        {currentSub.benefits.map((benefit) => (
                          <li
                            key={benefit}
                            className="flex items-start gap-2.5 text-xs sm:text-[13.5px] font-medium leading-snug text-[#1e293b]"
                          >
                            <CheckCircle2
                              size={15}
                              className="mt-0.5 shrink-0 text-[#0072bc]"
                            />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Core Capabilities */}
                    <div className="rounded-2xl border border-[#dce9f6] bg-[#f8fbff] p-5">
                      <h4 className="!m-0 text-xs font-extrabold uppercase tracking-[0.12em] text-[#061c32]">
                        Core Capabilities
                      </h4>
                      <ul className="!m-0 !mt-3.5 list-none space-y-2.5 p-0">
                        {currentSub.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 text-xs sm:text-[13.5px] font-medium leading-snug text-[#1e293b]"
                          >
                            <CheckCircle2
                              size={15}
                              className="mt-0.5 shrink-0 text-[#0ea5e9]"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
