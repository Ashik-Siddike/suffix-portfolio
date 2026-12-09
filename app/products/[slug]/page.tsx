import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, productDetails } from "@/lib/products";
import { getProductContent } from "@/lib/product-content";
import { getProductProfile } from "@/lib/content/product-profiles";
import { site, siteUrl } from "@/lib/site";
import ServiceShell from "@/components/services/ServiceShell";
import { getProductMedia } from "@/components/products/productDataMap";

import ProductDetailEditorialV2 from "@/components/products/detail-v2/ProductDetailEditorialV2";

/* PREVIOUS NAGORIK V1 IMPORTS — KEPT INTACT FOR INSTANT ROLLBACK
import ProductDetailHeroNagorik from "@/components/products/detail/ProductDetailHeroNagorik";
import ProductDetailAboutNagorik from "@/components/products/detail/ProductDetailAboutNagorik";
import ProductDetailPillarsNagorik from "@/components/products/detail/ProductDetailPillarsNagorik";
import ProductDetailEcosystemNagorik from "@/components/products/detail/ProductDetailEcosystemNagorik";
import ProductDetailWhyChooseNagorik from "@/components/products/detail/ProductDetailWhyChooseNagorik";
import ProductDetailModulesNagorik from "@/components/products/detail/ProductDetailModulesNagorik";
import ProductDetailStepsNagorik from "@/components/products/detail/ProductDetailStepsNagorik";
// import ProductDetailVideoTeaserNagorik from "@/components/products/detail/ProductDetailVideoTeaserNagorik";
import ProductDetailPortfolioNagorik from "@/components/products/detail/ProductDetailPortfolioNagorik";
import ProductDetailLeadFormNagorik from "@/components/products/detail/ProductDetailLeadFormNagorik";
import ProductDetailTeamNagorik from "@/components/products/detail/ProductDetailTeamNagorik";
import ProductDetailFAQNagorik from "@/components/products/detail/ProductDetailFAQNagorik";
import ProductDetailFinalCTANagorik from "@/components/products/detail/ProductDetailFinalCTANagorik";
*/

export const dynamicParams = false;

export function generateStaticParams() {
  return productDetails.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};

  const profile = getProductProfile(product);
  const title = profile.seo?.title ?? `${product.name} | Suffix IT Software Suite`;
  const description = profile.seo?.description ?? product.summary;

  return {
    title,
    description,
    keywords: profile.seo?.keywords,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title,
      description,
      url: `/products/${product.slug}`,
      type: "website",
      siteName: site.name,
      images: [{ url: product.image, alt: product.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [product.image],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const detail = getProductContent(product);
  const profile = getProductProfile(product);
  const mediaConfig = getProductMedia(slug);

  const questions = profile.faqs;
  const canonicalUrl = `${siteUrl}/products/${product.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${canonicalUrl}#software`,
        name: product.name,
        url: canonicalUrl,
        image: `${siteUrl}${product.image}`,
        applicationCategory: profile.seo?.applicationCategory ?? "BusinessApplication",
        operatingSystem: profile.seo?.operatingSystem ?? "Web, Cloud SaaS, On-Premise",
        softwareVersion: product.version ?? "Enterprise",
        description: profile.aboutText ?? profile.seo?.description ?? product.summary,
        featureList: [
          ...product.features,
          ...detail.modules.map((m) => m.title),
        ],
        provider: {
          "@type": "Organization",
          name: site.name,
          url: siteUrl,
          logo: `${siteUrl}${site.logo}`,
          address: {
            "@type": "PostalAddress",
            streetAddress: site.address,
            addressLocality: "Dhaka",
            addressCountry: "BD",
          },
          telephone: site.phone,
          email: site.email,
        },
        areaServed: ["BD", "Global"],
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Products", item: `${siteUrl}/products` },
          { "@type": "ListItem", position: 3, name: product.name, item: canonicalUrl },
        ],
      },
      ...(questions.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${canonicalUrl}#faq`,
              mainEntity: questions.map((faq) => ({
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

      {/* NEW LEAN 5-IMAGE EDITORIAL V2 LAYOUT (7 Compact Sections, 5 Curated Visuals) */}
      <ProductDetailEditorialV2
        product={product}
        lead={detail.lead}
        audience={detail.audience}
        modules={detail.modules}
        profile={profile}
        mediaConfig={mediaConfig}
        questions={questions}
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
        modules={detail.modules}
        visualOverrides={profile.moduleVisualOverrides}
      />

      <ProductDetailStepsNagorik product={product} customSteps={profile.steps} />

      {profile.showPortfolio !== false && (
        <ProductDetailPortfolioNagorik product={product} />
      )}

      <ProductDetailLeadFormNagorik productName={product.name} />

      <ProductDetailTeamNagorik productName={product.name} techTags={profile.teamTags} />

      <ProductDetailFAQNagorik product={product} questions={questions} />

      <ProductDetailFinalCTANagorik product={product} />
      */}
    </ServiceShell>
  );
}
