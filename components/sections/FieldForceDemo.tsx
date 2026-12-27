"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { MapPin, Activity, Headphones, RadioTower, Layers } from "lucide-react";
import { coreProducts } from "@/lib/fieldforce";

const productIcons: Record<string, React.ReactNode> = {
  ffms: <MapPin className="h-3.5 w-3.5 shrink-0" />,
  "industry-monitoring": <Activity className="h-3.5 w-3.5 shrink-0" />,
  "call-center": <Headphones className="h-3.5 w-3.5 shrink-0" />,
  "telco-billing": <RadioTower className="h-3.5 w-3.5 shrink-0" />,
  "rupantar-erp": <Layers className="h-3.5 w-3.5 shrink-0" />,
};

/**
 * Interactive Core Products showcase: product switcher + feature tabs drive the web dashboard,
 * the phone screen, the tab bar and the floating status pill.
 * Auto-advances every 5.2s, restarting on click.
 */
export default function FieldForceDemo() {
  const [productIndex, setProductIndex] = useState(0);
  const [active, setActive] = useState(0);
  const [mobileView, setMobileView] = useState<"web" | "phone">("web");
  const [phoneTime, setPhoneTime] = useState("9:41");
  const root = useRef<HTMLDivElement>(null);

  // Sync status bar clock with the visitor's local device time (client-only to avoid hydration mismatch).
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const h = now.getHours() % 12 || 12;
      const m = String(now.getMinutes()).padStart(2, "0");
      setPhoneTime(`${h}:${m}`);
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  const currentProduct = coreProducts[productIndex];
  const { featureTabs, dashboardViews, phoneScreens, tabIcons } = currentProduct;

  const handleProductSelect = (index: number) => {
    setProductIndex(index);
    setActive(0);
  };

  useEffect(() => {
    const id = setTimeout(() => {
      if (active + 1 >= featureTabs.length) {
        setProductIndex((p) => (p + 1) % coreProducts.length);
        setActive(0);
      } else {
        setActive((i) => i + 1);
      }
    }, 5200);
    return () => clearTimeout(id);
  }, [active, featureTabs.length, productIndex]);

  // Live "working time" counter on the attendance screen (FFMS).
  useEffect(() => {
    if (!currentProduct.liveTimerSelector) return;
    let seconds = 24138;
    const id = setInterval(() => {
      seconds++;
      const el = root.current?.querySelector(currentProduct.liveTimerSelector!);
      if (el) {
        el.textContent = [(seconds / 3600) | 0, (seconds / 60) % 60 | 0, seconds % 60]
          .map((x) => String(x).padStart(2, "0"))
          .join(":");
      }
    }, 1000);
    return () => clearInterval(id);
  }, [currentProduct.liveTimerSelector, productIndex]);

  return (
    <div>
      {/* Core Products Capsule Switcher */}
      <div className="mb-5 md:mb-7 flex justify-center px-1 sm:px-0">
        <div
          className="grid grid-cols-3 w-full max-w-[440px] sm:w-auto sm:max-w-none sm:inline-flex sm:flex-nowrap justify-center items-stretch sm:items-center gap-1.5 rounded-2xl sm:rounded-full border-[1.5px] border-[#0072bc]/25 bg-gradient-to-b from-[#eaf3fc] to-[#f4f9ff] p-1.5 shadow-[0_12px_32px_-8px_rgba(0,114,188,0.22),0_0_0_4px_rgba(0,114,188,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md"
          role="tablist"
          aria-label="Core Products"
        >
          {coreProducts.map((prod, idx) => {
            const isSelected = idx === productIndex;
            return (
              <button
                key={prod.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleProductSelect(idx)}
                className={`group relative min-w-0 inline-flex items-center justify-center rounded-xl sm:rounded-full px-2 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-[13px] font-bold leading-tight transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "text-white"
                    : "text-[#1e3a5f] bg-white/80 border border-[#0072bc]/10 hover:text-[#005a96] hover:bg-white hover:border-[#0072bc]/30 hover:shadow-[0_4px_12px_-4px_rgba(0,114,188,0.18)]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="coreProductActivePill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl sm:rounded-full bg-gradient-to-r from-[#004e89] via-[#0072bc] to-[#0284c7] shadow-[0_8px_22px_-4px_rgba(0,114,188,0.55),0_2px_6px_rgba(0,78,137,0.28)] ring-1 ring-inset ring-white/35"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 inline-flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 text-center">
                  <span
                    className={`inline-flex shrink-0 items-center justify-center w-6 h-6 rounded-full transition-colors duration-200 ${
                      isSelected
                        ? "bg-white/25 text-white"
                        : "bg-[#0072bc]/12 text-[#0072bc] group-hover:bg-[#0072bc]/18"
                    }`}
                  >
                    {productIcons[prod.id]}
                  </span>
                  <span className="sm:whitespace-nowrap">{prod.shortName}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="ffl" ref={root}>
        <div>
          <div className="tabs" id="tabs" style={{ marginTop: 0 }}>
            {featureTabs.map(([title, text], i) => (
              <button
                type="button"
                key={title}
                className={`tb${i === active ? " on" : ""}`}
                aria-pressed={i === active}
                onClick={() => setActive(i)}
              >
                <b>{title}</b>
                <span>{text}</span>
              </button>
            ))}
          </div>
          <Link className="btn p" style={{ marginTop: 18 }} href={currentProduct.ctaHref}>
            {currentProduct.ctaLabel}
          </Link>
        </div>

        <div className="w-full">
          {/* Mobile-only Web vs Mobile App view switcher to prevent overlap on small screens */}
          <div className="mb-4 flex justify-center md:hidden">
            <div className="inline-flex rounded-full border border-slate-200 bg-white p-1 shadow-2xs">
              <button
                type="button"
                onClick={() => setMobileView("web")}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  mobileView === "web"
                    ? "bg-[#0072bc] text-white shadow-xs"
                    : "text-slate-600"
                }`}
              >
                Web Dashboard
              </button>
              <button
                type="button"
                onClick={() => setMobileView("phone")}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  mobileView === "phone"
                    ? "bg-[#0072bc] text-white shadow-xs"
                    : "text-slate-600"
                }`}
              >
                Mobile App
              </button>
            </div>
          </div>

          <div
            className={`fxs ${
              mobileView === "web" ? "mobile-show-web" : "mobile-show-phone"
            }`}
            aria-hidden="true"
          >
          <div className="fxw">
            <div className="bar">
              <i></i>
              <i></i>
              <i></i>
              <span>{currentProduct.domain}</span>
            </div>
            <div className="bd" id="dvs">
              {dashboardViews.map((html, i) => (
                <div
                  key={i}
                  className={`dv${i === active ? " on" : ""}`}
                  dangerouslySetInnerHTML={{ __html: html }}
                />
              ))}
            </div>
          </div>
          {/* key restarts the pill's CSS animation whenever the tab changes */}
          <div className="fxk" id="pill" key={`${currentProduct.id}-${active}`}>
            <s></s>
            <span>{featureTabs[active][2]}</span>
          </div>
          <div className="fxp">
            <div className="in">
              <div className="isl"></div>
              <div className="sbar">
                <span className="sbar-time">{phoneTime}</span>
                <span className="sbar-icons" aria-hidden="true">
                  {/* iOS Cellular Signal Bars */}
                  <svg className="sbar-sig" viewBox="0 0 17 11" fill="currentColor">
                    <rect x="0" y="7" width="3" height="4" rx="0.9" />
                    <rect x="4.5" y="5" width="3" height="6" rx="0.9" />
                    <rect x="9" y="2.5" width="3" height="8.5" rx="0.9" />
                    <rect x="13.5" y="0" width="3" height="11" rx="0.9" />
                  </svg>
                  {/* iOS Wi-Fi Icon */}
                  <svg className="sbar-wifi" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                    <path d="M1.4 4.2a9.8 9.8 0 0 1 13.2 0" />
                    <path d="M3.9 6.9a6.2 6.2 0 0 1 8.2 0" />
                    <circle cx="8" cy="10" r="1.1" fill="currentColor" stroke="none" />
                  </svg>
                  {/* iOS Battery Icon */}
                  <svg className="sbar-bat" viewBox="0 0 25 12" fill="none">
                    <rect x="0.75" y="0.75" width="20.5" height="10.5" rx="3" stroke="currentColor" strokeWidth="1.2" opacity="0.45" />
                    <rect x="2.5" y="2.5" width="14" height="7" rx="1.6" fill="currentColor" />
                    <path d="M23 4.2v3.6a1.4 1.4 0 0 0 0-3.6z" fill="currentColor" opacity="0.45" />
                  </svg>
                </span>
              </div>
              <div id="scs">
                {phoneScreens.map((html, i) => (
                  <div
                    key={i}
                    className={`scn${currentProduct.id === "ffms" || i > 0 ? ` s${i + 1}` : ""}${i === active ? " on" : ""}`}
                    dangerouslySetInnerHTML={{ __html: html }}
                  />
                ))}
              </div>
              <div className="tbar" id="tbr">
                {tabIcons.map((t, i) => (
                  <span key={t.label} className={i === active ? "a" : undefined}>
                    <svg viewBox="0 0 24 24">
                      {t.rect && <rect x="4" y="5" width="16" height="15" rx="3" />}
                      {t.paths.map((d) => (
                        <path key={d} d={d} />
                      ))}
                      {t.circle && <circle cx="12" cy="10" r="2.5" />}
                    </svg>
                    {t.label}
                  </span>
                ))}
              </div>
              <div className="hi"></div>
            </div>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}
