"use client";

import React from "react";
import Image from "next/image";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Layers,
  Lock,
  Server,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { Product } from "@/lib/products";
import type { ProductMediaConfig } from "@/components/products/productDataMap";
import { getHeadlineTagline } from "@/components/products/detail/ProductDetailHeroNagorik";
import { LaptopLidShowcase } from "@/components/ui/laptop-lid-showcase";
import { IOT_HERO_SLUGS, IotHeroVisual } from "@/components/iot/IotHeroVisual";

export interface ProductHeroV2Props {
  product: Product;
  lead: string;
  moduleCount: number;
  mediaConfig: ProductMediaConfig;
}

const serifStyle: React.CSSProperties = {
  fontFamily: "var(--font-serif), Georgia, serif",
};

const telemetryIcons = [Sparkles, Activity, ShieldCheck, Layers, Cpu];

export default function ProductHeroV2({
  product,
  moduleCount,
  mediaConfig,
}: ProductHeroV2Props) {
  const heroTagline = getHeadlineTagline(product.slug);
  const metrics = [
    {
      value: "AI-Driven",
      label: "Revenue Forecasting",
      sub: "Predictive cash-flow & demand insights",
    },
    ...(mediaConfig.telemetry ?? []).slice(0, 4),
  ];
  const heroVisual = mediaConfig.heroImage || product.image;
  const isTransformerHero = product.slug === "transformer-monitoring";
  const isIotHero = IOT_HERO_SLUGS.has(product.slug);

  if (isTransformerHero) {
    return (
      <section className="sec-trans-section relative isolate overflow-hidden border-b border-[#0f3358] bg-[#041426] !pt-10 !pb-12 sm:!pt-14 sm:!pb-16 text-white">
        {/* Full-Bleed Transformer Background Image */}
        <Image
          src={heroVisual}
          alt={`${product.name} industrial substation telemetry`}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-80 -z-20"
        />
        {/* Dark-Navy Gradient Scrim for Crisp Text Contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#041426]/95 via-[#041426]/78 to-[#041426]/35"
        />

        <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Overlaid Title, Subtitle & CTAs */}
            <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#7dd3fc] backdrop-blur-md">
                <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>24/7 Substation Telemetry</span>
              </div>

              <h1 className="!m-0 text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
                {product.name}
                <span
                  style={serifStyle}
                  className="mt-1.5 block text-[clamp(1.25rem,2vw,1.75rem)] italic font-normal leading-[1.2] tracking-[-0.01em] text-[#38bdf8]"
                >
                  {heroTagline.accent}
                </span>
              </h1>

              <p className="!mt-4 !mb-0 max-w-[52ch] text-sm sm:text-[15px] leading-[1.72] text-slate-200">
                {heroTagline.sub}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <a
                  href="#consultation-v2"
                  className="group inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#0072bc] px-7 py-2.5 text-xs sm:text-sm font-bold text-white shadow-[0_14px_28px_-10px_rgba(0,114,188,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0ea5e9]"
                >
                  <span>Schedule Live Demo</span>
                  <ArrowUpRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href="#modules-workbench"
                  className="group inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-2.5 text-xs sm:text-sm font-bold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20"
                >
                  <span>Explore {moduleCount} Modules</span>
                  <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>

            {/* Right: Open space for full-bleed background visual */}
            <div className="hidden lg:block lg:col-span-6" aria-hidden="true" />
          </div>

          {/* Bottom Live Telemetry Strip */}
          {metrics.length > 0 && (
            <div className="mx-auto mt-8 max-w-6xl grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
              {metrics.map((metric, idx) => {
                const Icon = telemetryIcons[idx % telemetryIcons.length];
                return (
                  <div
                    key={metric.label}
                    className="group relative overflow-hidden rounded-2xl border border-white/15 bg-white/10 px-4 py-4 backdrop-blur-md transition-all duration-300 hover:scale-[1.02] hover:border-[#38bdf8]/50 hover:bg-white/15"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xl sm:text-2xl font-extrabold leading-none tracking-[-0.02em] text-[#38bdf8] tabular-nums">
                        {metric.value}
                      </span>
                      <Icon size={15} className="shrink-0 text-[#7dd3fc]/80 transition-colors group-hover:text-[#38bdf8]" />
                    </div>
                    <div className="mt-1.5 text-xs font-bold leading-tight text-white">
                      {metric.label}
                    </div>
                    <div className="mt-0.5 text-[11px] leading-tight text-slate-300">
                      {metric.sub}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    );
  }

  const heroTitleBlock = (
    <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
      <h1 className="!m-0 text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#061c32]">
        {product.name}
        <span
          style={serifStyle}
          className="mt-1.5 block text-[clamp(1.25rem,2vw,1.75rem)] italic font-normal leading-[1.2] tracking-[-0.01em] text-[#0072bc]"
        >
          {heroTagline.accent}
        </span>
      </h1>

      <p className="!mt-4 !mb-0 max-w-[52ch] text-sm sm:text-[15px] leading-[1.72] text-[#334155]">
        {heroTagline.sub}
      </p>

      {/* Dual Action Buttons */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
        <a
          href="#consultation-v2"
          className="group inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#0072bc] px-7 py-2.5 text-xs sm:text-sm font-bold text-white shadow-[0_14px_28px_-10px_rgba(0,114,188,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#005a96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0072bc] focus-visible:ring-offset-2"
        >
          <span>Schedule Live Demo</span>
          <ArrowUpRight
            size={15}
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>

        <a
          href="#modules-workbench"
          className="group inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#c6dcf2] bg-white px-6 py-2.5 text-xs sm:text-sm font-bold text-[#061c32] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0072bc] hover:text-[#0072bc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0072bc] focus-visible:ring-offset-2"
        >
          <span>Explore {moduleCount} Modules</span>
          <ArrowRight
            size={14}
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </a>
      </div>
    </div>
  );

  return (
    <section className="sec-trans-section relative isolate overflow-hidden border-b border-[#d5e5f5] bg-gradient-to-b from-[#edf6ff] via-[#f4f9fe] to-[#eef5fc] !pt-5 !pb-6 sm:!pt-6 sm:!pb-8">
      {/* Architectural Dot Grid & Ambient Daylight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.38]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(0, 114, 188, 0.15) 1px, transparent 0)",
          backgroundSize: "26px 26px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 -z-10 h-[440px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#38bdf8]/20 via-[#0072bc]/10 to-transparent blur-3xl"
      />

      <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        {isIotHero ? (
          <div className="grid grid-cols-1 items-center gap-8 py-4 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">{heroTitleBlock}</div>
            <div className="lg:col-span-6">
              <IotHeroVisual
                slug={product.slug}
                name={product.name}
                heroVisual={heroVisual}
              />
            </div>
          </div>
        ) : (
          /* 3D Realistic Executive Laptop Lid-Opening Showcase (Side-by-Side) */
          <LaptopLidShowcase titleComponent={heroTitleBlock}>
            {/* IMAGE #1 OF 5: Clean, 100% Unobstructed Display Inside 3D Laptop */}
            <div className="relative w-full">
              <Image
                src={heroVisual}
                alt={`${product.name} enterprise operations workspace`}
                width={1536}
                height={1024}
                priority
                draggable={false}
                sizes="(max-width: 1024px) 100vw, 960px"
                className="block w-full h-auto"
              />
            </div>
          </LaptopLidShowcase>
        )}

        {/* Bottom Live Telemetry Strip & Enterprise Governance Bar */}
        {metrics.length > 0 && (
          <div className="mx-auto mt-6 max-w-6xl grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
            {metrics.map((metric, idx) => {
              const Icon = telemetryIcons[idx % telemetryIcons.length];
              return (
                <div
                  key={metric.label}
                  className="group relative overflow-hidden rounded-2xl border border-[#d5e5f5] bg-white px-4 py-4 shadow-[0_10px_26px_-16px_rgba(6,28,50,0.14)] transition-all duration-300 hover:scale-[1.02] hover:border-[#0072bc]/45 hover:bg-gradient-to-br hover:from-[#eef7ff] hover:via-[#f6faff] hover:to-[#e0f1fe] hover:shadow-[0_18px_36px_-16px_rgba(0,114,188,0.22)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xl sm:text-2xl font-extrabold leading-none tracking-[-0.02em] text-[#0072bc] tabular-nums">
                      {metric.value}
                    </span>
                    <Icon size={15} className="shrink-0 text-[#0072bc]/70 transition-colors group-hover:text-[#0072bc]" />
                  </div>
                  <div className="mt-1.5 text-xs font-bold leading-tight text-[#061c32]">
                    {metric.label}
                  </div>
                  <div className="mt-0.5 text-[11px] leading-tight text-[#475569]">
                    {metric.sub}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="mx-auto mt-5 flex max-w-5xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-[#475569]">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-[#0072bc]" />
            ISO 9001 · 27001 · 20000-1 Certified
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Server size={14} className="text-[#0072bc]" />
            Cloud SaaS or Private On-Premise
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Lock size={14} className="text-[#10b981]" />
            10+ Years Enterprise Delivery
          </span>
        </div>
      </div>
    </section>
  );
}
