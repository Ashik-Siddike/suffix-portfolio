"use client";

import React from "react";
import { motion } from "motion/react";
import useMotionPreference from "./useMotionPreference";

/**
 * Paired parallel PCB circuit traces radiating cleanly from behind
 * the focal product card cluster, with glowing cyan junction nodes
 * and delicate dotted data-pulse columns.
 */
const primaryTraces = [
  // Top-left to top-center twin trace (outer)
  "M 180 112 H 268 L 318 162 H 390 L 444 108 H 504",
  // Top-left to top-center twin trace (inner parallel)
  "M 196 124 H 262 L 312 174 H 396 L 450 120 H 494",

  // Right-side vertical bus connecting upper & lower orbital cards (outer)
  "M 564 166 H 612 L 642 196 V 390 L 614 418 H 568",
  // Right-side vertical bus (inner parallel)
  "M 564 178 H 606 L 630 202 V 384 L 608 406 H 568",

  // Bottom-center to bottom-left twin trace (outer)
  "M 346 472 L 292 526 H 224",
  // Bottom-center to bottom-left twin trace (inner parallel)
  "M 362 472 L 304 530 H 236",

  // Bottom-center to bottom-right twin trace (outer)
  "M 404 474 L 454 524 H 526",
  // Bottom-center to bottom-right twin trace (inner parallel)
  "M 418 466 L 462 510 H 516",

  // Left flank subtle L-connector
  "M 96 368 V 448 Q 96 462 110 462 H 184",
];

const glowingNodes: { cx: number; cy: number; r: number; glow?: boolean }[] = [
  { cx: 504, cy: 108, r: 4.5, glow: true },
  { cx: 642, cy: 256, r: 5, glow: true },
  { cx: 642, cy: 332, r: 4, glow: true },
  { cx: 454, cy: 524, r: 4.5, glow: true },
  { cx: 224, cy: 526, r: 4, glow: false },
  { cx: 180, cy: 112, r: 3.5, glow: false },
  { cx: 96, cy: 368, r: 3.5, glow: false },
];

const leftDots = [224, 236, 248, 260, 272];
const rightDots = [414, 426, 438, 450, 462];

export default function BentCircuit({ className = "" }: { className?: string }) {
  const reduced = useMotionPreference();

  return (
    <svg
      className={`bent-circuit pointer-events-none select-none ${className}`}
      viewBox="0 0 720 600"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="pcbTraceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.65" />
          <stop offset="50%" stopColor="#0072bc" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.7" />
        </linearGradient>

        <radialGradient id="pcbNodeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#7dd3fc" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Paired 45-degree PCB Circuit Traces */}
      {primaryTraces.map((d, index) => (
        <motion.path
          key={d}
          d={d}
          stroke="url(#pcbTraceGrad)"
          strokeWidth={index % 2 === 0 ? 1.85 : 1.35}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduced ? false : { pathLength: 0, opacity: 0.2 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            duration: reduced ? 0 : 1.8,
            delay: reduced ? 0 : index * 0.08,
            ease: "easeOut",
          }}
        />
      ))}

      {/* Glowing Cyan Junction Nodes */}
      {glowingNodes.map(({ cx, cy, r, glow }, i) => (
        <g key={`${cx}-${cy}`}>
          {glow && (
            <motion.circle
              cx={cx}
              cy={cy}
              r={r * 4.2}
              fill="url(#pcbNodeGlow)"
              animate={
                reduced
                  ? undefined
                  : { opacity: [0.55, 1, 0.55], scale: [0.92, 1.12, 0.92] }
              }
              transition={{
                duration: 3.4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.45,
              }}
              style={{ transformOrigin: `${cx}px ${cy}px` }}
            />
          )}
          <circle cx={cx} cy={cy} r={r + 2.2} fill="#38bdf8" fillOpacity="0.22" />
          <circle cx={cx} cy={cy} r={r} fill="#0ea5e9" fillOpacity="0.85" />
          <circle cx={cx} cy={cy} r={r * 0.45} fill="#e0f2fe" />
        </g>
      ))}

      {/* Left Vertical Data-Pulse Dot Column */}
      {leftDots.map((cy, idx) => (
        <circle
          key={`l-${cy}`}
          cx={82}
          cy={cy}
          r={2.1}
          fill="#0072bc"
          fillOpacity={0.22 + idx * 0.09}
        />
      ))}

      {/* Right Vertical Data-Pulse Dot Column */}
      {rightDots.map((cy, idx) => (
        <circle
          key={`r-${cy}`}
          cx={642}
          cy={cy}
          r={2.1}
          fill="#0ea5e9"
          fillOpacity={0.55 - idx * 0.08}
        />
      ))}
    </svg>
  );
}
