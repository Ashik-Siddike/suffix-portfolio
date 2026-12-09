"use client";

import React from "react";
import { motion } from "motion/react";
import {
  Landmark,
  RadioTower,
  Hotel,
  ShoppingBasket,
  Shirt,
  Zap,
  Building2,
  ArrowUpRight,
} from "lucide-react";
import SectionHeader from "./SectionHeader";

interface IndustryTile {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  icon: React.ReactNode;
  from: string;
  to: string;
  tintBg: string;
  border: string;
  glowSoft: string;
  glow: string;
}

const industryTiles: IndustryTile[] = [
  {
    id: "government",
    title: "Government",
    subtitle: "Public services",
    href: "/services/custom-software",
    icon: <Landmark size={26} strokeWidth={2} />,
    from: "#0284c7",
    to: "#0072bc",
    tintBg: "#eaf4ff",
    border: "rgba(2, 132, 199, 0.38)",
    glowSoft: "rgba(2, 132, 199, 0.20)",
    glow: "rgba(2, 132, 199, 0.40)",
  },
  {
    id: "telecom",
    title: "Telecom",
    subtitle: "Communication systems",
    href: "/products/interconnect-billing",
    icon: <RadioTower size={26} strokeWidth={2} />,
    from: "#8b5cf6",
    to: "#7c3aed",
    tintBg: "#f3efff",
    border: "rgba(124, 58, 237, 0.38)",
    glowSoft: "rgba(124, 58, 237, 0.20)",
    glow: "rgba(124, 58, 237, 0.40)",
  },
  {
    id: "power",
    title: "Power",
    subtitle: "Connected monitoring",
    href: "/services/industrial-energy-monitoring",
    icon: <Zap size={26} strokeWidth={2} />,
    from: "#f59e0b",
    to: "#d97706",
    tintBg: "#fff6e5",
    border: "rgba(217, 119, 6, 0.38)",
    glowSoft: "rgba(217, 119, 6, 0.20)",
    glow: "rgba(217, 119, 6, 0.40)",
  },
  {
    id: "enterprise",
    title: "Enterprise",
    subtitle: "ERP, HCM & operations",
    href: "/products/rupantar-erp",
    icon: <Building2 size={26} strokeWidth={2} />,
    from: "#14b8a6",
    to: "#0d9488",
    tintBg: "#e8fbf8",
    border: "rgba(13, 148, 136, 0.38)",
    glowSoft: "rgba(13, 148, 136, 0.20)",
    glow: "rgba(13, 148, 136, 0.40)",
  },
  {
    id: "hospitality",
    title: "Hospitality",
    subtitle: "Guest operations",
    href: "/products/hotel-booking",
    icon: <Hotel size={26} strokeWidth={2} />,
    from: "#f43f5e",
    to: "#e11d48",
    tintBg: "#ffeef2",
    border: "rgba(225, 29, 72, 0.38)",
    glowSoft: "rgba(225, 29, 72, 0.20)",
    glow: "rgba(225, 29, 72, 0.40)",
  },
  {
    id: "fmcg",
    title: "FMCG",
    subtitle: "Sales & distribution",
    href: "/products/field-force",
    icon: <ShoppingBasket size={26} strokeWidth={2} />,
    from: "#06b6d4",
    to: "#0891b2",
    tintBg: "#e8fafe",
    border: "rgba(8, 145, 178, 0.38)",
    glowSoft: "rgba(8, 145, 178, 0.20)",
    glow: "rgba(8, 145, 178, 0.40)",
  },
  {
    id: "rmg",
    title: "RMG",
    subtitle: "Factory operations",
    href: "/products/rupantar-erp",
    icon: <Shirt size={26} strokeWidth={2} />,
    from: "#10b981",
    to: "#059669",
    tintBg: "#e8fdf2",
    border: "rgba(5, 150, 105, 0.38)",
    glowSoft: "rgba(5, 150, 105, 0.20)",
    glow: "rgba(5, 150, 105, 0.40)",
  },
];

function IndustryCard({ item, index }: { item: IndustryTile; index: number }) {
  const [tilt, setTilt] = React.useState({ rx: 0, ry: 0 });
  const [hovered, setHovered] = React.useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -py * 16,
      ry: px * 18,
    });
  };

  const handlePointerLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 36, scale: 0.88 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 20,
        delay: index * 0.07,
      }}
      style={{ perspective: 950 }}
      className="h-full"
    >
      <motion.a
        href={item.href}
        onPointerEnter={() => setHovered(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        animate={{
          rotateX: hovered ? tilt.rx : 0,
          rotateY: hovered ? tilt.ry : 0,
          y: hovered ? -10 : 0,
          scale: hovered ? 1.05 : 1,
        }}
        whileTap={{ scale: 0.96, y: -2 }}
        transition={{
          type: "spring",
          stiffness: 420,
          damping: 14,
          mass: 0.7,
        }}
        style={{
          transformStyle: "preserve-3d",
          background: `linear-gradient(180deg, #ffffff 0%, ${item.tintBg} 100%)`,
          borderColor: hovered ? item.to : item.border,
          boxShadow: hovered
            ? `0 22px 48px -10px ${item.glow}, 0 0 26px -4px ${item.glow}`
            : `0 10px 28px -8px ${item.glowSoft}, 0 0 14px -4px ${item.glowSoft}`,
        }}
        className="group relative flex h-full flex-col items-center justify-between text-center rounded-2xl border-[1.5px] p-5 sm:p-6 min-h-[210px] sm:min-h-[230px] transition-[border-color,box-shadow] duration-300 overflow-hidden cursor-pointer"
      >
        {/* Subtle colored ambient glow */}
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle at 50% 0%, ${item.glowSoft} 0%, transparent 70%)`,
          }}
          className="pointer-events-none absolute inset-0 opacity-60 group-hover:opacity-100 transition-opacity duration-300"
        />

        {/* Icon Box */}
        <div
          style={{
            transform: "translateZ(24px)",
            background: hovered
              ? `linear-gradient(135deg, ${item.from}, ${item.to})`
              : item.tintBg,
            color: hovered ? "#ffffff" : item.to,
            borderColor: hovered ? "transparent" : item.border,
            boxShadow: hovered ? `0 12px 24px -6px ${item.glow}` : undefined,
          }}
          className="relative z-10 mt-1 flex items-center justify-center w-14 h-14 rounded-2xl border shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3"
        >
          {item.icon}
        </div>

        {/* Title & Subtitle */}
        <div style={{ transform: "translateZ(18px)" }} className="relative z-10 mt-4 mb-2">
          <h3
            style={{ color: hovered ? item.to : "#061c32" }}
            className="m-0 text-[16px] sm:text-[17px] font-extrabold tracking-tight transition-colors"
          >
            {item.title}
          </h3>
          <p className="mt-1 mb-0 min-h-[2.2rem] text-[11.5px] font-semibold text-[#64748b]">
            {item.subtitle}
          </p>
        </div>

        {/* Micro Explore Pill */}
        <div
          style={{ transform: "translateZ(16px)", color: item.to }}
          className="relative z-10 inline-flex items-center gap-1 text-[11px] font-bold opacity-80 group-hover:opacity-100 transition-all duration-200"
        >
          <span>Explore</span>
          <ArrowUpRight
            size={13}
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </div>
      </motion.a>
    </motion.div>
  );
}

export default function IndustriesShowcase() {
  return (
    <section
      id="industries"
      style={{
        background:
          "linear-gradient(150deg, #ddebfa 0%, #e6eefb 38%, #eceef9 70%, #dfecf8 100%)",
      }}
      className="relative overflow-hidden border-y border-[#c5ddf4]/80 pt-11 pb-14 md:pt-14 md:pb-16 scroll-mt-20"
      aria-label="Industries we serve"
    >
      {/* Top luminous section divider hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#0072bc]/40 to-transparent"
      />

      {/* Subtle radial-masked blueprint dot texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-55"
        style={{
          backgroundImage:
            "radial-gradient(rgba(0, 114, 188, 0.15) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 50%, #000 50%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 50%, #000 50%, transparent 100%)",
        }}
      />

      {/* Soft multi-tone ambient light washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-16 h-[340px] w-[520px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0, 114, 188, 0.14) 0%, transparent 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-16 h-[360px] w-[540px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(99, 102, 241, 0.12) 0%, rgba(56, 189, 248, 0.10) 48%, transparent 74%)",
        }}
      />

      <div className="w relative z-10">
        <div className="mx-auto mb-10 max-w-3xl [&_.sh]:mb-0">
          <SectionHeader
            eyebrow="Industries"
            text="Purpose-built solutions for the people, systems and everyday work in your industry."
          >
            Built around <em>your industry</em>
          </SectionHeader>
        </div>

        {/* Clean 7-tile grid matching white elevated tile style */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3.5 xl:gap-4 max-w-7xl mx-auto">
          {industryTiles.map((item, idx) => (
            <IndustryCard key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
