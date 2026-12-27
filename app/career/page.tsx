import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Clock,
  Compass,
  GraduationCap,
  HeartHandshake,
  Laptop,
  Mail,
  MapPin,
  Rocket,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import ServiceShell, {
  ServiceCTA,
  serviceButton,
  serviceContainer,
  serviceHeading,
} from "@/components/services/ServiceShell";
import { servicePalette } from "@/lib/service-palette";
import { site, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers & Open Engineering Roles | Suffix IT Limited",
  description:
    "Join Suffix IT Limited. Explore open software engineering, mobile app, DevOps cloud, and ERP consulting roles across our global delivery teams.",
  alternates: { canonical: "/career" },
  openGraph: {
    title: "Careers & Open Engineering Roles | Suffix IT Limited",
    description:
      "Build enterprise software, AI systems, mobile apps, and industrial IoT platforms with Suffix IT Limited.",
    url: "/career",
    type: "website",
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers & Open Engineering Roles | Suffix IT Limited",
    description:
      "Explore open engineering, mobile, cloud, and ERP consulting roles at Suffix IT Limited.",
  },
};

const openRoles = [
  {
    title: "Senior Full-Stack Engineer (Next.js & Node.js)",
    department: "Software Engineering",
    type: "Full-time",
    location: "Hybrid / Remote",
    experience: "4+ years",
    description:
      "Design and build high-volume web applications, ERP portals, and backend APIs used daily by enterprise operations teams.",
    skills: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Docker"],
  },
  {
    title: "Senior Flutter / Mobile App Developer",
    department: "Mobile Engineering",
    type: "Full-time",
    location: "Hybrid / Remote",
    experience: "3+ years",
    description:
      "Build responsive 60fps cross-platform mobile apps for field sales teams, live GPS tracking, offline order capture, and retail POS.",
    skills: ["Flutter", "Dart", "SQLite Offline Sync", "REST APIs", "Native Android/iOS"],
  },
  {
    title: "DevOps & Cloud Infrastructure Engineer",
    department: "Cloud Architecture",
    type: "Full-time",
    location: "On-site / Hybrid",
    experience: "3+ years",
    description:
      "Manage multi-zone cloud clusters, automated container deployments, release pipelines, backups, and 24/7 infrastructure monitoring.",
    skills: ["AWS", "Kubernetes", "Docker", "Terraform", "CI/CD", "Prometheus"],
  },
  {
    title: "ERP & Business Systems Consultant",
    department: "Enterprise Consulting",
    type: "Full-time",
    location: "Hybrid / Global",
    experience: "3+ years",
    description:
      "Work directly with enterprise clients to map supply chain workflows, configure general ledger accounts, and align financial tax and audit rules.",
    skills: ["ERP Systems", "Supply Chain", "Financial Accounting", "Tax & Audit Rules"],
  },
];

const perks = [
  {
    icon: Laptop,
    title: "Modern Tech Stack",
    desc: "Work with modern frameworks, dependable workstations, and reliable cloud and developer tooling.",
  },
  {
    icon: Rocket,
    title: "Rapid Career Growth",
    desc: "Clear promotion paths, architecture mentorship, and real ownership over production systems.",
  },
  {
    icon: GraduationCap,
    title: "Learning & Certifications",
    desc: "Dedicated allowances for recognized engineering, cloud architecture, security, and project management certifications.",
  },
  {
    icon: HeartHandshake,
    title: "Inclusive Culture",
    desc: "Collaborative, respectful engineering culture where practical ideas shape the product.",
  },
  {
    icon: Clock,
    title: "Work-Life Harmony",
    desc: "Flexible hybrid schedules, paid time off, and sustainable sprint planning.",
  },
  {
    icon: ShieldCheck,
    title: "Provident Fund & Festival Bonuses",
    desc: "Company-matched provident fund, bi-annual performance and festival bonuses, and health support.",
  },
];

export default function CareerPage() {
  const careerJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${siteUrl}/career#webpage`,
        url: `${siteUrl}/career`,
        name: "Careers & Open Engineering Roles | Suffix IT Limited",
        description:
          "Explore software engineering, mobile development, cloud infrastructure, and ERP consulting careers at Suffix IT Limited.",
        isPartOf: { "@id": `${siteUrl}/#website` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Careers", item: `${siteUrl}/career` },
        ],
      },
    ],
  };

  return (
    <ServiceShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(careerJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {/* 1. Hero Section */}
      <section
        className="relative overflow-hidden border-b border-[#0072bc]/10 !pt-8 !pb-8 sm:!pt-10 sm:!pb-10 md:!pt-12 md:!pb-12"
        style={{ backgroundColor: servicePalette.blue }}
      >
        <div
          className="pointer-events-none absolute -right-24 -top-24 size-[480px] rounded-full border-[50px] border-white/50 blur-2xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-20 bottom-0 size-96 rounded-full bg-white/40 blur-3xl"
          aria-hidden="true"
        />

        <div className={serviceContainer}>
          <div className="mx-auto max-w-[850px] text-center" data-service-stagger>
            <div className="mx-auto mb-4 sm:mb-5 inline-flex items-center gap-2 rounded-full border border-[#0072bc]/15 bg-white/90 px-4 py-1.5 shadow-sm backdrop-blur-md">
              <span className="size-2 rounded-full bg-[var(--br)] animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--br)]">
                Careers at Suffix IT
              </span>
            </div>

            <h1 className="text-[32px] sm:text-[clamp(36px,5.5vw,72px)] font-extrabold leading-[1.08] tracking-[-1.2px] sm:tracking-[-2px] text-[#062b43]">
              Build software.
              <br />
              Solve real problems.
              <br />
              <em className="font-normal italic text-[var(--br)] [font-family:var(--font-serif),Georgia,serif]">
                Grow with us.
              </em>
            </h1>

            <p className="mx-auto mt-4 sm:mt-6 max-w-[620px] text-[13.5px] sm:text-[15px] leading-[1.75] sm:leading-[1.85] text-[#17162a]/75 md:text-base">
              Put your technical craft, curiosity, and product mindset to work on mission-critical business
              applications, high-impact IoT hardware, and digital infrastructure for enterprises worldwide.
            </p>

            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4">
              <a href="#openings" className={`${serviceButton} justify-center`}>
                <span>Explore Open Positions</span>
                <ArrowRight size={17} />
              </a>
              <a
                href={`mailto:${site.email}?subject=General%20Career%20Application`}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[#0072bc]/20 bg-white px-6 py-3 text-[13px] font-semibold text-[#062b43] transition-all hover:border-[var(--br)] hover:text-[var(--br)]"
              >
                <Mail size={16} />
                <span>Send Open CV</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Perks & Culture */}
      <section className="bg-white !py-8 sm:!py-10 md:!py-12 border-b border-[#e2eaf4]">
        <div className={serviceContainer}>
          <div className="mb-14 text-center max-w-[700px] mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--br)]">
              Life at Suffix IT
            </span>
            <h2 className={serviceHeading}>
              Why engineers and builders
              <br />
              <span className="text-[var(--br)]">choose Suffix IT.</span>
            </h2>
            <p className="mt-4 text-sm leading-[1.8] text-[#557086]">
              We value clean engineering, clear architecture, autonomy, and continuous learning.
              Here is what you can look forward to.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {perks.map((perk) => {
              const Icon = perk.icon;
              return (
                <div
                  key={perk.title}
                  className="rounded-[24px] border border-[#dce8f5] bg-[#fbfdff] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--br)] hover:shadow-[0_15px_35px_-10px_rgba(0,114,188,0.15)]"
                >
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-[#0072bc]/10 text-[var(--br)] mb-5">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-[#062b43]">{perk.title}</h3>
                  <p className="mt-2 text-xs leading-[1.8] text-[#557086]">{perk.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Open Roles */}
      <section id="openings" className="bg-[#f8fbfe] !py-8 sm:!py-10 md:!py-12 border-b border-[#e2eaf4]">
        <div className={serviceContainer}>
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--br)]">
                Current Opportunities
              </span>
              <h2 className={serviceHeading}>
                Open positions across
                <br />
                <span className="text-[var(--br)]">engineering &amp; product.</span>
              </h2>
            </div>
            <p className="max-w-[400px] text-xs text-[#557086] leading-[1.75]">
              Don&apos;t see your exact role? Send your resume to{" "}
              <a
                href={`mailto:${site.email}?subject=Open%20Application`}
                className="font-bold text-[var(--br)] hover:underline"
              >
                {site.email}
              </a>
              . We are always looking for curious talent.
            </p>
          </div>

          <div className="flex flex-col gap-5">
            {openRoles.map((role) => (
              <div
                key={role.title}
                className="rounded-[24px] border border-[#dbe8f5] bg-white p-7 sm:p-8 shadow-sm transition-all duration-300 hover:border-[var(--br)] hover:shadow-md"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="max-w-[720px]">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#557086] mb-2">
                      <span className="font-bold text-[var(--br)]">{role.department}</span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Briefcase size={13} /> {role.type}
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={13} /> {role.location}
                      </span>
                      <span>•</span>
                      <span>{role.experience}</span>
                    </div>

                    <h3 className="text-xl font-bold text-[#062b43]">{role.title}</h3>
                    <p className="mt-2 text-xs leading-[1.8] text-[#557086]">{role.description}</p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {role.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md bg-[#f0f6fb] px-2.5 py-1 text-[11px] font-medium text-[#415a6e]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="shrink-0 pt-3 lg:pt-0">
                    <a
                      href={`mailto:${site.email}?subject=Application%20for%20${encodeURIComponent(
                        role.title
                      )}`}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--br)] px-6 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#005a96]"
                    >
                      <span>Apply Now</span>
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CTA */}
      <ServiceCTA
        title="Ready to build the next generation of enterprise software?"
      />
    </ServiceShell>
  );
}

