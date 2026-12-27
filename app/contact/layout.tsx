import type { Metadata } from "next";
import { site, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a Product Demo & Technical Consultation | Suffix IT Limited",
  description:
    "Schedule a live software walkthrough or engineering consultation with Suffix IT Limited across ERP, HCM, field force, AI, telecom billing, and custom solutions.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Book a Product Demo & Technical Consultation | Suffix IT Limited",
    description:
      "Schedule a live software walkthrough or engineering consultation with Suffix IT Limited.",
    url: "/contact",
    type: "website",
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: "Book a Product Demo & Technical Consultation | Suffix IT Limited",
    description:
      "Schedule a live software walkthrough or engineering consultation with Suffix IT Limited.",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  const contactJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${siteUrl}/contact#webpage`,
        url: `${siteUrl}/contact`,
        name: "Book a Product Demo & Technical Consultation | Suffix IT Limited",
        description:
          "Schedule a live software walkthrough or engineering consultation with Suffix IT Limited.",
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Book a Demo", item: `${siteUrl}/contact` },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {children}
    </>
  );
}
