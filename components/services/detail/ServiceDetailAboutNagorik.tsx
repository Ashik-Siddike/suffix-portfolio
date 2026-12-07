"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Layers, Zap, CheckCircle2 } from "lucide-react";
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
            "100% source-code ownership backed by responsive Dhaka SLA support",
          ];
  return (
    <section className="sec-trans-section relative !py-8 sm:!py-10 md:!py-12 bg-white border-b border-slate-100 overflow-hidden">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="trans-about-header relative mb-14 flex items-end justify-between">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight">
              What is {service.name}?
            </h2>
            <p className="mt-3 text-base text-[#475569] leading-relaxed">
              {service.introduction || service.summary}
            </p>
          </motion.div>

          {/* Watermark Icon */}
          <div className="hidden lg:block opacity-10 text-slate-800 pointer-events-none -mr-4">
            <Layers size={110} />
          </div>
        </div>

        {/* Split 2-Column: 2 Sides Entry (Left Photo, Right Soft Yellow Card) */}
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Left: Studio/Engineering Stage Photo (Enters from Left Side) */}
          <motion.div
            initial={{ opacity: 0, x: -85 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="trans-about-left relative aspect-[16/11] w-full overflow-hidden rounded-[26px] border border-slate-200/90 bg-sky-50 shadow-xl"
          >
            <Image
              src={mediaConfig.spotlightImage || "/assets/services/service-ecommerce-conversion-architecture.jpg"}
              alt={`${service.name} engineering stage`}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 600px"
            />
            {/* Bottom-left pill badge */}
            <div className="absolute bottom-4 left-4 rounded-full bg-white/95 px-4 py-1.5 text-xs font-bold text-slate-800 shadow-md backdrop-blur-md border border-white/40 flex items-center gap-2">
              <Zap size={14} className="text-[#0072bc]" />
              <span>{mediaConfig.categoryTag}</span>
            </div>
          </motion.div>

          {/* Right: Soft Yellow Pastel Card (Enters from Right Side) */}
          <motion.div
            initial={{ opacity: 0, x: 85 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="trans-about-right rounded-[26px] border border-[#fef08a] bg-[#fef9c3] p-8 sm:p-12 shadow-sm flex flex-col justify-between h-full"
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
