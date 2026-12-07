import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, productDetails } from "@/lib/products";
import { getProductContent } from "@/lib/product-content";
import { getProductProfile } from "@/lib/content/product-profiles";
import { site, siteUrl } from "@/lib/site";
import ServiceShell from "@/components/services/ServiceShell";
import { getProductMedia } from "@/components/products/productDataMap";

// Nagorik-style Product Detail Components matching reference layout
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

      {/* 1. HERO SECTION: Green pill tag, bold title, dual buttons (dark + gold), editorial photo with floating badges */}
      <ProductDetailHeroNagorik product={product} mediaConfig={mediaConfig} />

      {/* 2. ABOUT SECTION: Product-specific GEO answer-first summary & visual stage */}
      <ProductDetailAboutNagorik
        product={product}
        aboutText={profile.aboutText}
        previewSummary={profile.previewSummary}
        stageImage={mediaConfig.heroImage}
      />

      {/* 3. SMARTER DECISIONS / 3 PILLARS: Checklist items & UI device render */}
      <ProductDetailPillarsNagorik
        product={product}
        mediaConfig={mediaConfig}
        customPillars={profile.pillars}
        pillarsSubtitle={profile.pillarsSubtitle}
      />

      {/* 4. ECOSYSTEM PERSPECTIVE SWITCHER: Tailored dual-role tabs + workflow items + photo */}
      <ProductDetailEcosystemNagorik product={product} ecosystem={profile.ecosystem} />

      {/* 5. HIGH-CONTRAST LIGHT/GLASS SECTION: "Why Choose Suffix [Product]" with 6 colorful glowing cards */}
      <ProductDetailWhyChooseNagorik product={product} whyChoose={profile.whyChoose} />

      {/* 6. CAPABILITIES & MODULES: Left 4-photo collage and right vertical accordion with active yellow star badge */}
      <ProductDetailModulesNagorik
        product={product}
        modules={detail.modules}
        visualOverrides={profile.moduleVisualOverrides}
      />

      {/* 7. 4 STEPS TO DEPLOY: 01-04 numbered steps tailored per product */}
      <ProductDetailStepsNagorik product={product} customSteps={profile.steps} />

      {/* 8. WIDESCREEN VIDEO WALKTHROUGH TEASER (commented out per request)
      {profile.showVideoTeaser !== false && (
        <ProductDetailVideoTeaserNagorik product={product} />
      )}
      */}

      {/* 9. PORTFOLIO / CASE STUDIES (shown only when relevant) */}
      {profile.showPortfolio !== false && (
        <ProductDetailPortfolioNagorik product={product} />
      )}

      {/* 10. DARK LEAD CONSULTATION CARD: Golden/amber radial glow, advisor profile on left, clean white form card on right */}
      <ProductDetailLeadFormNagorik productName={product.name} />

      {/* 11. DARK TEAM GOVERNANCE: 2 large structured cards for engineering and delivery excellence */}
      <ProductDetailTeamNagorik productName={product.name} techTags={profile.teamTags} />

      {/* 12. FREQUENTLY ASKED QUESTIONS: Tailored per product */}
      <ProductDetailFAQNagorik product={product} questions={questions} />

      {/* 13. FINAL CTA BANNER: Clean light card with team photo collage, checklist points, and dual action buttons */}
      <ProductDetailFinalCTANagorik product={product} />
    </ServiceShell>
  );
}
