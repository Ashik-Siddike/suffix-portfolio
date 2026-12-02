"use client";

import React, { useEffect, useRef, useState } from "react";
import Matter from "matter-js";
import { motion, AnimatePresence } from "motion/react";
import { RotateCcw, Sparkles } from "lucide-react";
import EyebrowTitle from "@/components/ui/EyebrowTitle";

interface TechPill {
  id: string;
  name: string;
  tag: string;
  icon: React.ReactNode;
}

interface TechGroup {
  id: string;
  label: string;
  summary: string;
  pills: TechPill[];
}

const techGroups: TechGroup[] = [
  {
    id: "frontend",
    label: "Frontend & UI",
    summary: "Fast, accessible web portals, ERP dashboards, and client interfaces.",
    pills: [
      {
        id: "react",
        name: "React 19",
        tag: "ERP · HCM",
        icon: (
          <svg viewBox="-11.5 -10.23174 23 20.46348" className="w-4 h-4">
            <circle cx="0" cy="0" r="2.05" fill="#0891b2" />
            <g stroke="#0891b2" strokeWidth="1.2" fill="none">
              <ellipse rx="11" ry="4.2" />
              <ellipse rx="11" ry="4.2" transform="rotate(60)" />
              <ellipse rx="11" ry="4.2" transform="rotate(120)" />
            </g>
          </svg>
        ),
      },
      {
        id: "nextjs",
        name: "Next.js",
        tag: "Web · SaaS",
        icon: (
          <svg viewBox="0 0 180 180" className="w-4 h-4">
            <circle cx="90" cy="90" r="90" fill="#0f172a" />
            <path
              d="M149.508 157.438L69.147 54H54V125.97H66.2136V69.3837L139.999 164.845C143.333 162.614 146.509 160.137 149.508 157.438Z"
              fill="#fff"
            />
            <rect x="115" y="54" width="12" height="72" fill="#fff" />
          </svg>
        ),
      },
      {
        id: "typescript",
        name: "TypeScript",
        tag: "Type-Safe",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4">
            <rect width="24" height="24" rx="4" fill="#3178C6" />
            <path
              d="M13.5 11.2h-2.3V18H9.4v-6.8H7.1V9.7h6.4v1.5zm1.2 5.1c.5.3 1.2.5 1.9.5.9 0 1.4-.3 1.4-.9 0-.5-.4-.8-1.4-1.1-1.3-.4-2.1-1-2.1-2.2 0-1.3 1.1-2.2 2.8-2.2.8 0 1.4.2 1.9.4l-.4 1.4c-.4-.2-.9-.3-1.5-.3-.8 0-1.2.3-1.2.8 0 .5.4.7 1.4 1.1 1.4.5 2.1 1.1 2.1 2.2 0 1.3-1 2.3-3 2.3-.9 0-1.7-.2-2.2-.5l.3-1.5z"
              fill="#fff"
            />
          </svg>
        ),
      },
      {
        id: "tailwind",
        name: "Tailwind CSS",
        tag: "UI Systems",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#06B6D4]">
            <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "backend",
    label: "Backend & APIs",
    summary: "High-concurrency billing engines, payroll runs, and REST/gRPC APIs.",
    pills: [
      {
        id: "nodejs",
        name: "Node.js",
        tag: "FFMS · IoT",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#5FA04E]">
            <path d="M12 10.157c-.452 0-.825.132-1.121.396-.296.264-.444.627-.444 1.089 0 .445.148.802.444 1.07.296.268.669.402 1.121.402.453 0 .826-.134 1.12-.402.295-.268.442-.625.442-1.07 0-.462-.147-.825-.442-1.089-.294-.264-.667-.396-1.12-.396zm0-10.157L1.608 6v12L12 24l10.392-6V6L12 0z" />
          </svg>
        ),
      },
      {
        id: "laravel",
        name: "Laravel",
        tag: "ERP · CRM",
        icon: (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src="/assets/Tech-we-use/Laravel-Logo.wine.png"
            alt="Laravel"
            className="w-4.5 h-4.5 object-contain"
          />
        ),
      },
      {
        id: "dotnet",
        name: ".NET Core",
        tag: "Payroll · PF",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#512BD4]">
            <path d="M3.167 7.566v8.748h1.023v-6.325a8.98 8.98 0 0 0-.049-1.2h.038a2.91 2.91 0 0 0 .279.547l4.497 6.978h1.257V7.566H9.19v6.152a9.26 9.26 0 0 0 .062 1.286h-.023c-.055-.105-.173-.3-.356-.585L4.496 7.566zm9.315 0v8.748h4.65l.005-.96H13.53v-3.033h3.158V11.4h-3.158V8.492h3.388v-.926z" />
          </svg>
        ),
      },
      {
        id: "python",
        name: "Python",
        tag: "AI · Analytics",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4">
            <path
              fill="#3776AB"
              d="M11.9 2c-2.6 0-2.4 1.1-2.4 1.1v2h4.9v.7H7.6S4.3 5.4 4.3 9.7s2.8 4.1 2.8 4.1h1.7v-2s-.1-2.8 2.7-2.8h4.7s2.6.1 2.6-2.5V3.9S19.2 2 11.9 2zm-1.6 1.2c.5 0 .9.4.9.9s-.4.9-.9.9-.9-.4-.9-.9.4-.9.9-.9z"
            />
            <path
              fill="#FFD43B"
              d="M12.1 22c2.6 0 2.4-1.1 2.4-1.1v-2H9.6v-.7h6.8s3.3.4 3.3-3.9-2.8-4.1-2.8-4.1h-1.7v2s.1 2.8-2.7 2.8H7.8s-2.6-.1-2.6 2.5v2.6S4.8 22 12.1 22zm1.6-1.2c-.5 0-.9-.4-.9-.9s.4-.9.9-.9.9.4.9.9-.4.9-.9.9z"
            />
          </svg>
        ),
      },
    ],
  },
  {
    id: "mobile",
    label: "Mobile & Offline",
    summary: "Offline-first field force, biometric attendance, and smart retail apps.",
    pills: [
      {
        id: "flutter",
        name: "Flutter",
        tag: "FFMS · HCM",
        icon: (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src="/assets/Tech-we-use/Flutter Logo - Colored - 833x1024 - zonalogo.com.png"
            alt="Flutter"
            className="w-4 h-4 object-contain"
          />
        ),
      },
      {
        id: "kotlin",
        name: "Kotlin",
        tag: "Android · POS",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4">
            <linearGradient id="ktGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E44857" />
              <stop offset="50%" stopColor="#C711E1" />
              <stop offset="100%" stopColor="#7F52FF" />
            </linearGradient>
            <path fill="url(#ktGrad)" d="M22 22H2V2h20L12 12l10 10z" />
          </svg>
        ),
      },
      {
        id: "swift",
        name: "iOS Swift",
        tag: "iPhone · iPad",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#F05138]">
            <path d="M21.985 16.512c-.122.408-.298.803-.523 1.167-.893 1.448-2.616 2.138-4.267 1.841-.864-.155-1.64-.598-2.43-.967-2.634-1.227-5.84-1.368-8.606-.379-.556.198-1.106.453-1.691.477-.527.022-1.051-.182-1.454-.52-.402-.337-.68-.8-.808-1.31-.252-1.007.147-2.094.889-2.815.742-.722 1.797-1.106 2.833-1.175 1.375-.091 2.742.264 4.006.814-2.186-1.91-4.13-4.132-5.736-6.555-.181-.274-.353-.571-.391-.897-.038-.326.088-.682.369-.854.27-.166.625-.11.908.03 2.55 1.258 4.828 3.047 6.727 5.171-.918-1.674-1.694-3.428-2.315-5.235-.118-.344-.223-.719-.113-1.066.11-.347.493-.603.854-.549.28.042.502.253.681.472 2.405 2.948 4.212 6.382 5.291 10.045.286.973.504 1.985.468 2.999-.017.465-.09.929-.226 1.375z" />
          </svg>
        ),
      },
      {
        id: "sqlite",
        name: "SQLite",
        tag: "Offline Sync",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#003B57]">
            <path d="M12 2C6.48 2 2 3.79 2 6v12c0 2.21 4.48 4 10 4s10-1.79 10-4V6c0-2.21-4.48-4-10-4zm0 2c4.42 0 8 1.12 8 2.5S16.42 9 12 9 4 7.88 4 6.5 7.58 4 12 4zM4 9.54c1.91.9 4.78 1.46 8 1.46s6.09-.56 8-1.46V12c0 1.38-3.58 2.5-8 2.5S4 13.38 4 12V9.54zm0 5.5c1.91.9 4.78 1.46 8 1.46s6.09-.56 8-1.46V18c0 1.38-3.58 2.5-8 2.5S4 19.38 4 18v-2.96z" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "data-cloud",
    label: "Database & Cloud",
    summary: "ACID financial ledgers, Redis caching, AWS clusters, and Docker.",
    pills: [
      {
        id: "postgres",
        name: "PostgreSQL",
        tag: "ERP · Billing",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#336791]">
            <path d="M17.5 2C15 2 13.2 3.3 12 4.6 10.8 3.3 9 2 6.5 2 3.5 2 2 4.6 2 7.5c0 3.7 2.2 7.8 4.4 9.6.8.7 1.8.8 2.6.2.7-.5 1.1-1.3 1.5-2.1.5.2 1 .3 1.5.3s1-.1 1.5-.3c.4.8.8 1.6 1.5 2.1.8.6 1.8.5 2.6-.2 2.2-1.8 4.4-5.9 4.4-9.6C22 4.6 20.5 2 17.5 2z" />
          </svg>
        ),
      },
      {
        id: "mysql",
        name: "MySQL",
        tag: "Web · CRM",
        icon: (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src="/assets/Tech-we-use/MySQL-Logo.wine.png"
            alt="MySQL"
            className="w-4.5 h-4.5 object-contain"
          />
        ),
      },
      {
        id: "redis",
        name: "Redis",
        tag: "OTP · Cache",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#DC382D]">
            <path d="M12 2L2 6.5 12 11l10-4.5L12 2zm0 7.5L2 14l10 4.5L22 14l-10-4.5zm0 5L2 19l10 4.5L22 19l-10-4.5z" />
          </svg>
        ),
      },
      {
        id: "aws",
        name: "AWS Cloud",
        tag: "Multi-AZ",
        icon: (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src="/assets/Tech-we-use/Amazon_Web_Services-Logo.wine.png"
            alt="AWS"
            className="w-4.5 h-4.5 object-contain"
          />
        ),
      },
      {
        id: "docker",
        name: "Docker",
        tag: "Containers",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#2496ED]">
            <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.184-.186h-2.12a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 00-.75.748 11.376 11.376 0 00.692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 003.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288Z" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "iot-ai",
    label: "IoT, Telecom & AI",
    summary: "Industrial telemetry, SIP/WebRTC voice, and applied AI workflows.",
    pills: [
      {
        id: "mqtt",
        name: "MQTT & Modbus",
        tag: "Energy IoT",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#660066]">
            <path d="M3 20v-4a1 1 0 0 1 1 1v3H3zm5 0v-8a1 1 0 0 1 1 1v7H8zm5 0V8a1 1 0 0 1 1 1v11h-1zm5 0V4a1 1 0 0 1 1 1v15h-1z" />
          </svg>
        ),
      },
      {
        id: "webrtc",
        name: "WebRTC & SIP",
        tag: "Call Center",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#333333]">
            <circle cx="12" cy="12" r="3" fill="#0072bc" />
            <path d="M12 4a8 8 0 0 1 8 8h-2a6 6 0 0 0-6-6V4zm0-3c6.075 0 11 4.925 11 11h-2a9 9 0 0 0-9-9V1z" fill="#38bdf8" />
          </svg>
        ),
      },
      {
        id: "github",
        name: "GitHub Actions",
        tag: "CI/CD",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#181717]">
            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
          </svg>
        ),
      },
      {
        id: "openai",
        name: "LLM Pipelines",
        tag: "AI Agents",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#0f172a]">
            <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.896zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5z" />
          </svg>
        ),
      },
    ],
  },
];

const CYCLE_MS = 3000;

export default function TechGravityShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const arenaRef = useRef<HTMLDivElement>(null);
  const pillsRef = useRef<(HTMLLIElement | null)[]>([]);
  const engineRef = useRef<Matter.Engine | null>(null);
  const runnerRef = useRef<Matter.Runner | null>(null);
  const bodiesRef = useRef<Matter.Body[]>([]);
  const leftWallRef = useRef<Matter.Body | null>(null);
  const draggedBodyRef = useRef<Matter.Body | null>(null);

  const elasticSvgRef = useRef<SVGSVGElement>(null);
  const elasticLineRef = useRef<SVGLineElement>(null);
  const elasticAnchorRef = useRef<SVGCircleElement>(null);
  const elasticPillRef = useRef<SVGCircleElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [hasDropped, setHasDropped] = useState(false);
  const [isZeroG, setIsZeroG] = useState(false);
  const [isArenaHovered, setIsArenaHovered] = useState(false);
  const [isClickPaused, setIsClickPaused] = useState(false);
  const [draggedIdx, setDraggedIdx] = useState<number | null>(null);
  const [loaderTick, setLoaderTick] = useState(0);

  const isPaused = isArenaHovered || isClickPaused;

  const hasDroppedRef = useRef(false);
  const isZeroGRef = useRef(false);
  isZeroGRef.current = isZeroG;

  const currentGroup = techGroups[activeIndex];

  const spawnPhysics = () => {
    const arena = arenaRef.current;
    if (!arena) return;

    const width = arena.clientWidth;
    const height = arena.clientHeight;
    if (width <= 0 || height <= 0) return;

    if (runnerRef.current && engineRef.current) {
      Matter.Runner.stop(runnerRef.current);
      Matter.World.clear(engineRef.current.world, false);
      Matter.Engine.clear(engineRef.current);
    }

    const engine = Matter.Engine.create({
      gravity: {
        x: 0,
        y: isZeroGRef.current ? 0.04 : 0.85,
        scale: 0.001,
      },
    });
    engineRef.current = engine;

    const thickness = 60;
    const floor = Matter.Bodies.rectangle(
      width / 2,
      height + thickness / 2 - 4,
      width * 2,
      thickness,
      { isStatic: true, restitution: 0.45, friction: 0.25 }
    );
    const leftWall = Matter.Bodies.rectangle(
      -thickness / 2,
      height / 2,
      thickness,
      height * 4,
      { isStatic: true, restitution: 0.45, friction: 0.2 }
    );
    leftWallRef.current = leftWall;

    const rightWall = Matter.Bodies.rectangle(
      width + thickness / 2,
      height / 2,
      thickness,
      height * 4,
      { isStatic: true, restitution: 0.45, friction: 0.2 }
    );
    const ceiling = Matter.Bodies.rectangle(
      width / 2,
      -500,
      width * 2,
      thickness,
      { isStatic: true, restitution: 0.4, friction: 0.2 }
    );

    Matter.World.add(engine.world, [floor, leftWall, rightWall, ceiling]);

    const bodies: Matter.Body[] = [];
    const pillEls = pillsRef.current.slice(0, currentGroup.pills.length);

    pillEls.forEach((el, i) => {
      if (!el) return;
      const pillW = Math.max(el.offsetWidth, 130);
      const pillH = Math.max(el.offsetHeight, 38);

      const cols = Math.min(3, pillEls.length);
      const col = i % cols;
      const row = Math.floor(i / cols);
      const availableW = Math.max(width - pillW - 24, 60);
      const spawnX = Math.min(
        Math.max(
          14 + (cols > 1 ? (col * availableW) / (cols - 1) : availableW / 2) + (Math.random() - 0.5) * 20,
          pillW / 2 + 6
        ),
        width - pillW / 2 - 6
      );
      const spawnY = -20 - row * 56 - (i % 3) * 22 - Math.random() * 18;

      const body = Matter.Bodies.rectangle(spawnX, spawnY, pillW, pillH, {
        chamfer: { radius: pillH / 2 },
        restitution: 0.48,
        friction: 0.2,
        frictionAir: isZeroGRef.current ? 0.03 : 0.012,
        density: 0.002,
        angle: (Math.random() - 0.5) * 0.35,
      });

      Matter.Body.setVelocity(body, {
        x: (Math.random() - 0.5) * 1.8,
        y: Math.random() * 2 + 1.2,
      });
      Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.06);
      bodies.push(body);
    });

    bodiesRef.current = bodies;
    Matter.World.add(engine.world, bodies);

    const mouse = Matter.Mouse.create(arena);
    try {
      const mouseObj = mouse as unknown as { mousewheel?: (e: Event) => void };
      if (mouseObj.mousewheel) {
        mouse.element.removeEventListener("wheel", mouseObj.mousewheel as EventListener);
      }
    } catch {
      // ignore
    }

    const mouseConstraint = Matter.MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.24,
        damping: 0.08,
        render: { visible: false },
      },
    });
    Matter.World.add(engine.world, mouseConstraint);

    const handleWindowMouseMove = (e: MouseEvent) => {
      if (draggedBodyRef.current && arenaRef.current) {
        const rect = arenaRef.current.getBoundingClientRect();
        mouse.position.x = e.clientX - rect.left;
        mouse.position.y = e.clientY - rect.top;
      }
    };

    const handleWindowTouchMove = (e: TouchEvent) => {
      if (draggedBodyRef.current && arenaRef.current && e.touches[0]) {
        const rect = arenaRef.current.getBoundingClientRect();
        mouse.position.x = e.touches[0].clientX - rect.left;
        mouse.position.y = e.touches[0].clientY - rect.top;
      }
    };

    window.addEventListener("mousemove", handleWindowMouseMove, { passive: true });
    window.addEventListener("touchmove", handleWindowTouchMove, { passive: true });

    Matter.Events.on(mouseConstraint, "startdrag", (event: unknown) => {
      const e = event as { body: Matter.Body };
      if (e?.body) {
        draggedBodyRef.current = e.body;
        const idx = bodies.indexOf(e.body);
        if (idx !== -1) setDraggedIdx(idx);
        if (leftWallRef.current) leftWallRef.current.isSensor = true;
      }
    });

    Matter.Events.on(mouseConstraint, "enddrag", () => {
      const body = draggedBodyRef.current;
      if (body && body.position.x < 15) {
        const currentW = arena.clientWidth;
        const currentH = arena.clientHeight;
        const dx = currentW * 0.45 - body.position.x;
        const dy = currentH * 0.65 - body.position.y;
        Matter.Body.setVelocity(body, {
          x: Math.min(Math.max(dx * 0.22, 12), 35),
          y: dy * 0.14 - 3,
        });
        Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.35);
      }
      draggedBodyRef.current = null;
      setDraggedIdx(null);
      if (elasticSvgRef.current) elasticSvgRef.current.style.opacity = "0";
    });

    const runner = Matter.Runner.create();
    runnerRef.current = runner;
    Matter.Runner.run(runner, engine);

    Matter.Events.on(engine, "afterUpdate", () => {
      const currentW = arena.clientWidth;
      const currentH = arena.clientHeight;

      bodies.forEach((b) => {
        if (b === draggedBodyRef.current) return;
        if (b.position.x < 15) {
          const forceX = (currentW * 0.45 - b.position.x) * 0.0028;
          Matter.Body.applyForce(b, b.position, { x: forceX, y: -0.0005 });
        }
      });

      if (leftWallRef.current && !draggedBodyRef.current) {
        if (bodies.every((b) => b.position.x >= 10)) {
          leftWallRef.current.isSensor = false;
        }
      }

      bodies.forEach((b, i) => {
        const domEl = pillsRef.current[i];
        if (!domEl) return;
        const w = domEl.offsetWidth || 130;
        const h = domEl.offsetHeight || 38;
        domEl.style.transform = `translate3d(${(b.position.x - w / 2).toFixed(2)}px, ${(b.position.y - h / 2).toFixed(2)}px, 0) rotate(${b.angle.toFixed(4)}rad)`;
      });

      const dragged = draggedBodyRef.current;
      if (dragged && elasticSvgRef.current && elasticLineRef.current) {
        if (dragged.position.x < 10) {
          const anchorX = 15;
          const anchorY = currentH * 0.65;
          elasticSvgRef.current.style.opacity = "1";
          elasticLineRef.current.setAttribute("x1", anchorX.toFixed(1));
          elasticLineRef.current.setAttribute("y1", anchorY.toFixed(1));
          elasticLineRef.current.setAttribute("x2", dragged.position.x.toFixed(1));
          elasticLineRef.current.setAttribute("y2", dragged.position.y.toFixed(1));
          const dist = Math.hypot(dragged.position.x - anchorX, dragged.position.y - anchorY);
          elasticLineRef.current.setAttribute("stroke-width", Math.max(1.5, 4.5 - dist * 0.006).toFixed(1));
          elasticAnchorRef.current?.setAttribute("cx", anchorX.toFixed(1));
          elasticAnchorRef.current?.setAttribute("cy", anchorY.toFixed(1));
          elasticPillRef.current?.setAttribute("cx", dragged.position.x.toFixed(1));
          elasticPillRef.current?.setAttribute("cy", dragged.position.y.toFixed(1));
        } else {
          elasticSvgRef.current.style.opacity = "0";
        }
      } else if (elasticSvgRef.current) {
        elasticSvgRef.current.style.opacity = "0";
      }
    });

    setHasDropped(true);
    return () => {
      window.removeEventListener("mousemove", handleWindowMouseMove);
      window.removeEventListener("touchmove", handleWindowTouchMove);
    };
  };

  // Unmount cleanup
  useEffect(() => {
    return () => {
      if (runnerRef.current && engineRef.current) {
        Matter.Runner.stop(runnerRef.current);
        Matter.World.clear(engineRef.current.world, false);
        Matter.Engine.clear(engineRef.current);
      }
    };
  }, []);

  // Scroll trigger: drop when section enters view
  useEffect(() => {
    if (hasDroppedRef.current) return;
    const handleScroll = () => {
      if (hasDroppedRef.current) return;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (rect.top <= vh * 0.65 && rect.bottom > 80) {
        hasDroppedRef.current = true;
        setHasDropped(true);
        window.removeEventListener("scroll", handleScroll);
        requestAnimationFrame(() => setTimeout(spawnPhysics, 60));
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Re-spawn when active category changes
  useEffect(() => {
    if (!hasDroppedRef.current) return;
    const id = requestAnimationFrame(() => setTimeout(spawnPhysics, 40));
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex]);

  // 3-second auto-cycle
  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % techGroups.length);
      setLoaderTick((t) => t + 1);
    }, CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const toggleZeroG = () => {
    setIsZeroG((prev) => {
      const next = !prev;
      if (engineRef.current) {
        engineRef.current.gravity.y = next ? 0.04 : 0.85;
        bodiesRef.current.forEach((b) => {
          b.frictionAir = next ? 0.03 : 0.012;
          if (next) {
            Matter.Body.applyForce(b, b.position, {
              x: (Math.random() - 0.5) * 0.003,
              y: -0.005 - Math.random() * 0.004,
            });
          }
        });
      }
      return next;
    });
  };

  const handleReDrop = () => {
    hasDroppedRef.current = true;
    setHasDropped(true);
    setIsClickPaused(false);
    setLoaderTick((t) => t + 1);
    spawnPhysics();
  };

  return (
    <section
      ref={sectionRef}
      id="tech"
      aria-label="Technology Stack"
      className="relative w-full overflow-hidden select-none bg-gradient-to-r from-[#006cb7] via-[#0080d8] to-[#005e9e] py-8 sm:py-10 lg:py-11 text-white scroll-mt-20"
      style={{
        touchAction: "pan-y",
        userSelect: "none",
      }}
    >
      {/* Silky Curved SVG Waves Background */}
      <svg
        className="pointer-events-none absolute inset-0 size-full"
        viewBox="0 0 1200 500"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="techWaveGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.42" />
            <stop offset="50%" stopColor="#0284c7" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#004e82" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id="techWaveGrad2" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.32" />
            <stop offset="65%" stopColor="#0284c7" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.38" />
          </linearGradient>
        </defs>
        <path
          d="M-50,520 C220,480 340,310 680,250 C980,190 1100,230 1260,140 L1260,550 L-50,550 Z"
          fill="url(#techWaveGrad1)"
        />
        <path
          d="M-50,260 C250,140 540,370 860,230 C1060,140 1160,190 1280,90 L1280,550 L-50,550 Z"
          fill="url(#techWaveGrad2)"
        />
      </svg>

      {/* Top Header (Centered Eyebrow + Title) & Top-Right Physics Controls */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="relative flex flex-col items-center text-center mb-5 sm:mb-6">
          <div className="lg:absolute lg:right-0 lg:top-0 flex items-center gap-2 mb-3 lg:mb-0">
            <button
              type="button"
              onClick={toggleZeroG}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tracking-tight shadow-md transition-all backdrop-blur-md cursor-pointer ${
                isZeroG
                  ? "bg-emerald-500 text-white shadow-emerald-500/40 ring-2 ring-emerald-300"
                  : "bg-white/20 hover:bg-white/30 text-white border border-white/30"
              }`}
            >
              <Sparkles size={12} className={isZeroG ? "animate-spin" : ""} />
              <span>{isZeroG ? "Zero-G: ON" : "Zero-G"}</span>
            </button>
            <button
              type="button"
              onClick={handleReDrop}
              className="flex items-center gap-1.5 rounded-full bg-white/20 hover:bg-white/30 border border-white/30 px-3 py-1 text-xs font-bold text-white shadow-md transition-all backdrop-blur-md cursor-pointer"
            >
              <RotateCcw size={12} />
              <span>Re-drop</span>
            </button>
          </div>

          <EyebrowTitle text="Technology stack" />
          <h2 className="text-[clamp(20px,2vw,26px)] font-semibold leading-[1.35] tracking-[-0.4px] text-white drop-shadow-[0_2px_10px_rgba(0,30,65,0.25)]">
            Built on proven{" "}
            <span className="text-[1.08em] text-sky-200 font-serif italic font-normal">
              technology.
            </span>
          </h2>
          <div className="mt-1.5 min-h-[24px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={currentGroup.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: "easeOut" }}
                className="text-xs sm:text-sm text-white/90 font-normal max-w-xl"
              >
                {currentGroup.summary}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        {/* Main 2-Column Layout: Left Stacked Vertical Categories + Loader | Right Physics Arena */}
        <div className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr] lg:items-center min-h-[270px] sm:min-h-[290px]">
          {/* Left Column: Vertical Column Category Switcher + 3-Second Loader Underneath */}
          <div className="flex flex-col gap-2.5 text-left pr-0 lg:pr-4 max-w-[360px] w-full mx-auto lg:mx-0">
            {/* Vertical Column Category List (One above another with smooth sliding active pill) */}
            <div className="flex flex-col gap-1.5">
              {techGroups.map((group, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      setIsClickPaused(true);
                      setLoaderTick((t) => t + 1);
                    }}
                    className={`group relative flex items-center justify-between rounded-xl px-4 py-2 text-left text-xs sm:text-[13px] font-bold transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? "text-[#005a9e]"
                        : "bg-white/12 text-white hover:bg-white/20 border border-white/20"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="techActiveCategoryPill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-white shadow-[0_10px_24px_-6px_rgba(0,35,80,0.3)]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{group.label}</span>
                    <span
                      className={`relative z-10 font-mono text-[10px] transition-colors duration-200 ${
                        isActive ? "text-[#0072bc]" : "text-sky-200/80"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* 3-Second Loader Directly Underneath the Category Stack */}
            <div className="flex items-center gap-3 pt-1">
              <div className="flex-1 h-1.5 rounded-full bg-white/20 overflow-hidden">
                <div
                  key={`${activeIndex}-${loaderTick}-${isPaused ? "paused" : "run"}`}
                  className="h-full w-full rounded-full bg-white origin-left"
                  style={{
                    animation: isPaused
                      ? "none"
                      : `techBarFill ${CYCLE_MS}ms linear forwards`,
                    transform: isPaused ? "scaleX(0)" : undefined,
                  }}
                />
              </div>
              <span className="text-[11px] font-mono font-bold text-sky-100 shrink-0">
                0{activeIndex + 1} / 0{techGroups.length}
                {isPaused ? " · Paused" : ""}
              </span>
            </div>

            {/* Slingshot Micro Hint */}
            <div className="flex items-center gap-2 text-[11px] font-semibold text-sky-100/85">
              <span className="grid size-4 place-items-center rounded-full bg-white/20 text-xs text-white">
                ✦
              </span>
              <span>Drag any pill over the text &amp; release to test the elastic slingshot!</span>
            </div>
          </div>

          {/* Right Column: Physics Pill Arena */}
          <div className="flex flex-col">
            <div
              ref={arenaRef}
              tabIndex={-1}
              onMouseEnter={() => setIsArenaHovered(true)}
              onMouseLeave={() => setIsArenaHovered(false)}
              className="relative w-full min-h-[260px] sm:min-h-[280px] overflow-visible bg-transparent select-none outline-none"
            >
              {/* Elastic Rubber Band SVG */}
              <svg
                ref={elasticSvgRef}
                className="pointer-events-none absolute inset-0 size-full z-30 overflow-visible transition-opacity duration-150"
                style={{ opacity: 0 }}
                aria-hidden="true"
              >
                <line
                  ref={elasticLineRef}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="0"
                  stroke="#38bdf8"
                  strokeWidth="3"
                  strokeDasharray="6 3"
                  strokeLinecap="round"
                  opacity="0.85"
                />
                <circle ref={elasticAnchorRef} cx="0" cy="0" r="4.5" fill="#38bdf8" />
                <circle ref={elasticPillRef} cx="0" cy="0" r="5.5" fill="#ffffff" />
              </svg>

              <ul
                aria-label={`${currentGroup.label} technologies`}
                className="relative size-full list-none m-0 p-0 overflow-visible"
              >
                {currentGroup.pills.map((pill, i) => {
                  const isHeld = draggedIdx === i;
                  return (
                    <li
                      key={`${currentGroup.id}-${pill.id}`}
                      ref={(el) => {
                        pillsRef.current[i] = el;
                      }}
                      draggable={false}
                      onDragStart={(e) => e.preventDefault()}
                      className={`pointer-events-auto absolute top-0 left-0 flex w-fit cursor-grab touch-none items-center whitespace-nowrap will-change-transform active:cursor-grabbing gap-2.5 rounded-full bg-white py-2 pr-3.5 pl-2.5 border border-white/90 select-none ${
                        isHeld
                          ? "z-50 scale-105 shadow-[0_16px_30px_rgba(0,114,188,0.38)]"
                          : "shadow-[0_6px_18px_rgba(0,35,80,0.16)]"
                      }`}
                      style={{
                        transformOrigin: "center center",
                        opacity: hasDropped ? 1 : 0,
                      }}
                    >
                      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#f0f7fe] p-1">
                        {pill.icon}
                      </span>
                      <span className="text-xs sm:text-[13px] font-extrabold text-[#061c32]">
                        {pill.name}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-slate-400">
                        {pill.tag}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes techBarFill {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }
      `}</style>
    </section>
  );
}
