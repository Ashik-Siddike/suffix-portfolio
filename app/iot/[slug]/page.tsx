import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceShell from "@/components/services/ServiceShell";
import { getIotSolution, iotSolutionsCatalog } from "@/lib/content/ai-iot-catalog";

import ProductDetailEditorialV2 from "@/components/products/detail-v2/ProductDetailEditorialV2";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(iotSolutionsCatalog).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getIotSolution(slug);
  if (!entry) return {};

  const title = entry.profile.seo?.title ?? `${entry.product.name} | Suffix IT Industrial IoT`;
  const description = entry.profile.seo?.description ?? entry.product.summary;

  return {
    title,
    description,
    keywords: entry.profile.seo?.keywords,
    alternates: { canonical: `/iot/${entry.product.slug}` },
    openGraph: {
      title,
      description,
      url: `/iot/${entry.product.slug}`,
      type: "website",
      images: [{ url: entry.product.image, alt: entry.product.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function IotSolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getIotSolution(slug);
  if (!entry) notFound();

  const { product, modules, profile, mediaConfig } = entry;
  const canonicalUrl = `https://suffixit.com/iot/${product.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${canonicalUrl}#software`,
        name: product.name,
        applicationCategory: profile.seo?.applicationCategory ?? "BusinessApplication",
        operatingSystem: profile.seo?.operatingSystem ?? "Web, Android, iOS, Cloud & Private On-Premise",
        description: profile.seo?.description ?? product.summary,
        url: canonicalUrl,
        featureList: modules.map((m) => m.title),
        provider: {
          "@type": "Organization",
          "@id": "https://suffixit.com/#organization",
          name: "Suffix IT Limited",
          url: "https://suffixit.com",
          foundingDate: "2017",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://suffixit.com" },
          { "@type": "ListItem", position: 2, name: "IoT Solutions", item: "https://suffixit.com/iot" },
          { "@type": "ListItem", position: 3, name: product.name, item: canonicalUrl },
        ],
      },
      ...(profile.faqs && profile.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: profile.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.q,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.a,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <ServiceShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductDetailEditorialV2
        product={product}
        lead={profile.aboutText ?? product.summary}
        audience={["Industrial Zones & EPZs", "Security & Gate Operations", "Commercial & Smart Cities"]}
        modules={modules}
        profile={profile}
        mediaConfig={mediaConfig}
        questions={profile.faqs}
      />
    </ServiceShell>
  );
}
