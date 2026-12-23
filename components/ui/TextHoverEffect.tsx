"use client";

import React, { useRef, useState, useEffect, useId } from "react";

interface TextHoverEffectProps {
  text?: string;
  className?: string;
  baseStroke?: string;
  glowStroke?: string;
}

export function TextHoverEffect({
  text = "SUFFIX IT",
  className = "",
  baseStroke = "rgba(255, 255, 255, 0.08)",
  glowStroke = "#3cb4f0",
}: TextHoverEffectProps) {
  const uid = useId().replace(/:/g, "");
  const glowFilterId = `ftSubtleGlow-${uid}`;
  const spotlightGradId = `ftSpotlightMask-${uid}`;
  const textMaskId = `ftTextMask-${uid}`;

  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const gradientRef = useRef<SVGRadialGradientElement>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    let rafId: number | null = null;
    let lastClientX = 0;
    let lastClientY = 0;

    const updateSpotlight = () => {
      rafId = null;
      const container = containerRef.current;
      const svg = svgRef.current;
      const grad = gradientRef.current;
      if (!container || !svg || !grad) return;

      const footer = container.closest("footer");
      const hitRect = (footer ?? container).getBoundingClientRect();
      const isInside =
        lastClientX >= hitRect.left &&
        lastClientX <= hitRect.right &&
        lastClientY >= hitRect.top &&
        lastClientY <= hitRect.bottom;

      if (!isInside) {
        setHovered(false);
        return;
      }

      // Convert viewport coordinates to exact SVG viewBox (0..360, 0..75) coordinates
      // so spotlight tracks the cursor 1:1 regardless of aspect ratio or 4K scaling.
      let svgX = 180;
      let svgY = 37.5;
      const ctm = svg.getScreenCTM();
      if (ctm) {
        const pt = svg.createSVGPoint();
        pt.x = lastClientX;
        pt.y = lastClientY;
        const local = pt.matrixTransform(ctm.inverse());
        svgX = local.x;
        svgY = local.y;
      } else {
        const rect = svg.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          svgX = ((lastClientX - rect.left) / rect.width) * 360;
          svgY = ((lastClientY - rect.top) / rect.height) * 75;
        }
      }

      grad.setAttribute("cx", svgX.toFixed(2));
      grad.setAttribute("cy", svgY.toFixed(2));
      setHovered(true);
    };

    const handlePointerMove = (e: PointerEvent) => {
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateSpotlight);
      }
    };

    const handlePointerLeaveWindow = () => {
      setHovered(false);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeaveWindow);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeaveWindow);
    };
  }, []);

  return (
    <div ref={containerRef} className={`ft-hover-container ${className}`}>
      <svg
        ref={svgRef}
        width="100%"
        height="100%"
        viewBox="0 0 360 75"
        xmlns="http://www.w3.org/2000/svg"
        className="ft-hover-svg select-none"
      >
        <defs>
          {/* Soft, subtle glow filter */}
          <filter id={glowFilterId} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="1.8" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Cursor-following radial mask in exact SVG viewBox coordinates */}
          <radialGradient
            ref={gradientRef}
            id={spotlightGradId}
            gradientUnits="userSpaceOnUse"
            r="68"
            cx="180"
            cy="37.5"
          >
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.82" />
            <stop offset="85%" stopColor="#ffffff" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          <mask id={textMaskId}>
            <rect x="0" y="0" width="360" height="75" fill={`url(#${spotlightGradId})`} />
          </mask>
        </defs>

        {/* Base layer: Subtle, quiet outline visible across entire text */}
        <text
          x="50%"
          y="58%"
          textAnchor="middle"
          dominantBaseline="middle"
          stroke={baseStroke}
          strokeWidth="0.6"
          fill="transparent"
          className="ft-svg-base-text"
        >
          {text}
        </text>

        {/* Interactive layer: Lights up cleanly wherever the cursor moves inside the footer */}
        <text
          x="50%"
          y="58%"
          textAnchor="middle"
          dominantBaseline="middle"
          stroke={glowStroke}
          strokeWidth="0.9"
          fill="transparent"
          filter={`url(#${glowFilterId})`}
          mask={`url(#${textMaskId})`}
          className="ft-svg-spotlight-text"
          style={{
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.22s ease-out",
          }}
        >
          {text}
        </text>
      </svg>
    </div>
  );
}

export default TextHoverEffect;
