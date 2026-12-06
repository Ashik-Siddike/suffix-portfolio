import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  CalendarCheck2,
  Cpu,
  Globe2,
  MapPin,
  MoveUpRight,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AboutMotion from "@/components/animations/AboutMotion";
import AboutValues from "@/components/sections/AboutValues";
import {
  AboutCeoMessageSection,
  AboutFullSpectrumSection,
  AboutTrustedSection,
  AboutVisionMissionSection,
} from "@/components/sections/AboutShowcaseSections";
import ServiceDetailValueBentoNagorik from "@/components/services/detail/ServiceDetailValueBentoNagorik";
import AboutRecognition from "@/components/sections/AboutRecognition";
import Partnerships from "@/components/sections/Partnerships";
import AboutProjectBanner from "@/components/sections/AboutProjectBanner";
import ScrollProgress from "@/components/animations/ScrollProgress";
import { SuffixGlassReveal } from "@/components/ui/liquid-glass-logo-reveal";
import { about } from "@/lib/about";
import { site } from "@/lib/site";
import styles from "./about.styles";
import "./about.motion.css";

export const metadata: Metadata = {
  title: "About Us | Suffix IT Limited",
  description:
    "Discover Suffix IT Limited: an enterprise software, AI, web, mobile, telecom, cloud, and industrial IoT company delivering practical technology since 2017.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "Software expertise. Business understanding. | Suffix IT",
    description:
      "Meet the people behind Suffix IT’s software products, custom development and ICT services.",
    url: "/about",
  },
};

const statement =
  "We build software and ICT solutions around the way your business works.";

function Photo({
  src,
  label,
  className = "",
  priority = false,
}: {
  src: string;
  label: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <figure className={`${styles.photo} ${className}`}>
      <Image
        src={src}
        alt={`${label} — illustrative photograph`}
        fill
        priority={priority}
        sizes="(max-width: 760px) 100vw, (max-width: 1100px) 80vw, 1100px"
        data-about-parallax
      />
      <figcaption>{label}</figcaption>
    </figure>
  );
}

export default function AboutPage() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <ScrollProgress />
      <Header />
      <AboutMotion>
        <main id="main" className={styles.page}>
          {/* 1. ABOUT US HERO & DESCRIPTION */}
          <section className={styles.hero} aria-labelledby="about-title">
            <div className={`${styles.container} relative z-10`}>
              <div className={styles.heroTop} data-about-intro>
                <span className={styles.eyebrow}>
                  <i /> About Suffix IT
                </span>
                <span className={styles.location}>
                  <Globe2 size={14} /> Software, AI, IoT &amp; Cloud · Since 2017
                </span>
              </div>

              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 lg:gap-8 py-2 md:py-4">
                <div className="w-full lg:max-w-[62%] xl:max-w-[64%]">
                  <h1
                    id="about-title"
                    className="m-0 text-[clamp(34px,5.2vw,66px)] lg:text-[58px] xl:text-[70px] 2xl:text-[76px] font-[700] leading-[1.06] tracking-[-1.8px] md:tracking-[-2.8px]"
                  >
                    <span className={styles.line}>
                      <span
                        data-about-title
                        className="whitespace-normal sm:whitespace-nowrap"
                      >
                        People. Purpose.
                      </span>
                    </span>
                    <span className={styles.line}>
                      <em
                        data-about-title
                        className="font-normal italic text-[var(--br)] [font-family:var(--font-serif),Georgia,serif] whitespace-normal sm:whitespace-nowrap"
                      >
                        Practical technology.
                      </em>
                    </span>
                  </h1>
                </div>

                <div
                  className="relative w-full sm:w-[380px] md:w-[420px] lg:w-[450px] xl:w-[480px] h-[240px] sm:h-[350px] md:h-[390px] xl:h-[420px] flex items-center justify-center mx-auto lg:mx-0 shrink-0 select-none animate-float-gentle"
                  data-about-intro
                >
                  <div
                    className="pointer-events-none absolute size-[240px] sm:size-[380px] md:size-[410px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.36)_0%,rgba(0,114,188,0.24)_45%,transparent_70%)] blur-3xl opacity-90 transition-all duration-700"
                    aria-hidden="true"
                  />
                  <div
                    data-about-orbit
                    className="pointer-events-none absolute size-[240px] sm:size-[380px] md:size-[410px] rounded-full border border-[#0072bc]/25 border-dashed animate-[spin_100s_linear_infinite]"
                    aria-hidden="true"
                  />
                  <SuffixGlassReveal
                    className="size-full rounded-3xl cursor-pointer"
                    background="#e8f3fc"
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
              </div>

              <div className={styles.heroBottom} data-about-intro>
                <p>{about.summary}</p>
                <a href="#our-story" className={styles.roundLink}>
                  <span>Discover our story</span>
                  <span className={styles.roundIcon}>
                    <ArrowDown size={20} />
                  </span>
                </a>
              </div>
            </div>

            <div className={styles.heroStage} data-about-stage>
              <div className={styles.heroImageWrap}>
                <Image
                  src={about.images.hero}
                  alt="People collaborating in a creative workspace at Suffix IT"
                  fill
                  priority
                  sizes="100vw"
                  data-about-hero-image
                />
                <span className={styles.imageIndex}>People make it possible.</span>
                <div className={styles.heroImageTitle}>
                  People who understand.
                  <br />
                  <em>Technology that works.</em>
                </div>
                <a href="#culture" className={styles.posterLink}>
                  Life at Suffix IT <ArrowUpRight size={20} />
                </a>
              </div>
              <div className={styles.originPanel}>
                <span>Our beginning</span>
                <strong>2017</strong>
                <div className={styles.originLines} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <p>
                  Built with purpose.
                  <br />
                  Scaling across borders.
                </p>
                <MoveUpRight size={24} />
              </div>
            </div>

            <div className={styles.container}>
              <div
                className="grid gap-4 pt-6 pb-3 md:grid-cols-3 md:gap-5 md:pt-8 md:pb-4"
                data-about-stagger
              >
                <div className="group rounded-2xl border border-[#0072bc]/15 bg-white p-6 md:p-7 shadow-[0_14px_34px_-14px_rgba(0,114,188,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0072bc]/35 hover:shadow-[0_20px_42px_-14px_rgba(0,114,188,0.24)]">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#0072bc]">
                      Our Beginning
                    </span>
                    <span className="flex size-9 items-center justify-center rounded-xl bg-[#e8f3fc] text-[#0072bc]">
                      <CalendarCheck2 size={18} />
                    </span>
                  </div>
                  <p className="mt-3 text-[24px] md:text-[26px] font-bold tracking-[-0.6px] text-[#062b43]">
                    Building since 2017.
                  </p>
                  <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#526b80]">
                    9+ years of shipping reliable enterprise software and
                    long-term client systems.
                  </p>
                </div>

                <div className="group rounded-2xl border border-[#0072bc]/15 bg-white p-6 md:p-7 shadow-[0_14px_34px_-14px_rgba(0,114,188,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0072bc]/35 hover:shadow-[0_20px_42px_-14px_rgba(0,114,188,0.24)]">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#0072bc]">
                      Our Focus
                    </span>
                    <span className="flex size-9 items-center justify-center rounded-xl bg-[#ede8fa] text-[#6d48e5]">
                      <Cpu size={18} />
                    </span>
                  </div>
                  <p className="mt-3 text-[24px] md:text-[26px] font-bold tracking-[-0.6px] text-[#062b43]">
                    Software, AI &amp; IoT.
                  </p>
                  <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#526b80]">
                    ERP, HCM, Field Force, web &amp; mobile apps, industrial
                    IoT, and enterprise AI platforms.
                  </p>
                </div>

                <div className="group rounded-2xl border border-[#0072bc]/15 bg-white p-6 md:p-7 shadow-[0_14px_34px_-14px_rgba(0,114,188,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0072bc]/35 hover:shadow-[0_20px_42px_-14px_rgba(0,114,188,0.24)]">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#0072bc]">
                      Global Reach
                    </span>
                    <span className="flex size-9 items-center justify-center rounded-xl bg-[#def2eb] text-[#0f9f6e]">
                      <MapPin size={18} />
                    </span>
                  </div>
                  <p className="mt-3 text-[24px] md:text-[26px] font-bold tracking-[-0.6px] text-[#062b43]">
                    Local Roots. Global Scale.
                  </p>
                  <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#526b80]">
                    Serving nationwide enterprises, telecom operators, and
                    international partners.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 2. OUR STORY & OUR VISION / MISSION */}
          <section
            id="our-story"
            className={styles.story}
            aria-labelledby="story-title"
          >
            <div className={styles.container}>
              <div className={styles.sectionTop}>
                <span className={styles.eyebrow}>
                  <i /> Our story &amp; vision
                </span>
                <span className={styles.smallNote}>
                  Software, AI, IoT and ongoing support.
                </span>
              </div>
              <h2
                id="story-title"
                className={styles.statement}
                data-about-statement
                aria-label={statement}
              >
                {statement.split(" ").map((word, index) => (
                  <span key={index} data-about-word aria-hidden="true">
                    {word}{" "}
                  </span>
                ))}
              </h2>
              <div className={styles.storyBottom}>
                <div className={styles.storySignature} data-about-reveal>
                  <span className={styles.signatureMark}>S.</span>
                  <span>
                    Understanding your needs.
                    <br />
                    Building what comes next.
                  </span>
                </div>
                <div className={styles.storyCopy} data-about-reveal>
                  <p>{about.story}</p>
                  <Link href="/contact" className={styles.textLink}>
                    Discuss your requirements <ArrowUpRight size={18} />
                  </Link>
                </div>
              </div>

              <AboutVisionMissionSection />
            </div>
          </section>

          {/* 3. TRUSTED ALL OVER (HOMEPAGE ICE-BLUE GRADIENT BAND + PRO MOTION) */}
          <AboutTrustedSection />

          {/* 4. FULL-SPECTRUM ENGINEERING (HOMEPAGE BRAND-BLUE GLASS BAND + PRO MOTION) */}
          <AboutFullSpectrumSection />

          {/* 5. CEO & FOUNDER'S MESSAGE (WITH PORTRAIT & ANIMATION) */}
          <AboutCeoMessageSection />

          {/* 6. LIFE AT SUFFIX IT */}
          <section
            id="culture"
            className={styles.culture}
            aria-labelledby="culture-title"
          >
            <div className={styles.container}>
              <div className={styles.sectionTop} data-about-reveal>
                <span className={styles.eyebrow}>
                  <i /> Life at Suffix IT
                </span>
                <span className={styles.smallNote}>
                  Working together. Learning together.
                </span>
              </div>
              <div className={styles.cultureHeading}>
                <h2
                  className={styles.heading}
                  id="culture-title"
                  data-about-reveal="heading"
                >
                  Good solutions start
                  <br />
                  <em>with the right people.</em>
                </h2>
                <p data-about-reveal>
                  Our work brings software, engineering and client support
                  together. We value practical thinking, shared learning and a
                  clear understanding of the people who use our solutions.
                </p>
              </div>
              <figure className="mx-auto my-0 w-full max-w-[1080px] overflow-hidden rounded-3xl border border-[#0072bc]/12 bg-white shadow-[0_20px_50px_-18px_rgba(6,43,67,0.16)]">
                <div className="relative aspect-[2032/1335] w-full sm:aspect-[2.1/1]">
                  <Image
                    src={about.images.team}
                    alt="Suffix IT team together at Corporate Day, Sarah Resort, Gazipur, on 15 October 2022"
                    fill
                    sizes="(max-width: 760px) 100vw, 1080px"
                    className="object-cover object-bottom"
                  />
                </div>
                <figcaption className="flex flex-col gap-3 px-6 py-4 md:flex-row md:items-center md:justify-between md:px-8 md:py-5">
                  <div>
                    <span className="block text-sm font-bold text-[#062b43]">
                      Suffix IT Corporate Day
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-[#60778a]">
                      15 October 2022 · Sarah Resort, Gazipur
                    </span>
                  </div>
                  <p className="text-[16px] font-semibold leading-snug tracking-[-.4px] text-[#0072bc] md:text-[20px]">
                    We dream big. We win together.
                  </p>
                </figcaption>
              </figure>
            </div>
          </section>

          {/* 7. VALUES & VALUE BENTO */}
          <section
            id="values"
            className={styles.values}
            aria-labelledby="values-title"
          >
            <div className={styles.container}>
              <div
                className={styles.valuesHeading}
                data-about-reveal="heading"
              >
                <div>
                  <span className={styles.eyebrow}>
                    <i /> The principles behind our work
                  </span>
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

          <ServiceDetailValueBentoNagorik />

          {/* 8. QUALITY & SECURITY (CERTIFICATIONS & MEMBERSHIPS ONLY) */}
          <AboutRecognition />

          {/* 9. OUR TECHNOLOGY PARTNERSHIPS (HOMEPAGE SECTION) */}
          <div className="[&_section]:!py-8 sm:[&_section]:!py-10 md:[&_section]:!py-12">
            <Partnerships />
          </div>

          {/* 10. CAREERS & CLOSING PROJECT BANNER */}
          <section
            id="careers"
            className={styles.careers}
            aria-labelledby="careers-title"
          >
            <div className={`${styles.container} ${styles.careerGrid}`}>
              <div className={styles.careerVisual}>
                <Photo
                  src={about.images.culture}
                  label="Your next chapter could start here."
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
              <div className={styles.careerCopy} data-about-reveal="heading">
                <span className={styles.eyebrow}>
                  <i /> Careers at Suffix IT
                </span>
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
