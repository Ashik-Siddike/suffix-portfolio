"use client";

import React, { useMemo } from "react";
import { motion, useReducedMotion } from "motion/react";
import SectionHeader from "./SectionHeader";
import SocialCards, { type CardItem } from "@/components/ui/card-fan-carousel";

interface PartnerItem {
  name: string;
  summary: string;
  logo: string;
  accent: string;
  accentDark: string;
  tint: string;
  tintStrong: string;
  border: string;
  shadow: string;
  glowSoft: string;
}

const partners: PartnerItem[] = [
  {
    name: "Dell Technologies",
    summary: "PowerEdge servers, data center compute & enterprise workstations.",
    logo: "/assets/Partnership/dell.637a5695.png",
    accent: "#0076CE",
    accentDark: "#005494",
    tint: "#eef7ff",
    tintStrong: "#dceeff",
    border: "rgba(0, 118, 206, 0.28)",
    shadow: "rgba(0, 118, 206, 0.26)",
    glowSoft: "rgba(0, 118, 206, 0.20)",
  },
  {
    name: "Cisco",
    summary: "Core routing, enterprise switching & resilient campus fabrics.",
    logo: "/assets/Partnership/cisco.6cef068a.png",
    accent: "#049FD9",
    accentDark: "#0369a1",
    tint: "#ecfbff",
    tintStrong: "#d7f5ff",
    border: "rgba(4, 159, 217, 0.28)",
    shadow: "rgba(4, 159, 217, 0.26)",
    glowSoft: "rgba(4, 159, 217, 0.20)",
  },
  {
    name: "Fortinet",
    summary: "FortiGate NGFW perimeter defense & SD-WAN threat protection.",
    logo: "/assets/Partnership/fort2.bf9bfd69.png",
    accent: "#DC2626",
    accentDark: "#991b1b",
    tint: "#fff3f2",
    tintStrong: "#ffe4e2",
    border: "rgba(220, 38, 38, 0.25)",
    shadow: "rgba(220, 38, 38, 0.22)",
    glowSoft: "rgba(220, 38, 38, 0.16)",
  },
  {
    name: "Palo Alto Networks",
    summary: "Zero-trust network security, cloud workload & SOC protection.",
    logo: "/assets/Partnership/Palo-Alto.9ffe7cf8.png",
    accent: "#EA580C",
    accentDark: "#9a3412",
    tint: "#fff5ee",
    tintStrong: "#ffe7d6",
    border: "rgba(234, 88, 12, 0.25)",
    shadow: "rgba(234, 88, 12, 0.22)",
    glowSoft: "rgba(234, 88, 12, 0.16)",
  },
  {
    name: "Sophos",
    summary: "Intercept X endpoint defense, MDR & unified threat response.",
    logo: "/assets/Partnership/sophos_new_logo-removebg-preview.png",
    accent: "#2563EB",
    accentDark: "#1d4ed8",
    tint: "#eff5ff",
    tintStrong: "#dce9ff",
    border: "rgba(37, 99, 235, 0.26)",
    shadow: "rgba(37, 99, 235, 0.24)",
    glowSoft: "rgba(37, 99, 235, 0.18)",
  },
  {
    name: "HP",
    summary: "Enterprise compute hardware, business desktops & managed fleets.",
    logo: "/assets/Partnership/hp.fe128d9f.png",
    accent: "#0284C7",
    accentDark: "#0369a1",
    tint: "#edf9ff",
    tintStrong: "#d6f0ff",
    border: "rgba(2, 132, 199, 0.28)",
    shadow: "rgba(2, 132, 199, 0.26)",
    glowSoft: "rgba(2, 132, 199, 0.20)",
  },
  {
    name: "NetApp",
    summary: "High-availability SAN/NAS arrays, snapshots & hybrid cloud storage.",
    logo: "/assets/Partnership/netapp.f7263951.png",
    accent: "#0067C5",
    accentDark: "#004e89",
    tint: "#eef6ff",
    tintStrong: "#d9ebff",
    border: "rgba(0, 103, 197, 0.28)",
    shadow: "rgba(0, 103, 197, 0.26)",
    glowSoft: "rgba(0, 103, 197, 0.20)",
  },
  {
    name: "Hikvision",
    summary: "AI video analytics, biometric access control & industrial vision.",
    logo: "/assets/Partnership/hikevision.79eef723.png",
    accent: "#E11D48",
    accentDark: "#9f1239",
    tint: "#fff1f4",
    tintStrong: "#ffe0e7",
    border: "rgba(225, 29, 72, 0.25)",
    shadow: "rgba(225, 29, 72, 0.22)",
    glowSoft: "rgba(225, 29, 72, 0.16)",
  },
];

const easeOutLuxury = [0.22, 1, 0.36, 1] as const;

export default function Partnerships() {
  const prefersReducedMotion = useReducedMotion();

  const partnerCards: CardItem[] = useMemo(
    () =>
      partners.map((partner) => ({
        imgUrl: partner.logo,
        alt: partner.name,
        renderContent: (isCenter: boolean) => {
          const sideBorder = isCenter ? partner.accent : partner.border;
          return (
          <div
            style={{
              background: `linear-gradient(165deg, #ffffff 0%, #ffffff 38%, ${partner.tint} 76%, ${partner.tintStrong} 100%)`,
              borderTopColor: sideBorder,
              borderRightColor: sideBorder,
              borderLeftColor: sideBorder,
              borderBottomColor: partner.accent,
              boxShadow: isCenter
                ? `0 26px 52px -14px ${partner.shadow}, 0 8px 20px -6px rgba(6, 28, 50, 0.10)`
                : `0 16px 34px -14px ${partner.shadow}, 0 4px 12px rgba(6, 28, 50, 0.06)`,
            }}
            className="group relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-[inherit] border-[1.5px] border-b-[4px] p-3.5 sm:p-4 lg:p-5 text-center transition-[border-color,box-shadow] duration-300"
          >
            {/* Top radial brand ambient glow */}
            <span
              aria-hidden="true"
              style={{
                background: `radial-gradient(circle at 50% 0%, ${partner.glowSoft} 0%, transparent 70%)`,
              }}
              className="pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-300 group-hover:opacity-100"
            />

            {/* Diagonal glossy light sheen on hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-y-8 -left-2/3 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/80 to-transparent opacity-0 transition-all duration-700 ease-out group-hover:left-[130%] group-hover:opacity-100"
            />

            {/* Top Brand Accent Dot & Tech Partner Label */}
            <div className="relative z-10 flex w-full items-center justify-between text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.12em]">
              <span style={{ color: partner.accentDark }} className="opacity-75">
                Partner
              </span>
              <span
                aria-hidden="true"
                style={{ backgroundColor: partner.accent }}
                className="size-2 rounded-full shadow-xs"
              />
            </div>

            {/* Crisp White Logo Presentation Stage */}
            <div className="relative z-10 my-auto flex h-16 sm:h-[74px] lg:h-[86px] w-full items-center justify-center rounded-xl bg-white px-3.5 py-3 ring-1 ring-slate-900/[0.05] shadow-[0_6px_18px_-8px_rgba(15,23,42,0.10)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={partner.logo}
                alt={partner.name}
                draggable={false}
                className="max-h-10 sm:max-h-11 lg:max-h-13 max-w-[115px] sm:max-w-[138px] lg:max-w-[154px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {/* Partner Name & Concise Summary */}
            <div className="relative z-10 mt-2 flex flex-col items-center pb-1">
              <h3 className="m-0 text-[13px] sm:text-[14.5px] lg:text-[16px] font-extrabold tracking-tight text-[#061c32] leading-tight">
                {partner.name}
              </h3>
              <p className="mt-1.5 hidden sm:block text-[11px] lg:text-[12px] leading-[1.5] text-[#475569] font-medium line-clamp-2 text-center">
                {partner.summary}
              </p>
            </div>
          </div>
          );
        },
      })),
    []
  );

  return (
    <section
      id="partnerships"
      className="relative overflow-hidden bg-gradient-to-b from-[#edf5fd] via-[#f5faff] to-[#ebf4fc] border-y border-[#d4e6f9] py-12 md:py-16 scroll-mt-20"
      aria-label="Our Technology Partnerships"
    >
      {/* Subtle architectural dot-grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-65"
        style={{
          backgroundImage:
            "radial-gradient(rgba(0, 114, 188, 0.16) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 50%, #000 55%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 50%, #000 55%, transparent 100%)",
        }}
      />

      {/* Luminous top hairline sweep on viewport entry */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? { scaleX: 1, opacity: 0.7 } : { scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.95, ease: easeOutLuxury }}
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-center bg-gradient-to-r from-transparent via-[#0072bc]/55 to-transparent"
      />

      {/* Soft ocean-blue ambient lighting aura */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.72 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.05, ease: easeOutLuxury }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[860px] h-[340px] rounded-full bg-gradient-to-r from-[#0072bc]/12 via-[#38bdf8]/18 to-[#0072bc]/12 blur-3xl"
      />

      <div className="w relative z-10">
        <motion.div
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 28, filter: "blur(6px)" }
          }
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.72, ease: easeOutLuxury }}
          className="[&_.sh]:mb-4 md:[&_.sh]:mb-6"
        >
          <SectionHeader
            eyebrow="Our Partnership"
            text="We partner with global technology leaders across cloud, networking, storage, and cybersecurity to deliver resilient enterprise infrastructure."
          >
            We grow together with <em>the best</em>
          </SectionHeader>
        </motion.div>

        {/* Interactive GSAP Fanned Card Deck */}
        <SocialCards cards={partnerCards} autoPlay autoPlayInterval={3800} />
      </div>
    </section>
  );
}
