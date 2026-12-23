"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Building2,
  Check,
  CheckCircle2,
  Cloud,
  Compass,
  Cpu,
  Database,
  Layers,
  Lock,
  Mail,
  Minus,
  Phone,
  Plus,
  Rocket,
  Send,
  Server,
  Settings,
  ShieldCheck,
  User,
  Workflow,
  Zap,
} from "lucide-react";
import type { Product } from "@/lib/products";
import type { ProductModule } from "@/lib/product-content";
import type {
  ProductFAQItem,
  ProductModuleVisualOverride,
  ProductProfile,
} from "@/lib/content/product-profiles";
import type { ProductMediaConfig } from "@/components/products/productDataMap";
import ProductHeroV2 from "./ProductHeroV2";
import EyebrowTitle from "@/components/ui/EyebrowTitle";
import RupantarErpModulesExplorer from "./RupantarErpModulesExplorer";
import IotSculptedHero, { IOT_HERO_PRESETS } from "@/components/iot/IotSculptedHero";
import RecaptchaBox from "@/components/forms/RecaptchaBox";

export interface ProductDetailEditorialV2Props {
  product: Product;
  lead: string;
  audience: string[];
  modules: ProductModule[];
  profile: ProductProfile;
  mediaConfig: ProductMediaConfig;
  questions: ProductFAQItem[];
}

const serifStyle: React.CSSProperties = {
  fontFamily: "var(--font-serif), Georgia, serif",
};

const pillarIcons = [Layers, ShieldCheck, Cpu];
const moduleIcons = [Layers, ShieldCheck, Workflow, Database, BarChart3, Cpu];
const ecosystemIcons = [Compass, ShieldCheck, BarChart3, Workflow, Zap];
const stepIcons = [Compass, Settings, ShieldCheck, Rocket];

export default function ProductDetailEditorialV2({
  product,
  lead,
  audience,
  modules,
  profile,
  mediaConfig,
  questions,
}: ProductDetailEditorialV2Props) {
  const [activeModuleIdx, setActiveModuleIdx] = useState<number>(0);
  const [activeRoleTab, setActiveRoleTab] = useState<"tab1" | "tab2">("tab1");
  const [deployMode, setDeployMode] = useState<"cloud" | "onPremise">("cloud");
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    details: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const pillars =
    profile.pillars && profile.pillars.length > 0
      ? profile.pillars
      : [
        {
          title: "Unified Workflow & Real-Time Sync",
          desc: "Connect teams, multi-tier approvals, and operational records into one synchronized platform with zero manual spreadsheet handoffs.",
          highlight: "Real-Time Operations",
        },
        {
          title: "Statutory Compliance & Immutable Audit Trails",
          desc: "Role-based access controls, automated validation guardrails, and timestamped activity logs keep every transaction audit-ready.",
          highlight: "100% Audit Trail",
        },
        {
          title: "Cloud SaaS or Private On-Premise Deployment",
          desc: "Deploy on high-availability cloud or inside your corporate server room with open REST APIs and local hardware bridges.",
          highlight: "Cloud & On-Premise",
        },
      ];

  const safeModules =
    modules.length > 0
      ? modules
      : [{ title: product.name, text: product.summary }];
  const currentModule = safeModules[activeModuleIdx] ?? safeModules[0];
  const currentOverride: ProductModuleVisualOverride | undefined =
    profile.moduleVisualOverrides?.[activeModuleIdx];

  // Strictly 5 curated visual slots across the entire page (Image #1 is inside ProductHeroV2):
  const architectureImage =
    mediaConfig.architectureImage || mediaConfig.heroImage || product.image;
  const ecosystemImage =
    profile.ecosystem?.image || mediaConfig.heroImage || product.image;
  const closingImage =
    product.image || mediaConfig.architectureImage || mediaConfig.heroImage;

  const ecosystem = profile.ecosystem;
  const tab1Label = ecosystem?.tab1Label ?? "Operations Perspective";
  const tab2Label = ecosystem?.tab2Label ?? "Finance & Audit Perspective";
  const currentTabItems =
    activeRoleTab === "tab1"
      ? ecosystem?.tab1Items ?? []
      : ecosystem?.tab2Items ?? [];

  const activeDeployItems =
    deployMode === "cloud"
      ? mediaConfig.deploymentSpecs.cloud
      : mediaConfig.deploymentSpecs.onPremise;

  const [recaptchaToken, setRecaptchaToken] = useState("");
  const [recaptchaReset, setRecaptchaReset] = useState(0);

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY && !recaptchaToken) {
      setSubmitError("Please verify that you are not a robot.");
      return;
    }
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "product-detail-v2-form",
          solution: product.name,
          ...formData,
          recaptchaToken,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setSubmitError(
          data.error ||
          "Could not submit your walkthrough request. Please verify your details and retry."
        );
        setRecaptchaReset((n) => n + 1);
        return;
      }
      setSubmitted(true);
    } catch {
      setSubmitError(
        "Network connection interrupted. Please retry or email info@suffixit.com directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-[#090d16] selection:bg-[#0072bc]/15 selection:text-[#061c32]">
      {/* ─────────────────────────────────────────────────────────────────────
          SECTION 1: FLAGSHIP ABOVE-THE-FOLD HERO (Sculpted IoT Hero for IoT products)
          ───────────────────────────────────────────────────────────────────── */}
      {IOT_HERO_PRESETS[product.slug] ? (
        <IotSculptedHero
          slug={product.slug}
          onSelectModule={(idx) => setActiveModuleIdx(idx)}
        />
      ) : (
        <ProductHeroV2
          product={product}
          lead={lead}
          moduleCount={safeModules.length}
          mediaConfig={mediaConfig}
        />
      )}

      {/* ─────────────────────────────────────────────────────────────────────
          SECTION 2: EXECUTIVE OVERVIEW, DEPLOYMENT TOPOLOGY & 3 CORE PILLARS
          (Image #2 of 5 · Preserves 100% of aboutText, previewSummary, ALL Cloud/On-Prem Specs & Pillars)
          ───────────────────────────────────────────────────────────────────── */}
      <section className="border-b border-[#e3edf7] bg-white py-8 sm:py-10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-5 flex justify-center">
            <EyebrowTitle text="OVERVIEW" />
          </div>

          <div className="grid grid-cols-1 gap-6 border-b border-[#e5eef8] pb-8 lg:grid-cols-12 lg:gap-8 lg:items-stretch">
            {/* Left: Answer-First GEO Definition + Executive Preview Callout */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="text-center lg:text-left">
                  <h2 className="!m-0 text-[clamp(1.65rem,3vw,2.45rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#061c32]">
                    About {product.name}
                    <span
                      style={serifStyle}
                      className="mt-1 block italic font-normal text-[#0072bc]"
                    >
                      Operational Architecture
                    </span>
                  </h2>
                </div>

                <p lang="en" className="!mt-4 sm:!mt-5 !mb-0 text-[14.5px] sm:text-base leading-[1.8] text-[#334155] text-left sm:text-justify sm:hyphens-auto">
                  {profile.aboutText ?? product.summary}
                </p>

                {/* Preserves profile.previewSummary cleanly with editorial left accent */}
                {(profile.previewSummary || product.summary) && (
                  <div className="mt-5 border-l-2 border-[#0072bc] bg-gradient-to-r from-[#f0f7fe] to-transparent py-3 pl-4 pr-3">
                    <div className="flex items-start gap-2.5">
                      <ShieldCheck
                        size={17}
                        className="mt-0.5 shrink-0 text-[#0072bc]"
                      />
                      <p lang="en" className="!m-0 text-xs sm:text-sm font-medium leading-[1.7] text-[#0f2942] text-left sm:text-justify sm:hyphens-auto">
                        {profile.previewSummary ?? product.summary}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 border-t border-[#eef4fb] pt-5">
                {product.features.length > 0 && (
                  <ul className="!m-0 grid list-none grid-cols-1 gap-2.5 p-0 text-xs sm:text-sm font-semibold text-[#0f2942] sm:grid-cols-2">
                    {product.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0 text-[#0072bc]"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {audience.length > 0 && (
                  <p className="!mt-4 !mb-0 text-xs sm:text-[13px] text-[#475569]">
                    <strong className="text-[#061c32]">Built for:</strong>{" "}
                    {audience.join(" · ")}
                  </p>
                )}
              </div>
            </div>

            {/* Right: Light Contact-Style Architectural Infrastructure Console */}
            <div className="lg:col-span-5 h-full relative overflow-hidden flex flex-col justify-between gap-5 rounded-[24px] border border-[#cfe0f2] bg-gradient-to-br from-[#ffffff] via-[#f4f9ff] to-[#eaf3fe] p-6 sm:p-7 text-[#061c32] shadow-[0_20px_48px_-20px_rgba(0,114,188,0.2)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0072bc] via-[#38bdf8] to-[#0072bc]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.35]"
                style={{
                  backgroundImage:
                    "radial-gradient(#0072bc 0.75px, transparent 0.75px)",
                  backgroundSize: "20px 20px",
                }}
              />

              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d5e5f5] pb-4">
                  <div>
                    <span className="text-sm font-extrabold tracking-tight text-[#061c32]">
                      Deployment Options
                    </span>
                    <div className="text-[11px] font-medium text-[#475569]">
                      Flexible hosting &amp; infrastructure
                    </div>
                  </div>
                  <div className="inline-flex rounded-xl border border-[#c8ddf2] bg-white p-1 shadow-sm">
                    <button
                      type="button"
                      onClick={() => setDeployMode("cloud")}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${deployMode === "cloud"
                        ? "bg-[#0072bc] text-white shadow-sm"
                        : "text-[#334155] hover:text-[#0072bc]"
                        }`}
                    >
                      <Cloud size={13} />
                      <span>Cloud SaaS</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeployMode("onPremise")}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${deployMode === "onPremise"
                        ? "bg-[#061c32] text-white shadow-sm"
                        : "text-[#334155] hover:text-[#061c32]"
                        }`}
                    >
                      <Server size={13} />
                      <span>On-Premise</span>
                    </button>
                  </div>
                </div>

                <ul className="!m-0 !mt-5 list-none space-y-2.5 p-0 text-xs sm:text-[13px] text-[#1e293b]">
                  {activeDeployItems.map((spec) => (
                    <li
                      key={spec}
                      className="flex items-start gap-2.5 rounded-xl border border-[#dce9f6] bg-white/85 px-3.5 py-2.5 shadow-sm"
                    >
                      <CheckCircle2
                        size={15}
                        className="mt-0.5 shrink-0 text-[#0072bc]"
                      />
                      <span className="leading-relaxed font-medium">{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 border-t border-[#d5e5f5] pt-4 space-y-4">
                {mediaConfig.hardwareIntegrations.length > 0 && (
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#061c32]">
                      <Cpu size={14} className="text-[#0072bc]" />
                      <span>Hardware &amp; Ecosystem Connectors</span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {mediaConfig.hardwareIntegrations.map((connector) => (
                        <span
                          key={connector}
                          className="inline-flex items-center rounded-lg border border-[#d5e5f5] bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#1e293b] shadow-2xs"
                        >
                          {connector}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <a
                  href="#consultation-v2"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0072bc] px-4 py-3 text-xs font-bold text-white shadow-[0_10px_24px_-8px_rgba(0,114,188,0.5)] transition-all hover:bg-[#005a96] hover:-translate-y-0.5"
                >
                  <span>Request Architecture Walkthrough</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────
          SECTION 3: INTERACTIVE MODULE COMMAND WORKBENCH
          ───────────────────────────────────────────────────────────────────── */}
      {product.slug === "rupantar-erp" ? (
        <RupantarErpModulesExplorer />
      ) : (
        <section
          id="modules-workbench"
          className="scroll-mt-20 border-b border-[#d8e6f4] bg-gradient-to-b from-[#f4f9fe] to-[#eef5fc] py-8 sm:py-10"
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <div className="mb-3 flex justify-center">
                <EyebrowTitle text="CAPABILITIES" />
              </div>
              <h2 className="!m-0 text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-[1.14] tracking-[-0.025em] text-[#061c32]">
                {product.name}{" "}
                <span
                  style={serifStyle}
                  className="italic font-normal text-[#0072bc]"
                >
                  Capabilities &amp; Modules
                </span>
              </h2>
              <p className="!mt-2.5 !mb-0 text-sm sm:text-[15px] leading-[1.7] text-[#334155]">
                Every operational module engineered around real approval hierarchies, regulatory rules, and multi-branch execution.
              </p>
            </div>

            {product.slug === "transformer-monitoring" && (
              <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
                {[
                  { label: "Current", value: "3-Phase CT", desc: "R/Y/B line current & overload guard" },
                  { label: "Voltage", value: "HT / LT Bus", desc: "Phase-to-phase & sag/swell tracking" },
                  { label: "Frequency", value: "50 / 60 Hz", desc: "Grid stability & harmonic drift" },
                  { label: "Power Factor", value: "PF & APFC", desc: "Real-time reactive penalty control" },
                  { label: "Active & Reactive Energy", value: "kWh / kVARh", desc: "Demand & big-data load profiling" },
                  { label: "Oil Level & Temp", value: "OTI / WTI", desc: "Dielectric health & leak alarms" },
                ].map((param) => (
                  <div
                    key={param.label}
                    className="rounded-2xl border border-[#cfe0f2] bg-white p-4 shadow-[0_10px_24px_-16px_rgba(6,28,50,0.14)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0072bc]/50"
                  >
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#0072bc]">
                      {param.value}
                    </div>
                    <div className="mt-1 text-sm font-extrabold text-[#061c32] leading-snug">
                      {param.label}
                    </div>
                    <p className="!mt-1 !mb-0 text-[11px] leading-relaxed text-[#475569]">
                      {param.desc}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
              {/* Left Selector Rail (Natural vertical stack; expands concise description on hover) */}
              <div
                role="tablist"
                aria-label={`${product.name} modules`}
                className="lg:col-span-5 flex flex-col gap-2.5"
              >
                {safeModules.map((mod, idx) => {
                  const isActive = idx === activeModuleIdx;
                  const modOverride = profile.moduleVisualOverrides?.[idx] ?? profile.moduleVisualOverrides?.[idx % 6];
                  const ModIcon = moduleIcons[idx % moduleIcons.length];
                  return (
                    <button
                      key={mod.title}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onMouseEnter={() => setActiveModuleIdx(idx)}
                      onFocus={() => setActiveModuleIdx(idx)}
                      onClick={() => setActiveModuleIdx(idx)}
                      className="group relative w-full rounded-2xl px-4 py-3.5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0072bc]"
                    >
                      {/* Inactive Subtle Surface */}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-0 rounded-2xl border transition-opacity duration-200 ${isActive
                          ? "opacity-0 border-transparent"
                          : "opacity-100 border-[#d4e4f4] bg-white/80 group-hover:border-[#89c4f4] group-hover:bg-white"
                          }`}
                      />

                      {/* Gliding Active Spring Highlight */}
                      {isActive && (
                        <motion.span
                          layoutId="v2-module-active-surface"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 34,
                          }}
                          aria-hidden="true"
                          className="absolute inset-0 rounded-2xl border-2 border-[#0072bc] bg-gradient-to-r from-white via-[#f8fbff] to-[#eef6ff] shadow-[0_16px_36px_-14px_rgba(0,114,188,0.34)]"
                        />
                      )}

                      <div className="relative z-10">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3.5 min-w-0">
                            <span
                              className={`inline-flex size-9 shrink-0 items-center justify-center rounded-xl transition-all duration-200 ${isActive
                                ? "scale-105 bg-[#0072bc] text-white shadow-[0_6px_14px_-4px_rgba(0,114,188,0.55)]"
                                : "bg-[#eaf3fc] text-[#0072bc] group-hover:bg-[#d8ebfb]"
                                }`}
                            >
                              <ModIcon size={17} />
                            </span>
                            <div className="min-w-0">
                              <div
                                className={`text-sm font-bold leading-snug transition-colors duration-200 ${isActive ? "text-[#061c32]" : "text-[#1e293b]"
                                  }`}
                              >
                                {mod.title}
                              </div>
                              {modOverride?.badge && (
                                <div
                                  className={`mt-0.5 text-[11px] font-semibold transition-colors duration-200 ${isActive ? "text-[#0072bc]" : "text-[#475569]"
                                    }`}
                                >
                                  {modOverride.badge}
                                </div>
                              )}
                            </div>
                          </div>
                          <ArrowRight
                            size={16}
                            className={`shrink-0 transition-all duration-200 ${isActive
                              ? "translate-x-1 text-[#0072bc]"
                              : "text-[#94a3b8] group-hover:translate-x-0.5 group-hover:text-[#0072bc]"
                              }`}
                          />
                        </div>

                        {/* Inline Expandable Description on Active/Hover */}
                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                              className="overflow-hidden"
                            >
                              <p className="!mt-2.5 !mb-0 pl-[50px] text-xs leading-relaxed text-[#334155] line-clamp-2">
                                {mod.text}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right Sticky Active Module Inspector Window */}
              <div
                role="tabpanel"
                className="lg:col-span-7 lg:sticky lg:top-24 lg:self-start"
              >
                <div className="flex w-full flex-col overflow-hidden rounded-[24px] border border-[#c5dcf2] bg-white shadow-[0_22px_50px_-20px_rgba(6,28,50,0.18)]">
                  {/* Realistic Studio Device Mockup Stage */}
                  <div className="relative w-full overflow-hidden border-b border-[#d8e6f4] bg-gradient-to-br from-[#e7f2fe] via-[#f4f9ff] to-[#dbeafa] p-4 sm:p-6">
                    <div className="relative mx-auto w-full overflow-hidden rounded-[14px] border-[2.5px] border-[#1e293b] bg-[#061c32] shadow-[0_24px_48px_-16px_rgba(6,28,50,0.45)]">
                      {/* Sleek Device Top Chrome Bar with Official Suffix IT S Logo */}
                      <div className="flex items-center justify-between border-b border-white/10 bg-[#081a2e] px-3.5 py-2">
                        <div className="flex items-center gap-1.5">
                          <span className="size-2 rounded-full bg-rose-400/80" />
                          <span className="size-2 rounded-full bg-amber-400/80" />
                          <span className="size-2 rounded-full bg-emerald-400/80" />
                        </div>
                        <div className="flex items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-sky-200">
                          <Image
                            src="/assets/logo-s-mark.png"
                            alt="Suffix IT"
                            width={12}
                            height={12}
                            className="h-3 w-auto object-contain"
                          />
                          <span>app.suffixit.com/{product.slug}</span>
                        </div>
                        <div className="w-8" />
                      </div>

                      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#061c32]">
                    {safeModules.map((mod, idx) => {
                      const modOverride = profile.moduleVisualOverrides?.[idx] ?? profile.moduleVisualOverrides?.[idx % 6];
                      const modImg =
                        modOverride?.card1Image ||
                        mediaConfig.architectureImage ||
                        mediaConfig.heroImage;
                      const isCurrent = idx === activeModuleIdx;
                      return (
                        <div
                          key={`mod-img-${mod.title}`}
                          aria-hidden={!isCurrent}
                          className={`absolute inset-0 size-full transition-opacity duration-300 ease-out ${isCurrent
                            ? "z-10 opacity-100"
                            : "z-0 opacity-0 pointer-events-none"
                            }`}
                        >
                          <Image
                            src={modImg}
                            alt={modOverride?.card1Caption ?? mod.title}
                            fill
                            sizes="(max-width: 1024px) 100vw, 55vw"
                            className="object-contain"
                          />
                        </div>
                      );
                    })}
                      </div>
                    </div>
                  </div>

                  {/* Full Uncut Module Specification (Fixed min-height prevents image box jitter) */}
                  <div className="shrink-0 min-h-[136px] sm:min-h-[144px] p-6 sm:p-7 flex flex-col justify-center">
                    <div
                      key={`mod-copy-${activeModuleIdx}`}
                      className="transition-opacity duration-200"
                    >
                      <h3 className="!m-0 text-xl sm:text-[22px] font-extrabold tracking-tight text-[#061c32]">
                        {currentModule.title}
                      </h3>

                      <p lang="en" className="!mt-2.5 !mb-0 text-sm sm:text-[15px] leading-[1.78] text-[#334155] text-left sm:text-justify sm:hyphens-auto">
                        {currentModule.text}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────────────────
          SECTION 3B: CORE CAPABILITIES & ARCHITECTURE
          ───────────────────────────────────────────────────────────────────── */}
      <section className="border-b border-[#e3edf7] bg-white py-8 sm:py-10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          {/* Bottom Half: Section Title + IMAGE #2 OF 5 (Left) + 3 Core Pillars (Right) */}
          <div className="mt-0">
            <div className="mx-auto mb-7 max-w-[70ch] text-center">
              <div className="mb-3 flex justify-center">
                <EyebrowTitle text="ARCHITECTURE" />
              </div>
              <h2 className="!m-0 text-[clamp(1.65rem,2.7vw,2.25rem)] font-extrabold leading-[1.14] tracking-[-0.025em] text-[#061c32]">
                Core Capabilities &amp;{" "}
                <span
                  style={serifStyle}
                  className="italic font-normal text-[#0072bc]"
                >
                  Architecture
                </span>
              </h2>
              {profile.pillarsSubtitle && (
                <p className="!mt-2.5 !mb-0 text-sm sm:text-[15px] font-medium leading-[1.7] text-[#334155]">
                  {profile.pillarsSubtitle}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* LEFT: IMAGE #2 OF 5: Production Architecture & Dashboard Showcase */}
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-[24px] border border-[#c8ddf2] bg-gradient-to-b from-[#eef5fd] to-[#e2eefb] p-3 shadow-[0_20px_48px_-18px_rgba(6,28,50,0.18)]">
                  <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[16px] bg-[#071c31]">
                    <Image
                      src={architectureImage}
                      alt={`${product.name} production dashboard and architecture`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className={
                        (mediaConfig.architectureImage || mediaConfig.heroImage).includes("/real-")
                          ? "object-contain bg-[#061c32]"
                          : "object-cover"
                      }
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061c32]/70 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between rounded-xl border border-white/20 bg-[#061c32]/85 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md">
                      <span className="inline-flex items-center gap-2">
                        <span className="size-2 rounded-full bg-[#10b981]" />
                        <span>Smarter Decisions · Automated Operations</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT: 3 Core Pillars */}
              <div className="lg:col-span-6 space-y-3.5">
                {pillars.map((pillar, idx) => {
                  const PillarIcon = pillarIcons[idx % pillarIcons.length];
                  return (
                    <div
                      key={pillar.title}
                      className="rounded-2xl border border-[#d6e5f5] bg-white p-5 shadow-[0_10px_26px_-18px_rgba(6,28,50,0.14)] transition-all duration-200 hover:border-[#0072bc]/60 hover:shadow-[0_16px_32px_-16px_rgba(0,114,188,0.18)]"
                    >
                      <div className="flex items-start gap-3.5">
                        <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#eaf3fc] text-[#0072bc]">
                          <PillarIcon size={17} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <h3 className="!m-0 text-base font-bold leading-snug text-[#061c32]">
                            {pillar.title}
                          </h3>
                          {pillar.highlight && (
                            <div className="mt-1 text-xs font-extrabold tracking-tight text-[#0072bc] capitalize">
                              {pillar.highlight}
                            </div>
                          )}
                          <p lang="en" className="!mt-2 !mb-0 text-xs sm:text-sm leading-[1.72] text-[#334155] text-justify hyphens-auto">
                            {pillar.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────
          SECTION 4: DUAL-ROLE STAKEHOLDER ECOSYSTEM (Architectural Stage Redesign)
          (Image #4 of 5 · Tall Portrait Left Frame Aligned With Vertical Rail Right · Zero Numbers)
          ───────────────────────────────────────────────────────────────────── */}
      {ecosystem && (
        <section className="border-b border-[#e3edf7] bg-[#f8fbff] py-8 sm:py-10">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center gap-5 text-center">
              <div className="mx-auto max-w-2xl text-center">
                <div className="mb-3 flex justify-center">
                  <EyebrowTitle text="ECOSYSTEM" />
                </div>
                <h2 className="!m-0 text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-[1.14] tracking-[-0.025em] text-[#061c32]">
                  {ecosystem.heading}{" "}
                  <span
                    style={serifStyle}
                    className="italic font-normal text-[#0072bc]"
                  >
                    {ecosystem.highlight}
                  </span>
                </h2>
                <p className="!mt-3 !mb-0 text-sm sm:text-[15px] leading-[1.72] text-[#334155]">
                  {ecosystem.subtitle}
                </p>
              </div>

              {/* Clean Single-Line Perspective Switcher */}
              <div
                role="tablist"
                aria-label="Department perspective"
                className="inline-flex w-fit shrink-0 items-center rounded-2xl border border-[#c8ddf2] bg-[#f3f8fe] p-1.5 shadow-inner"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeRoleTab === "tab1"}
                  onClick={() => setActiveRoleTab("tab1")}
                  className="relative whitespace-nowrap rounded-xl px-4 py-2.5 text-xs sm:text-[13px] font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0072bc]"
                >
                  {activeRoleTab === "tab1" && (
                    <motion.span
                      layoutId="v2-ecosystem-tab"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-xl bg-[#0072bc] shadow-[0_8px_20px_-6px_rgba(0,114,188,0.55)]"
                    />
                  )}
                  <span
                    className={`relative z-10 transition-colors ${activeRoleTab === "tab1"
                      ? "text-white"
                      : "text-[#334155] hover:text-[#0072bc]"
                      }`}
                  >
                    {tab1Label}
                  </span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeRoleTab === "tab2"}
                  onClick={() => setActiveRoleTab("tab2")}
                  className="relative whitespace-nowrap rounded-xl px-4 py-2.5 text-xs sm:text-[13px] font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0072bc]"
                >
                  {activeRoleTab === "tab2" && (
                    <motion.span
                      layoutId="v2-ecosystem-tab"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-xl bg-[#0072bc] shadow-[0_8px_20px_-6px_rgba(0,114,188,0.55)]"
                    />
                  )}
                  <span
                    className={`relative z-10 transition-colors ${activeRoleTab === "tab2"
                      ? "text-white"
                      : "text-[#334155] hover:text-[#0072bc]"
                      }`}
                  >
                    {tab2Label}
                  </span>
                </button>
              </div>
            </div>

            {/* Framed Architectural Showcase Shell: Tall Portrait Left + Continuous Rail Right */}
            <div className="mt-9 rounded-[28px] border border-[#cfe0f2] bg-[#f4f8fd] p-3 sm:p-4 lg:p-5 shadow-[0_24px_60px_-24px_rgba(6,28,50,0.16)]">
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch lg:gap-6">
                {/* LEFT COLUMN: Tall Portrait Visual Stretching Full Content Height (IMAGE #4 OF 5) */}
                <div className="lg:col-span-5 flex">
                  <div className="relative min-h-[380px] sm:min-h-[460px] lg:min-h-full w-full overflow-hidden rounded-[20px] border border-[#102d4c] bg-[#061c32] shadow-inner">
                    <Image
                      src={ecosystemImage}
                      alt={`${product.name} ${ecosystem.eyebrow}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className={
                        (mediaConfig.heroImage || "").includes("/real-")
                          ? "object-contain bg-[#061c32]"
                          : "object-cover"
                      }
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061c32]/90 via-[#061c32]/20 to-transparent"
                    />
                    <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/20 bg-[#061c32]/85 p-4 text-white backdrop-blur-md">
                      <div className="text-[11px] font-semibold text-[#7dd3fc]">
                        {ecosystem.eyebrow}
                      </div>
                      <div className="mt-1 flex items-center justify-between gap-2 text-sm sm:text-base font-bold">
                        <span>
                          {activeRoleTab === "tab1" ? tab1Label : tab2Label}
                        </span>
                        <CheckCircle2
                          size={18}
                          className="shrink-0 text-[#10b981]"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* RIGHT COLUMN: Continuous Vertical Workflow Track Panel (Zero stacked boxes, Zero numbers) */}
                <div className="lg:col-span-7 flex">
                  <div className="flex w-full flex-col justify-between rounded-[20px] border border-[#dce9f6] bg-white px-6 py-6 sm:px-8 sm:py-7">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeRoleTab}
                        initial={{ opacity: 0, x: 8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -6 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="relative flex h-full flex-col justify-between gap-5"
                      >
                        {/* Subtle Vertical Architectural Track Line */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute top-4 bottom-4 left-[17px] w-px bg-gradient-to-b from-[#0072bc]/45 via-[#bfdbfe] to-[#0072bc]/20"
                        />

                        {currentTabItems.map((item, idx) => {
                          const EcoIcon = ecosystemIcons[idx % ecosystemIcons.length];
                          return (
                            <div
                              key={item.title}
                              className="group relative flex items-start gap-4"
                            >
                              <span className="relative z-10 mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl border border-[#cde0f3] bg-[#f4f9fe] text-[#0072bc] shadow-sm transition-colors duration-200 group-hover:border-[#0072bc] group-hover:bg-[#0072bc] group-hover:text-white">
                                <EcoIcon size={16} />
                              </span>
                              <div className="flex-1 border-b border-[#eef4fb] pb-4 last:border-b-0 last:pb-0">
                                <h3 className="!m-0 text-sm sm:text-[15.5px] font-bold text-[#061c32] transition-colors group-hover:text-[#0072bc]">
                                  {item.title}
                                </h3>
                                <p className="!mt-1 !mb-0 text-xs sm:text-sm leading-[1.68] text-[#334155]">
                                  {item.desc}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────────────────
          SECTION 5: ASYMMETRIC BENTO ADVANTAGE MATRIX + INTERACTIVE ROLLOUT TRACK
          (Zero pills, zero nested inner cards, zero numbers · 100% copy preserved)
          ───────────────────────────────────────────────────────────────────── */}
      <section className="border-b border-[#d8e6f4] bg-[#f5f9fe] py-6 sm:py-8">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-2.5 flex justify-center">
              <EyebrowTitle text="WHY CHOOSE US" />
            </div>
            <h2 className="!m-0 text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-[1.14] tracking-[-0.025em] text-[#061c32]">
              Why Enterprises Choose{" "}
              <span
                style={serifStyle}
                className="italic font-normal text-[#0072bc]"
              >
                {product.name}
              </span>
            </h2>
            <p className="!mt-2.5 !mb-0 align-center text-center text-sm sm:text-[15px] leading-[1.7] text-[#334155]">
              Built for statutory compliance, operational speed, and long-term ownership without recurring per-user surprises.
            </p>
          </div>

          {/* Asymmetric Contrast Bento Showcase (Zero pill clutter, zero nested boxes) */}
          {profile.whyChoose && profile.whyChoose.length > 0 && (() => {
            const leadCard = profile.whyChoose[0];
            const accentCard = profile.whyChoose[1];
            const matrixCards = profile.whyChoose.slice(2);
            const whyIcons = [Database, Workflow, Layers, Lock];

            return (
              <div className="mt-9 space-y-5">
                {/* Row 1: Two Contrasting Feature Bento Cards */}
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                  {leadCard && (
                    <div className="relative overflow-hidden rounded-[26px] bg-[#061c32] p-7 sm:p-8 text-white shadow-[0_24px_54px_-22px_rgba(6,28,50,0.45)] lg:col-span-7 flex flex-col justify-between transition-all duration-300 ease-out hover:scale-[1.015] hover:shadow-[0_28px_60px_-20px_rgba(6,28,50,0.55)]">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-16 -top-16 size-[260px] rounded-full bg-[#0072bc]/30 blur-3xl"
                      />
                      <div className="relative">
                        <div className="flex items-center justify-between gap-4">
                          <span className="inline-flex size-10 items-center justify-center rounded-xl bg-white/10 text-[#7dd3fc]">
                            <ShieldCheck size={20} />
                          </span>
                          <span className="text-xs font-bold tracking-wide text-[#7dd3fc] tabular-nums">
                            {leadCard.statusTag}
                          </span>
                        </div>

                        <h3 className="!mt-5 !mb-0 text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                          {leadCard.title}
                        </h3>

                        <p className="!mt-3 !mb-0 max-w-[58ch] text-sm sm:text-[15px] leading-[1.74] text-[#dbeafe]">
                          {leadCard.desc}
                        </p>
                      </div>

                      <div className="relative mt-6 border-t border-white/15 pt-4 text-xs leading-relaxed text-[#bae6fd]">
                        <strong className="text-white">{leadCard.backTitle}:</strong>{" "}
                        {leadCard.backSub}
                      </div>
                    </div>
                  )}

                  {accentCard && (
                    <div className="relative overflow-hidden rounded-[26px] bg-gradient-to-br from-[#0072bc] via-[#0284c7] to-[#0369a1] p-7 sm:p-8 text-white shadow-[0_24px_54px_-22px_rgba(0,114,188,0.42)] lg:col-span-5 flex flex-col justify-between transition-all duration-300 ease-out hover:scale-[1.015] hover:shadow-[0_28px_60px_-20px_rgba(0,114,188,0.55)]">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-16 -left-16 size-[220px] rounded-full bg-white/15 blur-3xl"
                      />
                      <div className="relative">
                        <div className="flex items-center justify-between gap-4">
                          <span className="inline-flex size-10 items-center justify-center rounded-xl bg-white/15 text-white">
                            <BarChart3 size={20} />
                          </span>
                          <span className="text-xs font-bold tracking-wide text-[#e0f2fe] tabular-nums">
                            {accentCard.statusTag}
                          </span>
                        </div>

                        <h3 className="!mt-5 !mb-0 text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                          {accentCard.title}
                        </h3>

                        <p className="!mt-3 !mb-0 text-sm leading-[1.74] text-[#f0f9ff]">
                          {accentCard.desc}
                        </p>
                      </div>

                      <div className="relative mt-6 border-t border-white/20 pt-4 text-xs leading-relaxed text-[#e0f2fe]">
                        <strong className="text-white">{accentCard.backTitle}:</strong>{" "}
                        {accentCard.backSub}
                      </div>
                    </div>
                  )}
                </div>

                {/* Row 2: Interactive 2x2 Quadrant Matrix (Subtle Zoom + Contact-Style Light Airy Hover Wash) */}
                {matrixCards.length > 0 && (
                  <div className="grid grid-cols-1 divide-y divide-[#e2ecf7] rounded-[26px] border border-[#cfe0f2] bg-white shadow-[0_18px_42px_-24px_rgba(6,28,50,0.12)] md:grid-cols-2 md:divide-y-0">
                    {matrixCards.map((card, idx) => {
                      const CardIcon = whyIcons[idx % whyIcons.length];
                      const cornerClass =
                        idx === 0
                          ? "rounded-t-[25px] md:rounded-tr-none md:rounded-tl-[25px]"
                          : idx === 1
                            ? "md:rounded-tr-[25px]"
                            : idx === 2
                              ? "md:rounded-bl-[25px]"
                              : "rounded-b-[25px] md:rounded-bl-none md:rounded-br-[25px]";
                      const borderClasses = `${idx % 2 === 0 ? "md:border-r md:border-[#e2ecf7]" : ""
                        } ${idx < 2 ? "md:border-b md:border-[#e2ecf7]" : ""}`;

                      const hoverThemes = [
                        {
                          card: "hover:from-[#eef7ff] hover:via-[#f6faff] hover:to-[#e0f1fe] hover:ring-[#0072bc]/35 hover:shadow-[0_24px_48px_-16px_rgba(0,114,188,0.24)]",
                          dot: "#0072bc",
                          icon: "bg-[#eef6fd] text-[#0072bc] group-hover:bg-[#0072bc] group-hover:shadow-[0_8px_18px_-6px_rgba(0,114,188,0.5)]",
                          tag: "text-[#0072bc] group-hover:text-[#035b96]",
                          title: "group-hover:text-[#004f85]",
                        },
                        {
                          card: "hover:from-[#ecfdf5] hover:via-[#f4fdf9] hover:to-[#d1fae5] hover:ring-[#059669]/35 hover:shadow-[0_24px_48px_-16px_rgba(5,150,105,0.22)]",
                          dot: "#059669",
                          icon: "bg-[#ecfdf5] text-[#059669] group-hover:bg-[#059669] group-hover:shadow-[0_8px_18px_-6px_rgba(5,150,105,0.45)]",
                          tag: "text-[#059669] group-hover:text-[#047857]",
                          title: "group-hover:text-[#065f46]",
                        },
                        {
                          card: "hover:from-[#eef2ff] hover:via-[#f5f7ff] hover:to-[#e0e7ff] hover:ring-[#4f46e5]/35 hover:shadow-[0_24px_48px_-16px_rgba(79,70,229,0.22)]",
                          dot: "#4f46e5",
                          icon: "bg-[#eef2ff] text-[#4f46e5] group-hover:bg-[#4f46e5] group-hover:shadow-[0_8px_18px_-6px_rgba(79,70,229,0.45)]",
                          tag: "text-[#4f46e5] group-hover:text-[#4338ca]",
                          title: "group-hover:text-[#3730a3]",
                        },
                        {
                          card: "hover:from-[#ecfeff] hover:via-[#f4feff] hover:to-[#cffafe] hover:ring-[#0891b2]/35 hover:shadow-[0_24px_48px_-16px_rgba(8,145,178,0.22)]",
                          dot: "#0891b2",
                          icon: "bg-[#ecfeff] text-[#0891b2] group-hover:bg-[#0891b2] group-hover:shadow-[0_8px_18px_-6px_rgba(8,145,178,0.45)]",
                          tag: "text-[#0891b2] group-hover:text-[#0e7490]",
                          title: "group-hover:text-[#155e75]",
                        },
                      ];
                      const theme = hoverThemes[idx % hoverThemes.length];

                      return (
                        <div
                          key={card.title}
                          className={`group relative overflow-hidden cursor-default p-6 sm:p-7 transition-all duration-300 ease-out hover:z-20 hover:scale-[1.022] hover:rounded-2xl hover:border-transparent hover:bg-gradient-to-br hover:ring-1 ${theme.card} ${cornerClass} ${borderClasses}`}
                        >
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-[0.38]"
                            style={{
                              backgroundImage: `radial-gradient(${theme.dot} 0.9px, transparent 0.9px)`,
                              backgroundSize: "20px 20px",
                            }}
                          />

                          <div className="relative z-10">
                            <div className="flex items-center justify-between gap-3">
                              <span className={`inline-flex size-10 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-105 group-hover:text-white ${theme.icon}`}>
                                <CardIcon size={18} />
                              </span>
                              <span className={`text-xs font-extrabold tabular-nums transition-colors duration-300 ${theme.tag}`}>
                                {card.statusTag}
                              </span>
                            </div>

                            <h3 className={`!mt-4 !mb-0 text-lg font-extrabold tracking-tight text-[#061c32] transition-colors duration-300 ${theme.title}`}>
                              {card.title}
                            </h3>

                            <p className="!mt-2 !mb-0 text-xs sm:text-sm leading-[1.72] text-[#334155]">
                              {card.desc}
                            </p>

                            <p className="!mt-4 !mb-0 border-t border-[#eef4fb] pt-3 text-xs leading-relaxed text-[#475569] transition-colors duration-300 group-hover:border-[#cfe3f7]">
                              <strong className="text-[#061c32]">
                                {card.backTitle}:
                              </strong>{" "}
                              {card.backSub}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })()}

          {/* Open Horizontal Connected Milestone Track (Zero nested boxes, zero numbers) */}
          {profile.steps && profile.steps.length > 0 && (
            <div className="relative mt-7 overflow-hidden rounded-[28px] border border-[#0f3358] bg-gradient-to-br from-[#041527] via-[#072442] to-[#0a325c] p-6 sm:p-8 text-white shadow-[0_24px_56px_-22px_rgba(6,28,50,0.48)]">
              {/* Subtle Architectural Blueprint Grid + Glowing Wave Pattern */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.14]"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(125,211,252,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(125,211,252,0.45) 1px, transparent 1px)",
                  backgroundSize: "36px 36px",
                }}
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 1200 400"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-60"
              >
                <path
                  d="M0 320 C320 220, 620 380, 1200 180 L1200 400 L0 400 Z"
                  fill="rgba(56,189,248,0.08)"
                />
                <path
                  d="M0 360 C380 280, 740 410, 1200 240 L1200 400 L0 400 Z"
                  fill="rgba(0,114,188,0.14)"
                />
              </svg>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 size-[340px] rounded-full bg-[#38bdf8]/20 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-28 -left-20 size-[300px] rounded-full bg-[#0072bc]/25 blur-3xl"
              />

              <div className="relative flex flex-col gap-3 border-b border-white/15 pb-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h3 className="!m-0 text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                    Structured Production Rollout for {product.name}
                  </h3>
                  <p className="!mt-1.5 !mb-0 text-xs sm:text-sm text-[#bae6fd]">
                    Clean master-data migration, parallel UAT verification, and dedicated post-go-live hypercare.
                  </p>
                </div>
                <a
                  href="#consultation-v2"
                  className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#0072bc] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#0284c7]"
                >
                  <span>Plan Your Rollout</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>

              <div className="relative mt-8">
                {/* Connected Horizontal Progress Line on Desktop */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[22px] left-6 right-6 hidden h-px bg-gradient-to-r from-[#38bdf8]/70 via-[#0284c7]/70 to-[#10b981]/70 lg:block"
                />

                <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                  {profile.steps.map((st, idx) => {
                    const StepIcon = stepIcons[idx % stepIcons.length];
                    return (
                      <div key={st.step} className="group relative">
                        <div className="relative z-10 inline-flex size-11 items-center justify-center rounded-2xl border border-[#38bdf8]/40 bg-[#0b2a4a] text-[#7dd3fc] shadow-[0_0_0_6px_#072039] transition-all duration-200 group-hover:scale-105 group-hover:border-[#7dd3fc] group-hover:bg-[#0072bc] group-hover:text-white">
                          <StepIcon size={19} />
                        </div>
                        <h4 className="!mt-5 !mb-0 text-base font-bold leading-snug text-white">
                          {st.title}
                        </h4>
                        <p className="!mt-2 !mb-0 text-xs sm:text-[13px] leading-[1.72] text-[#bae6fd]/90">
                          {st.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────
          SECTION 6: BUYER & TECHNICAL FAQ CONSOLE
          (ZERO IMAGES · NO PILLS · NO NUMBERING · Executive Unified Ledger + Governance SLA)
          ───────────────────────────────────────────────────────────────────── */}
      {questions.length > 0 && (
        <section className="relative overflow-x-clip border-b border-[#e3edf7] bg-gradient-to-b from-white via-[#f7fbff] to-[#eff6fe] py-8 sm:py-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.42]"
            style={{
              backgroundImage: "radial-gradient(#0072bc 0.75px, transparent 0.75px)",
              backgroundSize: "28px 28px",
            }}
          />

          <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Left Sticky Executive Assurance & Architecture Panel */}
              <div className="lg:col-span-4 lg:sticky lg:top-24">
                <div className="text-center">

                  <h2 className="!m-0 text-[clamp(1.75rem,2.9vw,2.45rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#061c32]">
                    Buyer &amp; Technical{" "}
                    <span
                      style={serifStyle}
                      className="italic font-normal text-[#0072bc]"
                    >
                      FAQs
                    </span>
                  </h2>
                  <p className="!mt-3 !mb-0 text-sm leading-[1.74] text-[#334155]">
                    Direct engineering answers on statutory compliance, zero-downtime migration, API integrations, data security, and enterprise rollout timelines.
                  </p>
                </div>

                <div className="mt-6 relative overflow-hidden rounded-[24px] border border-[#0f3358] bg-gradient-to-br from-[#061c32] via-[#0a2746] to-[#0c355c] p-6 sm:p-7 text-white shadow-[0_24px_50px_-20px_rgba(6,28,50,0.45)]">
                  <div className="flex items-center gap-3.5">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#7dd3fc] ring-1 ring-white/15">
                      <ShieldCheck size={20} />
                    </span>
                    <div>
                      <div className="text-sm font-extrabold tracking-tight text-white">
                        10+ Years Engineering Excellence
                      </div>
                      <div className="text-xs text-[#bae6fd]">
                        50+ Dedicated Enterprise Engineers
                      </div>
                    </div>
                  </div>

                  {/* Two-column compact executive assurance strip */}
                  <div className="mt-5 grid grid-cols-2 divide-x divide-white/15 rounded-xl border border-white/10 bg-white/[0.04] p-3">
                    <div className="pr-3">
                      <div className="text-[11px] font-medium text-[#93c5fd]">Response SLA</div>
                      <div className="mt-0.5 text-sm font-extrabold text-white">&lt; 1 Business Day</div>
                    </div>
                    <div className="pl-3">
                      <div className="text-[11px] font-medium text-[#93c5fd]">Consultation</div>
                      <div className="mt-0.5 text-sm font-extrabold text-white">Strict NDA Scope</div>
                    </div>
                  </div>

                  <ul className="!m-0 !mt-5 grid list-none grid-cols-1 gap-2.5 border-t border-white/15 p-0 pt-4 text-xs font-semibold text-[#e0f2fe]">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 size={15} className="shrink-0 text-[#38bdf8]" />
                      <span>ISO 9001:2015 · ISO 27001:2022 · ISO 20000-1:2018</span>
                    </li>
                    {profile.teamTags
                      ?.filter((tag) => !/iso\s*9001|iso\s*27001|iso\s*20000/i.test(tag))
                      .map((tag) => (
                        <li key={tag} className="flex items-center gap-2.5">
                          <CheckCircle2 size={15} className="shrink-0 text-[#34d399]" />
                          <span>{tag}</span>
                        </li>
                      ))}
                  </ul>

                  <a
                    href="#consultation-v2"
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0072bc] px-4 py-3.5 text-xs font-bold text-white shadow-[0_10px_24px_-8px_rgba(0,114,188,0.65)] transition-all hover:bg-[#0284c7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>Speak With a Solutions Architect</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>

              {/* Right Unified Executive FAQ Console Card */}
              <div className="lg:col-span-8">
                <div className="overflow-hidden rounded-[26px] border border-[#cfe0f2] bg-white shadow-[0_22px_54px_-24px_rgba(6,28,50,0.14)] divide-y divide-[#e3edf8]">
                  {questions.map((faq, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div
                        key={faq.q}
                        className={`transition-colors duration-200 ${isOpen ? "bg-[#f6faff]" : "bg-white hover:bg-[#fafcff]"
                          }`}
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onMouseEnter={() => setOpenFaqIdx(idx)}
                          onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                          className="group flex w-full items-center justify-between gap-5 px-5 py-5 sm:px-7 sm:py-5.5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0072bc]"
                        >
                          <div className="flex items-start gap-3.5 pr-2">
                            <span
                              className={`mt-2 size-2 shrink-0 rounded-full transition-colors duration-200 ${isOpen
                                ? "bg-[#0072bc]"
                                : "bg-[#b8cde4] group-hover:bg-[#0072bc]/70"
                                }`}
                            />
                            <span
                              className={`text-sm sm:text-[16px] font-bold leading-snug transition-colors duration-200 ${isOpen
                                ? "text-[#0072bc]"
                                : "text-[#061c32] group-hover:text-[#0072bc]"
                                }`}
                            >
                              {faq.q}
                            </span>
                          </div>

                          <span
                            className={`flex size-8 shrink-0 items-center justify-center rounded-xl border transition-all duration-200 ${isOpen
                              ? "border-[#0072bc] bg-[#0072bc] text-white shadow-[0_6px_16px_-4px_rgba(0,114,188,0.45)]"
                              : "border-[#dbe7f3] bg-[#f8fbff] text-[#0072bc] group-hover:border-[#9ec8f2] group-hover:bg-[#eef5fd]"
                              }`}
                          >
                            {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="px-5 pb-6 sm:px-7">
                                <div className="ml-5 border-l-2 border-[#0072bc]/35 pl-4 text-xs sm:text-sm leading-[1.82] text-[#334155]">
                                  {faq.a}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─────────────────────────────────────────────────────────────────────
          SECTION 7: UNIFIED CONSULTATION & LIVE DEMO STUDIO
          (Image #5 of 5 · Replaces redundant TeamBanner + LeadForm + FinalCTA)
          ───────────────────────────────────────────────────────────────────── */}
      <section
        id="consultation-v2"
        className="scroll-mt-16 bg-gradient-to-b from-[#eef6fe] via-[#f7fbff] to-white py-8 sm:py-10"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Closing Persuasion + IMAGE #5 OF 5 */}
            <div className="lg:col-span-6">
              <div className="text-center">
                <div className="mb-3 flex justify-center">
                  <EyebrowTitle text="LIVE DEMO" />
                </div>
                <h2 className="!m-0 text-[clamp(1.85rem,3.2vw,2.65rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#061c32]">
                  Ready to Experience{" "}
                  <span
                    style={serifStyle}
                    className="italic font-normal text-[#0072bc]"
                  >
                    {product.name} Live?
                  </span>
                </h2>
                <p className="!mt-3.5 !mb-0 mx-auto max-w-[58ch] text-sm sm:text-[15px] leading-[1.74] text-[#334155]">
                  Schedule a tailored 30-minute walkthrough with Suffix IT&apos;s product architects—configured around your company structure, compliance rules, and cloud or on-premise preferences.
                </p>
              </div>

              {/* IMAGE #5 OF 5: Live Walkthrough Preview Stage */}
              <div className="mt-6 overflow-hidden rounded-[22px] border border-[#c8ddf2] bg-white p-2.5 shadow-[0_18px_42px_-18px_rgba(6,28,50,0.18)]">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[14px] bg-[#071c31]">
                  <Image
                    src={closingImage}
                    alt={`${product.name} live walkthrough environment`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className={
                      (mediaConfig.heroImage || "").includes("/real-")
                        ? "object-contain bg-[#061c32]"
                        : "object-cover"
                    }
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061c32]/80 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-white">
                    <span>50+ Enterprise Deployments · Zero Downtime Cutover</span>
                  </div>
                </div>
              </div>

              <ul className="!m-0 !mt-6 list-none space-y-2.5 p-0 text-xs sm:text-sm font-semibold text-[#0f2942]">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={16} className="shrink-0 text-[#10b981]" />
                  <span>Turnkey data migration from legacy Excel, Tally, or existing ERP</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={16} className="shrink-0 text-[#10b981]" />
                  <span>Cloud SaaS, BDIX Private Cloud, or air-gapped On-Premise deployment</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={16} className="shrink-0 text-[#10b981]" />
                  <span>NDA-protected technical scoping &amp; response within 1 business day</span>
                </li>
              </ul>
            </div>

            {/* Right Column: Elevated Demo Form */}
            <div className="lg:col-span-6">
              <div className="rounded-[26px] border border-[#c6dcf2] bg-white p-6 sm:p-8 shadow-[0_24px_56px_-20px_rgba(6,28,50,0.18)]">
                {submitted ? (
                  <div className="py-10 text-center">
                    <div className="mx-auto flex size-13 items-center justify-center rounded-full border border-[#a7f3d0] bg-[#ecfdf5] text-[#059669]">
                      <Check size={24} />
                    </div>
                    <h3 className="!mt-4 !mb-0 text-xl font-extrabold text-[#061c32]">
                      Walkthrough Request Confirmed
                    </h3>
                    <p className="!mt-2 !mb-0 text-sm leading-relaxed text-[#334155]">
                      Our solutions architect for <strong>{product.name}</strong> will contact you within one business day to finalize your live demo session.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: "",
                          company: "",
                          email: "",
                          phone: "",
                          details: "",
                        });
                      }}
                      className="mt-6 rounded-xl border border-[#cbd5e1] px-4 py-2 text-xs font-bold text-[#061c32] transition-colors hover:border-[#0072bc] cursor-pointer"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleLeadSubmit} className="space-y-4">
                    <div className="border-b border-[#e5eef8] pb-3.5">
                      <h3 className="!m-0 text-xl font-extrabold text-[#061c32]">
                        Schedule a Live {product.name} Demo
                      </h3>
                      <p className="!mt-1 !mb-0 text-xs text-[#475569]">
                        Direct consultation with our dedicated product team—no generic sales pitch.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className="mb-1.5 block text-xs font-bold text-[#061c32]">
                          Full Name *
                        </span>
                        <div className="relative">
                          <User
                            size={15}
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748b]"
                          />
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) =>
                              setFormData({ ...formData, name: e.target.value })
                            }
                            placeholder="e.g., Tanvir Hasan"
                            className="w-full rounded-xl border border-[#cbd5e1] bg-[#f8fbff] py-2.5 pl-10 pr-3.5 text-sm text-[#090d16] placeholder:text-[#64748b] caret-[#0072bc] transition-colors focus:border-[#0072bc] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0072bc]/20"
                          />
                        </div>
                      </label>

                      <label className="block">
                        <span className="mb-1.5 block text-xs font-bold text-[#061c32]">
                          Company / Organization *
                        </span>
                        <div className="relative">
                          <Building2
                            size={15}
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748b]"
                          />
                          <input
                            type="text"
                            required
                            value={formData.company}
                            onChange={(e) =>
                              setFormData({ ...formData, company: e.target.value })
                            }
                            placeholder="Organization name"
                            className="w-full rounded-xl border border-[#cbd5e1] bg-[#f8fbff] py-2.5 pl-10 pr-3.5 text-sm text-[#090d16] placeholder:text-[#64748b] caret-[#0072bc] transition-colors focus:border-[#0072bc] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0072bc]/20"
                          />
                        </div>
                      </label>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className="mb-1.5 block text-xs font-bold text-[#061c32]">
                          Work Email *
                        </span>
                        <div className="relative">
                          <Mail
                            size={15}
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748b]"
                          />
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({ ...formData, email: e.target.value })
                            }
                            placeholder="name@company.com"
                            className="w-full rounded-xl border border-[#cbd5e1] bg-[#f8fbff] py-2.5 pl-10 pr-3.5 text-sm text-[#090d16] placeholder:text-[#64748b] caret-[#0072bc] transition-colors focus:border-[#0072bc] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0072bc]/20"
                          />
                        </div>
                      </label>

                      <label className="block">
                        <span className="mb-1.5 block text-xs font-bold text-[#061c32]">
                          Phone / WhatsApp *
                        </span>
                        <div className="relative">
                          <Phone
                            size={15}
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748b]"
                          />
                          <input
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={(e) =>
                              setFormData({ ...formData, phone: e.target.value })
                            }
                            placeholder="+880 1XXX-XXXXXX"
                            className="w-full rounded-xl border border-[#cbd5e1] bg-[#f8fbff] py-2.5 pl-10 pr-3.5 text-sm text-[#090d16] placeholder:text-[#64748b] caret-[#0072bc] transition-colors focus:border-[#0072bc] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0072bc]/20"
                          />
                        </div>
                      </label>
                    </div>

                    <label className="block">
                      <span className="mb-1.5 block text-xs font-bold text-[#061c32]">
                        Users, Branches &amp; Integration Requirements
                      </span>
                      <textarea
                        rows={3}
                        value={formData.details}
                        onChange={(e) =>
                          setFormData({ ...formData, details: e.target.value })
                        }
                        placeholder={`Share branch count, user volume, or integrations needed for ${product.name}...`}
                        className="w-full rounded-xl border border-[#cbd5e1] bg-[#f8fbff] p-3.5 text-sm text-[#090d16] placeholder:text-[#64748b] caret-[#0072bc] transition-colors focus:border-[#0072bc] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0072bc]/20"
                      />
                    </label>

                    <RecaptchaBox
                      onTokenChange={(token) => {
                        setRecaptchaToken(token);
                        if (token) setSubmitError(null);
                      }}
                      resetSignal={recaptchaReset}
                    />

                    {submitError && (
                      <div
                        role="alert"
                        className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
                      >
                        {submitError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#0072bc] px-6 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-10px_rgba(0,114,188,0.55)] transition-all hover:bg-[#005a96] disabled:opacity-60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0072bc] focus-visible:ring-offset-2"
                    >
                      <Send size={15} />
                      <span>
                        {submitting
                          ? "Scheduling Walkthrough..."
                          : `Book Live ${product.name} Walkthrough`}
                      </span>
                    </button>

                    <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#475569]">
                      <Lock size={12} className="text-[#0072bc]" />
                      <span>ISO 27001 information security &amp; strict NDA confidentiality</span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
