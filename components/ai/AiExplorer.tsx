"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Cpu,
  Layers3,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { Product } from "@/lib/products";
import { serviceContainer, serviceHeading } from "@/components/services/service-styles";
import ProductNotchedCard from "@/components/products/ProductNotchedCard";

interface AiEntry {
  product: Product;
  href: string;
}

const aiProducts: AiEntry[] = [
  {
    href: "/ai/ai-chatbot",
    product: {
      slug: "ai-chatbot",
      name: "AI Chatbot & Virtual Assistant",
      category: "AI & Automation",
      kind: "software",
      tone: "blue",
      image: "/assets/products/ai-chatbot-real.jpg",
      badge: "Bangla & English NLP",
      version: "v2.4 Enterprise",
      highlightMetric: { label: "Availability", value: "24/7 Live" },
      summary:
        "24/7 Bangla and English conversational support connected directly to your ERP, orders, invoices, and HR support desk.",
      features: ["Bangla & English NLU", "Live ERP & order lookup"],
    },
  },
  {
    href: "/ai/ai-bi",
    product: {
      slug: "ai-bi",
      name: "AI Business Intelligence (AI BI)",
      category: "AI & Automation",
      kind: "software",
      tone: "lavender",
      image: "/assets/products/ai-bi-real.jpg",
      badge: "Predictive Analytics",
      version: "v3.0 Insights",
      highlightMetric: { label: "Query Mode", value: "Natural Lang" },
      summary:
        "Turn multi-branch sales, inventory, and financial ledgers into plain-language forecasts and automated executive digests.",
      features: ["Natural-language ERP queries", "Demand & stock forecasting"],
    },
  },
  {
    href: "/ai/ai-call-center",
    product: {
      slug: "ai-call-center",
      name: "AI Call Center Software",
      category: "AI & Automation",
      kind: "software",
      tone: "sky",
      image: "/assets/products/ai-call-center-real.jpg",
      badge: "Voice AI · Sentiment",
      version: "v3.2 Voice",
      highlightMetric: { label: "QA Coverage", value: "100% Calls" },
      summary:
        "Intelligent call routing, live agent assist, real-time transcription, and automated quality scoring for customer operations.",
      features: ["Smart IVR & intent routing", "Live sentiment & QA scoring"],
    },
  },
  {
    href: "/ai/ai-agents",
    product: {
      slug: "ai-agents",
      name: "AI Agent & Workflow Automation",
      category: "AI & Automation",
      kind: "software",
      tone: "mint",
      image: "/assets/products/ai-agents-real.jpg",
      badge: "Autonomous Agents",
      version: "v2.1 Orchestrator",
      highlightMetric: { label: "Execution", value: "ERP & CRM" },
      summary:
        "Autonomous agents that read documents, validate approvals, match POs, and execute multi-step workflows with audit trails.",
      features: ["Invoice OCR & PO matching", "Audit-trailed approvals"],
    },
  },
];

const aiEngineeringMetrics = [
  { stat: "70%", tag: "/ Faster Delivery", title: "Development Cycle Improvement" },
  { stat: "99.9%", tag: "/ Defect-Free", title: "Automated QA" },
  { stat: "80%", tag: "/ Efficiency Gain", title: "Engineering Productivity" },
  { stat: "90%", tag: "/ Faster Rollout", title: "Zero-Downtime Ops" },
];

export default function AiExplorer() {
  return (
    <>
      {/* 1. Editorial AI Hero Section */}
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#f4f8fc] via-[#edf5fc] to-[#f8fbfe] pt-6 pb-8 sm:pt-8 sm:pb-10 md:pt-10 md:pb-12 border-b border-[#dce8f5]">
        <div
          className="pointer-events-none absolute -top-40 right-0 -z-10 size-[680px] rounded-full bg-gradient-to-bl from-[#0072bc]/12 via-[#00c2ff]/8 to-transparent blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(0, 114, 188, 0.14) 1px, transparent 0)",
            backgroundSize: "30px 30px",
          }}
          aria-hidden="true"
        />

        <div className={serviceContainer}>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#0072bc]/20 bg-white/90 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0072bc] shadow-xs backdrop-blur-md">
                <Sparkles size={13} />
                <span>Enterprise AI Suite</span>
              </div>

              <h1 className="text-[clamp(34px,4.6vw,58px)] font-bold leading-[1.08] tracking-[-1.8px] text-[#061c32]">
                Intelligent AI built for{" "}
                <span className="font-serif italic font-normal text-[#0072bc]">
                  enterprise scale.
                </span>
              </h1>

              <p className="mt-4 max-w-[600px] text-[15px] sm:text-base leading-[1.78] text-[#17162a]/75">
                Deploy practical, production-ready AI across your customer support, call center,
                financial analytics, and ERP approvals—engineered for both Bangla and English
                operations.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#ai-library"
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-gradient-to-r from-[#004e89] via-[#0072bc] to-[#0284c7] px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-[0_10px_24px_-6px_rgba(0,114,188,0.45)] transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span>Browse AI Products</span>
                  <ArrowDown size={15} />
                </a>
                <Link
                  href="/contact-sales?solution=ai-iot-consultancy"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#0072bc]/25 bg-white px-6 py-3 text-xs sm:text-sm font-bold text-[#005a96] shadow-xs transition-all duration-200 hover:border-[#0072bc] hover:bg-[#f0f7fe]"
                >
                  <span>Talk to AI Architects</span>
                  <ArrowUpRight size={15} />
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-[#062b43]/75">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#0072bc]" />
                  Bangla &amp; English NLP
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#0072bc]" />
                  Direct ERP &amp; CRM Sync
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#0072bc]" />
                  Cloud or On-Premise
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[28px] border border-[#0072bc]/18 bg-white p-3 shadow-[0_24px_60px_-18px_rgba(0,114,188,0.22)]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-slate-900">
                  <Image
                    src="/assets/products/ai-solutions-feature-v2.png"
                    alt="Suffix IT Enterprise AI Platform"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061c32]/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 rounded-2xl border border-white/20 bg-white/10 px-4 py-2.5 text-white backdrop-blur-md">
                    <div className="flex items-center gap-2.5">
                      <span className="flex size-8 items-center justify-center rounded-xl bg-[#0072bc] text-white">
                        <Bot size={16} />
                      </span>
                      <div>
                        <p className="text-xs font-bold leading-tight">Suffix AI Core</p>
                        <p className="text-[11px] text-sky-100/85">
                          4 Flagship AI Platforms Ready
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-200 border border-emerald-300/30">
                      Production Ready
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. AI Products Showcase Library */}
      <section
        id="ai-library"
        className="relative overflow-hidden border-b border-[#0072bc]/10 !py-8 sm:!py-10 md:!py-12 scroll-mt-20"
        style={{
          backgroundColor: "#f5f9fe",
          backgroundImage:
            "linear-gradient(180deg, #f7fafd 0%, #edf5fc 30%, #e5f1fa 65%, #eef6fd 100%)",
        }}
      >
        <div
          className="pointer-events-none absolute -top-36 left-1/2 -translate-x-1/2 size-[820px] rounded-full bg-gradient-to-b from-[#0072bc]/10 via-[#00c2ff]/8 to-transparent blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-[calc(100%-32px)] max-w-[1380px] md:w-[calc(100%-64px)]">
          <div className="mb-10 flex flex-col gap-4 border-b border-[#0072bc]/15 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-[#0072bc]/20 bg-white/90 px-3.5 py-1 text-xs font-bold text-[#0072bc] shadow-2xs">
                <Layers3 size={14} />
                <span>AI Products &amp; Solutions</span>
              </div>
              <h2 className={serviceHeading}>
                Explore our{" "}
                <span className="text-[var(--br)]">AI product suite.</span>
              </h2>
            </div>
            <span className="inline-flex w-fit items-center rounded-full bg-[#e8f3fc] px-3.5 py-1.5 text-xs font-bold text-[#0072bc]">
              4 AI Solutions
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {aiProducts.map(({ product, href }) => (
              <ProductNotchedCard key={product.slug} product={product} href={href} variant="clean" />
            ))}
          </div>

          {/* 3. AI Consultancy & Engineering Impact Row */}
          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between rounded-[26px] border border-[#0072bc]/18 bg-white p-6 sm:p-7 shadow-[0_14px_38px_-14px_rgba(0,114,188,0.14)]">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#e8f3fc] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0072bc]">
                  <Cpu size={13} />
                  <span>Advisory &amp; Custom AI</span>
                </div>
                <h3 className="mt-4 text-xl sm:text-2xl font-bold tracking-tight text-[#061c32]">
                  AI &amp; Automation Consultancy
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#17162a]/70">
                  Need a custom RAG knowledge base, OCR document pipeline, or private LLM
                  deployment inside your own infrastructure? Our architects scope and deliver
                  tailored AI systems around your data security rules.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                  <ShieldCheck size={15} className="text-[#0072bc]" />
                  Private Data &amp; Audit Safe
                </span>
                <Link
                  href="/ai/ai-iot-consultancy"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0072bc] hover:underline"
                >
                  <span>Book Consultation</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {aiEngineeringMetrics.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col justify-center rounded-[22px] border border-[#d6e6f7] bg-white/95 p-5 sm:p-6 shadow-[0_10px_28px_-14px_rgba(0,114,188,0.14)]"
                >
                  <div className="flex items-baseline gap-2.5 pb-3 border-b border-slate-100">
                    <span className="text-3xl sm:text-[40px] font-light tracking-tight text-[#0072bc] leading-none tabular-nums">
                      {item.stat}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">{item.tag}</span>
                  </div>
                  <h4 className="mt-3 text-base sm:text-lg font-extrabold tracking-tight text-[#061c32]">
                    {item.title}
                  </h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
