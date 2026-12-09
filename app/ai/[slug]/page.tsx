import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceShell from "@/components/services/ServiceShell";
import { aiSolutionsCatalog, getAiSolution } from "@/lib/content/ai-iot-catalog";

import ProductDetailEditorialV2 from "@/components/products/detail-v2/ProductDetailEditorialV2";

/* PREVIOUS NAGORIK V1 IMPORTS — KEPT INTACT FOR INSTANT ROLLBACK
import ProductDetailHeroNagorik from "@/components/products/detail/ProductDetailHeroNagorik";
import ProductDetailAboutNagorik from "@/components/products/detail/ProductDetailAboutNagorik";
import ProductDetailPillarsNagorik from "@/components/products/detail/ProductDetailPillarsNagorik";
import ProductDetailEcosystemNagorik from "@/components/products/detail/ProductDetailEcosystemNagorik";
import ProductDetailWhyChooseNagorik from "@/components/products/detail/ProductDetailWhyChooseNagorik";
import ProductDetailModulesNagorik from "@/components/products/detail/ProductDetailModulesNagorik";
import ProductDetailStepsNagorik from "@/components/products/detail/ProductDetailStepsNagorik";
import ProductDetailLeadFormNagorik from "@/components/products/detail/ProductDetailLeadFormNagorik";
import ProductDetailTeamNagorik from "@/components/products/detail/ProductDetailTeamNagorik";
import ProductDetailFAQNagorik from "@/components/products/detail/ProductDetailFAQNagorik";
import ProductDetailFinalCTANagorik from "@/components/products/detail/ProductDetailFinalCTANagorik";
*/

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(aiSolutionsCatalog).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getAiSolution(slug);
  if (!entry) return {};

  const title = entry.profile.seo?.title ?? `${entry.product.name} | Suffix IT Enterprise AI`;
  const description = entry.profile.seo?.description ?? entry.product.summary;

  return {
    title,
    description,
    keywords: entry.profile.seo?.keywords,
    alternates: { canonical: `/ai/${entry.product.slug}` },
    openGraph: {
      title,
      description,
      url: `/ai/${entry.product.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function AiSolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getAiSolution(slug);
  if (!entry) notFound();

  const { product, modules, profile, mediaConfig } = entry;
  const canonicalUrl = `https://suffixit.com/ai/${product.slug}`;
  const isConsultancy = product.slug === "ai-iot-consultancy";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      isConsultancy
        ? {
            "@type": "Service",
            "@id": `${canonicalUrl}#service`,
            name: product.name,
            serviceType: "AI & IoT Consultancy",
            description: profile.seo?.description ?? product.summary,
            url: canonicalUrl,
            provider: {
              "@type": "Organization",
              "@id": "https://suffixit.com/#organization",
              name: "Suffix IT Limited",
              url: "https://suffixit.com",
            },
          }
        : {
            "@type": "SoftwareApplication",
            "@id": `${canonicalUrl}#software`,
            name: product.name,
            applicationCategory: profile.seo?.applicationCategory ?? "BusinessApplication",
            operatingSystem: profile.seo?.operatingSystem ?? "Web, Cloud SaaS & Private On-Premise",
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
          { "@type": "ListItem", position: 2, name: "AI Solutions", item: "https://suffixit.com/ai" },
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
      {/* NEW LEAN 5-IMAGE EDITORIAL V2 LAYOUT (Matches Product Detail V2) */}
      <ProductDetailEditorialV2
        product={product}
        lead={profile.aboutText ?? product.summary}
        audience={["Enterprise Operations", "IT & Engineering Teams", "Executive Leadership"]}
        modules={modules}
        profile={profile}
        mediaConfig={mediaConfig}
        questions={profile.faqs}
      />

      {/* PREVIOUS NAGORIK V1 LAYOUT — KEPT COMMENTED OUT FOR INSTANT ROLLBACK
      <ProductDetailHeroNagorik product={product} mediaConfig={mediaConfig} />
      <ProductDetailAboutNagorik
        product={product}
        aboutText={profile.aboutText}
        previewSummary={profile.previewSummary}
        stageImage={mediaConfig.heroImage}
      />
      <ProductDetailPillarsNagorik
        product={product}
        mediaConfig={mediaConfig}
        customPillars={profile.pillars}
        pillarsSubtitle={profile.pillarsSubtitle}
      />
      <ProductDetailEcosystemNagorik product={product} ecosystem={profile.ecosystem} />
      <ProductDetailWhyChooseNagorik product={product} whyChoose={profile.whyChoose} />
      <ProductDetailModulesNagorik
        product={product}
        modules={modules}
        visualOverrides={profile.moduleVisualOverrides}
      />
      <ProductDetailStepsNagorik product={product} customSteps={profile.steps} />
      <ProductDetailLeadFormNagorik productName={product.name} />
      <ProductDetailTeamNagorik productName={product.name} techTags={profile.teamTags} />
      <ProductDetailFAQNagorik product={product} questions={profile.faqs} />
      <ProductDetailFinalCTANagorik product={product} />
      */}
    </ServiceShell>
  );
}
