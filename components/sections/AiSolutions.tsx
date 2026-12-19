"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import SectionHeader from "./SectionHeader";

const aiMetrics = [
  {
    stat: "70%",
    tag: "/ Faster Development",
    title: "Development Cycle Improvement",
  },
  {
    stat: "99.9%",
    tag: "/ Faster Delivery",
    title: "Release Cycle Improvement",
  },
  {
    stat: "80%",
    tag: "/ Higher Efficiency",
    title: "Engineering Productivity",
  },
  {
    stat: "90%",
    tag: "/ Faster Deployments",
    title: "Zero-Downtime DevOps",
  },
];

const easeOutSmooth = [0.22, 1, 0.36, 1] as const;

export default function AiSolutions() {
  return (
    <section
      id="ai-solutions"
      className="relative overflow-hidden bg-gradient-to-b from-[#eaf3fc] via-[#f3f8ff] to-[#e7f1fb] border-y border-[#d2e3f6] py-12 md:py-14 scroll-mt-20"
      aria-label="AI-Driven Development"
    >
      <div className="w max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header with Smooth Entry */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: easeOutSmooth }}
          className="text-center mx-auto mb-8 sm:mb-10 flex flex-col items-center [&_.sh]:mb-0"
        >
          <SectionHeader
            headingClassName="!text-[clamp(30px,3.6vw,44px)] !font-extrabold !leading-[1.15] !tracking-[-0.03em] !text-[#061c32]"
            text="Our engineers pair human expertise with AI to automate, optimize, and ship enterprise software faster."
          >
            AI-Driven <em>Development</em> Excellence
          </SectionHeader>
          <div className="mt-5">
            <Link
              href="/contact-sales"
              className="btn-demo-reflect relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#004e89] via-[#0072bc] to-[#0284c7] px-6 py-2.5 text-xs sm:text-sm font-bold text-white shadow-[0_10px_24px_-6px_rgba(0,114,188,0.45)] hover:-translate-y-0.5 transition-all"
            >
              <span>Let&apos;s Talk</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </motion.div>

        {/* Side-by-Side: Left Video/Visual (matches 2-row cards height) + Right 2x2 Metric Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          {/* Left Video / Visual Slot with Glide & Scale Entry */}
          <motion.div
            initial={{ opacity: 0, x: -28, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: easeOutSmooth }}
            className="lg:col-span-5 relative min-h-[240px] lg:h-full w-full overflow-hidden rounded-2xl border border-[#cfe2f7] bg-[#eaf3fc] shadow-[0_18px_44px_-16px_rgba(0,114,188,0.22)]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/products/ai-solutions-feature-v2.png"
              alt="Suffix IT AI-Driven Engineering"
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
            />
          </motion.div>

          {/* Right 2x2 Metric Cards with Staggered Cascade Entry */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {aiMetrics.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 26, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: 0.16 + idx * 0.08,
                  ease: easeOutSmooth,
                }}
                className="rounded-2xl border border-[#d6e6f7] bg-white/95 px-4 sm:px-5 py-5 sm:py-6 shadow-[0_10px_28px_-14px_rgba(0,114,188,0.14)] hover:border-[#0072bc]/45 hover:shadow-[0_16px_36px_-14px_rgba(0,114,188,0.22)] hover:-translate-y-0.5 transition-[border-color,box-shadow,transform] duration-200 flex flex-col justify-center"
              >
                <div className="flex flex-nowrap items-baseline gap-2 pb-3 border-b border-slate-100">
                  <span className="text-3xl sm:text-[38px] xl:text-[42px] font-light tracking-tight text-[#0072bc] leading-none tabular-nums shrink-0">
                    {item.stat}
                  </span>
                  <span className="text-[11px] sm:text-xs font-semibold text-slate-500 whitespace-nowrap">
                    {item.tag}
                  </span>
                </div>
                <h3 className="mt-3 text-[15px] xl:text-[16.5px] font-extrabold tracking-tight text-[#061c32] leading-snug">
                  {item.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
