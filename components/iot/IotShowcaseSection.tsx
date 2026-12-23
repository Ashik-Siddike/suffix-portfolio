"use client";

import React from "react";
import {
  Factory,
  Truck,
  HeartPulse,
  Flame,
  Train,
  Zap,
  HardHat,
  Plane,
  MapPin,
  ParkingSquare,
  ScanLine,
  DoorOpen,
  ShieldCheck,
  BellRing,
  Clock,
  PlayCircle,
} from "lucide-react";

const IOT_VIDEOS = [
  {
    id: "scada-features",
    tag: "SCADA Automation",
    title: "SCADA Features",
    desc: "Real-time industrial plant visualization, telemetry monitoring, and supervisory control.",
    embedUrl: "https://www.youtube.com/embed/wufBLKnsFLE",
  },
  {
    id: "plc-programming",
    tag: "PLC Engineering",
    title: "PLC Programming Features",
    desc: "Automated logic control, machinery sequencing, and industrial PLC integration.",
    embedUrl: "https://www.youtube.com/embed/5Z-Ky4h4tag",
  },
  {
    id: "iot-sensor-demo",
    tag: "Live IoT Hardware",
    title: "Industrial IoT & Sensor Telemetry",
    desc: "Live differential pressure and industrial sensor telemetry engineered by Suffix IT.",
    embedUrl: "https://www.youtube.com/embed/r35gYMaj0tM",
  },
];

const FOCUS_AREAS = [
  { num: "01", title: "Manufacturing Industry", icon: Factory },
  { num: "02", title: "Logistics", icon: Truck },
  { num: "03", title: "Healthcare", icon: HeartPulse },
  { num: "04", title: "Oil & Gas", icon: Flame },
  { num: "05", title: "Transportation", icon: Train },
  { num: "06", title: "Energy & Utilities", icon: Zap },
  { num: "07", title: "Mining & Metals", icon: HardHat },
  { num: "08", title: "Aviation", icon: Plane },
];

const IOT_PRODUCTS = [
  { title: "GPS Tracking System", icon: MapPin },
  { title: "Smart Parking Solution", icon: ParkingSquare },
  { title: "Security Scanning System", icon: ScanLine },
  { title: "Turnstile Barrier Gate", icon: DoorOpen },
  { title: "Access Control System", icon: ShieldCheck },
  { title: "Alarm System Solution", icon: BellRing },
  { title: "Time Attendance", icon: Clock },
];

export default function IotShowcaseSection() {
  return (
    <section className="relative bg-white py-14 sm:py-16 lg:py-20 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* 1. Live Automation & IoT Video Demonstrations */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-sky-50 border border-sky-200/80 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-[#0072bc] mb-3">
              <PlayCircle className="size-3.5" />
              <span>Live System Demonstrations</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#061c32]">
              Automation &amp; IoT in <span className="text-[#0072bc]">Action</span>
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Watch our SCADA, PLC programming, and industrial IoT sensor telemetry solutions deployed in real environments.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {IOT_VIDEOS.map((video) => (
              <div
                key={video.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_12px_32px_-12px_rgba(6,28,50,0.12)] hover:border-[#0072bc]/40 hover:shadow-[0_18px_40px_-14px_rgba(0,114,188,0.2)] transition-all duration-300"
              >
                <div className="relative aspect-video w-full bg-[#061c32]">
                  <iframe
                    src={video.embedUrl}
                    title={video.title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="absolute inset-0 size-full border-0"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0072bc]">
                    {video.tag}
                  </span>
                  <h3 className="mt-1 text-base font-extrabold text-[#061c32]">
                    {video.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {video.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Brochure: Our Focus Area (8 Industries) + Our Products (7 Solutions) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Focus Areas */}
          <div className="lg:col-span-7 rounded-3xl border border-sky-100 bg-gradient-to-br from-[#f8fbff] via-white to-[#f0f7fe] p-6 sm:p-8 shadow-[0_12px_32px_-16px_rgba(0,114,188,0.15)]">
            <div className="mb-6 text-center lg:text-left">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#0072bc]">
                Industry Coverage
              </span>
              <h3 className="mt-1 text-xl sm:text-2xl font-black text-[#061c32]">
                Our IoT Focus Areas
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
                Smart internet-based control, monitoring, and supervision for legacy and modern industrial electronics across 8 core sectors.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {FOCUS_AREAS.map((area) => {
                const Icon = area.icon;
                return (
                  <div
                    key={area.num}
                    className="rounded-2xl border border-slate-200/80 bg-white p-3.5 hover:border-[#0072bc]/40 hover:shadow-sm transition-all"
                  >
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="inline-flex size-8 items-center justify-center rounded-xl bg-sky-50 text-[#0072bc]">
                        <Icon className="size-4" />
                      </span>
                      <span className="text-[11px] font-black text-slate-300">
                        {area.num}
                      </span>
                    </div>
                    <div className="text-xs sm:text-[13px] font-bold text-[#061c32] leading-snug">
                      {area.title}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* IoT Products */}
          <div className="lg:col-span-5 rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-[0_12px_32px_-16px_rgba(6,28,50,0.1)]">
            <div className="mb-5 text-center lg:text-left">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#0072bc]">
                Hardware &amp; Software Suite
              </span>
              <h3 className="mt-1 text-xl sm:text-2xl font-black text-[#061c32]">
                Our IoT Products
              </h3>
            </div>

            <div className="space-y-2.5">
              {IOT_PRODUCTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 hover:bg-sky-50/60 hover:border-sky-200/80 transition-colors"
                  >
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#0072bc] text-white shadow-xs">
                      <Icon className="size-4" />
                    </span>
                    <span className="text-sm font-bold text-[#061c32]">
                      {item.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
