"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Star, Quote, Sparkles, CheckCircle2 } from "lucide-react";

import type { Service } from "@/lib/services";

export interface ServiceTestimonialProfile {
  headline: string;
  subheadline: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}

const REAL_SERVICE_REVIEWS = [
  {
    quote:
      "Suffix IT — a reliable partner we have been working with in great satisfaction since 2015. Suffix is always delivering honest, rock-solid work of good quality.",
    author: "Md. Ahsanul Moyeen",
    role: "Senior Manager",
    company: "CrossWorld Telecom Ltd.",
    image: "/assets/testimonials/md-ahsanul-moyeen.jpg",
  },
  {
    quote:
      "Suffix IT Essentials makes it easy for small businesses and startups to build stronger customer relationships with an all-in-one sales and support solution that is easy to use.",
    author: "Md. Ashif Imran Rana",
    role: "Chief Technical Officer",
    company: "Mother Telecommunication",
    image: "/assets/testimonials/md-ashif-imran-rana.jpg",
  },
  {
    quote:
      "Suffix IT brings together an all-in-one software platform. It measures, analyzes, and improves customer satisfaction — a leading company for Customer Support & Service Software.",
    author: "Kazi Anowarul Rafique",
    role: "Head of Operations",
    company: "New Generation Telecom Ltd.",
    image: "/assets/testimonials/kazi-anowarul-rafique.jpg",
  },
];

export interface ServiceStatMetric {
  value: string;
  label: string;
  sublabel: string;
}

export default function ServiceDetailTestimonialsNagorik({
  service,
  testimonial,
  metrics,
}: {
  service?: Service;
  testimonial?: ServiceTestimonialProfile;
  metrics?: ServiceStatMetric[];
}) {
  const headline =
    testimonial?.headline ??
    "Trusted by Fast-Growing Brands & Global Enterprises";
  const subheadline =
    testimonial?.subheadline ??
    `Real feedback from enterprise directors and technology officers who scale ${service?.name ?? "their operations"} with Suffix IT.`;
  const seed = (service?.slug ?? "").split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const leftReview = REAL_SERVICE_REVIEWS[seed % REAL_SERVICE_REVIEWS.length];
  const rightReview = REAL_SERVICE_REVIEWS[(seed + 1) % REAL_SERVICE_REVIEWS.length];

  const primaryStat: ServiceStatMetric = metrics?.[0] ?? {
    value: "99.98%",
    label: "Enterprise SLA Uptime",
    sublabel: `ISO 20000-1 governed reliability across mission-critical ${service?.name ?? "enterprise"} deployments.`,
  };
  const secondaryStat: ServiceStatMetric = metrics?.[1] ?? {
    value: "100%",
    label: "IP & Governance Ownership",
    sublabel: "ISO 9001 & ISO 27001 certified delivery with full source-code ownership and dedicated SLA support.",
  };
  return (
    <section className="sec-trans-section relative !py-8 sm:!py-10 md:!py-12 bg-white border-b border-slate-100 overflow-hidden">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="trans-test-header mb-8 sm:mb-12 max-w-2xl mx-auto lg:mx-0 text-center lg:text-left"
        >

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#0f172a] tracking-tight">
            {headline}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#475569] mx-auto lg:mx-0 max-w-xl">
            {subheadline}
          </p>
        </motion.div>

        {/* 4-Card Bento Grid: Center Outwards Spread ("makhkhan theke 2 dike choriye jabe") */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Card 1: Large Testimonial Card Left (Spreads to Left) */}
          <motion.div
            initial={{ opacity: 0, x: 80, scale: 0.94 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="trans-test-left rounded-[28px] border border-slate-200/90 bg-[#f8fbff] p-8 sm:p-10 shadow-sm flex flex-col justify-between relative overflow-hidden"
          >
            <Quote size={80} className="absolute -top-4 -right-4 text-sky-100 pointer-events-none" />

            <div>
              <div className="flex items-center gap-1 text-amber-400 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-current" />
                ))}
              </div>

              <p className="text-base sm:text-lg font-medium text-[#0f172a] leading-relaxed">
                &ldquo;{leftReview.quote}&rdquo;
              </p>
            </div>

            <div className="mt-8 flex items-center gap-4 pt-6 border-t border-slate-200/60">
              <div className="relative size-12 overflow-hidden rounded-full border border-sky-200 bg-slate-200">
                <Image
                  src={leftReview.image}
                  alt={leftReview.author}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <div className="text-sm font-bold text-[#0f172a]">{leftReview.author}</div>
                <div className="text-xs text-[#0072bc] font-semibold">{leftReview.role}</div>
                <div className="text-[11px] text-slate-500">{leftReview.company}</div>
              </div>
            </div>
          </motion.div>

          {/* Middle Column: 2 Pastel Metric Cards (Center Bloom first) */}
          <motion.div
            initial={{ opacity: 0, y: 25, scale: 0.88 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="trans-test-center flex flex-col gap-6 justify-between"
          >
            {/* Card 2: Soft Purple Pastel Metric Card */}
            <div className="rounded-[28px] border border-[#ddd6fe] bg-[#ede9fe] p-8 sm:p-9 shadow-sm flex flex-col justify-between h-full">
              <div>
                <div className="text-xs font-bold text-purple-800 uppercase tracking-wider mb-2">
                  {primaryStat.label}
                </div>
                <div className="text-4xl sm:text-5xl font-black text-purple-950 tracking-tight">
                  {primaryStat.value}
                </div>
              </div>
              <p className="mt-4 text-xs sm:text-sm text-purple-900 leading-relaxed">
                {primaryStat.sublabel}
              </p>
            </div>

            {/* Card 3: Soft Yellow Pastel Metric Card */}
            <div className="rounded-[28px] border border-[#fef08a] bg-[#fef9c3] p-8 sm:p-9 shadow-sm flex flex-col justify-between h-full">
              <div>
                <div className="text-xs font-bold text-amber-900 uppercase tracking-wider mb-2">
                  {secondaryStat.label}
                </div>
                <div className="text-4xl sm:text-5xl font-black text-amber-950 tracking-tight">
                  {secondaryStat.value}
                </div>
              </div>
              <p className="mt-4 text-xs sm:text-sm text-amber-900 leading-relaxed">
                {secondaryStat.sublabel}
              </p>
            </div>
          </motion.div>

          {/* Card 4: Second Testimonial Card Right (Spreads to Right) */}
          <motion.div
            initial={{ opacity: 0, x: -80, scale: 0.94 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="trans-test-right rounded-[28px] border border-slate-200/90 bg-[#f8fbff] p-8 sm:p-10 shadow-sm flex flex-col justify-between relative overflow-hidden"
          >
            <Quote size={80} className="absolute -top-4 -right-4 text-sky-100 pointer-events-none" />

            <div>
              <div className="flex items-center gap-1 text-amber-400 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-current" />
                ))}
              </div>

              <p className="text-base sm:text-lg font-medium text-[#0f172a] leading-relaxed">
                &ldquo;{rightReview.quote}&rdquo;
              </p>
            </div>

            <div className="mt-8 flex items-center gap-4 pt-6 border-t border-slate-200/60">
              <div className="relative size-12 overflow-hidden rounded-full border border-sky-200 bg-slate-200">
                <Image
                  src={rightReview.image}
                  alt={rightReview.author}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <div className="text-sm font-bold text-[#0f172a]">{rightReview.author}</div>
                <div className="text-xs text-[#0072bc] font-semibold">{rightReview.role}</div>
                <div className="text-[11px] text-slate-500">{rightReview.company}</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}