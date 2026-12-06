"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import SectionHeader from "./SectionHeader";

interface PartnerItem {
  name: string;
  role: string;
  logo: string;
}

const partners: PartnerItem[] = [
  {
    name: "Dell Technologies",
    role: "Enterprise Infrastructure",
    logo: "/assets/Partnership/dell.637a5695.png",
  },
  {
    name: "Cisco",
    role: "Networking & Security",
    logo: "/assets/Partnership/cisco.6cef068a.png",
  },
  {
    name: "Fortinet",
    role: "Cybersecurity",
    logo: "/assets/Partnership/fort2.bf9bfd69.png",
  },
  {
    name: "Palo Alto Networks",
    role: "Next-Gen Firewall",
    logo: "/assets/Partnership/Palo-Alto.9ffe7cf8.png",
  },
  {
    name: "Sophos",
    role: "Endpoint Protection",
    logo: "/assets/Partnership/sophos_new_logo-removebg-preview.png",
  },
  {
    name: "HP",
    role: "Compute & Systems",
    logo: "/assets/Partnership/hp.fe128d9f.png",
  },
  {
    name: "NetApp",
    role: "Data Storage & Cloud",
    logo: "/assets/Partnership/netapp.f7263951.png",
  },
  {
    name: "Hikvision",
    role: "Smart Vision & IoT",
    logo: "/assets/Partnership/hikevision.79eef723.png",
  },
];

const easeOutLuxury = [0.22, 1, 0.36, 1] as const;

export default function Partnerships() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="partnerships"
      className="relative overflow-hidden bg-white border-b border-[#e5eef8] py-12 md:py-16 scroll-mt-20"
      aria-label="Our Technology Partnerships"
    >
      {/* Subtle ambient glow with gentle reveal */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.9, ease: easeOutLuxury }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[280px] rounded-full bg-gradient-to-r from-[#0072bc]/6 via-[#38bdf8]/8 to-[#0072bc]/6 blur-3xl"
      />

      <div className="w relative z-10">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: easeOutLuxury }}
        >
          <SectionHeader
            eyebrow="Our Partnership"
            text="We partner with global technology leaders across cloud, networking, storage, and cybersecurity to deliver resilient enterprise infrastructure."
          >
            We grow together with <em>the best</em>
          </SectionHeader>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-5 max-w-5xl mx-auto">
          {partners.map((partner, idx) => {
            const col = idx % 4;
            const row = Math.floor(idx / 4);
            const staggerDelay = 0.08 + col * 0.065 + row * 0.11;

            return (
              <motion.div
                key={partner.name}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 28, scale: 0.94, filter: "blur(6px)" }
                }
                whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.62,
                  delay: prefersReducedMotion ? 0 : staggerDelay,
                  ease: easeOutLuxury,
                }}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : { y: -4, transition: { duration: 0.25, ease: easeOutLuxury } }
                }
                className="group relative overflow-hidden flex flex-col items-center justify-center rounded-2xl border border-[#0072bc]/12 bg-gradient-to-b from-white to-[#f8fbff] px-4 py-5 sm:px-6 sm:py-6 min-h-[116px] shadow-[0_10px_28px_-12px_rgba(0,114,188,0.12)] transition-[border-color,box-shadow] duration-300 hover:border-[#0072bc]/35 hover:shadow-[0_20px_42px_-12px_rgba(0,114,188,0.22)]"
              >
                {/* Top specular hairline */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#0072bc]/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* Subtle diagonal sheen sweep on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-y-6 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100"
                />

                <div className="relative z-10 flex h-12 w-full items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-h-10 sm:max-h-11 max-w-[130px] w-auto object-contain transition-transform duration-300 ease-out group-hover:scale-[1.06]"
                  />
                </div>
                <span className="relative z-10 mt-2.5 text-[10.5px] font-semibold tracking-wide text-[#64748b] transition-colors duration-200 group-hover:text-[#0072bc]">
                  {partner.role}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
