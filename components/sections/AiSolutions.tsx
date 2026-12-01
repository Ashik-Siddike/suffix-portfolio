"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MessageSquare,
  BarChart3,
  Headphones,
  Activity,
  Bot,
  ArrowRight,
  Check,
} from "lucide-react";
import SectionHeader from "./SectionHeader";

interface AiOffering {
  id: string;
  num: string;
  title: string;
  shortDesc: string;
  href: string;
  icon: React.ReactNode;
  image: string;
  capabilities: string[];
  previewTitle: string;
  previewRows: { label: string; value: string }[];
}

const aiOfferings: AiOffering[] = [
  {
    id: "ai-chatbot",
    num: "01",
    title: "AI Chatbot & Virtual Assistant",
    shortDesc:
      "24/7 Bangla and English conversational support connected to your ERP, orders, and support desk.",
    href: "/contact-sales?solution=ai-chatbot",
    icon: <MessageSquare size={18} strokeWidth={1.6} />,
    image: "/assets/products/ai-chatbot-real.jpg",
    capabilities: [
      "Bangla & English natural language understanding",
      "Direct lookup for invoices, order status, and HR leave",
      "Smooth handoff to human agents with full transcript",
    ],
    previewTitle: "Conversational Support Desk",
    previewRows: [
      { label: "Languages", value: "Bangla & English" },
      { label: "Channels", value: "Web, WhatsApp, Messenger" },
      { label: "ERP Sync", value: "Live order & ticket lookup" },
    ],
  },
  {
    id: "ai-bi",
    num: "02",
    title: "AI Business Intelligence (AI BI)",
    shortDesc:
      "Turn multi-branch sales, inventory, and financial ledgers into plain-language forecasts and alerts.",
    href: "/contact-sales?solution=ai-bi",
    icon: <BarChart3 size={18} strokeWidth={1.6} />,
    image: "/assets/products/ai-bi-real.jpg",
    capabilities: [
      "Natural-language queries over ERP & accounting data",
      "Demand forecasting and branch-level stock alerts",
      "Scheduled executive summaries without manual spreadsheets",
    ],
    previewTitle: "Executive Forecasting Engine",
    previewRows: [
      { label: "Data Sources", value: "Rupantar ERP, POS, HCM" },
      { label: "Forecasting", value: "Sales & cash-flow trends" },
      { label: "Reporting", value: "Automated daily digests" },
    ],
  },
  {
    id: "ai-call-center",
    num: "03",
    title: "AI Call Center Software",
    shortDesc:
      "Intelligent call routing, live agent assist, and automated quality scoring for customer operations.",
    href: "/contact-sales?solution=ai-call-center",
    icon: <Headphones size={18} strokeWidth={1.6} />,
    image: "/assets/products/ai-call-center-real.jpg",
    capabilities: [
      "Smart IVR and intent-based queue routing",
      "Real-time call transcription and sentiment tracking",
      "Automated QA scoring across 100% of customer calls",
    ],
    previewTitle: "Voice & Queue Intelligence",
    previewRows: [
      { label: "Routing", value: "Intent & skill-based IVR" },
      { label: "Analytics", value: "Live transcript & QA score" },
      { label: "Integration", value: "SIP, WebRTC & CRM" },
    ],
  },
  {
    id: "ai-predictive",
    num: "04",
    title: "AI Predictive Maintenance",
    shortDesc:
      "Detect transformer, generator, and industrial equipment anomalies before costly downtime occurs.",
    href: "/contact-sales?solution=ai-predictive",
    icon: <Activity size={18} strokeWidth={1.6} />,
    image: "/assets/products/ai-predictive-real.jpg",
    capabilities: [
      "Continuous telemetry analysis from MQTT & Modbus sensors",
      "Early warning alerts on thermal drift and load spikes",
      "Automated maintenance ticket scheduling",
    ],
    previewTitle: "Industrial Anomaly Detection",
    previewRows: [
      { label: "Telemetry", value: "Voltage, load & thermal logs" },
      { label: "Protocols", value: "MQTT, Modbus & SCADA" },
      { label: "Action", value: "Pre-fault work orders" },
    ],
  },
  {
    id: "ai-agents",
    num: "05",
    title: "AI Agent & Workflow Automation",
    shortDesc:
      "Autonomous agents that read documents, validate approvals, and execute tasks across your systems.",
    href: "/contact-sales?solution=ai-agents",
    icon: <Bot size={18} strokeWidth={1.6} />,
    image: "/assets/products/ai-agents-real.jpg",
    capabilities: [
      "Automated invoice OCR and 3-way PO matching",
      "Multi-step approval workflows with audit trails",
      "Role-based permissions and human-in-the-loop review",
    ],
    previewTitle: "Autonomous Workflow Pipeline",
    previewRows: [
      { label: "Execution", value: "OCR, validation & sync" },
      { label: "Controls", value: "Role-based audit trails" },
      { label: "Connected", value: "ERP, Email & REST APIs" },
    ],
  },
];

export default function AiSolutions() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = aiOfferings[activeIndex];

  return (
    <section
      id="ai-solutions"
      className="relative bg-gradient-to-b from-[#eaf3fc] via-[#f3f8ff] to-[#e7f1fb] border-y border-[#d2e3f6] py-14 sm:py-18 scroll-mt-20"
      aria-label="Enterprise AI Solutions"
    >
      <div className="w max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-10 [&_.sh]:mb-0">
          <SectionHeader
            eyebrow="AI Solutions"
            text="Practical artificial intelligence built into your existing ERP, customer support, and industrial operations."
          >
            Applied AI for <em>everyday enterprise</em> work
          </SectionHeader>
        </div>

        {/* Asymmetric Split: 5 Numbered AI Offerings (Left) + Full-Bleed Showcase Card (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Interactive 5-Item Selector */}
          <div
            className="lg:col-span-5 flex flex-col justify-between gap-2.5"
            role="tablist"
            aria-label="Suffix IT AI Products"
          >
            {aiOfferings.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative overflow-hidden text-left rounded-2xl border p-4 transition-[background-color,border-color,box-shadow] duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-white border-[#0072bc]/45 shadow-[0_14px_34px_-12px_rgba(0,114,188,0.22)]"
                      : "bg-white/75 border-[#d6e6f7] hover:bg-white hover:border-[#0072bc]/30"
                  }`}
                >
                  {/* Active Left Accent Bar */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-3 bottom-3 w-1 rounded-r-full transition-opacity duration-200 ${
                      isSelected ? "bg-[#0072bc] opacity-100" : "opacity-0"
                    }`}
                  />
                  <div className="flex items-start gap-3.5 pl-1">
                    <span
                      className={`mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${
                        isSelected
                          ? "bg-[#0072bc] text-white shadow-sm"
                          : "bg-[#eaf3fc] text-[#0072bc] group-hover:bg-[#0072bc] group-hover:text-white"
                      }`}
                    >
                      {item.icon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3
                          className={`text-sm sm:text-[15px] font-bold tracking-tight leading-snug ${
                            isSelected ? "text-[#061c32]" : "text-slate-800"
                          }`}
                        >
                          {item.title}
                        </h3>
                        <span className="text-[11px] font-mono font-bold text-[#0072bc]/70 shrink-0">
                          {item.num}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600 leading-relaxed line-clamp-2">
                        {item.shortDesc}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Full-Bleed Realistic Showcase Card */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-[#cfe2f7] bg-white flex flex-col justify-between shadow-[0_24px_60px_-18px_rgba(0,114,188,0.18)]">
            {/* Top Realistic Visual Banner */}
            <div className="relative aspect-[16/9] max-h-[320px] w-full overflow-hidden bg-slate-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={active.image}
                alt={active.title}
                className="h-full w-full object-cover object-center transition-transform duration-500"
              />
              <div className="absolute bottom-3.5 left-4 sm:left-5">
                <h3 className="inline-block rounded-xl bg-white px-3.5 py-1.5 text-lg sm:text-xl font-extrabold tracking-tight text-[#090d16] shadow-sm border border-slate-200/80">
                  {active.title}
                </h3>
              </div>
            </div>

            {/* Bottom Details & Capabilities */}
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {active.shortDesc}
                </p>

                <ul className="mt-4 grid grid-cols-1 gap-2.5">
                  {active.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2.5 text-xs sm:text-[13px] font-medium text-slate-800"
                    >
                      <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-[#e6f3ff] text-[#0072bc]">
                        <Check size={11} strokeWidth={2.5} />
                      </span>
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Action Bar */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
                  {active.previewRows.map((row) => (
                    <span key={row.label}>
                      <strong className="text-slate-900">{row.label}:</strong>{" "}
                      {row.value}
                    </span>
                  ))}
                </div>
                <Link
                  href={active.href}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0072bc] hover:bg-[#005a96] px-5 py-2.5 text-xs font-bold text-white transition-colors shrink-0"
                >
                  <span>Talk to AI Team</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
