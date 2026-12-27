import type { Metadata } from "next";
import ServiceShell, { ServiceCTA } from "@/components/services/ServiceShell";
import ProductExplorer from "@/components/products/ProductExplorer";
import { productDetails } from "@/lib/products";
import { site, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Enterprise Software Products — ERP, HCM, POS, Telecom & IoT | Suffix IT",
  description:
    "Explore Suffix IT Limited's ready-to-deploy enterprise software platforms: Rupantar ERP, HCM & Payroll, Field Force (FFMS), Smart POS, Telecom Billing, and Industrial IoT.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Enterprise Software Products — ERP, HCM, POS, Telecom & IoT | Suffix IT",
    description:
      "Ready-to-deploy enterprise platforms built by Suffix IT Limited across ERP, HR & payroll, retail POS, field sales, telecom billing, and industrial IoT.",
    url: "/products",
    type: "website",
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: "Enterprise Software Products — ERP, HCM, POS, Telecom & IoT | Suffix IT",
    description:
      "Ready-to-deploy enterprise platforms built by Suffix IT Limited across ERP, HR & payroll, retail POS, field sales, telecom billing, and industrial IoT.",
  },
};

export default function ProductsPage() {
  const productsHubJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${siteUrl}/products#webpage`,
        url: `${siteUrl}/products`,
        name: "Suffix IT Enterprise Software Products",
        description:
          "Ready-to-deploy enterprise software platforms covering ERP, HCM & payroll, field force automation, retail POS, telecom interconnect billing, and industrial IoT.",
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: productDetails.map((p, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: p.name,
            url: `${siteUrl}/products/${p.slug}`,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Products", item: `${siteUrl}/products` },
        ],
      },
    ],
  };

  return (
    <ServiceShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productsHubJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <ProductExplorer />

      <ServiceCTA title="Ready to elevate your business operations with Suffix IT software?" />
    </ServiceShell>
  );
}
