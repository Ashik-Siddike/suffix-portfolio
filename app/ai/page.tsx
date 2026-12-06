import type { Metadata } from "next";
import ServiceShell, { ServiceCTA } from "@/components/services/ServiceShell";
import AiExplorer from "@/components/ai/AiExplorer";

export const metadata: Metadata = {
  title: "Enterprise AI Products & Solutions | Suffix IT Limited",
  description:
    "Explore Suffix IT's enterprise AI suite: Bangla & English AI Chatbot, AI Business Intelligence (AI BI), AI Call Center Software, and Autonomous Workflow Agents.",
  alternates: { canonical: "/ai" },
};

export default function AiPage() {
  return (
    <ServiceShell>
      <AiExplorer />
      <ServiceCTA
        title="Ready to bring practical AI into your enterprise workflows?"
        text="Speak with our AI architects to scope chatbots, BI forecasting, voice AI, or private workflow automation around your data."
      />
    </ServiceShell>
  );
}
