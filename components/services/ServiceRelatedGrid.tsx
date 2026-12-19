"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Sparkles, Layers } from "lucide-react";
import type { Service } from "@/lib/services";
import { getServiceMedia } from "./serviceDataMap";

interface ServiceRelatedGridProps {
  services: Service[];
}

export default function ServiceRelatedGrid({ services }: ServiceRelatedGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((item, idx) => {
        const media = getServiceMedia(item.slug);

        return (
          <Link
            key={item.slug}
            href={`/services/${item.slug}`}
            className="group relative overflow-hidden rounded-[26px] bg-white border-[1.5px] border-[#0072bc]/20 p-5 sm:p-6 shadow-[0_10px_30px_-8px_rgba(0,114,188,0.14),0_0_0_1px_rgba(0,114,188,0.05)] hover:border-[#0072bc]/50 hover:shadow-[0_20px_44px_-10px_rgba(0,114,188,0.28),0_0_26px_-4px_rgba(56,189,248,0.24)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
          >
            {/* Top Image Preview Thumbnail with Aspect */}
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#07162c] mb-5">
              <Image
                src={media.heroImage}
                alt={item.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Middle: Title & Summary */}
            <div>
              {/* <div className="text-[11px] font-mono font-bold text-[#0072bc] uppercase tracking-wider mb-1">
                Practice // 0{idx + 1}
              </div> */}
              <h3 className="text-xl font-bold text-[#062033] tracking-tight group-hover:text-[#0072bc] transition-colors leading-snug">
                {item.name}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#17162a]/70 line-clamp-2 font-normal">
                {item.summary}
              </p>
            </div>

            {/* Bottom: Action CTA */}
            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#0072bc]">
              <span>Explore Practice Specifications</span>
              <span className="grid size-7 place-items-center rounded-full bg-sky-50 text-[#0072bc] group-hover:bg-[#0072bc] group-hover:text-white transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight size={14} />
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
