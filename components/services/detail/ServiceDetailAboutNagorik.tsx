"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import {
  Layers,
  Zap,
  CheckCircle2,
  Code2,
  Globe,
  Smartphone,
  TrendingUp,
  Building2,
  Network,
  Users,
  Headphones,
  Cloud,
  Database,
  Server,
  ShieldCheck,
  Cpu,
  MessageSquare,
  Video,
  GraduationCap,
  Bot,
  type LucideIcon,
} from "lucide-react";

const SERVICE_ICON_MAP: Record<string, LucideIcon> = {
  "custom-software": Code2,
  "web-ecommerce": Globe,
  "mobile-apps": Smartphone,
  "seo-geo": TrendingUp,
  "erp-consulting": Building2,
  "system-integration": Network,
  "dedicated-teams": Users,
  "call-center-bpo": Headphones,
  "cloud-hosting": Cloud,
  "backup-storage": Database,
  "it-infrastructure": Server,
  "it-ot-security": ShieldCheck,
  "iot-solutions": Cpu,
  "bulk-sms-webrtc": MessageSquare,
  "video-conferencing": Video,
  "elearning-lms": GraduationCap,
  "power-cooling": Zap,
  "ai-solutions": Bot,
};
import type { Service } from "@/lib/services";
import type { ServiceAboutCardConfig } from "@/lib/content/service-profiles";
import type { ServiceMediaConfig } from "../serviceDataMap";

export default function ServiceDetailAboutNagorik({
  service,
  mediaConfig,
  aboutCard,
}: {
  service: Service;
  mediaConfig: ServiceMediaConfig;
  aboutCard?: ServiceAboutCardConfig;
}) {
  const cardBadge = aboutCard?.badge || "Tailored Architecture";
  const cardHeading =
    aboutCard?.heading ||
    service.outcome ||
    `Engineered for Reliable, Scalable ${service.name}.`;
  const cardDescription =
    aboutCard?.description || service.introduction || service.summary;
  const cardHighlights =
    aboutCard?.highlights && aboutCard.highlights.length > 0
      ? aboutCard.highlights
      : service.benefits && service.benefits.length > 0
        ? service.benefits.slice(0, 3)
        : [
            "ISO 9001, ISO 27001 & ISO 20000-1 aligned engineering governance",
            "Clean REST/GraphQL integrations with existing ERP, CRM & cloud systems",
            "100% source-code ownership backed by responsive SLA support",
          ];
  const ServiceIcon = SERVICE_ICON_MAP[service.slug] || Layers;
  return (
    <section className="sec-trans-section relative !py-8 sm:!py-10 md:!py-12 bg-white border-b border-slate-100 overflow-x-clip">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="trans-about-header relative mb-8 lg:mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-slate-100 pb-6 lg:pb-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl mx-auto lg:mx-0 text-center lg:text-left"
          >
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#0072bc]/20 bg-[#f0f7fe] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0072bc]">
              <ServiceIcon size={13} className="shrink-0" />
              <span>{mediaConfig.categoryTag || "Service Overview"}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f172a] tracking-tight">
              What is {service.name}?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed text-left sm:text-justify">
              {service.introduction || service.summary}
            </p>
          </motion.div>

          {/* Service-Specific Animated Watermark Icon */}
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, 3, 0, -3, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="hidden lg:flex shrink-0 items-center justify-center text-[#0072bc]/20 pointer-events-none pr-2"
            aria-hidden="true"
          >
            <ServiceIcon size={132} strokeWidth={1.4} />
          </motion.div>
        </div>

        {/* Split 2-Column: Sticky Left Photo + Scrolling Right Soft Yellow Card */}
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Left: Sticky Studio/Engineering Stage Photo */}
          <div className="lg:sticky lg:top-28 self-start">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className={`trans-about-left relative w-full overflow-hidden rounded-[26px] border border-slate-200/90 shadow-xl ${
                mediaConfig.spotlightImage?.includes("/real-")
                  ? "aspect-[16/8.6] bg-[#18202c]"
                  : "aspect-[16/11] bg-sky-50"
              }`}
            >
              <Image
                src={mediaConfig.spotlightImage || "/assets/services/service-ecommerce-conversion-architecture.jpg"}
                alt={`${service.name} engineering stage`}
                fill
                className={mediaConfig.spotlightImage?.includes("/real-") ? "object-contain bg-[#18202c]" : "object-cover"}
                sizes="(max-width: 1024px) 100vw, 600px"
              />
              {/* Bottom-left pill badge */}
              <div className="absolute bottom-4 left-4 rounded-full bg-white/95 px-4 py-1.5 text-xs font-bold text-slate-800 shadow-md backdrop-blur-md border border-white/40 flex items-center gap-2">
                <Zap size={14} className="text-[#0072bc]" />
                <span>{mediaConfig.categoryTag}</span>
              </div>
            </motion.div>
          </div>

          {/* Right: Soft Yellow Pastel Card (Scrolls smoothly beside sticky photo) */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="trans-about-right rounded-[26px] border border-[#fef08a] bg-[#fef9c3] p-8 sm:p-12 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/30 px-3 py-1 text-xs font-bold text-amber-900 mb-4">
                <span>{cardBadge}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight leading-snug">
                {cardHeading}
              </h3>

              <p className="mt-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                {cardDescription}
              </p>
            </div>

            <div className="mt-8 space-y-3 pt-6 border-t border-amber-200/60">
              {cardHighlights.map((highlight) => (
                <div
                  key={highlight}
                  className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-800"
                >
                  <CheckCircle2 size={16} className="text-emerald-700 shrink-0" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
