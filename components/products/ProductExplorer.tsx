"use client";

import * as React from "react";
import { Layers3, RadioTower, Store, Globe } from "lucide-react";
import { productDetails, type Product } from "@/lib/products";
import { serviceHeading } from "@/components/services/service-styles";
import ProductNotchedCard from "./ProductNotchedCard";

const bySlug = (slug: string): Product =>
  productDetails.find((p) => p.slug === slug) ?? productDetails[0];

interface ExplorerEntry {
  product: Product;
  href?: string;
}

interface ExplorerCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  items: ExplorerEntry[];
}

const productCategories: ExplorerCategory[] = [
  {
    id: "enterprise",
    title: "Enterprise Software",
    subtitle: "Core ERP, HR & payroll, provident fund, and multi-warehouse inventory systems.",
    icon: <Layers3 size={16} />,
    items: [
      {
        product: {
          ...bySlug("rupantar-erp"),
          name: "Rupantar ERP Suite",
        },
      },
      { product: bySlug("rupantar-hcm") },
      {
        product: {
          ...bySlug("provident-fund"),
          name: "Provident Fund Management",
        },
      },
      {
        product: {
          ...bySlug("rupantor-inventory"),
          name: "Inventory & Requisition Management",
        },
      },
    ],
  },
  {
    id: "telecom",
    title: "Telecom",
    subtitle: "Carrier-grade interconnect billing, Bulk SMS, call center, and video collaboration.",
    icon: <RadioTower size={16} />,
    items: [
      { product: bySlug("interconnect-billing") },
      { product: bySlug("bulk-sms-meeting") },
      {
        href: "/contact?solution=call-center",
        product: {
          slug: "call-center",
          name: "Call Center, Voice Blast & SMS",
          category: "Communication",
          kind: "software",
          tone: "blue",
          image: "/assets/core product/Ezycomm Call Center Dashboard.png",
          badge: "EzyComm · Omnichannel",
          version: "v3.2 Voice",
          highlightMetric: { label: "Routing", value: "Smart ACD" },
          summary:
            "Bring customer calls, voice campaigns, and business messaging into a coordinated communication workflow.",
          features: ["Call center workflow management", "Voice & SMS campaign planning", "Agent activity & campaign reports"],
        },
      },
      {
        href: "/services/video-conferencing",
        product: {
          slug: "video-conferencing",
          name: "Video Conferencing",
          category: "Communication",
          kind: "software",
          tone: "sky",
          image: "/assets/services/service-dedicated-teams-collaboration.jpg",
          badge: "WebRTC · HD Rooms",
          version: "v2.4 Cloud",
          highlightMetric: { label: "Meetings", value: "Encrypted" },
          summary:
            "Connect teams and customers through online video meetings, room scheduling, and browser-based collaboration.",
          features: ["Online video meeting rooms & scheduling", "Room availability & occupancy tracking", "Screen sharing & team communication"],
        },
      },
    ],
  },
  {
    id: "sales",
    title: "Sales & Distribution",
    subtitle: "GPS field force automation, retail POS, distributor orders, and customer surveys.",
    icon: <Store size={16} />,
    items: [
      { product: bySlug("field-force") },
      { product: bySlug("smart-pos") },
      {
        href: "/contact?solution=odms",
        product: {
          slug: "odms",
          name: "Order & Distributor Management",
          category: "Field & retail",
          kind: "software",
          tone: "mint",
          image: "/assets/services/why-pos-erp-sync.jpg",
          badge: "ODMS · Fulfillment",
          version: "v2.9 Sync",
          highlightMetric: { label: "Distribution", value: "Live Sync" },
          summary:
            "Coordinate distributor orders, fulfilment, and sales visibility across your entire distribution network.",
          features: ["Distributor order management", "Delivery & fulfilment tracking", "Sales & stock reporting"],
        },
      },
      {
        href: "/contact?solution=consumer-survey",
        product: {
          slug: "consumer-survey",
          name: "Consumer Contact & Survey",
          category: "Field & retail",
          kind: "software",
          tone: "lavender",
          image: "/assets/products/ai-call-center-real.jpg",
          badge: "Outreach · Insights",
          version: "v2.1 Forms",
          highlightMetric: { label: "Feedback", value: "Real-Time" },
          summary:
            "Organise customer outreach, collect survey responses, and turn field feedback into actionable executive reports.",
          features: ["Customer contact management", "Survey forms & response capture", "Feedback analysis & reporting"],
        },
      },
    ],
  },
  {
    id: "customised",
    title: "Customised Solution",
    subtitle: "E-commerce, hospitality booking, ERP consulting, and bespoke web & mobile applications.",
    icon: <Globe size={16} />,
    items: [
      { product: bySlug("ecommerce") },
      { product: bySlug("hotel-booking") },
      {
        href: "/services/erp-consulting",
        product: {
          slug: "erp-consulting",
          name: "ERP Consulting",
          category: "ERP & people",
          kind: "software",
          tone: "lavender",
          image: "/assets/services/core-erp-consulting.jpg",
          badge: "Strategy · Rollout",
          version: "Advisory",
          highlightMetric: { label: "Alignment", value: "End-to-End" },
          summary:
            "Plan ERP selection, configuration, and rollout around your business processes and statutory reporting needs.",
          features: ["ERP requirements & process review", "Configuration & rollout planning", "Training & implementation support"],
        },
      },
      {
        href: "/services/custom-software",
        product: {
          slug: "custom-software",
          name: "Custom Applications",
          category: "ERP & people",
          kind: "software",
          tone: "blue",
          image: "/assets/services/core-custom-software.jpg",
          badge: "Tailored Systems",
          version: "Bespoke",
          highlightMetric: { label: "Architecture", value: "Clean API" },
          summary:
            "Build custom business applications engineered around your exact workflows, users, and existing enterprise systems.",
          features: ["Workflow & requirements discovery", "Custom business applications", "Integration & ongoing support"],
        },
      },
      {
        href: "/services/mobile-apps",
        product: {
          slug: "mobile-apps",
          name: "Android & iOS Apps",
          category: "ERP & people",
          kind: "software",
          tone: "mint",
          image: "/assets/services/core-mobile-apps.jpg",
          badge: "Native · KMP",
          version: "Android & iOS",
          highlightMetric: { label: "Offline", value: "SQLite Sync" },
          summary:
            "Create reliable mobile experiences for your customers and field teams, seamlessly connected to your business systems.",
          features: ["Android & iOS application delivery", "Business system & API integration", "Mobile workflow & usability design"],
        },
      },
    ],
  },
];

export default function ProductExplorer() {
  return (
    <section
      id="product-library"
      className="relative overflow-hidden border-y border-[#0072bc]/10 !py-20 md:!py-28"
      style={{
        backgroundColor: "#f5f9fe",
        backgroundImage:
          "linear-gradient(180deg, #f7fafd 0%, #edf5fc 22%, #e5f1fa 50%, #eef6fd 78%, #edf7f5 100%)",
      }}
    >
      {/* Ambient Atmospheric Brand Glows */}
      <div
        className="pointer-events-none absolute -top-44 left-1/2 -translate-x-1/2 size-[920px] rounded-full bg-gradient-to-b from-[#0072bc]/12 via-[#00c2ff]/8 to-transparent blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-36 top-1/4 size-[620px] rounded-full bg-gradient-to-tr from-[#0072bc]/10 via-[#00c2ff]/10 to-transparent blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-36 bottom-1/4 size-[650px] rounded-full bg-gradient-to-bl from-[#00c2ff]/10 via-[#0072bc]/8 to-transparent blur-3xl"
        aria-hidden="true"
      />

      {/* Subtle Technical Dot Matrix Mesh */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(0, 114, 188, 0.15) 1px, transparent 0)",
          backgroundSize: "32px 32px",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-[calc(100%-32px)] max-w-[1380px] md:w-[calc(100%-64px)]">
        {/* Section Title & Narrative */}
        <div className="mb-14 grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#0072bc]/20 bg-white/90 px-3.5 py-1 text-xs font-semibold text-[var(--br)] shadow-xs backdrop-blur-md">
              <Layers3 size={14} />
              <span>Complete Product Portfolio</span>
            </div>
            <h2 className={serviceHeading}>
              Browse all ready-made
              <br />
              <span className="text-[var(--br)]">software platforms.</span>
            </h2>
          </div>

          <div className="flex flex-col gap-4 lg:ml-auto lg:items-end">
            <p className="max-w-[480px] text-sm leading-[1.85] text-[#17162a]/75 lg:text-right">
              Every platform in the Suffix IT suite features production-grade web, mobile, and API
              foundations—organized across Enterprise Software, Telecom, Sales &amp; Distribution, and Customised Solutions.
            </p>
          </div>
        </div>

        {/* Category-Grouped Sections Matching Navbar Products Dropdown */}
        <div className="space-y-14">
          {productCategories.map((cat) => (
            <div key={cat.id} id={`category-${cat.id}`} className="scroll-mt-24">
              {/* Category Header Bar */}
              <div className="mb-6 flex flex-col gap-2 border-b border-[#0072bc]/15 pb-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-[#0072bc]/18 px-3 py-1 text-xs font-bold text-[#0072bc] shadow-2xs mb-2">
                    {cat.icon}
                    <span>{cat.title}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#475569]">{cat.subtitle}</p>
                </div>
                <span className="inline-flex w-fit items-center rounded-full bg-[#e8f3fc] px-3 py-1 text-[11px] font-bold text-[#0072bc]">
                  {cat.items.length} {cat.items.length === 1 ? "Solution" : "Solutions"}
                </span>
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {cat.items.map(({ product, href }) => (
                  <ProductNotchedCard
                    key={`${cat.id}-${product.slug}`}
                    product={product}
                    href={href}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
