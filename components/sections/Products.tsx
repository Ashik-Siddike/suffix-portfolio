"use client";

import React, { useEffect, useRef, useState, useCallback, useMemo } from "react";
import { motion } from "motion/react";
import Icon from "@/components/ui/Icon";
import SectionHeader from "./SectionHeader";
import styles from "./Products.module.css";
import { homeProducts as allProducts, productTabs, type FilterCategory } from "@/lib/home-products";

// Color shades derived directly from Services.tsx cards
const serviceCardShades = [
  { from: "#0284c7", to: "#0072bc", bg: "linear-gradient(145deg, #ffffff 0%, #f0f8ff 55%, #e2f1fd 100%)", border: "rgba(2, 132, 199, 0.24)" },
  { from: "#8b5cf6", to: "#6366f1", bg: "linear-gradient(145deg, #ffffff 0%, #f5f3ff 55%, #ebe7ff 100%)", border: "rgba(139, 92, 246, 0.24)" },
  { from: "#f59e0b", to: "#ea580c", bg: "linear-gradient(145deg, #ffffff 0%, #fff8eb 55%, #ffedd5 100%)", border: "rgba(245, 158, 11, 0.26)" },
  { from: "#06b6d4", to: "#0284c7", bg: "linear-gradient(145deg, #ffffff 0%, #ecfeff 55%, #dff7fc 100%)", border: "rgba(6, 182, 212, 0.24)" },
  { from: "#10b981", to: "#059669", bg: "linear-gradient(145deg, #ffffff 0%, #ecfdf5 55%, #dcfce7 100%)", border: "rgba(16, 185, 129, 0.24)" },
  { from: "#3b82f6", to: "#4f46e5", bg: "linear-gradient(145deg, #ffffff 0%, #eff6ff 55%, #e0e7ff 100%)", border: "rgba(59, 130, 246, 0.24)" },
  { from: "#ec4899", to: "#8b5cf6", bg: "linear-gradient(145deg, #ffffff 0%, #fdf2f8 55%, #f3e8ff 100%)", border: "rgba(236, 72, 153, 0.24)" },
];

export default function Products() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [activeFilter, setActiveFilter] = useState<FilterCategory>("enterprise");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // ─────────────────────────────────────────────────────────────
  // Products grouped in the category order from the website brief.
  // ─────────────────────────────────────────────────────────────

  // Filtered Products
  const displayedProducts = useMemo(() => {
    return allProducts.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const totalCards = displayedProducts.length;

  // ─────────────────────────────────────────────────────────────
  // HORIZONTAL SCROLL ENGINE (PINNED STICKY SYNCHRONIZATION)
  const [hasHorizontalOverflow, setHasHorizontalOverflow] = useState(false);
  const needsHorizontalScroll = totalCards > 4 && hasHorizontalOverflow;

  // Measure whether cards actually overflow the viewport (prevents dead-scroll on 4K/50" displays)
  useEffect(() => {
    const measureOverflow = () => {
      if (window.innerWidth < 768 || totalCards <= 4) {
        setHasHorizontalOverflow(false);
        return;
      }
      const estimatedTrackWidth = totalCards * 370 + Math.max(0, totalCards - 1) * 20 + 96;
      const trackWidth = trackRef.current?.scrollWidth || estimatedTrackWidth;
      setHasHorizontalOverflow(trackWidth > window.innerWidth + 16);
    };

    measureOverflow();
    window.addEventListener("resize", measureOverflow, { passive: true });
    return () => window.removeEventListener("resize", measureOverflow);
  }, [totalCards, displayedProducts]);

  // ─────────────────────────────────────────────────────────────
  // The outer container is tall enough to allow smooth vertical scrolling
  // when there are more than 4 cards on desktop.
  // When totalCards <= 4, render as a clean static grid without horizontal scroll.
  // ─────────────────────────────────────────────────────────────
  const updateScroll = useCallback(() => {
    if (window.innerWidth < 768 || !needsHorizontalScroll) {
      setTranslateX(0);
      setScrollProgress(0);
      return;
    }
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight || 800;
    const trackWidth = track.scrollWidth;

    // Calculate maximum horizontal travel distance
    const maxTranslate = Math.max(0, trackWidth - viewportWidth + 64);

    const rect = container.getBoundingClientRect();
    const scrollableDistance = container.offsetHeight - viewportHeight;

    if (scrollableDistance <= 0) {
      setScrollProgress(0);
      setTranslateX(0);
      return;
    }

    // rect.top is 0 when sticky starts, and -scrollableDistance when sticky ends
    const currentScroll = -rect.top;
    const progress = Math.max(0, Math.min(1, currentScroll / scrollableDistance));

    // Dedicate full scroll range for horizontal sliding of cards
    // (Industries zoom reveal is disabled, so no transition zone needed)
    const HORIZONTAL_LIMIT = 1.0;
    const horizontalProgress = Math.min(1, progress / HORIZONTAL_LIMIT);

    setScrollProgress(progress);
    setTranslateX(horizontalProgress * maxTranslate);
  }, [needsHorizontalScroll]);

  useEffect(() => {
    let rafId: number | null = null;

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        updateScroll();
        rafId = null;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [updateScroll, displayedProducts]);

  // Active Card Index (0 to totalCards - 1, calibrated to horizontal limit)
  const HORIZONTAL_LIMIT = 1.0;
  const horizontalRatio = Math.min(1, scrollProgress / HORIZONTAL_LIMIT);
  const activeCardIndex = Math.min(
    Math.max(0, totalCards - 1),
    Math.max(0, Math.round(horizontalRatio * (totalCards - 1)))
  );

  // Natural scroll height on desktop only when > 4 cards; auto height when <= 4 cards or on mobile
  const outerHeight = isMobile || !needsHorizontalScroll
    ? "auto"
    : `${Math.max(155, 115 + totalCards * 14)}vh`;

  const staticGridClass =
    "flex flex-wrap lg:flex-nowrap justify-center items-stretch gap-4 xl:gap-5 max-w-[1380px] mx-auto px-4 sm:px-6 py-4";

  return (
    <section
      id="products"
      ref={containerRef}
      className="relative bg-[#f8fbff] border-b border-[#e5eef8] scroll-mt-20"
      style={{ height: outerHeight }}
    >
      {/* Pinned Viewport Container on Desktop (when > 4 cards); Natural flow when <= 4 cards or Mobile */}
      <div
        className={
          isMobile || !needsHorizontalScroll
            ? "relative w-full overflow-hidden flex flex-col justify-start gap-4 lg:gap-5 pt-12 md:pt-14 pb-8"
            : "sticky top-0 min-h-screen w-full overflow-hidden flex flex-col justify-start gap-4 lg:gap-5 pt-12 md:pt-14 pb-6"
        }
      >
        {/* Ambient background glows */}
        <div className="absolute top-1/4 left-1/3 w-[800px] h-[400px] bg-gradient-to-tr from-[#0072bc]/5 via-[#3cb4f0]/5 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute bottom-10 right-1/4 w-[600px] h-[350px] bg-gradient-to-tl from-[#0072bc]/5 via-[#38bdf8]/5 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

        {/* ========================================================
            TOP BAR: SECTION HEADER & CATEGORY TABS & PROGRESS CONTROLS
           ======================================================== */}
        <div className="w-full px-4 sm:px-8 lg:px-12 shrink-0">
          <div className="flex flex-col items-stretch justify-between gap-4 max-w-7xl mx-auto border-b border-[#e5eef8] pb-4">
            {/* Centered Header */}
            <div className="[&_.sh]:mb-0">
              <SectionHeader eyebrow="Our products">
                <span className="sr-only">Enterprise Software, AI, Telecom &amp; IoT Products</span>
              </SectionHeader>
            </div>

            <div className={styles.navigation}>
              <div className={styles.tabList} role="tablist" aria-label="Product categories">
                {productTabs.map((tab, tabIndex) => {
                  const isSelected = activeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      id={`product-tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls="product-category-panel"
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => {
                        if (activeFilter === tab.id) return;
                        setActiveFilter(tab.id);
                        const container = containerRef.current;
                        if (container) {
                          const rect = container.getBoundingClientRect();
                          if (rect.top < -60) {
                            window.scrollTo({ top: container.offsetTop, behavior: "instant" });
                          } else {
                            setScrollProgress(0);
                            setTranslateX(0);
                          }
                        }
                      }}
                      onKeyDown={(event) => {
                        let next = tabIndex;
                        if (event.key === "ArrowRight") next = (tabIndex + 1) % productTabs.length;
                        else if (event.key === "ArrowLeft") next = (tabIndex - 1 + productTabs.length) % productTabs.length;
                        else if (event.key === "Home") next = 0;
                        else if (event.key === "End") next = productTabs.length - 1;
                        else return;
                        event.preventDefault();
                        const target = document.getElementById(`product-tab-${productTabs[next].id}`);
                        target?.focus({ preventScroll: true });
                        target?.click();
                        target?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
                      }}
                      className={styles.tab}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="activeProductFilterPill"
                          className={styles.activePill}
                          transition={{ type: "spring", stiffness: 450, damping: 35 }}
                        />
                      )}
                      <span className={styles.tabIcon}>
                        <Icon name={tab.icon === "sparkles" ? "cpu" : tab.icon} size={14} aria-hidden="true" />
                      </span>
                      <span className={styles.tabLabel}>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            MIDDLE: HORIZONTAL SCROLL SHOWCASE TRACK
           ======================================================== */}
        <div
          id="product-category-panel"
          role="tabpanel"
          aria-labelledby={`product-tab-${activeFilter}`}
          tabIndex={0}
          className={`w-full py-1 ${isMobile ? "overflow-x-auto snap-x snap-mandatory no-scrollbar" : "overflow-hidden"
            }`}
        >
          {totalCards === 0 && (
            <div className={styles.emptyState}>
              <Icon name="cpu" size={30} aria-hidden="true" />
              <h3>Looking for an AI solution?</h3>
              <p>Discuss your AI product requirements with our team.</p>
              <a href="/contact">Talk to our team <span aria-hidden="true">→</span></a>
            </div>
          )}
          <div
            ref={trackRef}
            className={
              !isMobile && !needsHorizontalScroll
                ? staticGridClass
                : "flex items-stretch gap-4 sm:gap-6 px-4 sm:pl-10 lg:pl-16 sm:pr-20 py-4 will-change-transform w-max md:w-auto"
            }
            style={
              isMobile || !needsHorizontalScroll
                ? undefined
                : {
                  transform: `translate3d(-${translateX}px, 0, 0)`,
                }
            }
          >
            {displayedProducts.map((prod, index) => {
              const isCurrent = activeCardIndex === index;
              const shade = serviceCardShades[index % serviceCardShades.length];

              return (
                <article
                  key={prod.id}
                  style={{
                    background: shade.bg,
                    borderColor: isCurrent ? shade.to : shade.border,
                  }}
                  className={`group relative overflow-hidden snap-center w-[280px] sm:w-[290px] lg:w-[232px] xl:w-[276px] 2xl:w-[288px] min-h-[370px] shrink-0 rounded-2xl p-5 xl:p-6 backdrop-blur-[16px] border text-[#17162a] flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-2.5 hover:scale-[1.025] hover:shadow-[0_28px_56px_-12px_rgba(0,114,188,0.22)] ${isCurrent
                    ? "shadow-[0_22px_45px_-10px_rgba(0,0,0,0.12)] scale-[1.01]"
                    : "shadow-[0_12px_32px_-8px_rgba(0,0,0,0.08)]"
                    }`}
                >
                  {/* Sweeping Light Sheen on Hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-full w-2/3 bg-gradient-to-r from-transparent via-white/60 to-transparent skew-x-[-20deg] transition-transform duration-700 ease-out group-hover:translate-x-[320%]"
                  />

                  {/* Subtle Top-Right Ambient Highlight on Hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full opacity-0 group-hover:opacity-25 transition-opacity duration-300 blur-2xl"
                    style={{ background: `linear-gradient(135deg, ${shade.from}, ${shade.to})` }}
                  />

                  {/* Card Content Top */}
                  <div className="relative z-10">
                    {/* Header Row: Icon + Fixed 2-Line Title Area */}
                    <div className="flex items-start gap-3 mb-3.5 min-h-[2.85rem] xl:min-h-[3.1rem]">
                      <div
                        className="w-9 h-9 xl:w-10 xl:h-10 rounded-xl text-white flex items-center justify-center shadow-md shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
                        style={{ background: `linear-gradient(135deg, ${shade.from}, ${shade.to})` }}
                      >
                        <Icon name={prod.icon} size={19} />
                      </div>
                      <h3 className="text-[17px] xl:text-[18px] font-extrabold tracking-tight text-[#17162a] leading-[1.25] line-clamp-2 transition-colors duration-200 group-hover:text-[#004e89] m-0">
                        {prod.title}
                      </h3>
                    </div>

                    {/* Description: Balanced 5-line height, clean complete sentences */}
                    <p
                      lang="en"
                      className="text-[#28354a] text-[13.5px] xl:text-[14px] leading-[1.62] mb-4 font-medium text-justify hyphens-auto min-h-[7rem] xl:min-h-[7.2rem]"
                    >
                      {prod.description}
                    </p>

                    {/* Checklist */}
                    <div className="space-y-1.5 text-[13px]">
                      {prod.checklist.map((pt) => (
                        <div key={pt} className="flex items-start gap-2 font-semibold text-[#17162a]">
                          <span
                            className="w-3.5 h-3.5 mt-0.5 rounded-full flex items-center justify-center text-[9px] font-bold shrink-0 text-white transition-transform duration-300 group-hover:scale-110"
                            style={{ background: `linear-gradient(135deg, ${shade.from}, ${shade.to})` }}
                          >
                            ✓
                          </span>
                          <span className="leading-snug">{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Bottom CTA */}
                  <div className="relative z-10 pt-4 mt-5 border-t border-black/5 flex items-center justify-between">
                    <a
                      href={prod.actionHref}
                      className="inline-flex items-center gap-2 text-xs font-bold bg-white/85 hover:text-white px-4 py-2 rounded-xl border transition-all duration-300 shadow-sm group-hover:shadow-md"
                      style={{
                        color: shade.to,
                        borderColor: shade.border,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = `linear-gradient(135deg, ${shade.from}, ${shade.to})`;
                        e.currentTarget.style.color = "#ffffff";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "rgba(255, 255, 255, 0.85)";
                        e.currentTarget.style.color = shade.to;
                      }}
                    >
                      <span>{prod.actionLabel}</span>
                      <span className="inline-flex transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                        <Icon name="arrow-right" size={14} />
                      </span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
