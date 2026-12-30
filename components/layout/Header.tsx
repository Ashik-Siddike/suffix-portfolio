"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import Logo from "./Logo";
import Icon from "@/components/ui/Icon";
import { navigation, isNavigationActive, isChildActive, type NavigationItem } from "@/lib/navigation";
import "./navigation.css";

const hashEvent = "suffix:navigation";

type DropdownPreviewConfig = {
  image: string;
  imageAlt: string;
  imageClassName: string;
  eyebrow: string;
  headlinePrefix: string;
  headlineAccent: string;
  description: string;
  meta: string;
  ctaLabel: string;
};

const DROPDOWN_PREVIEWS: Record<string, DropdownPreviewConfig> = {
  company: {
    image: "/assets/about/suffix-it-corporate-day.webp",
    imageAlt: "Suffix IT Limited team and corporate culture",
    imageClassName: "object-cover object-center opacity-60 saturate-110",
    eyebrow: "About Suffix IT",
    headlinePrefix: "Our ",
    headlineAccent: "Company",
    description: "ISO-certified enterprise software, AI, and IoT engineering—together with our sister concern Suffix Engineering.",
    meta: "Suffix IT & Suffix Engineering",
    ctaLabel: "About Suffix IT",
  },
  products: {
    image: "/assets/colapsing-card/ERP_dashboard_floating_in_studio_20261027094445.jpg",
    imageAlt: "Suffix IT enterprise software suite dashboards",
    imageClassName: "object-cover object-center opacity-60 saturate-110",
    eyebrow: "Explore Products",
    headlinePrefix: "Software for the ",
    headlineAccent: "way you work.",
    description: "Ready-made enterprise platforms for your people, customers, and everyday operations.",
    meta: "17+ Ready-to-Deploy Platforms",
    ctaLabel: "View all products",
  },
  services: {
    image: "/assets/colapsing-card/Laptop_displaying_holographic_co_20261027094509.jpg",
    imageAlt: "Suffix IT software engineering and enterprise technology services",
    imageClassName: "object-cover object-center opacity-55 saturate-110",
    eyebrow: "Explore Services",
    headlinePrefix: "Expertise that ",
    headlineAccent: "works together.",
    description: "End-to-end software, infrastructure, cloud, and managed ICT delivery built for scale.",
    meta: "19 Core Engineering Practices",
    ctaLabel: "View all services",
  },
  ai: {
    image: "/assets/products/ai-solutions-feature-v2.png",
    imageAlt: "Suffix IT enterprise artificial intelligence neural processor",
    imageClassName: "object-cover object-center opacity-75 saturate-110",
    eyebrow: "Enterprise AI",
    headlinePrefix: "Intelligent AI for ",
    headlineAccent: "enterprise scale.",
    description: "Autonomous assistants, predictive BI, and intelligent workflow automation.",
    meta: "4 Production AI Engines",
    ctaLabel: "View all AI solutions",
  },
  iot: {
    image: "/assets/colapsing-card/IoT_solutions_tech_illustration_28c0c8cd_2K.jpg",
    imageAlt: "Suffix IT industrial IoT telemetry and smart hardware automation",
    imageClassName: "object-cover object-center opacity-55 saturate-110",
    eyebrow: "Smart Hardware & IoT",
    headlinePrefix: "Industrial IoT & ",
    headlineAccent: "smart telemetry.",
    description: "Real-time power monitoring, transformer protection, and connected field sensors.",
    meta: "4 Connected IoT Systems",
    ctaLabel: "Explore all IoT solutions",
  },
};
function subscribeHash(callback: () => void) {
  window.addEventListener("hashchange", callback);
  window.addEventListener("popstate", callback);
  window.addEventListener(hashEvent, callback);
  return () => {
    window.removeEventListener("hashchange", callback);
    window.removeEventListener("popstate", callback);
    window.removeEventListener(hashEvent, callback);
  };
}
const readHash = () => window.location.hash;
const serverHash = () => "";

function Navigation({ pathname }: { pathname: string }) {
  const hash = useSyncExternalStore(subscribeHash, readHash, serverHash);
  const [desktopMenu, setDesktopMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(() => navigation.find(item => item.children && isNavigationActive(item, pathname, ""))?.id ?? null);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const navigate = () => {
    setDesktopMenu(null);
    setMobileOpen(false);
    // Next's same-page hash navigation uses history rather than a native hashchange.
    requestAnimationFrame(() => requestAnimationFrame(() => window.dispatchEvent(new Event(hashEvent))));
  };

  useEffect(() => {
    if (!desktopMenu && !mobileOpen) return;
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) {
        setDesktopMenu(null);
        setMobileOpen(false);
      }
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      const trigger = mobileOpen ? "#hb" : `[data-menu-toggle="${desktopMenu}"]`;
      setDesktopMenu(null);
      setMobileOpen(false);
      root.current?.querySelector<HTMLButtonElement>(trigger)?.focus();
    };
    const resize = () => { setDesktopMenu(null); setMobileOpen(false); };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    window.addEventListener("resize", resize);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("resize", resize);
    };
  }, [desktopMenu, mobileOpen]);

  const focusPanel = (item: NavigationItem) => {
    setDesktopMenu(item.id);
    requestAnimationFrame(() => root.current?.querySelector<HTMLAnchorElement>("#desktop-" + item.id + " [data-menu-link]")?.focus());
  };
  const current = (item: NavigationItem) => isNavigationActive(item, pathname, hash);
  const currentAttribute = (item: NavigationItem) => current(item) ? (item.href === pathname && !hash ? "page" as const : "location" as const) : undefined;
  const isContactUsPage = (pathname.replace(/\/$/, "") || "/") === "/contact-sales";

  return (
    <header
      ref={root}
      className={`site-header !z-50 transition-all duration-300 ${scrolled
        ? "!border-[#0072bc]/18 !bg-white/88 backdrop-blur-xl shadow-[0_10px_34px_-12px_rgba(0,114,188,0.24)]"
        : "!border-[#0072bc]/10 !bg-white/75 backdrop-blur-lg shadow-[0_4px_20px_-14px_rgba(0,114,188,0.16)]"
        }`}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setDesktopMenu(null);
      }}
      onMouseLeave={() => setDesktopMenu(null)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setDesktopMenu(null);
      }}
    >
      {/* Top luminous hairline accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#0072bc]/45 to-transparent"
      />
      <div className="mx-auto flex h-[60px] w-[calc(100%-32px)] max-w-[1320px] items-center justify-between gap-3 lg:h-[68px] lg:w-[calc(100%-40px)]">
        <div
          onMouseEnter={() => setDesktopMenu(null)}
          className="w-[130px] shrink-0 transition-transform duration-200 hover:scale-[1.02] [&_img]:h-auto [&_img]:w-full xl:w-[148px]"
        >
          <Logo priority />
        </div>
        <nav
          className="relative hidden lg:block rounded-full border-[1.5px] border-[#0072bc]/25 bg-gradient-to-b from-[#eaf3fc]/95 to-[#f7fbff]/95 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_24px_-8px_rgba(0,114,188,0.22),0_0_0_3px_rgba(0,114,188,0.04)] backdrop-blur-md"
          aria-label="Primary"
        >
          <span className="nav-dock-reflect pointer-events-none absolute inset-0 rounded-full" aria-hidden="true" />
          <ul className="relative z-10 flex list-none items-center gap-0.5 p-0 m-0">
            {navigation
              .filter((item) => item.id !== "contact" && item.id !== "contact-sales")
              .map((item) => {
                const isActive = current(item);
                const isMenuOpen = desktopMenu === item.id;
                return (
                  <li
                    key={item.id}
                    className={item.id === "company" ? "relative" : undefined}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") setDesktopMenu(item.children ? item.id : null);
                    }}
                  >
                    <div
                      className={`relative flex items-center rounded-full transition-all duration-200 ${isActive
                        ? "text-white"
                        : isMenuOpen
                          ? "bg-white text-[#0072bc] shadow-sm"
                          : "text-[#0f2942] hover:bg-white/95 hover:text-[#0072bc] hover:shadow-sm"
                        }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="headerNavActivePill"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-[#004e89] via-[#0072bc] to-[#0284c7] shadow-[0_6px_16px_-4px_rgba(0,114,188,0.5)] ring-1 ring-inset ring-white/25"
                          aria-hidden="true"
                        />
                      )}
                      <Link
                        href={item.href}
                        onClick={navigate}
                        aria-current={currentAttribute(item)}
                        onKeyDown={(event) => {
                          if (item.children && event.key === "ArrowDown") {
                            event.preventDefault();
                            focusPanel(item);
                          }
                        }}
                        className={`relative z-10 flex min-h-[38px] items-center rounded-full py-1.5 pl-3.5 text-[14.5px] xl:text-[15.5px] font-extrabold tracking-[-0.01em] whitespace-nowrap outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--br)] ${item.children ? "pr-1" : "pr-3.5"
                          } ${isActive ? "!text-white" : ""}`}
                      >
                        {item.label}
                      </Link>
                      {item.children && (
                        <button
                          type="button"
                          data-menu-toggle={item.id}
                          aria-label={"Show " + item.label.toLowerCase()}
                          aria-expanded={isMenuOpen}
                          aria-controls={"desktop-" + item.id}
                          onClick={() => setDesktopMenu(isMenuOpen ? null : item.id)}
                          onKeyDown={(event) => {
                            if (event.key === "ArrowDown") {
                              event.preventDefault();
                              focusPanel(item);
                            }
                          }}
                          className={`relative z-10 mr-1 flex size-5 items-center justify-center rounded-full transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--br)] ${isActive
                            ? "text-white/90 hover:bg-white/20"
                            : "hover:bg-[#0072bc]/10"
                            }`}
                        >
                          <ChevronDown
                            size={12}
                            className={`transition-transform duration-200 motion-reduce:transition-none ${isMenuOpen ? "rotate-180" : ""
                              }`}
                          />
                        </button>
                      )}
                    </div>

                    {/* Compact Anchored Dropdown directly under Company pill (with Editorial Preview) */}
                    {item.id === "company" && item.children && (
                      <div
                        id="desktop-company"
                        hidden={!isMenuOpen}
                        style={!isMenuOpen ? { display: "none" } : undefined}
                        className="absolute left-0 top-full z-50 pt-3"
                      >
                        <div className="site-nav-panel grid w-[540px] grid-cols-[220px_1fr] overflow-hidden rounded-[24px] border border-solid border-[#0072bc]/18 bg-white shadow-[0_24px_56px_-16px_rgba(0,104,181,.28)]">
                          {/* Left Editorial Preview Card */}
                          <div className="group/preview relative flex min-h-[210px] flex-col justify-between overflow-hidden bg-[#041526] p-5 text-white">
                            <Image
                              src={DROPDOWN_PREVIEWS.company.image}
                              alt={DROPDOWN_PREVIEWS.company.imageAlt}
                              fill
                              sizes="220px"
                              className={`${DROPDOWN_PREVIEWS.company.imageClassName} transition-transform duration-700 ease-out group-hover/preview:scale-105`}
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#041526]/90 via-[#06223d]/60 to-[#041526]/95"
                            />
                            <div className="relative z-10">
                              <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/20 bg-[#041526]/55 px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.14em] text-sky-200 backdrop-blur-md">
                                <span aria-hidden="true" className="size-1.5 rounded-full bg-sky-400" />
                                {DROPDOWN_PREVIEWS.company.eyebrow}
                              </span>
                              <p className="mt-3 text-[20px] font-bold leading-[1.15] text-white">
                                {DROPDOWN_PREVIEWS.company.headlinePrefix}
                                <em
                                  className="font-normal italic text-sky-300"
                                  style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
                                >
                                  {DROPDOWN_PREVIEWS.company.headlineAccent}
                                </em>
                              </p>
                              <p className="mt-2 text-[11px] leading-[1.55] text-sky-100/85">
                                {DROPDOWN_PREVIEWS.company.description}
                              </p>
                            </div>
                            <div className="relative z-10 mt-4">
                              <Link
                                href="/about"
                                onClick={navigate}
                                className="group/cta flex min-h-[38px] w-full items-center justify-between gap-2 rounded-xl border border-white/20 bg-white/[0.12] px-3.5 py-2 text-[11.5px] font-bold text-white backdrop-blur-md transition-all duration-300 hover:border-sky-300/60 hover:bg-[#0072bc]"
                              >
                                <span>{DROPDOWN_PREVIEWS.company.ctaLabel}</span>
                                <ArrowUpRight size={13} />
                              </Link>
                            </div>
                          </div>

                          {/* Right Stacked Links */}
                          <nav aria-label="Company submenu" className="flex flex-col justify-center bg-white p-3.5">
                            <div className="grid grid-cols-1 gap-1.5">
                              {item.children.map((child) => {
                                const selected = isChildActive(child, pathname, hash);
                                return (
                                  <Link
                                    key={child.href}
                                    href={child.href}
                                    target={child.external ? "_blank" : undefined}
                                    rel={child.external ? "noopener noreferrer" : undefined}
                                    onClick={navigate}
                                    data-menu-link
                                    aria-current={selected ? "page" : undefined}
                                    className={`group flex items-start gap-3 rounded-[14px] px-3 py-3 transition-all duration-200 hover:bg-[#f0f7fe] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--br)] ${
                                      selected ? "bg-[#e8f3fc] text-[var(--br)]" : "text-[var(--ink)]"
                                    }`}
                                  >
                                    <span
                                      className={`flex size-9 shrink-0 items-center justify-center rounded-[11px] transition-colors duration-200 ${
                                        selected
                                          ? "bg-[var(--br)] text-white"
                                          : "bg-[#e8f3fc] text-[var(--br)] group-hover:bg-white shadow-xs"
                                      }`}
                                    >
                                      <Icon name={child.icon} size={17} />
                                    </span>
                                    <span className="min-w-0">
                                      <span className="flex items-center gap-1 text-[13.5px] font-bold leading-[1.3] text-[#062b43] group-hover:text-[var(--br)] transition-colors">
                                        <span>{child.label}</span>
                                        {child.external && (
                                          <ArrowUpRight size={13} className="shrink-0 opacity-70" />
                                        )}
                                      </span>
                                      <span className="mt-0.5 block text-[11px] leading-[1.45] text-[#17162a]/60">
                                        {child.description}
                                      </span>
                                    </span>
                                  </Link>
                                );
                              })}
                            </div>
                          </nav>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
          </ul>
        </nav>
        <div
          onMouseEnter={() => setDesktopMenu(null)}
          className="hidden shrink-0 items-center gap-2 lg:inline-flex"
        >
          <Link
            href="/contact-sales"
            onClick={navigate}
            aria-current={isContactUsPage ? "page" : undefined}
            className={`btn-demo-reflect relative inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-[13.5px] xl:text-[14px] font-extrabold transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--br)] ${
              isContactUsPage
                ? "bg-gradient-to-r from-[#004e89] via-[#0072bc] to-[#0284c7] text-white ring-1 ring-inset ring-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_22px_-4px_rgba(0,114,188,0.5)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_12px_28px_-4px_rgba(0,114,188,0.75)]"
                : "border-[1.5px] border-[#0072bc]/35 bg-[#f0f7fe]/95 text-[#005a96] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_4px_14px_-4px_rgba(0,114,188,0.22)] hover:border-[#0072bc] hover:bg-[#0072bc] hover:text-white"
            }`}
          >
            <span>Contact Us</span>
          </Link>
          <Link
            href="/contact"
            onClick={navigate}
            aria-current={pathname === "/contact" ? "page" : undefined}
            className={`btn-demo-reflect relative inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-full px-4 xl:px-5 py-2 text-[13.5px] xl:text-[14px] font-extrabold transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--br)] ${
              isContactUsPage
                ? "border-[1.5px] border-[#0072bc]/35 bg-[#f0f7fe]/95 text-[#005a96] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_4px_14px_-4px_rgba(0,114,188,0.22)] hover:border-[#0072bc] hover:bg-[#0072bc] hover:text-white"
                : "bg-gradient-to-r from-[#004e89] via-[#0072bc] to-[#0284c7] text-white ring-1 ring-inset ring-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_22px_-4px_rgba(0,114,188,0.5)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_12px_28px_-4px_rgba(0,114,188,0.75)]"
            }`}
          >
            <span>Book A Demo</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>
        <button
          type="button"
          id="hb"
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
          aria-controls="mn"
          onClick={() => {
            setMobileOpen(!mobileOpen);
            setDesktopMenu(null);
          }}
          className={`flex size-9 shrink-0 items-center justify-center rounded-[12px] border border-solid border-[#0072bc]/15 text-[var(--br)] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--br)] lg:hidden ${mobileOpen ? "bg-[#e8f3fc]" : "bg-white"
            }`}
        >
          {mobileOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      {/* Desktop Dropdown Panels */}
      {navigation
        .filter((item) => item.children && item.id !== "company")
        .map((item) => {
          const preview = DROPDOWN_PREVIEWS[item.id] ?? {
            image: "/assets/colapsing-card/ERP_dashboard_floating_in_studio_20261027094445.jpg",
            imageAlt: item.label,
            imageClassName: "object-cover object-center opacity-55 saturate-110",
            eyebrow: `Explore ${item.label}`,
            headlinePrefix: `${item.label} `,
            headlineAccent: "solutions.",
            description: item.description ?? "",
            meta: "Enterprise Solutions",
            ctaLabel: `View all ${item.label}`,
          };

          return (
          <div
            key={item.id}
            id={"desktop-" + item.id}
            hidden={desktopMenu !== item.id}
            className="pointer-events-none absolute inset-x-0 top-full hidden px-6 pb-4 lg:block"
            style={desktopMenu !== item.id ? { display: "none" } : undefined}
          >
            <div
              className={`site-nav-panel pointer-events-auto mx-auto grid max-h-[calc(100dvh-104px)] ${item.id === "company"
                ? "max-w-[600px] grid-cols-[240px_1fr]"
                : item.id === "iot" || item.id === "ai"
                  ? "max-w-[940px] grid-cols-[300px_1fr]"
                  : "max-w-[1180px] grid-cols-[276px_1fr]"
                } overflow-y-auto overscroll-contain rounded-[26px] border border-solid border-[#0072bc]/18 bg-white shadow-[0_28px_70px_-18px_rgba(0,104,181,.32)]`}
            >
              {/* Left Column Editorial Imagery Preview Card */}
              <div className={`group/preview relative flex ${item.id === "company" ? "min-h-[220px] p-5" : "min-h-[320px] p-7"} flex-col justify-between overflow-hidden bg-[#041526] text-white`}>
                <Image
                  src={preview.image}
                  alt={preview.imageAlt}
                  fill
                  sizes="300px"
                  className={`${preview.imageClassName} transition-transform duration-700 ease-out group-hover/preview:scale-105 motion-reduce:transform-none`}
                />
                {/* Layered dark-sapphire editorial scrim for crisp contrast + atmospheric depth */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#041526]/90 via-[#06223d]/60 to-[#041526]/95"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_88%_12%,rgba(56,189,248,0.28),transparent_56%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-px bg-gradient-to-b from-white/15 via-sky-300/25 to-white/10"
                />

                {/* Top Badge & Editorial Headline */}
                <div className="relative z-10">
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-[#041526]/55 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-sky-200 shadow-sm backdrop-blur-md">
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.9)]"
                    />
                    {preview.eyebrow}
                  </span>

                  <p className="mt-5 text-[24px] font-bold leading-[1.16] tracking-[-0.02em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.38)]">
                    {preview.headlinePrefix}
                    <em
                      className="font-normal italic text-sky-300"
                      style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
                    >
                      {preview.headlineAccent}
                    </em>
                  </p>

                  <p className="mt-3 text-[12px] leading-[1.68] text-sky-100/85">
                    {preview.description}
                  </p>
                </div>

                {/* Bottom Frosted CTA Dock */}
                <div className="relative z-10 mt-7 pt-4">
                  <div className="mb-3 flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-sky-200/80">
                    <span className="h-px flex-1 bg-gradient-to-r from-sky-300/40 to-transparent" aria-hidden="true" />
                    <span>{preview.meta}</span>
                  </div>
                  <Link
                    href={item.href}
                    onClick={navigate}
                    className="group/cta flex min-h-[44px] w-full items-center justify-between gap-3 rounded-2xl border border-white/20 bg-white/[0.12] px-4 py-2.5 text-[12.5px] font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-md transition-all duration-300 hover:border-sky-300/60 hover:bg-[#0072bc] hover:shadow-[0_12px_26px_-8px_rgba(0,114,188,0.75)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
                  >
                    <span>{preview.ctaLabel}</span>
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white/15 text-sky-200 transition-all duration-300 group-hover/cta:bg-white group-hover/cta:text-[#0072bc]">
                      <ArrowUpRight
                        size={14}
                        className="transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5 motion-reduce:transform-none"
                      />
                    </span>
                  </Link>
                </div>
              </div>

              {/* Right Column Links */}
              <nav
                aria-label={item.label + " submenu"}
                className={`bg-white ${item.id === "company"
                  ? "grid grid-cols-1 gap-2.5 self-center p-5"
                  : item.id === "iot" || item.id === "ai"
                    ? "grid grid-cols-1 sm:grid-cols-2 gap-3 self-center p-6"
                    : item.id === "services"
                      ? "grid grid-cols-1 md:grid-cols-3 gap-x-5 gap-y-5 p-6"
                      : item.children?.some((c) => c.group)
                        ? "grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 p-6"
                        : "grid grid-cols-3 gap-x-2 gap-y-1 p-5"
                  }`}
              >
                {item.children?.some((c) => c.group) ? (
                  Array.from(new Set(item.children.map((c) => c.group).filter(Boolean))).map((groupName) => (
                    <div key={groupName} className="min-w-0">
                      <div className="flex items-center gap-2 px-2.5 pb-2 mb-1.5 border-b border-slate-100">
                        <span className="size-2 rounded-full bg-[#0072bc]" aria-hidden="true" />
                        <span className="text-[13px] font-extrabold uppercase tracking-[0.08em] text-[#0072bc]">
                          {groupName}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 gap-0.5">
                        {item.children
                          ?.filter((c) => c.group === groupName)
                          .map((child) => {
                            const selected = isChildActive(child, pathname, hash);
                            return (
                              <Link
                                key={child.href}
                                href={child.href}
                                onClick={navigate}
                                data-menu-link
                                aria-current={selected ? (child.href.includes("#") ? "location" : "page") : undefined}
                                className={`group flex items-center gap-3 rounded-xl px-2.5 py-2 transition-all duration-200 outline-offset-2 hover:translate-x-0.5 hover:bg-[#f0f7fe] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--br)] ${selected ? "bg-[#e8f3fc] text-[var(--br)]" : "text-[var(--ink)]"
                                  }`}
                              >
                                <span
                                  className={`flex size-8 shrink-0 items-center justify-center rounded-[10px] transition-colors duration-200 ${selected
                                    ? "bg-[var(--br)] text-white"
                                    : "bg-[#e8f3fc] text-[var(--br)] group-hover:bg-white group-hover:shadow-sm"
                                    }`}
                                >
                                  <Icon name={child.icon} size={16} />
                                </span>
                                <span className="min-w-0">
                                  <span className="block text-[13px] font-bold leading-[1.3] text-[#062b43] group-hover:text-[var(--br)] transition-colors">
                                    {child.label}
                                  </span>
                                  <span className="mt-0.5 block text-[11px] leading-[1.35] text-[#17162a]/60 truncate">
                                    {child.description}
                                  </span>
                                </span>
                              </Link>
                            );
                          })}
                      </div>
                    </div>
                  ))
                ) : (
                  item.children?.map((child) => {
                    const selected = isChildActive(child, pathname, hash);
                    return (
                      <Link
                        key={child.href}
                        href={child.href}
                        target={child.external ? "_blank" : undefined}
                        rel={child.external ? "noopener noreferrer" : undefined}
                        onClick={navigate}
                        data-menu-link
                        aria-current={selected ? (child.href.includes("#") ? "location" : "page") : undefined}
                        className={`group flex items-start gap-3 rounded-[14px] px-3.5 py-4 transition-all duration-200 outline-offset-2 hover:-translate-y-0.5 hover:bg-[#f0f7fe] hover:shadow-[0_8px_20px_-10px_rgba(0,114,188,0.22)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--br)] ${selected ? "bg-[#e8f3fc] text-[var(--br)]" : "text-[var(--ink)]"
                          }`}
                      >
                        <span
                          className={`flex size-10 shrink-0 items-center justify-center rounded-[12px] transition-colors duration-200 ${selected
                            ? "bg-[var(--br)] text-white"
                            : "bg-[#e8f3fc] text-[var(--br)] group-hover:bg-white shadow-sm"
                            }`}
                        >
                          <Icon name={child.icon} size={18} />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[13px] font-bold leading-[1.4] text-[#062b43] group-hover:text-[var(--br)] transition-colors">
                            {child.label}
                          </span>
                          <span className="mt-1 block text-[11px] leading-[1.6] text-[#17162a]/60">
                            {child.description}
                          </span>
                        </span>
                      </Link>
                    );
                  })
                )}
              </nav>
            </div>
          </div>
          );
        })}

      {/* Mobile Navigation Drawer */}
      <nav
        id="mn"
        hidden={!mobileOpen}
        aria-label="Mobile"
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-92px)] overflow-y-auto overscroll-contain border-0 border-b border-solid border-[#0072bc]/10 bg-white p-4 pb-6 shadow-[0_22px_45px_-24px_rgba(0,114,188,.3)] lg:!hidden"
      >
        {mobileOpen && (
          <div className="site-nav-panel mx-auto max-w-xl">
            <div className="mb-3 flex items-center justify-between px-3 py-2 text-[10px] text-[#17162a]/[.55]">
              <span>Explore Suffix IT</span>
              <span>Software &amp; ICT solutions</span>
            </div>
            <ul className="grid list-none gap-1 p-0">
              {navigation
                .filter((item) => item.id !== "contact" && item.id !== "contact-sales")
                .map((item) => (
                <li key={item.id}>
                  <div
                    className={`flex items-center rounded-[14px] ${current(item) ? "bg-[#e8f3fc] text-[var(--br)]" : "text-[var(--ink)]"
                      }`}
                  >
                    <Link
                      href={item.href}
                      onClick={navigate}
                      aria-current={currentAttribute(item)}
                      className="flex min-h-[52px] flex-1 items-center gap-3 rounded-[14px] px-4 py-3 text-[15px] font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--br)]"
                    >
                      {current(item) && (
                        <span className="size-1.5 rounded-full bg-[var(--br)]" aria-hidden="true" />
                      )}
                      {item.label}
                    </Link>
                    {item.children && (
                      <button
                        type="button"
                        aria-label={"Show " + item.label.toLowerCase()}
                        aria-expanded={mobileGroup === item.id}
                        aria-controls={"mobile-" + item.id}
                        onClick={() => setMobileGroup(mobileGroup === item.id ? null : item.id)}
                        className="mr-2 flex size-10 items-center justify-center rounded-full text-[var(--br)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--br)]"
                      >
                        <ChevronDown
                          size={17}
                          className={`transition-transform duration-200 motion-reduce:transition-none ${mobileGroup === item.id ? "rotate-180" : ""
                            }`}
                        />
                      </button>
                    )}
                  </div>
                  {item.children && (
                    <ul
                      id={"mobile-" + item.id}
                      hidden={mobileGroup !== item.id}
                      style={mobileGroup !== item.id ? { display: "none" } : undefined}
                      className="my-2 ml-5 grid list-none gap-1 border-0 border-l border-solid border-[#0072bc]/15 pl-3"
                    >
                      {item.children.some((c) => c.group)
                        ? Array.from(new Set(item.children.map((c) => c.group).filter(Boolean))).map((groupName) => (
                          <li key={groupName} className="mt-2 first:mt-0">
                            <div className="px-3 py-1 text-[12px] font-extrabold uppercase tracking-[0.08em] text-[#0072bc]">
                              {groupName}
                            </div>
                            <ul className="grid list-none gap-1 p-0">
                              {item.children
                                ?.filter((c) => c.group === groupName)
                                .map((child) => (
                                  <li key={child.href}>
                                    <Link
                                      href={child.href}
                                      onClick={navigate}
                                      aria-current={isChildActive(child, pathname, hash) ? "location" : undefined}
                                      className={`flex min-h-11 items-center gap-3 rounded-xl px-3 py-2.5 text-xs leading-[1.5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--br)] ${isChildActive(child, pathname, hash)
                                        ? "bg-[#e8f3fc] font-semibold text-[var(--br)]"
                                        : "text-[#17162a]/70"
                                        }`}
                                    >
                                      <Icon name={child.icon} size={15} className="shrink-0 text-[var(--br)]" />
                                      {child.label}
                                    </Link>
                                  </li>
                                ))}
                            </ul>
                          </li>
                        ))
                        : item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              target={child.external ? "_blank" : undefined}
                              rel={child.external ? "noopener noreferrer" : undefined}
                              onClick={navigate}
                              aria-current={isChildActive(child, pathname, hash) ? "location" : undefined}
                              className={`flex min-h-11 items-center gap-3 rounded-xl px-3 py-2.5 text-xs leading-[1.5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--br)] ${isChildActive(child, pathname, hash)
                                ? "bg-[#e8f3fc] font-semibold text-[var(--br)]"
                                : "text-[#17162a]/70"
                                }`}
                            >
                              <Icon name={child.icon} size={15} className="shrink-0 text-[var(--br)]" />
                              {child.label}
                            </Link>
                          </li>
                        ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <Link
                href="/contact-sales"
                onClick={navigate}
                aria-current={isContactUsPage ? "page" : undefined}
                className={`btn-demo-reflect relative flex min-h-12 items-center justify-center rounded-full px-3.5 py-3 text-[13px] sm:text-sm font-extrabold whitespace-nowrap ${
                  isContactUsPage
                    ? "bg-gradient-to-r from-[#0072bc] to-[#0284c7] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_0_22px_rgba(0,114,188,0.45)] hover:!text-white"
                    : "border-[1.5px] border-[#0072bc]/35 bg-[#f0f7fe] text-[#005a96]"
                }`}
              >
                Contact Us
              </Link>
              <Link
                href="/contact"
                onClick={navigate}
                aria-current={pathname === "/contact" ? "page" : undefined}
                className={`btn-demo-reflect relative flex min-h-12 items-center justify-center gap-1.5 rounded-full px-3.5 py-3 text-[13px] sm:text-sm font-extrabold whitespace-nowrap ${
                  isContactUsPage
                    ? "border-[1.5px] border-[#0072bc]/35 bg-[#f0f7fe] text-[#005a96]"
                    : "bg-gradient-to-r from-[#0072bc] to-[#0284c7] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_0_22px_rgba(0,114,188,0.45)] hover:!text-white"
                }`}
              >
                Book A Demo
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

/** Route-keyed navigation closes disclosures when the current page changes. */
export default function Header() {
  const pathname = usePathname();
  return <Navigation key={pathname} pathname={pathname} />;
}
