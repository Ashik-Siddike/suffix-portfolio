"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Cpu,
  Database,
  Layers,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import type { Service } from "@/lib/services";
import type { ServiceMediaConfig } from "../serviceDataMap";
import EyebrowTitle from "@/components/ui/EyebrowTitle";

const serifStyle: React.CSSProperties = {
  fontFamily: "var(--font-serif), Georgia, serif",
};

const capIcons = [Layers, ShieldCheck, Workflow, Database, BarChart3, Cpu];

export default function ServiceCapabilitiesWorkbench({
  service,
  mediaConfig,
}: {
  service: Service;
  mediaConfig: ServiceMediaConfig;
}) {
  const [activeIdx, setActiveIdx] = useState<number>(0);

  useEffect(() => {
    const handler = (e: Event) => {
      const idx = (e as CustomEvent<number>).detail;
      if (typeof idx === "number" && idx >= 0) {
        setActiveIdx(idx);
      }
    };
    window.addEventListener("select-service-capability", handler);
    return () => window.removeEventListener("select-service-capability", handler);
  }, []);

  const items = service.capabilities ?? [];
  if (items.length === 0) return null;

  const currentItem = items[activeIdx] ?? items[0];
  const fallbackImages = [
    mediaConfig.spotlightImage,
    mediaConfig.heroImage,
    ...(mediaConfig.capabilityImages ?? []),
  ].filter(Boolean);

  return (
    <section
      id="service-capabilities"
      className="scroll-mt-20 border-b border-[#d8e6f4] bg-gradient-to-b from-[#f4f9fe] to-[#eef5fc] py-8 sm:py-10 md:py-12"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-3 flex justify-center">
            <EyebrowTitle text="CAPABILITIES" />
          </div>
          <h2 className="!m-0 text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-[1.14] tracking-[-0.025em] text-[#061c32]">
            {service.name}{" "}
            <span
              style={serifStyle}
              className="italic font-normal text-[#0072bc]"
            >
              Capabilities &amp; Deliverables
            </span>
          </h2>
          <p className="!mt-2.5 !mb-0 text-sm sm:text-[15px] leading-[1.7] text-[#334155]">
            Every engineering capability structured around measurable business outcomes, enterprise security, and zero-downtime delivery.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Left Selector Rail */}
          <div
            role="tablist"
            aria-label={`${service.name} capabilities`}
            className="lg:col-span-5 flex flex-col gap-2.5"
          >
            {items.map((cap, idx) => {
              const isActive = idx === activeIdx;
              const CapIcon = capIcons[idx % capIcons.length];
              return (
                <button
                  key={cap.title}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className="group relative w-full rounded-2xl px-4 py-3.5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0072bc]"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 rounded-2xl border transition-opacity duration-200 ${isActive
                      ? "opacity-0 border-transparent"
                      : "opacity-100 border-[#d4e4f4] bg-white/80 group-hover:border-[#89c4f4] group-hover:bg-white"
                      }`}
                  />

                  {isActive && (
                    <motion.span
                      layoutId="v2-service-cap-active"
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
                          <CapIcon size={17} />
                        </span>
                        <div className="min-w-0">
                          <div
                            className={`text-sm font-bold leading-snug transition-colors duration-200 ${isActive ? "text-[#061c32]" : "text-[#1e293b]"
                              }`}
                          >
                            {cap.title}
                          </div>
                          {cap.deliverables?.[0] && (
                            <div className="mt-0.5 truncate text-[11px] font-semibold text-[#0072bc]/80">
                              {cap.deliverables.slice(0, 2).join(" · ")}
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
                            {cap.text}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Sticky Preview Window */}
          <div
            role="tabpanel"
            className="lg:col-span-7 lg:sticky lg:top-24 lg:self-start"
          >
            <div className="flex w-full flex-col overflow-hidden rounded-[24px] border border-[#c5dcf2] bg-white shadow-[0_22px_50px_-20px_rgba(6,28,50,0.18)]">
              <div
                className={`relative w-full overflow-hidden border-b border-[#e5eef8] ${
                  service.slug === "industrial-energy-monitoring"
                    ? "aspect-[16/8.6] bg-[#18202c]"
                    : "aspect-[16/9] bg-[#082038]"
                }`}
              >
                {items.map((cap, idx) => {
                  const img =
                    mediaConfig.capabilityImages?.[idx] ||
                    fallbackImages[idx % fallbackImages.length] ||
                    mediaConfig.heroImage;
                  const isCurrent = idx === activeIdx;
                  const isFullUiScreenshot = img.includes("/real-");
                  return (
                    <div
                      key={`svc-cap-img-${cap.title}`}
                      aria-hidden={!isCurrent}
                      className={`absolute inset-0 size-full transition-opacity duration-300 ease-out ${isCurrent
                        ? "z-10 opacity-100"
                        : "z-0 opacity-0 pointer-events-none"
                        }`}
                    >
                      <Image
                        src={img}
                        alt={cap.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        className={isFullUiScreenshot ? "object-contain bg-[#18202c]" : "object-cover"}
                      />
                    </div>
                  );
                })}
                {service.slug !== "industrial-energy-monitoring" && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#061c32]/75 via-transparent to-transparent"
                  />
                )}
              </div>

              <div className="shrink-0 min-h-[136px] sm:min-h-[144px] p-6 sm:p-7 flex flex-col justify-center">
                <h3 className="!m-0 text-xl sm:text-[22px] font-extrabold tracking-tight text-[#061c32]">
                  {currentItem.title}
                </h3>
                <p
                  lang="en"
                  className="!mt-2.5 !mb-0 text-sm sm:text-[15px] leading-[1.78] text-[#334155] text-justify hyphens-auto"
                >
                  {currentItem.text}
                </p>
                {currentItem.deliverables?.length > 0 && (
                  <div className="mt-4 border-t border-[#e5eef8] pt-4">
                    <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#0072bc]">
                      Key Deliverables
                    </div>
                    <ul className="!m-0 !mt-2.5 grid list-none grid-cols-1 gap-2 p-0 sm:grid-cols-3">
                      {currentItem.deliverables.map((d) => (
                        <li
                          key={d}
                          className="flex items-start gap-2 rounded-xl border border-[#dce9f6] bg-[#f7fbff] px-3 py-2 text-xs font-semibold leading-snug text-[#1e293b]"
                        >
                          <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[#0072bc]" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
