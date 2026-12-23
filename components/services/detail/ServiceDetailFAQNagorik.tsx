"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Minus, ArrowUpRight, HelpCircle, PhoneCall, MessageCircle, Mail, ShieldCheck, Clock, CheckCircle2, BadgeCheck } from "lucide-react";
import { motion } from "motion/react";
import type { Service } from "@/lib/services";

export default function ServiceDetailFAQNagorik({
  service,
  faqSubtitle,
}: {
  service: Service;
  faqSubtitle?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  const questions =
    service.questions && service.questions.length > 0
      ? service.questions
      : [
        {
          q: `What is included in Suffix IT's ${service.name} service?`,
          a: service.summary,
        },
        {
          q: "Can you integrate with our existing software and infrastructure?",
          a: "Yes. We review your current applications, APIs, and security requirements during discovery to ensure seamless integration.",
        },
        {
          q: "Who owns the source code and deliverables?",
          a: "You retain 100% ownership of all custom source code, configurations, and documentation upon milestone sign-off.",
        },
      ];

  return (
    <section className="sec-trans-section relative !py-8 sm:!py-10 md:!py-12 bg-[#f8fbff] border-b border-sky-100 overflow-x-clip">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="trans-faq-header mb-8 sm:mb-12 text-center lg:text-left"
        >

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#0f172a] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#475569] max-w-xl mx-auto lg:mx-0">
            {faqSubtitle ||
              `Everything you need to know about ${service.name} scope, timelines, integrations, security, and enterprise SLAs.`}
          </p>
        </motion.div>

        {/* 2-Column Layout (Dual-Side Convergence Entry) */}
        <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-10 items-start">
          {/* Left Column: Premium Executive Advisor Card - Enters from Left */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="trans-faq-left relative lg:sticky lg:top-28 rounded-3xl border border-[#123354] bg-[#061c32] p-6 sm:p-7 text-white shadow-[0_24px_50px_-14px_rgba(6,28,50,0.4)] overflow-hidden"
          >
            {/* Header Badge */}
            <div className="flex items-center gap-3.5">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-sky-400/20 bg-white/10 text-sky-300">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h4 className="text-base font-extrabold text-white leading-snug">
                  10+ Years Engineering Excellence
                </h4>
                <p className="text-xs font-medium text-sky-200/80 mt-0.5">
                  50+ Dedicated Enterprise Engineers
                </p>
              </div>
            </div>

            {/* SLA & Consultation Box */}
            <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
              <div>
                <div className="text-[11px] font-semibold text-sky-300">
                  Response SLA
                </div>
                <div className="mt-1 text-sm sm:text-[15px] font-extrabold text-white">
                  &lt; 1 Business Day
                </div>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-sky-300">
                  Consultation
                </div>
                <div className="mt-1 text-sm sm:text-[15px] font-extrabold text-white">
                  Strict NDA Scope
                </div>
              </div>
            </div>

            {/* Compliance Checkmarks */}
            <div className="mt-5 space-y-2.5">
              <div className="flex items-center gap-2.5 text-xs sm:text-[13px] font-semibold text-white/95">
                <CheckCircle2 size={15} className="text-sky-400 shrink-0" />
                <span>ISO 9001:2015 · ISO 27001:2022 · ISO 20000-1:2018</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-[13px] font-semibold text-white/95">
                <CheckCircle2 size={15} className="text-sky-400 shrink-0" />
                <span>Enterprise-Grade Architecture &amp; 24/7 SLA</span>
              </div>
            </div>

            {/* Action CTA */}
            <div className="mt-6">
              <Link
                href="/contact-sales"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0072bc] hover:bg-[#005e9c] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#0072bc]/30 transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>Speak With a Solutions Architect</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </motion.div>

          {/* Right Column: FAQ Accordion - Enters from Right */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
            className="trans-faq-accordion space-y-3.5"
          >
            {questions.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  onMouseEnter={() => setOpenIndex(idx)}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${isOpen
                      ? "border-[#0072bc]/40 bg-sky-50/25 shadow-sm"
                      : "border-slate-200/80 bg-white hover:border-slate-300"
                    }`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base sm:text-[17px] font-bold text-[#0f172a]">
                      {item.q}
                    </span>
                    <span
                      className={`flex size-8 shrink-0 items-center justify-center rounded-full transition-colors ${isOpen
                          ? "bg-[#0072bc] text-white shadow-sm shadow-[#0072bc]/25"
                          : "bg-slate-100 text-slate-600 hover:bg-sky-50 hover:text-[#0072bc]"
                        }`}
                    >
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 sm:px-6 pb-6 pt-2 text-sm sm:text-base leading-relaxed text-[#334155] border-t border-slate-100/80">
                        {item.a}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
