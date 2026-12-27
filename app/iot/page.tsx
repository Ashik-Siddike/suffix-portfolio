import type { Metadata } from "next";
import ServiceShell, { ServiceCTA } from "@/components/services/ServiceShell";
import IotExplorer from "@/components/iot/IotExplorer";

const title = "Industrial IoT, Smart Energy & Fleet Telematics Solutions | Suffix IT Limited";
const description =
  "Explore Suffix IT's Industrial IoT & Connected Hardware Suite: Transformer Monitoring, Industrial Energy Monitoring (EMS), Automation & IoT (PLC/SCADA), and Vehicle Management System.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Industrial IoT solutions",
    "transformer monitoring",
    "industrial energy monitoring system",
    "vehicle management system",
    "fleet telematics and fuel monitoring software",
    "industrial automation IoT company",
    "Suffix IT IoT suite",
  ],
  alternates: { canonical: "/iot" },
  openGraph: {
    title,
    description:
      "Connect substation transformers, factory energy loads, PLC sensors, and corporate vehicle fleets into real-time operational dashboards and ERP workflows.",
    url: "/iot",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function IotPage() {
  const iotHubJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://suffixit.com/iot#collection",
        name: "Industrial IoT & Smart Hardware Solutions — Suffix IT Limited",
        url: "https://suffixit.com/iot",
        description:
          "Industrial IoT, substation transformer monitoring, factory energy management, PLC automation, and corporate vehicle fleet telematics engineered by Suffix IT Limited for global enterprises.",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Transformer Monitoring System",
              url: "https://suffixit.com/products/transformer-monitoring",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Industrial Energy Monitoring (EMS)",
              url: "https://suffixit.com/services/industrial-energy-monitoring",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "Automation & IoT Solutions",
              url: "https://suffixit.com/services/iot-solutions",
            },
            {
              "@type": "ListItem",
              position: 4,
              name: "Vehicle Management System",
              url: "https://suffixit.com/iot/vehicle-management",
            },
          ],
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://suffixit.com" },
          { "@type": "ListItem", position: 2, name: "IoT Solutions", item: "https://suffixit.com/iot" },
        ],
      },
    ],
  };

  return (
    <ServiceShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(iotHubJsonLd) }}
      />
      <IotExplorer />
      <ServiceCTA
        title="Ready to connect your transformers, factories, and vehicle fleets?"
        text="Speak with Suffix IT's IIoT and OT engineers to scope real-time transformer telemetry, ISO 50001 energy monitoring, PLC automation, or corporate fleet management."
      />
    </ServiceShell>
  );
}
