'use client';

import { servicePalette } from "@/lib/service-palette";
import SectionHeader from "./SectionHeader";
import StackingCard, { ProjectData } from "@/components/ui/stacking-card";

const processCards: ProjectData[] = [
  {
    stepNumber: "STEP 01",
    title: "Understand",
    subtitle: "Discovery & Architecture Strategy",
    description:
      "We map your daily workflows, user roles, and system requirements up front so everyone agrees on a clear, practical build plan.",
    items: [
      {
        title: "Strategic Discovery Workshop",
        desc: "Focused sessions with your team to align business priorities, daily workflows, and user permissions.",
      },
      {
        title: "Architecture & Feasibility Matrix",
        desc: "Choosing the right database, application stack, and hosting setup for long-term speed and reliability.",
      },
      {
        title: "Crystal-Clear Scope & Milestone Plan",
        desc: "Written requirements and milestone schedules with transparent timelines and predictable budgets.",
      },
    ],
    deliverable: "SRS Specification · Tech Architecture · Sprint Roadmap",
    link: "/assets/process/understand.jpg",
    video: "/assets/process/understand.mp4",
    videoWebm: "/assets/process/understand.webm",
    poster: "/assets/process/understand-poster.webp",
    color: servicePalette.blue,
    accentColor: "#0072bc",
  },
  {
    stepNumber: "STEP 02",
    title: "Design",
    subtitle: "UI/UX & Interactive Prototyping",
    description:
      "Before writing code, we design clean screens and interactive prototypes so your team can test every step and give early feedback.",
    items: [
      {
        title: "User Journeys & Wireframing",
        desc: "Clear page layouts and navigation flows built around how people actually complete tasks.",
      },
      {
        title: "Design System & Polished UI",
        desc: "Consistent colors, typography, and reusable interface components aligned with your brand.",
      },
      {
        title: "Clickable Interactive Prototypes",
        desc: "Interactive prototypes that let your team walk through real screens and refine details before development.",
      },
    ],
    deliverable: "Interactive Prototype · Component Library · UX Review Report",
    link: "/assets/process/design.jpg",
    video: "/assets/process/design.mp4",
    videoWebm: "/assets/process/design.webm",
    poster: "/assets/process/design-poster.webp",
    color: servicePalette.lavender,
    accentColor: "#7c3aed",
  },
  {
    stepNumber: "STEP 03",
    title: "Build",
    subtitle: "Agile Engineering & Rigorous QA",
    description:
      "Our engineering teams build your software in two-week sprints, sharing working progress regularly while running automated quality checks.",
    items: [
      {
        title: "Focused Two-Week Agile Sprints",
        desc: "Steady, measurable progress with working features demonstrated at the end of every sprint.",
      },
      {
        title: "Scalable Clean Architecture",
        desc: "Well-structured frontend, backend, and API code built for security and straightforward maintenance.",
      },
      {
        title: "Automated Testing & Multi-Device QA",
        desc: "Thorough functional, integration, and security testing across web browsers, Android, and iOS devices.",
      },
    ],
    deliverable: "Production Codebase · Test Coverage Reports · Staging Environment",
    link: "/assets/process/build.jpg",
    video: "/assets/process/build.mp4",
    videoWebm: "/assets/process/build.webm",
    poster: "/assets/process/build-poster.webp",
    color: servicePalette.mint,
    accentColor: "#0d9488",
  },
  {
    stepNumber: "STEP 04",
    title: "Launch & Support",
    subtitle: "Production Release & 24/7 Operations",
    description:
      "We handle production deployment, train your staff, monitor server health, and provide ongoing technical support under clear SLAs.",
    items: [
      {
        title: "Zero-Downtime Deployment",
        desc: "Automated release pipelines deploy updates to cloud clusters or on-premise servers with safe rollback controls.",
      },
      {
        title: "Hands-On Training & Documentation",
        desc: "Clear user guides, admin manuals, and live training sessions so your teams adopt the system confidently.",
      },
      {
        title: "Proactive 24/7 Monitoring & SLA",
        desc: "Continuous uptime checks, scheduled backups, security updates, and responsive technical support.",
      },
    ],
    deliverable: "Live Production Release · User & Admin Manuals · Ongoing SLA Support",
    link: "/assets/process/launch.jpg",
    video: "/assets/process/launch.mp4",
    videoWebm: "/assets/process/launch.webm",
    poster: "/assets/process/launch-poster.webp",
    color: servicePalette.sky,
    accentColor: "#0284c7",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-12 md:py-14 relative overflow-visible bg-white">
      <div className="w [&_.sh]:mb-8">
        <SectionHeader eyebrow="How we work">
          From idea to <em>launch</em>
        </SectionHeader>
      </div>

      <div className="w">
        <StackingCard projects={processCards} />
      </div>
    </section>
  );
}

