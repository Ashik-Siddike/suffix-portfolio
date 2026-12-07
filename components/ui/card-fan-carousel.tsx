"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface CardItem {
  imgUrl?: string;
  alt?: string;
  linkUrl?: string;
  renderContent?: (isCenter: boolean) => React.ReactNode;
}

interface CardFanCarouselProps {
  cards: CardItem[];
  className?: string;
  autoPlay?: boolean;
  autoPlayInterval?: number;
}

const MAX_VISIBLE = 7;
const HALF = 3;

const FAN_POSITIONS = [
  { rot: -18, scale: 0.79, x: -26.5, y: 5.8, zIndex: 1 },
  { rot: -12, scale: 0.86, x: -18.5, y: 3.1, zIndex: 2 },
  { rot: -6, scale: 0.94, x: -9.8, y: 1.0, zIndex: 3 },
  { rot: 0, scale: 1.0, x: 0, y: 0.0, zIndex: 10 },
  { rot: 6, scale: 0.94, x: 9.8, y: 1.0, zIndex: 3 },
  { rot: 12, scale: 0.86, x: 18.5, y: 3.1, zIndex: 2 },
  { rot: 18, scale: 0.79, x: 26.5, y: 5.8, zIndex: 1 },
];

function getResponsiveMultiplier(width: number) {
  if (width < 480) return 0.28;
  if (width < 640) return 0.38;
  if (width < 768) return 0.52;
  if (width < 1024) return 0.72;
  if (width < 1280) return 0.86;
  return 1.0;
}

function getHeightMultiplier(width: number) {
  let idealPx: number;
  if (width < 480) idealPx = 20 * 16;
  else if (width < 640) idealPx = 22 * 16;
  else if (width < 768) idealPx = 24 * 16;
  else if (width < 1024) idealPx = 26 * 16;
  else idealPx = 28 * 16;

  const available = window.innerHeight * 0.72;
  if (available >= idealPx) return 1;
  return Math.max(0.7, available / idealPx);
}

function getSlotConfig(totalCards: number, slot: number) {
  if (totalCards >= MAX_VISIBLE) return FAN_POSITIONS[slot];
  const center = totalCards >> 1;
  const distance = totalCards > 1 ? (slot - center) / center : 0;
  const absDistance = Math.abs(distance);
  return {
    rot: distance * 21,
    scale: 1.0 - 0.2244 * absDistance * absDistance,
    x: distance * 30,
    y: absDistance * absDistance * 7.3,
    zIndex: 10 - Math.abs(slot - center),
  };
}

const ARROW_CLASSES =
  "relative flex items-center justify-center rounded-full border-[1.5px] border-[#0072bc]/25 bg-white/95 backdrop-blur-md text-[#0072bc] cursor-pointer shrink-0 z-30 outline-none shadow-[0_6px_20px_-6px_rgba(0,114,188,0.28)] hover:border-[#0072bc] hover:bg-[#0072bc] hover:text-white hover:-translate-y-0.5 active:scale-95 transition-all duration-250 focus-visible:ring-2 focus-visible:ring-[#0072bc] focus-visible:ring-offset-2";

export default function SocialCards({
  cards,
  className = "",
  autoPlay = false,
  autoPlayInterval = 3600,
}: CardFanCarouselProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const isAnimating = useRef(false);
  const hasEntered = useRef(false);
  const isHoveredRef = useRef(false);
  const directionRef = useRef<"left" | "right" | null>(null);
  const prevVisible = useRef<Set<number>>(new Set());

  const totalCards = cards.length;
  const needsPagination = totalCards > MAX_VISIBLE;
  const [centerIndex, setCenterIndex] = useState(needsPagination ? HALF : totalCards >> 1);
  const [inView, setInView] = useState(false);

  // Trigger choreographed fan-out ONLY when the carousel actually enters the viewport
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const checkVisible = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.86 && rect.bottom >= 60) {
        setInView(true);
        return true;
      }
      return false;
    };

    if (checkVisible()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -6% 0px" }
    );
    observer.observe(node);

    const onScroll = () => {
      if (checkVisible()) {
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const getVisibleMap = useCallback(
    (center: number) => {
      const map = new Map<number, number>();
      if (!needsPagination) {
        cards.forEach((_, i) => map.set(i, i));
        return map;
      }
      for (let slot = 0; slot < MAX_VISIBLE; slot++) {
        map.set((((center + slot - HALF) % totalCards) + totalCards) % totalCards, slot);
      }
      return map;
    },
    [totalCards, needsPagination, cards]
  );

  const cycle = useCallback(
    (direction: "left" | "right") => {
      if (isAnimating.current || !needsPagination) return;
      isAnimating.current = true;
      directionRef.current = direction;
      setCenterIndex((prev) =>
        direction === "right" ? (prev + 1) % totalCards : (prev - 1 + totalCards) % totalCards
      );
    },
    [totalCards, needsPagination]
  );

  const jumpTo = useCallback(
    (targetIdx: number) => {
      if (isAnimating.current || !needsPagination || targetIdx === centerIndex) return;
      const forwardDist = (targetIdx - centerIndex + totalCards) % totalCards;
      const backwardDist = (centerIndex - targetIdx + totalCards) % totalCards;
      isAnimating.current = true;
      directionRef.current = forwardDist <= backwardDist ? "right" : "left";
      setCenterIndex(targetIdx);
    },
    [centerIndex, totalCards, needsPagination]
  );

  // Optional gentle autoplay (pauses while hovering)
  useEffect(() => {
    if (!autoPlay || !needsPagination || !inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      if (!isHoveredRef.current && !isAnimating.current) {
        cycle("right");
      }
    }, autoPlayInterval);

    return () => window.clearInterval(timer);
  }, [autoPlay, autoPlayInterval, needsPagination, inView, cycle]);

  useEffect(() => {
    // Pre-entry parked state before scrolling into view (prevents unstyled stacked flash)
    if (!inView) {
      const container = containerRef.current;
      if (container) {
        const cardElements = Array.from(container.querySelectorAll<HTMLElement>(".fan-card"));
        gsap.set(cardElements, { opacity: 0, scale: 0.78, x: 0, y: "4rem", rotation: 0, zIndex: 0 });
      }
      if (controlsRef.current) {
        gsap.set(controlsRef.current, { opacity: 0, y: 18 });
      }
      return;
    }

    const container = containerRef.current;
    if (!container || !totalCards) return;

    const cardElements = Array.from(container.querySelectorAll<HTMLElement>(".fan-card"));
    if (!cardElements.length) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const visibleMap = getVisibleMap(centerIndex);
    const previouslyVisible = prevVisible.current;
    const direction = directionRef.current;
    const isFirstMount = !hasEntered.current;
    const multiplier = getResponsiveMultiplier(window.innerWidth);
    const hMult = getHeightMultiplier(window.innerWidth);
    const slotCount = needsPagination ? MAX_VISIBLE : totalCards;
    const centerSlotIdx = slotCount >> 1;
    const config = (slot: number) => getSlotConfig(slotCount, slot);

    if (isFirstMount) isAnimating.current = !reduceMotion;

    let completedCount = 0;
    const visibleCount = visibleMap.size;
    const onCardDone = () => {
      if (++completedCount >= visibleCount) {
        isAnimating.current = false;
        if (isFirstMount) hasEntered.current = true;
      }
    };

    if (isFirstMount && controlsRef.current) {
      if (reduceMotion) {
        gsap.set(controlsRef.current, { opacity: 1, y: 0 });
      } else {
        gsap.fromTo(
          controlsRef.current,
          { opacity: 0, y: 20, scale: 0.94 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.65,
            delay: 0.58,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      }
    }

    cardElements.forEach((card, cardIndex) => {
      const slot = visibleMap.get(cardIndex);
      const wasVisible = previouslyVisible.has(cardIndex);

      if (slot !== undefined) {
        const { x, y, rot, scale, zIndex } = config(slot);
        const target = {
          x: `${x * multiplier}rem`,
          y: `${y * hMult}rem`,
          rotation: rot,
          rotateX: 0,
          scale,
          opacity: 1,
          zIndex,
          filter: "blur(0px)",
          pointerEvents: "auto" as const,
        };

        if (reduceMotion) {
          gsap.set(card, target);
          hasEntered.current = true;
          isAnimating.current = false;
        } else if (isFirstMount) {
          const distFromCenter = Math.abs(slot - centerSlotIdx);

          if (distFromCenter === 0) {
            // Beat 1: Center hero card rises in 3D from stacked deck & locks in sharply
            gsap.set(card, {
              x: 0,
              y: `${5.5 * hMult}rem`,
              rotation: 0,
              rotateX: 20,
              scale: 0.78,
              opacity: 0,
              zIndex,
              filter: "blur(6px)",
            });
            gsap.to(card, {
              ...target,
              duration: 0.78,
              delay: 0.08,
              ease: "power4.out",
              onComplete: onCardDone,
            });
          } else {
            // Beat 2: Satellite pairs unfurl symmetrically outward from behind center card
            const sideSign = slot < centerSlotIdx ? -1 : 1;
            gsap.set(card, {
              x: `${sideSign * 2.2 * multiplier}rem`,
              y: `${(y + 3.2) * hMult}rem`,
              rotation: sideSign * 4,
              rotateX: 12,
              scale: 0.8,
              opacity: 0,
              zIndex,
              filter: "blur(4px)",
            });
            gsap.to(card, {
              ...target,
              duration: 0.82,
              delay: 0.22 + distFromCenter * 0.1,
              ease: "back.out(1.26)",
              onComplete: onCardDone,
            });
          }
        } else if (!wasVisible) {
          const enterX = direction === "right" ? 34 * multiplier : -34 * multiplier;
          gsap.set(card, {
            x: `${enterX}rem`,
            y: `${y * hMult}rem`,
            rotation: direction === "right" ? 24 : -24,
            scale: 0.65,
            opacity: 0,
            filter: "blur(3px)",
          });
          gsap.to(card, {
            ...target,
            duration: 0.52,
            ease: "power3.out",
            onComplete: onCardDone,
          });
        } else {
          gsap.to(card, {
            ...target,
            duration: 0.46,
            ease: "power3.out",
            onComplete: onCardDone,
          });
        }
      } else if (wasVisible) {
        const exitX = direction === "right" ? -34 * multiplier : 34 * multiplier;
        if (reduceMotion) {
          gsap.set(card, { opacity: 0, zIndex: 0, pointerEvents: "none" });
        } else {
          gsap.to(card, {
            x: `${exitX}rem`,
            opacity: 0,
            scale: 0.65,
            rotation: direction === "right" ? -24 : 24,
            duration: 0.36,
            ease: "power2.in",
            zIndex: 0,
            pointerEvents: "none",
          });
        }
      } else if (isFirstMount) {
        gsap.set(card, { opacity: 0, scale: 0.3, x: 0, y: 0, zIndex: 0, pointerEvents: "none" });
      }
    });

    prevVisible.current = new Set(visibleMap.keys());

    // Hover interactions
    const visibleEntries: { el: HTMLElement; slot: number }[] = [];
    cardElements.forEach((el, i) => {
      const slot = visibleMap.get(i);
      if (slot !== undefined) visibleEntries.push({ el, slot });
    });
    visibleEntries.sort((a, b) => a.slot - b.slot);

    let activeSlot: number | null = null;
    let leaveTimer: ReturnType<typeof setTimeout> | null = null;
    const centerSlot = visibleEntries.length >> 1;

    const updateHoverLayout = (hoveredSlot: number | null) => {
      if (reduceMotion) return;
      const mult = getResponsiveMultiplier(window.innerWidth);
      const hM = getHeightMultiplier(window.innerWidth);

      visibleEntries.forEach(({ el, slot }) => {
        const base = config(slot);
        let targetX = base.x * mult;
        let targetY = base.y * hM;
        let targetRot = base.rot;
        let targetScale = base.scale;
        let delay = 0;

        if (hoveredSlot !== null) {
          const distance = Math.abs(slot - hoveredSlot);
          delay = distance * 0.012;

          if (slot === hoveredSlot) {
            targetY -= 1.65 * hM;
            targetRot = base.rot * 0.3;
            targetScale = Math.min(1.06, base.scale * 1.06);
          } else {
            // Subtle, well-proportioned neighbor nudge that never creates wide gaps or collisions
            const nudge = 2.4 / Math.pow(distance, 0.85);

            if (slot < hoveredSlot) {
              targetX -= nudge * mult;
              targetRot -= 1.6 / distance;
            } else {
              targetX += nudge * mult;
              targetRot += 1.6 / distance;
            }
          }
        } else {
          delay = Math.abs(slot - centerSlot) * 0.012;
        }

        gsap.to(el, {
          x: `${targetX}rem`,
          y: `${targetY}rem`,
          rotation: targetRot,
          scale: targetScale,
          duration: 0.36,
          delay,
          ease: "power3.out",
          overwrite: "auto",
        });
        gsap.set(el, { zIndex: hoveredSlot === slot ? 25 : base.zIndex });
      });
    };

    const enterHandlers = visibleEntries.map(({ el, slot }) => {
      const handler = () => {
        isHoveredRef.current = true;
        if (isAnimating.current) return;
        if (leaveTimer) {
          clearTimeout(leaveTimer);
          leaveTimer = null;
        }
        if (activeSlot !== slot) {
          activeSlot = slot;
          updateHoverLayout(slot);
        }
      };
      el.addEventListener("mouseenter", handler);
      return { el, handler };
    });

    const onMouseLeave = () => {
      isHoveredRef.current = false;
      if (isAnimating.current) return;
      if (leaveTimer) clearTimeout(leaveTimer);
      leaveTimer = setTimeout(() => {
        activeSlot = null;
        updateHoverLayout(null);
      }, 60);
    };
    container.addEventListener("mouseleave", onMouseLeave);

    const onResize = () => {
      if (!isAnimating.current) updateHoverLayout(activeSlot);
    };
    window.addEventListener("resize", onResize);

    return () => {
      enterHandlers.forEach(({ el, handler }) => el.removeEventListener("mouseenter", handler));
      container.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("resize", onResize);
      if (leaveTimer) clearTimeout(leaveTimer);
    };
  }, [centerIndex, totalCards, getVisibleMap, needsPagination, inView]);

  if (!totalCards) return null;

  return (
    <div
      ref={sectionRef}
      className={`flex flex-col items-center w-full relative z-20 ${className}`}
    >
      <div className="flex items-center justify-center w-full max-w-[90rem]">
        <div
          ref={containerRef}
          className="fan-layout flex relative justify-center items-center w-full max-w-[80rem]"
        >
          {cards.map((card, index) => {
            const isCenter = index === centerIndex;
            const inner = card.renderContent ? (
              card.renderContent(isCenter)
            ) : (
              <div className="relative w-full h-full overflow-hidden rounded-[inherit]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={card.imgUrl}
                  loading="lazy"
                  alt={card.alt || `Card ${index + 1}`}
                  className="absolute inset-0 w-full h-full object-cover z-10"
                />
              </div>
            );

            if (card.linkUrl) {
              return (
                <a
                  key={index}
                  href={card.linkUrl}
                  target={card.linkUrl.startsWith("http") ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  className="fan-card block cursor-pointer"
                >
                  {inner}
                </a>
              );
            }

            return (
              <div
                key={index}
                role={needsPagination ? "button" : undefined}
                tabIndex={needsPagination ? 0 : undefined}
                aria-label={card.alt ? `Focus ${card.alt}` : `Card ${index + 1}`}
                onClick={() => {
                  if (needsPagination && !isCenter) jumpTo(index);
                }}
                onKeyDown={(e) => {
                  if (needsPagination && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    jumpTo(index);
                  }
                }}
                className={`fan-card ${needsPagination && !isCenter ? "cursor-pointer" : "cursor-default"}`}
              >
                {inner}
              </div>
            );
          })}
        </div>
      </div>

      {needsPagination && (
        <div
          ref={controlsRef}
          className="flex items-center justify-center gap-4 mt-3 md:mt-5 z-30"
        >
          <button
            type="button"
            className={`${ARROW_CLASSES} w-10 h-10 md:w-11 md:h-11`}
            onClick={() => cycle("left")}
            aria-label="Previous partner"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={2.4} />
          </button>

          <div className="flex items-center gap-2">
            {cards.map((card, i) => (
              <button
                key={i}
                type="button"
                onClick={() => jumpTo(i)}
                aria-label={`Show ${card.alt || `item ${i + 1}`}`}
                aria-current={i === centerIndex ? "true" : undefined}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  i === centerIndex
                    ? "w-6 bg-[#0072bc] shadow-[0_2px_8px_rgba(0,114,188,0.45)]"
                    : "w-2 bg-[#0072bc]/25 hover:bg-[#0072bc]/50"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            className={`${ARROW_CLASSES} w-10 h-10 md:w-11 md:h-11`}
            onClick={() => cycle("right")}
            aria-label="Next partner"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={2.4} />
          </button>
        </div>
      )}
    </div>
  );
}
