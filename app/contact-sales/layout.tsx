import type { Metadata } from "next";
import { site, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Enterprise Sales & Request a Proposal | Suffix IT Limited",
  description:
    "Connect with Suffix IT Limited's enterprise solutions and architecture leadership to scope your custom software, ERP, cloud, AI, or industrial IoT project.",
  alternates: { canonical: "/contact-sales" },
  openGraph: {
    title: "Contact Enterprise Sales & Request a Proposal | Suffix IT Limited",
    description:
      "Connect with Suffix IT Limited's enterprise solutions leadership to request a tailored technical proposal.",
    url: "/contact-sales",
    type: "website",
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Enterprise Sales & Request a Proposal | Suffix IT Limited",
    description:
      "Connect with Suffix IT Limited's enterprise solutions leadership to request a tailored technical proposal.",
  },
};

export default function ContactSalesLayout({ children }: { children: React.ReactNode }) {
  const salesJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${siteUrl}/contact-sales#webpage`,
        url: `${siteUrl}/contact-sales`,
        name: "Contact Enterprise Sales & Request a Proposal | Suffix IT Limited",
        description:
          "Connect with Suffix IT Limited's enterprise solutions and architecture leadership to request a tailored commercial and technical proposal.",
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Contact Sales", item: `${siteUrl}/contact-sales` },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(salesJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {children}
    </>
  );
}
