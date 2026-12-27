import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import EyebrowTitle from "@/components/ui/EyebrowTitle";
import {
  // ArrowDown,
  ArrowUpRight,
  // Globe2,
  MoveUpRight,
  // Sparkles,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AboutMotion from "@/components/animations/AboutMotion";
import AboutValues from "@/components/sections/AboutValues";
import {
  AboutCeoMessageSection,
  AboutFullSpectrumSection,
  AboutLifeSection,
  AboutTrustedSection,
  AboutVisionMissionSection,
} from "@/components/sections/AboutShowcaseSections";
import AboutRecognition from "@/components/sections/AboutRecognition";
import Partnerships from "@/components/sections/Partnerships";
import AboutProjectBanner from "@/components/sections/AboutProjectBanner";
import ScrollProgress from "@/components/animations/ScrollProgress";
// import { SuffixGlassReveal } from "@/components/ui/liquid-glass-logo-reveal";
import { about } from "@/lib/about";
import { site, siteUrl } from "@/lib/site";
import styles from "./about.styles";
import "./about.motion.css";

export const metadata: Metadata = {
  title: "About Us — Global Enterprise Software, AI & IoT Company | Suffix IT",
  description:
    "Suffix IT Limited is an ISO 9001, ISO 27001, and ISO 20000-1 certified software, AI, telecom, cloud, and industrial IoT company building business systems since 2017.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Suffix IT Limited — Enterprise Software, AI & IoT Engineering",
    description:
      "Meet the engineering teams behind Suffix IT’s ERP, HCM, telecom billing, AI automation, custom software, and industrial IoT platforms.",
    url: "/about",
    type: "website",
    siteName: site.name,
    images: [
      {
        url: "/assets/about/suffix-it-corporate-day.webp",
        width: 1200,
        height: 630,
        alt: "Suffix IT Limited Engineering & Delivery Team",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Suffix IT Limited — Enterprise Software, AI & IoT Engineering",
    description:
      "ISO-certified enterprise software, AI, telecom, cloud, and industrial IoT engineering since 2017.",
    images: ["/assets/about/suffix-it-corporate-day.webp"],
  },
};

const statement =
  "We build software and ICT solutions around the way your business works.";

function Photo({
  src,
  label,
  className = "",
  priority = false,
  blurCaption = false,
}: {
  src: string;
  label: string;
  className?: string;
  priority?: boolean;
  blurCaption?: boolean;
}) {
  return (
    <figure className={`${styles.photo} ${className}`}>
      <Image
        src={src}
        alt={`${label} — Suffix IT Limited headquarters`}
        fill
        priority={priority}
        sizes="(max-width: 760px) 100vw, (max-width: 1100px) 80vw, 1100px"
        data-about-parallax
      />
      {!blurCaption && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041426]/80 via-[#041426]/28 via-32% to-transparent" aria-hidden="true" />
      )}
      <figcaption
        className={
          blurCaption
            ? "relative z-10 !w-fit rounded-full bg-[#041426]/45 backdrop-blur-md border border-white/25 !px-4 !py-1.5 text-white shadow-lg [text-shadow:0_1px_4px_rgba(0,0,0,0.5)]"
            : "relative z-10 [text-shadow:0_2px_8px_rgba(0,0,0,0.85)]"
        }
      >
        {label}
      </figcaption>
    </figure>
  );
}

export default function AboutPage() {
  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${siteUrl}/about#webpage`,
        url: `${siteUrl}/about`,
        name: "About Suffix IT Limited",
        description: about.summary,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "About Us", item: `${siteUrl}/about` },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <ScrollProgress />
      <Header />
      <AboutMotion>
        <main id="main" data-about-page className={styles.page}>
          {/* 1. MONUMENTAL EDITORIAL HERO — ABOUT SUFFIX IT */}
          <section
            className="relative isolate overflow-hidden bg-gradient-to-b from-[#e8f3fc] via-[#f2f8ff] to-white!pt-6!pb-10 md:!pt-9 md:!pb-14 border-b border-[#dce9f6]"
            aria-label="About Suffix IT"
          >
            {/* Subtle Architectural Blueprint Grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 opacity-55"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(0, 114, 188, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 114, 188, 0.06) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
                maskImage:
                  "radial-gradient(ellipse 85% 75% at 50% 30%, #000 50%, transparent 100%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 85% 75% at 50% 30%, #000 50%, transparent 100%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 right-0 -z-10 size-[600px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.24)_0%,rgba(0,114,188,0.12)_45%,transparent_72%)] blur-3xl"
            />

            {/* Commented out per request: About Suffix IT Hero Intro + Liquid Glass Emblem
            <div className={`${styles.container} relative z-10`}>
              {/* Top Heritage Strip *\/}
              <div
                className="flex flex-wrap items-center justify-between gap-3 pb-6 md:pb-8 border-b border-[#0072bc]/10"
                data-about-intro
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-[#0072bc]/20 bg-white/95 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0072bc] shadow-sm">
                  <span className="size-2 rounded-full bg-[#0072bc] animate-pulse" />
                  About Suffix IT
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#0072bc]/12 bg-white/75 px-3.5 py-1.5 text-[11px] font-semibold text-[#3f5c73] backdrop-blur-sm">
                  <Globe2 size={13} className="text-[#0072bc]" />
                  <span>Software, AI, IoT &amp; Cloud · Est. 2017</span>
                </span>
              </div>

              {/* Hero Main Split: Monumental Typography + Interactive Liquid Glass Logo *\/}
              <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10 py-7 md:py-10">
                <div className="lg:col-span-7">
                  <h1
                    id="about-title"
                    className="m-0 text-[clamp(38px,5.6vw,72px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#061c32]"
                  >
                    <span className={styles.line}>
                      <span data-about-title>People. Purpose.</span>
                    </span>
                    <span className={styles.line}>
                      <em
                        data-about-title
                        className="font-normal italic text-[#0072bc] [font-family:var(--font-serif),Georgia,serif]"
                      >
                        Practical technology.
                      </em>
                    </span>
                  </h1>

                  <p
                    data-about-intro
                    className="mt-5 max-w-[580px] text-[15.5px] sm:text-[17.5px] leading-[1.75] text-[#355269] font-medium"
                  >
                    {about.summary}
                  </p>

                  {/* Dual Action Row *\/}
                  <div
                    data-about-intro
                    className="mt-7 flex flex-wrap items-center gap-3.5"
                  >
                    <a
                      href="#our-story"
                      className="btn-demo-reflect relative inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-gradient-to-r from-[#004e89] via-[#0072bc] to-[#0284c7] px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-[0_12px_28px_-8px_rgba(0,114,188,0.5)] transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <span>Discover our story</span>
                      <ArrowDown size={15} />
                    </a>
                    <a
                      href="#ceo-message"
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#0072bc]/25 bg-white/95 px-6 py-3 text-xs sm:text-sm font-bold text-[#062b43] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0072bc] hover:text-[#0072bc]"
                    >
                      <span>Founder&apos;s Note</span>
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>

                {/* Right: Sculptural Liquid Glass Orbital Stage *\/}
                <div
                  className="lg:col-span-5 relative flex flex-col items-center justify-center"
                  data-about-intro
                >
                  <div className="relative flex w-full max-w-[420px] aspect-[5/4] sm:aspect-square items-center justify-center select-none animate-float-gentle">
                    <div
                      className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.34)_0%,rgba(0,114,188,0.20)_48%,transparent_72%)] blur-3xl"
                      aria-hidden="true"
                    />
                    <div
                      data-about-orbit
                      className="pointer-events-none absolute inset-3 rounded-full border border-[#0072bc]/25 border-dashed animate-[spin_90s_linear_infinite]"
                      aria-hidden="true"
                    />
                    <div
                      className="pointer-events-none absolute inset-10 rounded-full border border-[#0072bc]/12"
                      aria-hidden="true"
                    />
                    <SuffixGlassReveal
                      className="size-full rounded-[32px] cursor-pointer"
                      background="#eaf4ff"
                      look="light"
                      logo="/assets/about/s-logo.png"
                      logoColor="#0072bc"
                      originalColors={false}
                      tileSize={360}
                      tuning={{
                        startZoom: 2.3,
                        dispersion: 1.85,
                        colorBleed: 1.35,
                        corner: 4.8,
                        specular: 1.25,
                        sheen: 1.1,
                      }}
                    />
                  </div>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#5a768d]">
                    <Sparkles size={12} className="text-[#0072bc]" />
                    <span>Interactive Glass Emblem · Hover to refract</span>
                  </span>
                </div>
              </div>
            </div>
            */}

            {/* Cinematic Full-Bleed Architectural Stage + Origin Monolith */}
            <div className="mx-auto mt-2 w-[calc(100%-24px)] max-w-[1380px] md:w-[calc(100%-48px)]">
              <div
                className="grid grid-cols-1 md:grid-cols-[1fr_235px] xl:grid-cols-[1fr_265px] overflow-hidden rounded-[28px] md:rounded-[34px] border border-[#0072bc]/15 shadow-[0_32px_80px_-28px_rgba(6,28,50,0.3)]"
                data-about-stage
              >
                <div className={`${styles.heroImageWrap} group/hero-stage`}>
                  <Image
                    src={about.images.hero}
                    alt="People collaborating in a creative workspace at Suffix IT"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 80vw"
                    data-about-hero-image
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-48 z-[1] opacity-0 transition-opacity duration-500 ease-out group-hover/hero-stage:opacity-100"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(4, 20, 38, 0.9) 0%, rgba(4, 20, 38, 0.52) 55%, transparent 100%)",
                    }}
                    aria-hidden="true"
                  />
                  <span
                    className="absolute left-5 top-5 md:left-8 md:top-7 z-10 inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#041426]/65 px-3.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md opacity-0 -translate-y-2 transition-all duration-400 ease-out group-hover/hero-stage:opacity-100 group-hover/hero-stage:translate-y-0"
                  >
                    <span className="size-1.5 rounded-full bg-sky-300" />
                    People make it possible.
                  </span>
                  <div
                    className={`${styles.heroImageTitle} !z-10 [text-shadow:0_2px_10px_rgba(0,0,0,0.85)] opacity-0 translate-y-6 transition-all duration-500 ease-out group-hover/hero-stage:opacity-100 group-hover/hero-stage:translate-y-0`}
                  >
                    People who understand.
                    <br />
                    <em>Technology that works.</em>
                  </div>
                  <a
                    href="#culture"
                    className="absolute bottom-5 left-5 md:bottom-9 md:left-auto md:right-8 z-10 inline-flex min-h-11 items-center gap-2.5 rounded-full border border-white/40 bg-[#041426]/65 px-4 py-2.5 text-xs font-bold text-white backdrop-blur-md opacity-0 translate-y-5 transition-all duration-500 delay-75 ease-out group-hover/hero-stage:opacity-100 group-hover/hero-stage:translate-y-0 hover:bg-white hover:text-[#061c32]"
                  >
                    <span>Life at Suffix IT</span>
                    <ArrowUpRight size={16} />
                  </a>
                </div>

                {/* Deep Royal-Blue Origin Monolith */}
                <div
                  data-about-origin-panel
                  className="relative flex flex-row flex-wrap items-center justify-between gap-4 overflow-hidden bg-gradient-to-b from-[#061c32] via-[#004e89] to-[#0072bc] px-6 py-6 text-white md:flex-col md:items-start md:justify-between md:px-7 md:py-8"
                >
                  <div className={styles.originLines} aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className="relative z-10">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-sky-200">
                      Since
                    </span>
                    <strong className="mt-1 block text-[46px] md:text-[62px] xl:text-[68px] font-black leading-none tracking-[-0.04em] text-white">
                      2017
                    </strong>
                  </div>
                  <div className="relative z-10 md:mt-auto">
                    <p className="text-xs md:text-[13.5px] leading-[1.7] text-sky-100/90 font-medium">
                      Built with purpose.
                      <br />
                      Scaling across borders.
                    </p>
                    <span className="mt-4 hidden md:inline-flex size-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-sky-200">
                      <MoveUpRight size={18} />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. OUR STORY & VISION — Kinetic Word-Scrub Statement + Journey + Contrasting Vision/Mission */}
          <section
            id="our-story"
            className="bg-white!py-14 sm:!py-16 md:!py-20"
            aria-labelledby="story-title"
          >
            <div className={styles.container}>
              <div className="mb-6 md:mb-8 flex flex-col items-center text-center gap-2">
                <EyebrowTitle text="Our Story & Vision" />
                <span className="text-xs font-semibold text-[#60778a]">
                  Software, AI, IoT &amp; long-term partnership.
                </span>
              </div>

              <h2
                id="story-title"
                className="m-0 max-w-[1080px] text-[clamp(30px,5.2vw,64px)] font-bold leading-[1.14] tracking-[-0.03em] text-[#061c32]"
                data-about-statement
                aria-label={statement}
              >
                {statement.split(" ").map((word, index) => (
                  <span key={index} data-about-word aria-hidden="true">
                    {word}{" "}
                  </span>
                ))}
              </h2>

              <div className="mt-5 md:mt-6 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10 border-t border-[#e5eef8] pt-5 md:pt-6">
                {/* Left: Editorial Engineering Studio Photography — Vertical Curtain Unmask */}
                <div className="lg:col-span-6" data-about-reveal="image" data-about-fx="curtain-up">
                  <figure className="group relative m-0 overflow-hidden rounded-[28px] border border-[#0072bc]/15 bg-[#eaf4ff] shadow-[0_26px_64px_-22px_rgba(6,28,50,0.22)]">
                    <div className="relative aspect-[16/11] w-full overflow-hidden">
                      <Image
                        src="/assets/about/IMG_1908.JPG"
                        alt="Suffix IT engineering floor and collaborative engineering workspace"
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />

                      {/* Top-Right Studio Tag */}
                      <div className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#041426]/55 px-3.5 py-1.5 text-[11px] font-bold text-white backdrop-blur-md">
                        <span className="size-1.5 rounded-full bg-sky-300" />
                        <span>Engineering Studio · Est. 2017</span>
                      </div>

                      {/* Bottom Glass Caption Bar */}
                      <figcaption
                        style={{ backgroundColor: "rgba(4, 20, 38, 0.88)" }}
                        className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/20 px-4 py-3 text-white backdrop-blur-md shadow-lg"
                      >
                        <div>
                          <span className="block text-xs sm:text-[13px] font-extrabold tracking-tight text-white">
                            Practical Engineering, Real Impact
                          </span>
                          <span className="block text-[11px] text-sky-100/85">
                            Dedicated teams building software, AI &amp; IoT systems
                          </span>
                        </div>
                        <span className="hidden sm:inline-flex shrink-0 items-center rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-sky-100">
                          10+ Years
                        </span>
                      </figcaption>
                    </div>
                  </figure>
                </div>

                {/* Right: Story Narrative + Editorial Proof Points + Actions — Horizontal Slide */}
                <div className="lg:col-span-6" data-about-reveal data-about-fx="slide-right">
                  <EyebrowTitle text="Who We Are" />
                  <p className="mt-4 text-[15.5px] sm:text-[16.5px] leading-[1.85] text-[#355269] font-medium">
                    {about.story}
                  </p>

                  {/* Crisp 3-Metric Editorial Proof Row */}
                  <div className="mt-7 grid grid-cols-3 gap-3 sm:gap-4 border-y border-[#e5eef8] py-5">
                    <div>
                      <span className="block text-xl sm:text-2xl font-extrabold tracking-tight text-[#061c32]">
                        2017
                      </span>
                      <span className="mt-0.5 block text-[11px] sm:text-xs font-semibold text-[#5b7489]">
                        Founded in 2017
                      </span>
                    </div>
                    <div className="border-l border-[#e5eef8] pl-3 sm:pl-4">
                      <span className="block text-xl sm:text-2xl font-extrabold tracking-tight text-[#0072bc]">
                        ISO
                      </span>
                      <span className="mt-0.5 block text-[11px] sm:text-xs font-semibold text-[#5b7489]">
                        Certified Quality
                      </span>
                    </div>
                    <div className="border-l border-[#e5eef8] pl-3 sm:pl-4">
                      <span className="block text-xl sm:text-2xl font-extrabold tracking-tight text-[#061c32]">
                        360°
                      </span>
                      <span className="mt-0.5 block text-[11px] sm:text-xs font-semibold text-[#5b7489]">
                        Software · AI · IoT
                      </span>
                    </div>
                  </div>

                  {/* Dual Clean Action Row */}
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                      href="/contact"
                      className="btn-demo-reflect relative inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gradient-to-r from-[#004e89] via-[#0072bc] to-[#0284c7] px-5 py-2.5 text-xs sm:text-[13px] font-bold text-white shadow-[0_12px_26px_-10px_rgba(0,114,188,0.55)] transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <span>Discuss your requirements</span>
                      <ArrowUpRight size={15} />
                    </Link>
                    <Link
                      href="/products"
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#0072bc]/25 bg-[#f4f9ff] px-5 py-2.5 text-xs sm:text-[13px] font-bold text-[#0072bc] transition-all duration-200 hover:border-[#0072bc] hover:bg-[#eaf4ff]"
                    >
                      <span>Explore our products</span>
                      <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </div>
              </div>

              <AboutVisionMissionSection />
            </div>
          </section>

          {/* 3. TRUSTED ALL OVER — Animated Counter Monoliths + Industry Proof Ribbon */}
          <AboutTrustedSection />

          {/* 4. BEYOND CODE: FULL-SPECTRUM ECOSYSTEMS — Asymmetric 12-Col Deep-Navy Interactive Bento */}
          <AboutFullSpectrumSection />

          {/* 5. MESSAGE FROM OUR FOUNDER & CEO — Magazine-Grade Editorial Leadership Spread */}
          {/* <AboutCeoMessageSection /> */}

          {/* 6. LIFE AT SUFFIX IT — Cinematic Multi-Photo Editorial Culture Mosaic */}
          <AboutLifeSection />

          {/* 7. THE PRINCIPLES BEHIND OUR WORK — Interactive Values Scene Switcher */}
          <section
            id="values"
            className={styles.values}
            aria-labelledby="values-title"
          >
            <div className={styles.container}>
              <div
                className={styles.valuesHeading}
                data-about-reveal="heading"
                data-about-fx="slide-left"
              >
                <div>
                  <div className="mb-3">
                    <EyebrowTitle text="The principles behind our work" />
                  </div>
                  <h2 className={styles.heading} id="values-title">
                    How we think.
                    <br />
                    How we <em>deliver.</em>
                  </h2>
                </div>
                <p>
                  Understand the need. Build with care.
                  <br />
                  Stay involved as the business grows.
                </p>
              </div>
              <AboutValues />
            </div>
          </section>

          {/* 8. QUALITY, SECURITY & SERVICE — Interactive Physical ISO Stamp Board */}
          <AboutRecognition />

          {/* 9. OUR TECHNOLOGY PARTNERSHIPS — Interactive GSAP Card Fan Carousel */}
          <div className="[&_section]:!py-10 sm:[&_section]:!py-12 md:[&_section]:!py-14">
            <Partnerships />
          </div>

          {/* 10. CAREERS AT SUFFIX IT & CLOSING PROJECT BANNER */}
          <section
            id="careers"
            className={styles.careers}
            aria-labelledby="careers-title"
          >
            <div className={styles.careerGrid}>
              <div className={styles.careerVisual} data-about-reveal="image" data-about-fx="diagonal-unmask">
                <Photo
                  src={about.images.team}
                  label="Your next chapter could start here."
                  blurCaption
                />
                <div
                  className={styles.careerSeal}
                  data-about-seal
                  aria-hidden="true"
                >
                  <span>Learn together.</span>
                  <MoveUpRight />
                  <span>Build together.</span>
                </div>
              </div>
              <div className={styles.careerCopy} data-about-reveal="heading" data-about-fx="slide-right">
                <div className="mb-3">
                  <EyebrowTitle text="Careers at Suffix IT" />
                </div>
                <h2 className={styles.heading} id="careers-title">
                  Build software.
                  <br />
                  Solve real problems.
                  <br />
                  <em>Grow with us.</em>
                </h2>
                <p>
                  Put your technical skills and curiosity to work on business
                  applications, digital experiences and ICT solutions. Explore
                  career opportunities with Suffix IT.
                </p>
                <Link href="/career" className={styles.primaryLink}>
                  View career opportunities{" "}
                  <span>
                    <ArrowUpRight size={20} />
                  </span>
                </Link>
                <a
                  href={`mailto:${site.email}?subject=Career%20enquiry`}
                  className={styles.careerEmail}
                >
                  Send a career enquiry <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </section>

          <AboutProjectBanner />
        </main>
      </AboutMotion>
      <Footer />
    </>
  );
}
