import type { Metadata } from "next";
import ServiceShell, { ServiceCTA } from "@/components/services/ServiceShell";
import ServicesHero from "@/components/services/ServicesHero";
import ServicesShowcase from "@/components/services/ServicesShowcase";
import ServicesSpecializedPractices from "@/components/services/ServicesSpecializedPractices";
import Tech from "@/components/sections/Tech";
import { serviceDetails } from "@/lib/services";

const title = "Enterprise IT & Software Engineering Services | Suffix IT Limited";
const description =
  "Explore Suffix IT's core enterprise practices: custom software, ERP consulting, cloud hosting, IoT automation, mobile apps, and cybersecurity for global organizations.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: {
    title,
    description,
    url: "/services",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://suffixit.com/services#webpage",
      name: title,
      description,
      url: "https://suffixit.com/services",
      isPartOf: { "@id": "https://suffixit.com/#website" },
      about: { "@id": "https://suffixit.com/#organization" },
      mainEntity: { "@id": "https://suffixit.com/services#list" },
    },
    {
      "@type": "ItemList",
      "@id": "https://suffixit.com/services#list",
      name: "Suffix IT Enterprise Services",
      itemListElement: serviceDetails.map((service, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: service.name,
        url: `https://suffixit.com/services/${service.slug}`,
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://suffixit.com" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://suffixit.com/services" },
      ],
    },
  ],
};

export default function ServicesPage() {
  return (
    <ServiceShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />

      {/* 1. Next-Gen 3D Holographic Operations Console Hero with Mouse Parallax */}
      <ServicesHero />

      {/* 2. Practice Areas & Capabilities: 5 Core Practices Showcase + Interactive Physics Pill Field */}
      <ServicesShowcase />

      {/* 3. Circular Reveal Portal: 9 Specialized Disciplines & Enterprise Infrastructure (06 – 14) */}
      <ServicesSpecializedPractices />

      {/* 4. Tech We Use: Modern Stack Dual Marquee */}
      <Tech />

      {/* 5. Final Conversion CTA Card */}
      <ServiceCTA />
    </ServiceShell>
  );
}
