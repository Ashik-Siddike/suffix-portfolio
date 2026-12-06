import type { Metadata } from "next";
import ServiceShell, { ServiceCTA } from "@/components/services/ServiceShell";
import IotExplorer from "@/components/iot/IotExplorer";

export const metadata: Metadata = {
  title: "Industrial IoT & Smart Hardware Solutions | Suffix IT Limited",
  description:
    "Explore Suffix IT's Industrial IoT suite: Smart Transformer Monitoring, Industrial Energy Monitoring, Automation & IoT, and Vehicle Fleet Telematics.",
  alternates: { canonical: "/iot" },
};

export default function IotPage() {
  return (
    <ServiceShell>
      <IotExplorer />
      <ServiceCTA
        title="Ready to connect your industrial assets and telemetry?"
        text="Speak with our IoT and OT engineers to design real-time transformer, energy, sensor, or fleet monitoring for your facilities."
      />
    </ServiceShell>
  );
}
