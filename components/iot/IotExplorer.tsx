"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Layers3,
  Radio,
  ShieldCheck,
} from "lucide-react";
import type { Product } from "@/lib/products";
import { serviceContainer, serviceHeading } from "@/components/services/service-styles";
import ProductNotchedCard from "@/components/products/ProductNotchedCard";

interface IotEntry {
  product: Product;
  href: string;
}

const iotProducts: IotEntry[] = [
  {
    href: "/products/transformer-monitoring",
    product: {
      slug: "transformer-monitoring",
      name: "Smart Transformer Monitoring",
      category: "Industrial IoT",
      kind: "iot",
      tone: "sky",
      image: "/assets/product-service/transformer-monitoring-system.jpeg",
      badge: "Industrial IoT",
      version: "v2.2 Edge",
      highlightMetric: { label: "Thermal Alarms", value: "24/7 Live" },
      summary:
        "Industrial telemetry collecting oil temperature, load distribution, and power quality with automated threshold alerts.",
      features: ["Real-time sensor telemetry", "SCADA & Modbus RTU sync"],
    },
  },
  {
    href: "/services/industrial-energy-monitoring",
    product: {
      slug: "industrial-energy-monitoring",
      name: "Industrial Energy Monitoring",
      category: "Industrial IoT",
      kind: "iot",
      tone: "mint",
      image: "/assets/product-service/industrial-energy-monitoring.jpeg",
      badge: "Power & Load",
      version: "v3.0 Telemetry",
      highlightMetric: { label: "Metering", value: "Sub-Second" },
      summary:
        "Monitor factory power quality, phase load telemetry, and utility billing across plants and substations in one view.",
      features: ["Power quality & load analytics", "Automated energy billing"],
    },
  },
  {
    href: "/services/iot-solutions",
    product: {
      slug: "iot-solutions",
      name: "Automation & IoT",
      category: "Industrial IoT",
      kind: "iot",
      tone: "blue",
      image: "/assets/services/iot-solutions.jpg",
      badge: "Smart Hardware",
      version: "Edge · Cloud",
      highlightMetric: { label: "Protocols", value: "MQTT / Modbus" },
      summary:
        "Connect industrial sensors, PLC controllers, and smart hardware directly to your enterprise ERP and operations dashboards.",
      features: ["Sensor & PLC integration", "Automated threshold workflows"],
    },
  },
  {
    href: "/iot/vehicle-management",
    product: {
      slug: "vehicle-management",
      name: "Vehicle Management System",
      category: "Industrial IoT",
      kind: "iot",
      tone: "lavender",
      image: "/assets/colapsing-card/Smartphone_with_GPS_radar_map_20261027094412.jpg",
      badge: "GPS · Fuel · Fleet",
      version: "v2.8 Fleet",
      highlightMetric: { label: "Fuel & Idle Cost", value: "-20% Saved" },
      summary:
        "Manage vehicle registers, pool & cargo trip assignments, live GPS telematics, fuel consumption, driver records, and BRTA/preventive maintenance in one centralized platform.",
      features: ["Live GPS, fuel & KPL audits", "Trip dispatch & BRTA alerts"],
    },
  },
];

const iotTelemetryMetrics = [
  { stat: "24/7", tag: "/ Continuous Sync", title: "Live Edge Telemetry" },
  { stat: "99.9%", tag: "/ Uptime SLA", title: "Industrial Reliability" },
  { stat: "<1s", tag: "/ Alert Latency", title: "Instant Thresholds" },
  { stat: "100%", tag: "/ Protocol Ready", title: "Modbus, MQTT & REST" },
];

export default function IotExplorer() {
  return (
    <>
      {/* 1. Editorial IoT Hero Section */}
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#f4f8fc] via-[#edf5fc] to-[#f8fbfe] pt-6 pb-8 sm:pt-8 sm:pb-10 md:pt-10 md:pb-12 border-b border-[#dce8f5]">
        <div
          className="pointer-events-none absolute -top-40 right-0 -z-10 size-[680px] rounded-full bg-gradient-to-bl from-[#0072bc]/12 via-[#00c2ff]/8 to-transparent blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(0, 114, 188, 0.14) 1px, transparent 0)",
            backgroundSize: "30px 30px",
          }}
          aria-hidden="true"
        />

        <div className={serviceContainer}>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#0072bc]/20 bg-white/90 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0072bc] shadow-sm backdrop-blur-md">
                <Radio size={13} />
                <span>Smart Hardware &amp; IoT</span>
              </div>

              <h1 className="text-[clamp(34px,4.6vw,58px)] font-bold leading-[1.08] tracking-[-1.8px] text-[#061c32]">
                Industrial telemetry &amp;{" "}
                <span className="font-serif italic font-normal text-[#0072bc]">
                  connected devices.
                </span>
              </h1>

              <p className="mt-4 max-w-[600px] text-[15px] sm:text-base leading-[1.78] text-[#17162a]/75">
                Bring transformer health, factory energy loads, automated sensors, and fleet
                telematics into unified, real-time operational dashboards built for industrial
                reliability.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#iot-library"
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-gradient-to-r from-[#004e89] via-[#0072bc] to-[#0284c7] px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-[0_10px_24px_-6px_rgba(0,114,188,0.45)] transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span>Browse IoT Solutions</span>
                  <ArrowDown size={15} />
                </a>
                <Link
                  href="/contact-sales?solution=ai-iot-consultancy"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#0072bc]/25 bg-white px-6 py-3 text-xs sm:text-sm font-bold text-[#005a96] shadow-sm transition-all duration-200 hover:border-[#0072bc] hover:bg-[#f0f7fe]"
                >
                  <span>Talk to IoT Engineers</span>
                  <ArrowUpRight size={15} />
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-[#062b43]/75">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#0072bc]" />
                  Modbus RTU &amp; MQTT Ready
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#0072bc]" />
                  SMS &amp; Email Fault Alerts
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#0072bc]" />
                  Cloud or On-Premise SCADA
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[28px] border border-[#0072bc]/18 bg-white p-3 shadow-[0_24px_60px_-18px_rgba(0,114,188,0.22)]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-slate-900">
                  <Image
                    src="/assets/core product/Suffix-IT-Plant-Dashboard.jpg.jpeg"
                    alt="Suffix IT Industrial IoT & Plant Telemetry Dashboard"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061c32]/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 rounded-2xl border border-white/20 bg-white/10 px-4 py-2.5 text-white backdrop-blur-md">
                    <div className="flex items-center gap-2.5">
                      <span className="flex size-8 items-center justify-center rounded-xl bg-[#0072bc] text-white">
                        <Activity size={16} />
                      </span>
                      <div>
                        <p className="text-xs font-bold leading-tight">Suffix IoT Telemetry</p>
                        <p className="text-[11px] text-sky-100/85">
                          4 Connected Industrial Systems
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-200 border border-emerald-300/30">
                      Live Sensors
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. IoT Products Showcase Library */}
      <section
        id="iot-library"
        className="relative overflow-hidden border-b border-[#0072bc]/10 !py-8 sm:!py-10 md:!py-12 scroll-mt-20"
        style={{
          backgroundColor: "#f5f9fe",
          backgroundImage:
            "linear-gradient(180deg, #f7fafd 0%, #edf5fc 30%, #e5f1fa 65%, #eef6fd 100%)",
        }}
      >
        <div
          className="pointer-events-none absolute -top-36 left-1/2 -translate-x-1/2 size-[820px] rounded-full bg-gradient-to-b from-[#0072bc]/10 via-[#00c2ff]/8 to-transparent blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-[calc(100%-32px)] max-w-[1380px] md:w-[calc(100%-64px)]">
          <div className="mb-10 flex flex-col gap-4 border-b border-[#0072bc]/15 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-[#0072bc]/20 bg-white/90 px-3.5 py-1 text-xs font-bold text-[#0072bc] shadow-sm">
                <Layers3 size={14} />
                <span>IoT Products &amp; Solutions</span>
              </div>
              <h2 className={serviceHeading}>
                Explore our{" "}
                <span className="text-[var(--br)]">IoT &amp; telemetry suite.</span>
              </h2>
            </div>
            <span className="inline-flex w-fit items-center rounded-full bg-[#e8f3fc] px-3.5 py-1.5 text-xs font-bold text-[#0072bc]">
              4 IoT Solutions
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {iotProducts.map(({ product, href }) => (
              <ProductNotchedCard key={product.slug} product={product} href={href} variant="clean" />
            ))}
          </div>

          {/* 3. IoT Consultancy & Telemetry Impact Row */}
          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between rounded-[26px] border border-[#0072bc]/18 bg-white p-6 sm:p-7 shadow-[0_14px_38px_-14px_rgba(0,114,188,0.14)]">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#e8f3fc] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0072bc]">
                  <Cpu size={13} />
                  <span>Hardware &amp; OT Integration</span>
                </div>
                <h3 className="mt-4 text-xl sm:text-2xl font-bold tracking-tight text-[#061c32]">
                  Custom IoT &amp; OT Architecture
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#17162a]/70">
                  Need custom edge gateways, substation telemetry, or plant-wide energy
                  dashboards connected to your ERP? Our hardware and software engineers deliver
                  end-to-end sensor-to-cloud pipelines.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                  <ShieldCheck size={15} className="text-[#0072bc]" />
                  IT &amp; OT Security Compliant
                </span>
                <Link
                  href="/services/it-ot-security"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0072bc] hover:underline"
                >
                  <span>Explore OT Security</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {iotTelemetryMetrics.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col justify-center rounded-[22px] border border-[#d6e6f7] bg-white/95 p-5 sm:p-6 shadow-[0_10px_28px_-14px_rgba(0,114,188,0.14)]"
                >
                  <div className="flex items-baseline gap-2.5 pb-3 border-b border-slate-100">
                    <span className="text-3xl sm:text-[40px] font-light tracking-tight text-[#0072bc] leading-none tabular-nums">
                      {item.stat}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">{item.tag}</span>
                  </div>
                  <h4 className="mt-3 text-base sm:text-lg font-extrabold tracking-tight text-[#061c32]">
                    {item.title}
                  </h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
