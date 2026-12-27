import type { Metadata } from "next";
import ServiceShell, { ServiceCTA } from "@/components/services/ServiceShell";
import AiExplorer from "@/components/ai/AiExplorer";

const title = "Enterprise AI Solutions | RAG Chatbot, AI BI, Voice AI & Agents | Suffix IT";
const description =
  "Explore Suffix IT's Enterprise AI Suite: multilingual RAG AI Chatbot, AI-Powered Business Intelligence, AI Call Center Software with 100% QA, Autonomous Workflow Agents, and AI & IoT Consultancy.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "enterprise AI solutions",
    "AI software development company",
    "multilingual AI chatbot and voice bot",
    "AI business intelligence software",
    "AI call center 100% QA software",
    "AI agents and workflow automation",
    "AI and IoT consultancy",
  ],
  alternates: { canonical: "/ai" },
  openGraph: {
    title,
    description:
      "Deploy private, citation-grounded multilingual AI chatbots, governed analytics BI, 100%-QA voice AI contact centers, and guardrailed ERP workflow agents.",
    url: "/ai",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function AiPage() {
  const aiHubJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://suffixit.com/ai#collection",
        name: "Enterprise AI Solutions — Suffix IT Limited",
        url: "https://suffixit.com/ai",
        description:
          "Enterprise AI products, conversational RAG assistants, governed BI analytics, voice AI contact center automation, document workflow agents, and AIoT consultancy by Suffix IT Limited.",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "AI Chatbot & Virtual Assistant",
              url: "https://suffixit.com/ai/ai-chatbot",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "AI-Powered Business Intelligence",
              url: "https://suffixit.com/ai/ai-bi",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "AI Call Center Software",
              url: "https://suffixit.com/ai/ai-call-center",
            },
            {
              "@type": "ListItem",
              position: 4,
              name: "AI Agents & Workflow Automation",
              url: "https://suffixit.com/ai/ai-agents",
            },
            {
              "@type": "ListItem",
              position: 5,
              name: "AI & IoT Consultancy",
              url: "https://suffixit.com/ai/ai-iot-consultancy",
            },
          ],
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://suffixit.com" },
          { "@type": "ListItem", position: 2, name: "AI Solutions", item: "https://suffixit.com/ai" },
        ],
      },
    ],
  };

  return (
    <ServiceShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aiHubJsonLd) }}
      />
      <AiExplorer />
      <ServiceCTA
        title="Ready to bring practical, private AI into your enterprise workflows?"
        text="Speak with Suffix IT's AI architects to scope multilingual RAG chatbots, governed BI forecasting, 100%-QA voice AI, or guardrailed ERP workflow agents."
      />
    </ServiceShell>
  );
}
