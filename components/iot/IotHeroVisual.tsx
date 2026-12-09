"use client";

import React from "react";
import Image from "next/image";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Cpu,
  Fuel,
  Gauge,
  MapPin,
  Radio,
  Server,
  ShieldCheck,
  Thermometer,
  Wifi,
  Zap,
} from "lucide-react";

interface IotHeroVisualProps {
  slug: string;
  name: string;
  heroVisual: string;
}

export const IOT_HERO_SLUGS = new Set([
  "transformer-monitoring",
  "energy-monitoring",
  "automation-iot",
  "vehicle-management",
]);

export function IotHeroVisual({ slug, name, heroVisual }: IotHeroVisualProps) {
  if (slug === "automation-iot") {
    return (
      <div className="relative mx-auto w-full max-w-[600px] rounded-[26px] border border-[#cfe0f2] bg-gradient-to-br from-[#061c32] via-[#0a2746] to-[#0d355e] p-5 sm:p-7 text-white shadow-[0_28px_64px_-24px_rgba(6,28,50,0.45)]">
        <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7dd3fc]">
              Edge-to-Cloud Telemetry
            </span>
          </div>
          <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-sky-200">
            Sub-1s Sync
          </span>
        </div>

        {/* 3-Tier Flow */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 items-center">
          {/* Tier 1: PLC & Sensors */}
          <div className="rounded-2xl border border-white/15 bg-white/5 p-3.5 backdrop-blur-md">
            <div className="flex items-center gap-2 text-[#7dd3fc]">
              <Cpu size={15} />
              <span className="text-xs font-bold">Field PLCs</span>
            </div>
            <div className="mt-2.5 space-y-1.5 text-[11px] text-slate-200">
              <div className="flex items-center justify-between rounded-lg bg-white/5 px-2 py-1">
                <span>Siemens S7</span>
                <span className="text-emerald-400 font-semibold">OK</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-white/5 px-2 py-1">
                <span>RS-485 Modbus</span>
                <span className="text-emerald-400 font-semibold">9600</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-white/5 px-2 py-1">
                <span>OPC-UA / CT</span>
                <span className="text-sky-300 font-semibold">Live</span>
              </div>
            </div>
          </div>

          {/* Tier 2: IP65 Edge Gateway */}
          <div className="relative flex flex-col items-center justify-center rounded-2xl border border-[#38bdf8]/40 bg-[#0072bc]/25 p-4 text-center shadow-[0_0_30px_rgba(56,189,248,0.2)]">
            <div className="hidden sm:flex absolute -left-3.5 top-1/2 -translate-y-1/2 text-[#38bdf8]">
              <ArrowRight size={14} />
            </div>
            <div className="hidden sm:flex absolute -right-3.5 top-1/2 -translate-y-1/2 text-[#38bdf8]">
              <ArrowRight size={14} />
            </div>
            <div className="grid size-10 place-items-center rounded-xl bg-[#0072bc] text-white shadow-md">
              <Radio size={18} />
            </div>
            <div className="mt-2 text-xs font-extrabold text-white">IP65 Edge Gateway</div>
            <div className="mt-0.5 text-[10px] text-sky-200">Offline Store &amp; Forward</div>
            <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
              <ShieldCheck size={11} /> TLS 1.3 Encrypted
            </div>
          </div>

          {/* Tier 3: Live OEE & ERP */}
          <div className="rounded-2xl border border-white/15 bg-white/5 p-3.5 backdrop-blur-md">
            <div className="flex items-center gap-2 text-emerald-300">
              <Activity size={15} />
              <span className="text-xs font-bold">Cloud &amp; ERP</span>
            </div>
            <div className="mt-2.5 space-y-2">
              <div>
                <div className="text-[10px] text-slate-300">Live Line OEE</div>
                <div className="text-xl font-extrabold text-white tabular-nums">94.2%</div>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-[#38bdf8] to-emerald-400" />
              </div>
              <div className="text-[10px] text-sky-200">Auto-synced to Rupantar ERP</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "energy-monitoring") {
    return (
      <div className="relative mx-auto w-full max-w-[600px] overflow-hidden rounded-[26px] border border-[#cfe0f2] bg-white p-2.5 shadow-[0_24px_56px_-22px_rgba(6,28,50,0.28)]">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-[#061c32]">
          <Image
            src={heroVisual}
            alt={`${name} smart factory telemetry`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 600px"
            className="object-cover object-center opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061c32]/85 via-[#061c32]/20 to-transparent" />

          {/* Floating Sensor Pin 1 */}
          <div className="absolute top-4 left-4 flex items-center gap-2 rounded-xl border border-white/25 bg-[#061c32]/85 px-3 py-2 text-white backdrop-blur-md shadow-lg">
            <span className="size-2 rounded-full bg-emerald-400 animate-ping" />
            <div>
              <div className="text-[10px] font-semibold text-sky-300">Chiller &amp; HVAC</div>
              <div className="text-xs font-extrabold tabular-nums">142.8 kW · PF 0.98</div>
            </div>
          </div>

          {/* Floating Sensor Pin 2 */}
          <div className="absolute top-4 right-4 flex items-center gap-2 rounded-xl border border-white/25 bg-[#061c32]/85 px-3 py-2 text-white backdrop-blur-md shadow-lg">
            <Zap size={14} className="text-amber-400" />
            <div>
              <div className="text-[10px] font-semibold text-amber-200">Peak Demand Guard</div>
              <div className="text-xs font-extrabold tabular-nums">84% Threshold</div>
            </div>
          </div>

          {/* Bottom Strip */}
          <div className="absolute bottom-3 inset-x-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-white backdrop-blur-md">
            <div className="flex items-center gap-2 text-xs font-bold">
              <Gauge size={14} className="text-[#38bdf8]" />
              <span>ISO 50001 &amp; LEED Sub-Metering</span>
            </div>
            <span className="text-[11px] font-semibold text-emerald-300">18–25% Waste Cut</span>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "vehicle-management") {
    return (
      <div className="relative mx-auto w-full max-w-[600px]">
        <div className="overflow-hidden rounded-[26px] border border-[#cfe0f2] bg-white p-2.5 shadow-[0_24px_56px_-22px_rgba(6,28,50,0.28)]">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-[#061c32]">
            <Image
              src={heroVisual}
              alt={`${name} fleet telematics`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 600px"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061c32]/75 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-xl border border-white/20 bg-[#061c32]/85 px-3 py-1.5 text-white backdrop-blur-md">
              <MapPin size={14} className="text-[#38bdf8]" />
              <span className="text-xs font-bold">Live CAN-Bus &amp; GPS Telemetry</span>
            </div>
          </div>
        </div>

        {/* Floating Mobile Alert Console */}
        <div className="mt-3 sm:mt-0 sm:absolute sm:-bottom-4 sm:-right-3 w-full sm:w-[270px] rounded-2xl border border-[#cfe0f2] bg-white p-3.5 shadow-[0_20px_40px_-15px_rgba(0,114,188,0.28)]">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#0072bc]">
              <Fuel size={13} /> Fuel &amp; Geofence Alert
            </span>
            <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <p className="mt-1.5 text-xs font-semibold text-[#061c32] leading-snug">
            Fleet #14 exited Dhaka–Chattogram corridor · Idle time reduced by 22%
          </p>
        </div>
      </div>
    );
  }

  // Default: transformer-monitoring (Transformer Cutaway + Live Sensor Hotspots)
  const [activeHotspot, setActiveHotspot] = React.useState<"top" | "middle" | "bottom">("top");

  const hotspots = [
    {
      id: "top" as const,
      position: "top-[16%] left-[38%]",
      label: "Oil Temp & Moisture (ppm)",
      value: "61.4°C · 14 ppm H₂O",
      status: "Normal Dielectric",
      detail: "Top-oil & winding thermal sensors with Buchholz gas-relay monitoring.",
      icon: Thermometer,
      accent: "text-emerald-300",
    },
    {
      id: "middle" as const,
      position: "top-[48%] left-[56%]",
      label: "3-Phase CT Load & Voltage",
      value: "78.2% Load · 11.02 kV",
      status: "Balanced R/Y/B · PF 0.98",
      detail: "Real-time CT current, phase imbalance, and THD harmonics (2.1%) via RS-485.",
      icon: Zap,
      accent: "text-sky-300",
    },
    {
      id: "bottom" as const,
      position: "bottom-[18%] left-[34%]",
      label: "Cooling Fan & Tap Changer Status",
      value: "ONAF Stage 1 · Tap #4",
      status: "Auto-Control Active",
      detail: "OLTC tap position, cooling bank relay health, and breaker trip interlocks.",
      icon: Activity,
      accent: "text-amber-300",
    },
  ];

  const currentSpot = hotspots.find((h) => h.id === activeHotspot) ?? hotspots[0];

  return (
    <div className="relative mx-auto w-full max-w-[600px] overflow-hidden rounded-[26px] border border-[#cfe0f2] bg-white p-2.5 shadow-[0_24px_56px_-22px_rgba(6,28,50,0.32)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-[#041426]">
        <Image
          src={heroVisual}
          alt={`${name} industrial power transformer`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 600px"
          className="object-cover object-center opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#041426]/85 via-[#041426]/20 to-transparent" />

        {/* Top-Left Live Badge */}
        <div className="absolute top-3.5 left-3.5 flex items-center gap-2 rounded-full border border-white/20 bg-[#041426]/80 px-3 py-1 text-[10px] font-bold text-white backdrop-blur-md">
          <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>STMS Live Sensor Hotspots</span>
        </div>

        {/* 3 Pulsing Hotspot Pins */}
        {hotspots.map((spot) => {
          const isActive = spot.id === activeHotspot;
          const Icon = spot.icon;
          return (
            <button
              key={spot.id}
              type="button"
              onMouseEnter={() => setActiveHotspot(spot.id)}
              onClick={() => setActiveHotspot(spot.id)}
              aria-label={spot.label}
              className={`group absolute ${spot.position} -translate-x-1/2 -translate-y-1/2 z-20 flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[10px] font-bold backdrop-blur-md transition-all duration-300 cursor-pointer ${
                isActive
                  ? "border-[#38bdf8] bg-[#0072bc] text-white scale-110 shadow-[0_0_24px_rgba(56,189,248,0.65)]"
                  : "border-white/40 bg-[#041426]/80 text-sky-100 hover:border-[#38bdf8] hover:bg-[#0072bc]/80"
              }`}
            >
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-300 opacity-75" />
                <span className="relative inline-flex size-2.5 rounded-full bg-white" />
              </span>
              <Icon size={12} />
              <span className="hidden sm:inline">{spot.label.split(" ")[0]}</span>
            </button>
          );
        })}

        {/* Active Hotspot Floating Data Card */}
        <div className="absolute bottom-3 inset-x-3 z-20 rounded-2xl border border-white/20 bg-[#041426]/90 p-3.5 text-white backdrop-blur-xl shadow-xl transition-all duration-300">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-extrabold text-white">{currentSpot.label}</div>
            <span className={`text-[10px] font-bold ${currentSpot.accent}`}>
              {currentSpot.status}
            </span>
          </div>
          <div className="mt-1 text-base font-extrabold tracking-tight text-[#38bdf8] tabular-nums">
            {currentSpot.value}
          </div>
          <p className="mt-0.5 text-[11px] leading-snug text-slate-300">
            {currentSpot.detail}
          </p>
        </div>
      </div>
    </div>
  );
}
