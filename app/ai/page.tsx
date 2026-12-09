import type { Metadata } from "next";
import ServiceShell, { ServiceCTA } from "@/components/services/ServiceShell";
import AiExplorer from "@/components/ai/AiExplorer";

export const metadata: Metadata = {
  title: "Enterprise AI Solutions in Bangladesh | Bangla RAG Chatbot, AI BI, Voice AI & Agents | Suffix IT",
  description:
    "Explore Suffix IT's Enterprise AI Suite in Bangladesh: Bangla/English RAG AI Chatbot, AI-Powered Business Intelligence, AI Call Center Software (100% QA), Autonomous Workflow Agents, and AI & IoT Consultancy.",
  keywords: [
    "enterprise AI solutions Bangladesh",
    "AI software development company Dhaka",
    "Bangla AI chatbot and voice bot",
    "AI business intelligence software Bangladesh",
    "AI call center 100% QA software",
    "AI agents and workflow automation Dhaka",
    "AI and IoT consultancy Bangladesh",
  ],
  alternates: { canonical: "/ai" },
  openGraph: {
    title: "Enterprise AI Products & Solutions | Suffix IT Limited",
    description:
      "Deploy private, citation-grounded Bangla & English AI chatbots, governed NL2SQL BI, 100%-QA voice AI contact centers, and guardrailed ERP workflow agents.",
    url: "/ai",
    type: "website",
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
          "Enterprise AI products, conversational RAG assistants, governed NL2SQL BI, voice AI contact center automation, IDP workflow agents, and AIoT consultancy by Suffix IT Limited for global enterprises.",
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
        text="Speak with Suffix IT's AI architects to scope Bangla/English RAG chatbots, governed BI forecasting, 100%-QA voice AI, or guardrailed ERP workflow agents."
      />
    </ServiceShell>
  );
}
