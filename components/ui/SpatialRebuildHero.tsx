"use client";

import React, { useState, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import ShapeGrid from "@/components/ui/ShapeGrid";
import HeroCurves from "@/components/ui/HeroCurves";
import BentCircuit from "@/components/ui/BentCircuit";
import HeroTypewriter from "@/components/ui/HeroTypewriter";
import {
  SpatialCardCarousel,
  type SpatialCardItem,
} from "@/components/ui/spatial-card-carousel";

/* ─────────────────────────────────────────────────────────────
   SUFFIX IT ENTERPRISE PRODUCTS (Light Theme with Dedicated Routes)
   7 items: 1 focal center card + 6 surrounding orbital satellite cards
   ───────────────────────────────────────────────────────────── */
interface HeroCardConfig {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  href: string;
  aiBackgroundClass?: string;
}

const HERO_PRODUCT_CARDS: HeroCardConfig[] = [
  {
    id: "enterprise-software",
    title: "Enterprise Software",
    subtitle: "Rupantar ERP & Custom Enterprise Systems",
    image: "/assets/products/hero-erp-portrait-v2.png",
    href: "/products/rupantar-erp",
  },
  {
    id: "field-force-ffms",
    title: "Field Force Management (FFMS)",
    subtitle: "Real-Time GPS & Sales Force Automation",
    image: "/assets/products/hero-ffms-portrait-v2.png",
    href: "/products/field-force",
  },
  {
    id: "hcm-payroll",
    title: "HCM & Payroll",
    subtitle: "Automated Attendance, Tax & Salaries",
    image: "/assets/products/hero-hcm-portrait.jpg",
    href: "/products/rupantar-hcm",
  },
  {
    id: "sales-distribution",
    title: "Sales & Distribution",
    subtitle: "Order & Distributor Management (ODMS)",
    image: "/assets/products/hero-odms-portrait-v2.png",
    href: "/contact?solution=odms",
  },
  {
    id: "pos-billing",
    title: "POS & Billing",
    subtitle: "High-Speed Multi-Store Retail Engine",
    image: "/assets/products/hero-pos-portrait-v2.png",
    href: "/products/smart-pos",
  },
  {
    id: "ai-chatbot",
    title: "AI Chatbot & Virtual Assistant",
    subtitle: "24/7 Bangla & English Conversational AI",
    image: "/assets/products/hero-ai-chatbot-portrait-v2.png",
    href: "/contact-sales?solution=ai-chatbot",
  },
  {
    id: "ai-bi",
    title: "AI Business Intelligence (AI BI)",
    subtitle: "Predictive Forecasting & Executive KPIs",
    image: "/assets/products/hero-ai-bi-portrait-v2.png",
    href: "/contact-sales?solution=ai-bi",
  },
];

const SUFFIX_SOFTWARE_ITEMS: SpatialCardItem[] = HERO_PRODUCT_CARDS.map((card) => ({
  id: card.id,
  title: card.title,
  subtitle: card.subtitle,
  image: card.image,
  href: card.href,
  renderContent: () => (
    <div
      className={`relative h-full w-full overflow-hidden group rounded-[14.5px] ${
        card.aiBackgroundClass ?? "bg-white"
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={card.image}
        alt={card.title}
        className={`relative z-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
          card.aiBackgroundClass ? "mix-blend-multiply" : ""
        }`}
        draggable={false}
      />
      <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-white via-white/95 to-transparent pt-8 text-slate-900 pointer-events-none">
        <div className="flex items-center justify-between gap-1.5">
          <div className="text-[13px] font-black text-slate-900 tracking-tight leading-tight line-clamp-1">
            {card.title}
          </div>
          <ArrowUpRight
            size={13}
            className="text-[#0072bc] shrink-0 opacity-75 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
          />
        </div>
        <div className="text-[11px] font-medium text-slate-600 line-clamp-1 mt-0.5">
          {card.subtitle}
        </div>
      </div>
    </div>
  ),
}));

export default function SpatialRebuildHero() {
  const router = useRouter();

  // Hover state to pause 3D orbital autoplay immediately when mouse is over card area
  const [isCardAreaHovered, setIsCardAreaHovered] = useState(false);

  const handleCardClick = useCallback(
    (item: SpatialCardItem) => {
      if (item.href) {
        router.push(item.href);
      }
    },
    [router]
  );

  return (
    <section
      id="hero"
      className="relative min-h-screen lg:min-h-[640px] lg:h-[calc(100vh-64px)] lg:max-h-[860px] 2xl:max-h-[980px] min-[2400px]:max-h-[1120px] w-full overflow-x-clip lg:overflow-hidden bg-[#fafdff] border-b border-sky-100/90 flex items-center justify-center py-10 sm:py-12 lg:py-6 select-none"
    >
      {/* ─────────────────────────────────────────────────────────────
          1. BACKGROUND EFFECTS (Modern Luminous Aurora Mesh + ShapeGrid)
          ───────────────────────────────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center">
        {/* Top-Right Vibrant Electric Azure-Cyan Aurora */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-20 h-[560px] w-[680px] rounded-full bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.32)_0%,rgba(56,189,248,0.16)_42%,transparent_72%)] blur-3xl"
        />
        {/* Top-Left Luminous Indigo-Royal Atmospheric Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -left-24 h-[500px] w-[560px] rounded-full bg-[radial-gradient(circle_at_center,rgba(79,70,229,0.18)_0%,rgba(0,114,188,0.12)_45%,transparent_74%)] blur-3xl"
        />
        {/* Bottom-Right Glossy Turquoise-Cyan Depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-[10%] h-[440px] w-[540px] rounded-full bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.24)_0%,rgba(56,189,248,0.10)_48%,transparent_75%)] blur-3xl"
        />
        {/* Crystalline Glass Specular Sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.72)_0%,transparent_38%,rgba(186,230,253,0.16)_68%,rgba(255,255,255,0.55)_100%)]"
        />

        <ShapeGrid
          className="absolute inset-0 size-full opacity-75"
          shape="square"
          direction="diagonal"
          lineColor="#cfe4fb"
          hoverColor="#0088ff"
          hoverFillColor="#38bdf8"
          fillOpacity={0.38}
          cellSize={44}
          speed={0.35}
          glow={0.95}
          trail={0.85}
          radius={2.2}
          clickCascade={true}
          intro={false}
          fade={0.9}
        />

        <div
          className="absolute inset-0 overflow-hidden -translate-y-14 sm:-translate-y-24 lg:-translate-y-28 transition-opacity duration-1000 ease-out"
          style={{ opacity: 0.75 }}
        >
          <HeroCurves />
        </div>

        <div
          className="absolute inset-0 flex items-start justify-center -translate-y-4 sm:-translate-y-10 lg:-translate-y-14 pointer-events-none transition-opacity duration-1000 ease-out"
          style={{ opacity: 0.55 }}
        >
          <BentCircuit className="w-full max-w-6xl h-auto" />
        </div>

        {/* Mirrored Bottom Circuit Traces framing below the Hero cards */}
        <div
          className="absolute inset-0 flex items-end justify-center translate-y-4 sm:translate-y-8 lg:translate-y-10 pointer-events-none transition-opacity duration-1000 ease-out"
          style={{ opacity: 1 }}
          aria-hidden="true"
        >
          <BentCircuit className="w-full max-w-6xl h-auto scale-y-[-1] scale-x-[-1]" />
        </div>

        <div
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[360px] rounded-full bg-gradient-to-b from-sky-300/25 via-[#0072bc]/10 to-transparent blur-3xl -z-10 transition-opacity duration-1000 ease-out"
          style={{ opacity: 1 }}
          aria-hidden="true"
        />
      </div>

      {/* Hero content is visible immediately on page load. */}
      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full overflow-visible"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[0.92fr_1.18fr] items-center gap-4 sm:gap-6 lg:gap-8 overflow-visible">
          {/* Left Column on Desktop; uses display:contents on mobile so Title -> Carousel -> Subtitle -> Buttons */}
          <div
            className="contents lg:block lg:relative lg:z-30 lg:pointer-events-auto lg:text-left"
          >
            {/* Soft radial readability halo behind left text column on desktop */}
            <div
              className="pointer-events-none hidden lg:block absolute -inset-x-10 -inset-y-8 -z-10 rounded-full"
              style={{
                background:
                  "radial-gradient(ellipse at 45% 50%, rgba(255,255,255,0.92) 0%, rgba(244,249,255,0.78) 55%, transparent 80%)",
              }}
              aria-hidden="true"
            />

            {/* Monolithic Kinetic Headline with Two-Line Reserved Runway Typewriter */}
            <h1 className="order-1 lg:order-none relative z-30 text-center lg:text-left !m-0 text-[26px] sm:text-[clamp(28px,3.3vw,48px)] font-black leading-[1.14] tracking-[-0.03em] md:tracking-[-0.04em] text-[#061c32]">
              We Build Software Solutions That{" "}
              <span className="block mt-1 min-h-[2.35em] overflow-visible leading-[1.14]">
                <HeroTypewriter
                  words={[
                    "Automate With AI.",
                    "Power Your Business.",
                    "Scale Your Enterprise.",
                    "Deploy Smart Agents.",
                    "Streamline Your Finances.",
                  ]}
                  typingSpeed={72}
                  deletingSpeed={36}
                  pauseDuration={2400}
                />
              </span>
            </h1>

            {/* Authoritative Subtitle */}
            <p className="order-3 lg:order-none relative z-30 mx-auto lg:mx-0 mt-2 mb-4 sm:mt-3 sm:mb-5 text-[13px] sm:text-[15.5px] leading-[1.7] text-[#1e293b] max-w-[500px] font-medium text-center lg:text-left">
              Suffix IT delivers innovative, AI-driven software, IoT, and enterprise technology solutions that help organizations streamline operations, improve efficiency, and accelerate business growth through digital transformation.
            </p>

            {/* Dual Action Buttons */}
            <div className="order-4 lg:order-none relative z-30 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <Link
                href="/contact"
                className="btn-demo-reflect relative group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0072bc] to-[#0284c7] hover:from-[#005a96] hover:to-[#0072bc] text-white px-6 py-3 text-xs sm:text-sm font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_0_24px_rgba(0,114,188,0.45)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_0_32px_rgba(0,114,188,0.7)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
              >
                <span>Book A Demo</span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>

              <Link
                href="#products"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white/95 hover:bg-white text-slate-800 hover:text-[#0072bc] border border-slate-200/90 hover:border-[#0072bc]/30 px-6 py-3 text-xs sm:text-sm font-bold shadow-sm hover:shadow-md hover:-translate-y-0.5 backdrop-blur-md transition-all duration-300 cursor-pointer"
              >
                <Sparkles
                  size={14}
                  className="text-[#0072bc] transition-transform duration-300 group-hover:rotate-12"
                />
                <span>Explore Solutions</span>
              </Link>
            </div>
          </div>

          {/* Right Column on Desktop; 2nd on Mobile (right after Title) */}
          <div
            onMouseEnter={() => setIsCardAreaHovered(true)}
            onMouseLeave={() => setIsCardAreaHovered(false)}
            onPointerEnter={() => setIsCardAreaHovered(true)}
            onPointerLeave={() => setIsCardAreaHovered(false)}
            className="order-2 lg:order-none relative z-10 flex items-center justify-center w-full overflow-visible"
          >
            <div className="relative w-full overflow-visible flex items-center justify-center">
              <SpatialCardCarousel
                items={SUFFIX_SOFTWARE_ITEMS}
                theme="light"
                autoPlay={true}
                paused={isCardAreaHovered}
                interval={2600}
                pauseOnHover={true}
                enableWheel={false}
                onCardClick={handleCardClick}
                ariaLabel="Suffix IT Spatial 3D Product Showcase"
                className="!bg-transparent !shadow-none !border-0 !h-[380px] sm:!h-[520px] lg:!h-[600px] w-full overflow-visible"
              />
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
