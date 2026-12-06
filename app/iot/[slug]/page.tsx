import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceShell from "@/components/services/ServiceShell";
import { getIotSolution, iotSolutionsCatalog } from "@/lib/content/ai-iot-catalog";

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

  return {
    title: `${entry.product.name} | Suffix IT Industrial IoT`,
    description: entry.product.summary,
    alternates: { canonical: `/iot/${entry.product.slug}` },
    openGraph: {
      title: `${entry.product.name} | Suffix IT`,
      description: entry.product.summary,
      url: `/iot/${entry.product.slug}`,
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

  return (
    <ServiceShell>
      <ProductDetailHeroNagorik product={product} mediaConfig={mediaConfig} />
      <ProductDetailAboutNagorik product={product} />
      <ProductDetailPillarsNagorik product={product} mediaConfig={mediaConfig} />
      <ProductDetailEcosystemNagorik product={product} ecosystem={profile.ecosystem} />
      <ProductDetailWhyChooseNagorik product={product} whyChoose={profile.whyChoose} />
      <ProductDetailModulesNagorik product={product} modules={modules} />
      <ProductDetailStepsNagorik product={product} customSteps={profile.steps} />
      <ProductDetailLeadFormNagorik productName={product.name} />
      <ProductDetailTeamNagorik productName={product.name} />
      <ProductDetailFAQNagorik product={product} questions={profile.faqs} />
      <ProductDetailFinalCTANagorik product={product} />
    </ServiceShell>
  );
}
