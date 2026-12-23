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
    id: "backend",
    label: "Backend",
    summary: "Enterprise-grade APIs, core ERP engines, and high-concurrency backend services.",
    pills: [
      {
        id: "spring-boot",
        name: "Spring Boot",
        tag: "Java · Microservices",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#6DB33F]">
            <path d="M21.8 11.4c-.3-2.5-1.3-4.9-2.8-6.9-.3.7-.7 1.3-1.2 1.8C16.2 4.9 14.2 4 12 4 7.6 4 4 7.6 4 12c0 1.9.7 3.7 1.8 5.1-.1-.6-.1-1.3.1-1.9.8-2.9 3.7-4.8 6.6-4.3 2 .3 3.7 1.7 4.4 3.6.3-.9.4-1.9.2-2.9-.5-2.6-2.8-4.6-5.5-4.6-3.1 0-5.6 2.5-5.6 5.6 0 1.1.3 2.1.9 3 1.4 2.1 4 3.4 6.7 3.2 4.6-.4 8.2-4.3 8.2-7.4z" />
          </svg>
        ),
      },
      {
        id: "laravel",
        name: "Laravel",
        tag: "ERP · Portals",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-[#FF2D20]" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 7.5L7.5 5l4.5 2.5v5L7.5 15 3 12.5v-5z" />
            <path d="M3 7.5L7.5 10l4.5-2.5M7.5 10v5" />
            <path d="M12 12.5l4.5-2.5 4.5 2.5v5L16.5 20 12 17.5v-5z" />
            <path d="M12 12.5l4.5 2.5 4.5-2.5M16.5 15v5" />
          </svg>
        ),
      },
      {
        id: "codeigniter",
        name: "CodeIgniter",
        tag: "PHP · Web APIs",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#EE4323]">
            <path d="M12.5 2C9.6 5.1 7.3 8.2 7.3 12.1c0 3.2 2.2 5.9 5.3 6.7-.9-.9-1.4-2.1-1.4-3.4 0-2 1.3-3.7 2.8-4.9.1 1.3.7 2.4 1.7 3.1.8.6 1.3 1.5 1.3 2.5 0 1.3-.7 2.4-1.8 3 3-.9 5.1-3.6 5.1-6.9 0-4.2-3.2-7.5-7.8-10.2z" />
          </svg>
        ),
      },
      {
        id: "rabbitmq",
        name: "RabbitMQ",
        tag: "Event Broker",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#FF6600]">
            <path d="M19.5 10.5h-4V4.8a1.3 1.3 0 0 0-2.6 0v5.7h-2.8V4.8a1.3 1.3 0 0 0-2.6 0v5.7H4.5A1.5 1.5 0 0 0 3 12v7.5A1.5 1.5 0 0 0 4.5 21h15a1.5 1.5 0 0 0 1.5-1.5V12a1.5 1.5 0 0 0-1.5-1.5zm-2 7a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z" />
          </svg>
        ),
      },
      {
        id: "nodejs",
        name: "Node.js",
        tag: "Runtime · APIs",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#339933]">
            <path d="M12 1.85c-.27 0-.55.07-.78.2l-7.44 4.3c-.48.28-.78.8-.78 1.36v8.58c0 .56.3 1.08.78 1.36l7.44 4.3c.48.28 1.08.28 1.56 0l7.44-4.3c.48-.28.78-.8.78-1.36V7.71c0-.56-.3-1.08-.78-1.36l-7.44-4.3c-.23-.13-.51-.2-.78-.2z" />
          </svg>
        ),
      },
      {
        id: "nestjs",
        name: "NestJS",
        tag: "Enterprise API",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#E0234E]">
            <path d="M12 2C6.48 2 2 6.48 2 12c0 4.2 2.6 7.8 6.27 9.28-.26-.88-.42-1.88-.32-2.92.18-1.88 1.18-3.66 2.86-4.74-.82 1.72-.52 3.58.78 4.76.84.76 2.02 1.16 3.22 1.06 2.38-.2 4.18-2.24 4.18-4.72 0-2.84-2.36-5.22-5.44-5.74 1.6-.6 3.38-.42 4.82.46C16.82 5.42 14.54 2 12 2z" />
          </svg>
        ),
      },
      {
        id: "python",
        name: "Python",
        tag: "FastAPI · AI",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4">
            <path fill="#3776AB" d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h3.9v.6H6.5S4 6 4 9.8s2.2 3.7 2.2 3.7h1.3v-1.8s-.1-2.2 2.2-2.2h3.8s2.1 0 2.1-2V4s.3-2-3.7-2zm-1.6 1.2a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4z" />
            <path fill="#FFD43B" d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9H12v-.6h5.5s2.5.3 2.5-3.5-2.2-3.7-2.2-3.7h-1.3v1.8s.1 2.2-2.2 2.2h-3.8s-2.1 0-2.1 2v3.5s-.3 2 3.7 2zm1.6-1.2a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4z" />
          </svg>
        ),
      },
      {
        id: "golang",
        name: "Go",
        tag: "Concurrency",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#00ADD8]">
            <path d="M2 9.5h6v1.8H4.2v1.6h3.2v1.8H4.2v1.8H8V18H2V9.5zm8.2 4.2c0-2.6 2-4.4 4.7-4.4 2.7 0 4.7 1.8 4.7 4.4s-2 4.4-4.7 4.4c-2.7 0-4.7-1.8-4.7-4.4zm6.9 0c0-1.4-.9-2.4-2.2-2.4s-2.2 1-2.2 2.4.9 2.4 2.2 2.4 2.2-1 2.2-2.4z" />
          </svg>
        ),
      },
      {
        id: "graphql",
        name: "GraphQL",
        tag: "API Layer",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#E10098]">
            <path d="M12 2l8.66 5v10L12 22l-8.66-5V7L12 2zm0 2.3L5.34 8.15v7.7L12 19.7l6.66-3.85v-7.7L12 4.3z" />
          </svg>
        ),
      },
      {
        id: "kafka",
        name: "Apache Kafka",
        tag: "Event Stream",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#0f172a]">
            <circle cx="12" cy="12" r="2.6" />
            <circle cx="12" cy="4.5" r="2" />
            <circle cx="12" cy="19.5" r="2" />
            <circle cx="18.5" cy="8.2" r="2" />
            <circle cx="18.5" cy="15.8" r="2" />
            <path stroke="#0f172a" strokeWidth="1.4" d="M12 6.5v3m0 5v3m2.2-7.8l2.6-1.5m-2.6 5.6l2.6 1.5" />
          </svg>
        ),
      },
      {
        id: "fastapi",
        name: "FastAPI",
        tag: "Python · AI APIs",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#009688]">
            <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-.5 15.5v-4.5H8.8l4.7-6.5v4.5h2.7l-4.7 6.5z" />
          </svg>
        ),
      },
      {
        id: "dotnet",
        name: "ASP.NET Core",
        tag: "C# · Enterprise",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#512BD4]">
            <path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm-2 13.5H7.5v-7H10v7zm6.5 0H14l-2-4.2v4.2h-2v-7h2.5l2 4.2V8.5h2v7z" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "frontend",
    label: "Frontend & UI/UX",
    summary: "Fast, accessible web portals, ERP dashboards, and Figma-driven UI systems.",
    pills: [
      {
        id: "react",
        name: "React.js",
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
      {
        id: "figma",
        name: "Figma",
        tag: "UI/UX Design",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4">
            <path fill="#F24E1E" d="M8.5 2h3.5v6.5H8.5a3.25 3.25 0 0 1 0-6.5z" />
            <path fill="#FF7262" d="M12 2h3.5a3.25 3.25 0 0 1 0 6.5H12V2z" />
            <path fill="#A259FF" d="M8.5 8.5H12V15H8.5a3.25 3.25 0 0 1 0-6.5z" />
            <path fill="#1ABCFE" d="M15.5 8.5a3.25 3.25 0 1 1 0 6.5 3.25 3.25 0 0 1 0-6.5z" />
            <path fill="#0ACF83" d="M8.5 15H12v3.25a3.25 3.25 0 1 1-3.5-3.25z" />
          </svg>
        ),
      },
      {
        id: "vuejs",
        name: "Vue.js",
        tag: "Web Portals",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4">
            <path fill="#41B883" d="M2 4h4l6 10.4L18 4h4L12 21.3 2 4z" />
            <path fill="#35495E" d="M6 4h3.6L12 8.2 14.4 4H18l-6 10.4L6 4z" />
          </svg>
        ),
      },
      {
        id: "angular",
        name: "Angular",
        tag: "Enterprise UI",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#DD0031]">
            <path d="M12 2L3 5.2l1.4 12L12 22l7.6-4.8L21 5.2 12 2zm0 3.2l4.8 10.8h-1.8l-1-2.4H10l-1 2.4H7.2L12 5.2zm0 3.9l-1.3 3.1h2.6L12 9.1z" />
          </svg>
        ),
      },
      {
        id: "gsap",
        name: "GSAP",
        tag: "Scroll Motion",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#88CE02]">
            <circle cx="12" cy="12" r="9.5" />
            <path d="M12 6.5a5.5 5.5 0 1 0 5.1 7.5h-2.3a3.3 3.3 0 1 1-2.8-5.1c1 0 1.9.4 2.5 1.1l1.6-1.6A5.4 5.4 0 0 0 12 6.5z" fill="#fff" />
          </svg>
        ),
      },
      {
        id: "framer-motion",
        name: "Framer Motion",
        tag: "3D & Physics",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#0055FF]">
            <path d="M4 3h16v6h-8L4 3zm0 6h8l8 6H4V9zm0 6h8v6l-8-6z" />
          </svg>
        ),
      },
      {
        id: "vite",
        name: "Vite",
        tag: "Build Tooling",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#646CFF]">
            <path d="M21 4.2L12.5 21a.6.6 0 0 1-1 0L3 4.2a.6.6 0 0 1 .7-.8l8.3 2 8.3-2a.6.6 0 0 1 .7.8z" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    summary: "ACID financial ledgers, high-volume relational stores, NoSQL, and Redis caching.",
    pills: [
      {
        id: "oracle",
        name: "Oracle",
        tag: "Enterprise DB",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#F80000]">
            <path d="M7.5 7A5 5 0 0 0 7.5 17h9a5 5 0 0 0 0-10h-9zm0 2.5h9a2.5 2.5 0 0 1 0 5h-9a2.5 2.5 0 0 1 0-5z" />
          </svg>
        ),
      },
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
        id: "sql-server",
        name: "SQL Server",
        tag: "MS SQL",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#CC2927]">
            <path d="M12 2C6.5 2 3 3.6 3 5.8v12.4C3 20.4 6.5 22 12 22s9-1.6 9-3.8V5.8C21 3.6 17.5 2 12 2zm0 2c4.2 0 7 1.1 7 1.8S16.2 7.6 12 7.6 5 6.5 5 5.8 7.8 4 12 4zm-7 5.3c1.8.8 4.3 1.3 7 1.3s5.2-.5 7-1.3v2.5c-1.8.8-4.3 1.3-7 1.3s-5.2-.5-7-1.3V9.3zm0 5.5c1.8.8 4.3 1.3 7 1.3s5.2-.5 7-1.3v2.5c0 .7-2.8 1.8-7 1.8s-7-1.1-7-1.8v-2.5z" />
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
        id: "mongodb",
        name: "MongoDB",
        tag: "NoSQL",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#47A248]">
            <path d="M12 2s-5 5.6-5 10.6c0 3.7 2.1 6.3 4.4 7.4v2h1.2v-2c2.3-1.1 4.4-3.7 4.4-7.4C17 7.6 12 2 12 2z" />
          </svg>
        ),
      },
      {
        id: "redis",
        name: "Redis",
        tag: "Cache · OTP",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#DC382D]">
            <path d="M12 2L2 6.5 12 11l10-4.5L12 2zm0 7.5L2 14l10 4.5L22 14l-10-4.5zm0 5L2 19l10 4.5L22 19l-10-4.5z" />
          </svg>
        ),
      },
      {
        id: "timescaledb",
        name: "TimescaleDB",
        tag: "IoT Telemetry",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#FDB515]">
            <circle cx="12" cy="12" r="9.5" />
            <path d="M12 7v5l3.5 2" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" fill="none" />
          </svg>
        ),
      },
      {
        id: "elasticsearch",
        name: "Elasticsearch",
        tag: "Fast Search",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#005571]">
            <path d="M10.5 3a7.5 7.5 0 1 0 4.9 13.2l4.2 4.2 1.4-1.4-4.2-4.2A7.5 7.5 0 0 0 10.5 3zm0 2.5a5 5 0 1 1 0 10 5 5 0 0 1 0-10z" />
          </svg>
        ),
      },
      {
        id: "sqlite",
        name: "SQLite",
        tag: "Offline Edge DB",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#003B57]">
            <path d="M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm2 5v2h8V8H8zm0 4v2h8v-2H8zm0 4v2h5v-2H8z" />
          </svg>
        ),
      },
      {
        id: "mariadb",
        name: "MariaDB",
        tag: "Relational Core",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#003545]">
            <path d="M4 17c2-4 5-7 9-8 2-.5 4-2 5-4 0 3-1 6-3 8 1.5.5 3 0 5-1-1 3-3.5 5-7 5H4z" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "devops-cloud",
    label: "DevOps & Cloud",
    summary: "Containerized deployments, multi-cloud infrastructure, observability, and CI/CD pipelines.",
    pills: [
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
      {
        id: "kubernetes",
        name: "Kubernetes",
        tag: "Orchestration",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#326CE5]">
            <path d="M12 2L3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2zm0 3.2l5.6 3.2v6.4L12 18l-5.6-3.2V8.4L12 5.2zm0 2.6a4.2 4.2 0 1 0 0 8.4 4.2 4.2 0 0 0 0-8.4z" />
          </svg>
        ),
      },
      {
        id: "aws",
        name: "AWS",
        tag: "Cloud",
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
        id: "azure",
        name: "Azure",
        tag: "Cloud",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#0078D4]">
            <path d="M13.05 4.24L6.56 18.05 2 18l5.09-8.76 5.96-5zm1.13 1.48L10.9 14.9l6.3 3.1-5.2-12.28zM5.67 19l14.33-.01-4.8-2.55L5.67 19z" />
          </svg>
        ),
      },
      {
        id: "gcp",
        name: "GCP",
        tag: "Cloud",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#4285F4]">
            <path d="M16.9 10.2A5.5 5.5 0 0 0 6.5 8.7 4.5 4.5 0 0 0 6 17.5h11a3.8 3.8 0 0 0-.1-7.3z" />
          </svg>
        ),
      },
      {
        id: "ansible",
        name: "Ansible",
        tag: "Automation",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#EE0000]">
            <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm4.2 14.8l-5.9-4.7-2 4.7H6.7l4.7-10.6h1.3l4.7 10.6h-1.2z" />
          </svg>
        ),
      },
      {
        id: "jenkins",
        name: "Jenkins",
        tag: "CI/CD",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#D24939]">
            <path d="M12 2a6 6 0 0 0-6 6c0 2.1 1.1 3.9 2.7 5L6 21h12l-2.7-8A6 6 0 0 0 18 8a6 6 0 0 0-6-6zm0 3a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z" />
          </svg>
        ),
      },
      {
        id: "gitlab-cicd",
        name: "GitLab CI/CD",
        tag: "Pipelines",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#FC6D26]">
            <path d="M22.65 14.39L12 22.13 1.35 14.39a.84.84 0 0 1-.3-.94l1.22-3.78 2.44-7.51A.42.42 0 0 1 4.82 2a.43.43 0 0 1 .58 0 .42.42 0 0 1 .11.18l2.44 7.49h8.1l2.44-7.51A.42.42 0 0 1 18.6 2a.43.43 0 0 1 .58 0 .42.42 0 0 1 .11.18l2.44 7.51L23 13.45a.84.84 0 0 1-.35.94z" />
          </svg>
        ),
      },
      {
        id: "grafana",
        name: "Grafana",
        tag: "Dashboards",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#F46800]">
            <path d="M12 3a9 9 0 1 0 9 9c0-.8-.1-1.6-.3-2.3l-2.3 1.1a6.5 6.5 0 1 1-3.1-4.5l1.3-2.2A8.9 8.9 0 0 0 12 3zm5.5 2.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" />
          </svg>
        ),
      },
      {
        id: "prometheus",
        name: "Prometheus",
        tag: "Metrics · Alerts",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#E6522C]">
            <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 17.2a4.8 4.8 0 0 1-4.3-2.6h8.6A4.8 4.8 0 0 1 12 19.2zm-4.5-4.3c-.4-1.5.4-3.1 1.4-4.3.2 1.2.9 2 1.5 2.5-.2-1.8.4-3.7 1.6-5.2 1.2 1.5 1.8 3.4 1.6 5.2.6-.5 1.3-1.3 1.5-2.5 1 1.2 1.8 2.8 1.4 4.3H7.5z" />
          </svg>
        ),
      },
      {
        id: "terraform",
        name: "Terraform",
        tag: "IaC · Provision",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#7B42BC]">
            <path d="M8.5 3.5L14 6.7v6.4l-5.5-3.2V3.5zm6.5 3.7l5.5-3.2v6.4L15 13.6V7.2zM2 6.7L7.5 3.5v6.4L2 13.1V6.7zm6.5 7.4L14 17.3v6.4l-5.5-3.2v-6.4z" />
          </svg>
        ),
      },
      {
        id: "nginx",
        name: "Nginx",
        tag: "Load Balancer",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#009639]">
            <path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm4 14.5h-1.8l-4.4-6v6H8V7.5h1.8l4.4 6v-6H16v9z" />
          </svg>
        ),
      },
      {
        id: "github-actions",
        name: "GitHub Actions",
        tag: "CI/CD Automation",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#2088FF]">
            <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-2 14.5v-9l6.5 4.5-6.5 4.5z" />
          </svg>
        ),
      },
      {
        id: "linux",
        name: "Linux",
        tag: "Ubuntu · RHEL",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#0f172a]">
            <path d="M12 2c-2.5 0-4 2.2-4 5.2 0 1.4.3 2.7.1 3.8-.3 1.4-1.6 2.8-1.6 4.8 0 2.3 1.4 4.2 3.5 4.8v1.4h4v-1.4c2.1-.6 3.5-2.5 3.5-4.8 0-2-1.3-3.4-1.6-4.8-.2-1.1.1-2.4.1-3.8C16 4.2 14.5 2 12 2z" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "android",
    label: "Mobile Apps",
    summary: "Native Android & iOS, Flutter cross-platform, offline SQLite sync, and GPS telematics.",
    pills: [
      {
        id: "kotlin",
        name: "Kotlin",
        tag: "Android",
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
        id: "java",
        name: "Java",
        tag: "Android · Core",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#EA2D2E]">
            <path d="M8.8 18.4s-.9.5.6.7c1.9.2 2.9.2 5-.2 0 0 .6.4 1.3.7-4.7 2-10.6-.1-6.9-1.2zm-.6-2.5s-1 .7.5.9c2 .2 3.6.2 6.4-.3 0 0 .4.4 1 .6-5.6 1.6-11.8.1-7.9-1.2zM13.5 11c1.1 1.3-.3 2.5-.3 2.5s2.9-1.5 1.6-3.4c-1.2-1.7-2.2-2.6 2.9-5.5 0 0-8 2-4.2 6.4z" />
          </svg>
        ),
      },
      {
        id: "android-sdk",
        name: "Android SDK",
        tag: "Native APIs",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#3DDC84]">
            <path d="M17.6 9.48l1.84-3.18a.4.4 0 0 0-.15-.54.4.4 0 0 0-.54.15L16.9 9.13A11.3 11.3 0 0 0 12 8c-1.75 0-3.4.4-4.9 1.13L5.25 5.91a.4.4 0 0 0-.54-.15.4.4 0 0 0-.15.54L6.4 9.48A9.8 9.8 0 0 0 2 17h20a9.8 9.8 0 0 0-4.4-7.52zM8 14a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm8 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" />
          </svg>
        ),
      },
      {
        id: "jetpack-compose",
        name: "Jetpack Compose",
        tag: "Modern UI",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#4285F4]">
            <path d="M12 2L4 6.5v11L12 22l8-4.5v-11L12 2zm0 3.4l5 2.8v5.6L12 16.6l-5-2.8V8.2L12 5.4z" />
          </svg>
        ),
      },
      {
        id: "kmp",
        name: "Kotlin Multiplatform",
        tag: "Android & iOS",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#7F52FF]">
            <path d="M3 3h8.5L3 11.5V3zm0 11.5L14.5 3H21l-9 9 9 9H3v-6.5z" />
          </svg>
        ),
      },
      {
        id: "flutter",
        name: "Flutter",
        tag: "iOS & Android",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#02569B]">
            <path d="M14.3 2L4 12.3l3.1 3.1L20.5 2h-6.2zm0 9.4L8.8 16.9l3.1 3.1 8.6-8.6h-6.2zm-2.4 8.6l3.1 3.1h6.2l-6.2-6.2-3.1 3.1z" />
          </svg>
        ),
      },
      {
        id: "swift",
        name: "Swift",
        tag: "Native iOS",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#F05138]">
            <path d="M20.2 16.4c.9-2.8-.2-6.5-2.8-9.3 1.2 2.4 1.2 4.8.2 6.5-2.3-1.8-5.6-4.8-8.1-7.6 1.7 2.8 4.1 5.6 6.4 7.8-2.6-1-5.8-3.1-8.4-5.7 2 3.1 5.1 5.9 8.2 7.4-2.5 1.1-5.9.8-8.7-1.1 2.4 3.4 7.5 4.8 11.2 2.9.9.6 1.8 1.4 2.5 2.3.1-1.2-.1-2.2-.5-3.2z" />
          </svg>
        ),
      },
      {
        id: "react-native",
        name: "React Native",
        tag: "Cross-Platform",
        icon: (
          <svg viewBox="-11.5 -10.23174 23 20.46348" className="w-4 h-4">
            <circle cx="0" cy="0" r="2.05" fill="#0072bc" />
            <g stroke="#0072bc" strokeWidth="1.2" fill="none">
              <ellipse rx="11" ry="4.2" />
              <ellipse rx="11" ry="4.2" transform="rotate(60)" />
              <ellipse rx="11" ry="4.2" transform="rotate(120)" />
            </g>
          </svg>
        ),
      },
      {
        id: "firebase",
        name: "Firebase",
        tag: "Push · Sync",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#FFCA28]">
            <path d="M4.5 18.5L7.2 3.8c.1-.5.8-.6 1-.2l3.1 5.8 3.2-3.1c.4-.4 1-.2 1.1.3l3.9 11.9-7.5 4.2-7.5-4.2z" />
          </svg>
        ),
      },
      {
        id: "dart",
        name: "Dart",
        tag: "Flutter Core",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#0175C2]">
            <path d="M5.5 5.5L15 3l6 6v9.5L18.5 21H9l-6-6V8l2.5-2.5z" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "ai-iot-security",
    label: "AI, IoT & Security",
    summary: "Conversational LLMs, predictive BI models, industrial MQTT telemetry, and zero-trust defense.",
    pills: [
      {
        id: "llm-ai",
        name: "OpenAI / LLMs",
        tag: "AI Assistants",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#10A37F]">
            <path d="M12 2a5 5 0 0 0-4.5 2.8A5 5 0 0 0 3 9.7a5 5 0 0 0 .7 5.5A5 5 0 0 0 7.5 22a5 5 0 0 0 4.5-1.4A5 5 0 0 0 16.5 22a5 5 0 0 0 3.8-6.8A5 5 0 0 0 21 9.7a5 5 0 0 0-4.5-4.9A5 5 0 0 0 12 2z" />
          </svg>
        ),
      },
      {
        id: "langchain",
        name: "LangChain",
        tag: "AI Agents",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#1C3C3C]">
            <path d="M7.5 7a4.5 4.5 0 0 1 4.5 4.5v1a4.5 4.5 0 0 1-9 0v-1A4.5 4.5 0 0 1 7.5 7zm9 0a4.5 4.5 0 0 1 4.5 4.5v1a4.5 4.5 0 0 1-9 0v-1A4.5 4.5 0 0 1 16.5 7z" />
          </svg>
        ),
      },
      {
        id: "tensorflow",
        name: "TensorFlow",
        tag: "Predictive ML",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#FF6F00]">
            <path d="M12 2L3.5 6.9v3.6l5-2.9v12.5l3.5 2V7.6l5 2.9V6.9L12 2zm3.5 9.6v3.3l3-1.7v-3.3l-3 1.7z" />
          </svg>
        ),
      },
      {
        id: "mqtt",
        name: "MQTT",
        tag: "IoT Telemetry",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#660066]">
            <path d="M4 16a4 4 0 0 1 4 4H4v-4zm0-6a10 10 0 0 1 10 10h-2.5A7.5 7.5 0 0 0 4 12.5V10zm0-6a16 16 0 0 1 16 16h-2.5A13.5 13.5 0 0 0 4 6.5V4z" />
          </svg>
        ),
      },
      {
        id: "modbus",
        name: "Modbus RTU",
        tag: "SCADA · Sensors",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#0072bc]">
            <path d="M4 6h16v3H4V6zm2 5h12v3H6v-3zm-2 5h16v3H4v-3z" />
          </svg>
        ),
      },
      {
        id: "cloudflare",
        name: "Cloudflare",
        tag: "Zero-Trust WAF",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#F38020]">
            <path d="M17.5 10.5A4.5 4.5 0 0 0 9 9.2 3.8 3.8 0 0 0 4.5 13a3.5 3.5 0 0 0 .5 6.9h12.5a4 4 0 0 0 0-8z" />
          </svg>
        ),
      },
      {
        id: "oauth-jwt",
        name: "OAuth 2.0 / JWT",
        tag: "RBAC Security",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#0f172a]">
            <path d="M12 2L4 5.5v6c0 5 3.4 9.6 8 10.5 4.6-.9 8-5.5 8-10.5v-6L12 2zm0 6a2.5 2.5 0 0 1 1.5 4.5V16h-3v-3.5A2.5 2.5 0 0 1 12 8z" />
          </svg>
        ),
      },
      {
        id: "pytorch",
        name: "PyTorch",
        tag: "Deep Learning",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#EE4C2C]">
            <path d="M12 2l2.1 2.1-2.1 2.1V2zm5.7 3.7a8 8 0 1 1-11.4 0l1.8 1.8a5.5 5.5 0 1 0 7.8 0l1.8-1.8z" />
          </svg>
        ),
      },
      {
        id: "rag-vector",
        name: "RAG & Vector Search",
        tag: "Enterprise AI",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#0072bc]">
            <path d="M10.5 3a7.5 7.5 0 1 0 4.7 13.3l4.2 4.2 1.4-1.4-4.2-4.2A7.5 7.5 0 0 0 10.5 3zm0 2.5a5 5 0 1 1 0 10 5 5 0 0 1 0-10z" />
          </svg>
        ),
      },
      {
        id: "opencv",
        name: "OpenCV",
        tag: "Computer Vision",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#5C3EE8]">
            <circle cx="12" cy="6.5" r="3" />
            <circle cx="6.8" cy="15.5" r="3" />
            <circle cx="17.2" cy="15.5" r="3" />
          </svg>
        ),
      },
      {
        id: "opc-ua",
        name: "OPC-UA",
        tag: "Industrial PLC",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#0284c7]">
            <path d="M3 7h6v10H3V7zm12 0h6v10h-6V7zm-6 4h6v2H9v-2z" />
          </svg>
        ),
      },
      {
        id: "esp32-edge",
        name: "ESP32 / Edge IoT",
        tag: "Smart Sensors",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#0f766e]">
            <path d="M7 7h10v10H7V7zm-4 2h2v2H3V9zm0 4h2v2H3v-2zm16-4h2v2h-2V9zm0 4h2v2h-2v-2zM9 3h2v2H9V3zm4 0h2v2h-2V3zM9 19h2v2H9v-2zm4 0h2v2h-2v-2z" />
          </svg>
        ),
      },
      {
        id: "tls-zero-trust",
        name: "Zero-Trust / TLS 1.3",
        tag: "End-to-End Crypto",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#004e89]">
            <path d="M12 2L4 5v6.5c0 5.2 3.4 9.9 8 10.5 4.6-.6 8-5.3 8-10.5V5l-8-3zm-1 13l-3-3 1.4-1.4L11 12.2l3.6-3.6L16 10l-5 5z" />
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
  useEffect(() => {
    isZeroGRef.current = isZeroG;
  }, [isZeroG]);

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
          <div className="hidden lg:flex lg:absolute lg:right-0 lg:top-0 items-center gap-2">
            <button
              type="button"
              onClick={toggleZeroG}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tracking-tight shadow-md transition-all backdrop-blur-md cursor-pointer ${isZeroG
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

        {/* Main 2-Column Layout: Left Stacked Vertical Categories | Right Physics Arena */}
        <div className="grid gap-5 lg:gap-6 lg:grid-cols-[0.76fr_1.24fr] lg:items-center lg:min-h-[330px]">
          {/* Left Column: 2-Column Compact Grid on Mobile, Vertical Stack on Desktop */}
          <div className="flex flex-col gap-3 text-left pr-0 lg:pr-4 max-w-full lg:max-w-[380px] w-full mx-auto lg:mx-0">
            <div className="grid grid-cols-2 lg:flex lg:flex-col gap-2">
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
                    className={`group relative overflow-hidden flex items-center justify-between rounded-xl lg:rounded-2xl px-3.5 py-2.5 lg:px-5 text-left text-[12.5px] sm:text-[13.5px] lg:text-[15.5px] font-bold tracking-tight transition-all duration-200 cursor-pointer ${isActive
                      ? "text-[#004e89] shadow-[0_14px_30px_-8px_rgba(0,28,68,0.38)]"
                      : "bg-white/12 text-white/95 hover:bg-white/20 border border-white/20"
                      }`}
                  >
                    {isActive && (
                      <>
                        <motion.span
                          layoutId="techActiveCategoryPill"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          className="absolute inset-0 rounded-2xl bg-white"
                          aria-hidden="true"
                        />
                        {/* Animated Background Progress Fill inside Active Category */}
                        <span
                          key={`${activeIndex}-${loaderTick}-${isPaused ? "paused" : "run"}`}
                          aria-hidden="true"
                          className="absolute inset-0 z-[1] rounded-2xl bg-gradient-to-r from-[#bae6fd]/65 via-[#7dd3fc]/45 to-[#38bdf8]/35 origin-left pointer-events-none"
                          style={{
                            animation: isPaused
                              ? "none"
                              : `techBarFill ${CYCLE_MS}ms linear forwards`,
                            transform: isPaused ? "scaleX(0)" : undefined,
                          }}
                        />
                      </>
                    )}
                    <span className="relative z-10 flex items-center gap-2.5">
                      <span
                        className={`size-2 rounded-full transition-colors duration-200 ${isActive ? "bg-[#0072bc]" : "bg-sky-200/60 group-hover:bg-white"
                          }`}
                        aria-hidden="true"
                      />
                      <span>{group.label}</span>
                    </span>
                    {isActive && isPaused && (
                      <span className="hidden lg:inline-flex relative z-10 text-[10px] font-bold uppercase tracking-wider text-[#0072bc]/80 bg-[#e8f3fc] px-2 py-0.5 rounded-full">
                        Paused
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Slingshot Micro Hint (Desktop Only) */}
            <div className="hidden lg:flex items-center gap-2.5 pt-1 text-xs font-medium text-sky-100/90">
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-white/20 text-xs text-white">
                ✦
              </span>
              <span>Drag any pill over the text &amp; release to test the elastic slingshot!</span>
            </div>
          </div>

          {/* Mobile/Tablet: Clean Scroll-Friendly Pill Cloud (Zero Touch Scroll-Trapping) */}
          <div className="lg:hidden rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md">
            <AnimatePresence mode="wait">
              <motion.ul
                key={currentGroup.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                aria-label={`${currentGroup.label} technologies`}
                className="flex flex-wrap items-center justify-center gap-2 list-none m-0 p-0"
              >
                {currentGroup.pills.map((pill) => (
                  <li
                    key={`${currentGroup.id}-mob-${pill.id}`}
                    className="inline-flex items-center gap-2 rounded-full bg-white py-1.5 pr-3.5 pl-2 border border-white/95 shadow-[0_4px_12px_rgba(0,35,80,0.14)]"
                  >
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#f0f7fe] p-1">
                      {pill.icon}
                    </span>
                    <span className="text-[12.5px] font-extrabold text-[#061c32] tracking-tight whitespace-nowrap">
                      {pill.name}
                    </span>
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>

          {/* Right Column: Physics Pill Arena (Desktop Only) */}
          <div className="hidden lg:flex flex-col">
            <div
              ref={arenaRef}
              tabIndex={-1}
              onMouseEnter={() => setIsArenaHovered(true)}
              onMouseLeave={() => setIsArenaHovered(false)}
              className="relative w-full min-h-[300px] sm:min-h-[330px] overflow-visible bg-transparent select-none outline-none"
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
                      className={`pointer-events-auto absolute top-0 left-0 flex w-fit cursor-grab touch-none items-center whitespace-nowrap will-change-transform active:cursor-grabbing gap-2.5 rounded-full bg-white py-2 pr-4 pl-2.5 border border-white/95 select-none ${isHeld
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
                      <span className="text-[13px] sm:text-[14px] font-extrabold text-[#061c32] tracking-tight">
                        {pill.name}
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
