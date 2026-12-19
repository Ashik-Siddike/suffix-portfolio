"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export interface LaptopLidShowcaseProps {
  titleComponent: React.ReactNode;
  children: React.ReactNode;
}

/**
 * Realistic 3D Executive Laptop showcase whose lid smoothly opens on entrance
 * and settles into an interactive scroll-linked perspective.
 */
export function LaptopLidShowcase({
  titleComponent,
  children,
}: LaptopLidShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const deckScale = useTransform(scrollYProgress, [0, 0.55], [1, 0.975]);

  return (
    <div
      ref={containerRef}
      className="relative grid grid-cols-1 items-center gap-8 pt-2 pb-6 lg:grid-cols-12 lg:gap-10 lg:pt-4 lg:pb-8"
    >
      {/* Left Column: Editorial Title & Actions */}
      <div className="relative z-10 text-center lg:col-span-5 lg:text-left">
        {titleComponent}
      </div>

      {/* Right Column: 3D Realistic Executive Laptop Hardware Stage */}
      <motion.div
        style={{
          scale: deckScale,
          perspective: "1600px",
        }}
        className="relative w-full lg:col-span-7"
      >
        {/* Screen Lid (Single, silky-smooth 3D hinge opening with zero scroll conflict) */}
        <motion.div
          initial={{ rotateX: -68, opacity: 0.45 }}
          animate={{ rotateX: 0, opacity: 1 }}
          transition={{
            duration: 1.35,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            transformOrigin: "bottom center",
            transformStyle: "preserve-3d",
          }}
          className="relative mx-auto w-[98%] sm:w-[96%]"
        >
          {/* Outer Anodized Aluminum Lid Bezel */}
          <div className="relative rounded-t-[18px] sm:rounded-t-[24px] border-[2px] border-[#334155] bg-[#090f1a] p-2.5 pt-4 sm:p-3.5 sm:pt-5 shadow-[0_-10px_40px_-15px_rgba(6,28,50,0.3)]">
            {/* Webcam & Sensor Strip */}
            <div
              aria-hidden="true"
              className="absolute top-1.5 sm:top-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5"
            >
              <span className="size-1.5 sm:size-2 rounded-full bg-[#1e293b] ring-1 ring-[#475569]/60 flex items-center justify-center">
                <span className="size-0.5 rounded-full bg-[#38bdf8]/70" />
              </span>
            </div>

            {/* Inner Dynamic Crisp Glass Display (Auto-matches any image aspect ratio with zero gaps) */}
            <div className="relative w-full overflow-hidden rounded-[10px] sm:rounded-[14px] bg-[#061c32] ring-1 ring-white/10">
              {children}

              {/* Subtle Anti-Reflective Glass Sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.08]"
              />
            </div>
          </div>
        </motion.div>

        {/* Precision Hinge */}
        <div
          aria-hidden="true"
          className="relative z-10 mx-auto h-2 sm:h-2.5 w-[90%] sm:w-[88%] rounded-b-sm bg-gradient-to-b from-[#0f172a] via-[#1e293b] to-[#0b1320] shadow-inner"
        />

        {/* Brushed Aluminum Base Deck */}
        <div
          aria-hidden="true"
          className="relative z-10 mx-auto h-4 sm:h-6 w-full rounded-b-[14px] sm:rounded-b-[18px] border-t border-white/80 bg-gradient-to-b from-[#e2e8f0] via-[#cbd5e1] to-[#94a3b8] shadow-[0_18px_36px_-12px_rgba(6,28,50,0.38)]"
        >
          {/* Front Thumb-Notch Recess */}
          <div className="mx-auto h-1.5 sm:h-2 w-20 sm:w-28 rounded-b-md bg-gradient-to-b from-[#64748b] to-[#94a3b8] shadow-inner" />
        </div>

        {/* Soft Realistic Studio Floor Shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none mx-auto -mt-1 h-5 w-[92%] rounded-full bg-[#061c32]/20 blur-xl"
        />
      </motion.div>
    </div>
  );
}
