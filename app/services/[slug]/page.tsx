import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getService, serviceDetails } from "@/lib/services";
import { getServiceProfile } from "@/lib/content/service-profiles";
import ServiceShell from "@/components/services/ServiceShell";
import { getServiceMedia } from "@/components/services/serviceDataMap";

// Nagorik-style Service Detail Components matching reference layout
import ServiceDetailHeroNagorik from "@/components/services/detail/ServiceDetailHeroNagorik";
import EnergyMonitoringHero from "@/components/services/detail/EnergyMonitoringHero";
import IotSculptedHero from "@/components/iot/IotSculptedHero";
import IotShowcaseSection from "@/components/iot/IotShowcaseSection";
import ServiceDetailAboutNagorik from "@/components/services/detail/ServiceDetailAboutNagorik";
import ServiceCapabilitiesWorkbench from "@/components/services/detail/ServiceCapabilitiesWorkbench";
// import ServiceDetailTalentMatrixNagorik from "@/components/services/detail/ServiceDetailTalentMatrixNagorik";
import ServiceDetailWhyChooseNagorik from "@/components/services/detail/ServiceDetailWhyChooseNagorik";
import ServiceDetailTestimonialsNagorik from "@/components/services/detail/ServiceDetailTestimonialsNagorik";
// import Tech from "@/components/sections/Tech";
// import ServiceDetailEngagementNagorik from "@/components/services/detail/ServiceDetailEngagementNagorik";
import ServiceDetailFAQNagorik from "@/components/services/detail/ServiceDetailFAQNagorik";
import ServiceDetailLeadFormNagorik from "@/components/services/detail/ServiceDetailLeadFormNagorik";
import ServiceDetailRelatedNagorik from "@/components/services/detail/ServiceDetailRelatedNagorik";

const TECH_STACK_SLUGS = new Set([
  "custom-software",
  "web-ecommerce",
  "mobile-apps",
  "cloud-hosting",
  "erp-consulting",
  "dedicated-teams",
  "system-integration",
  "learning-management",
  "hospital-management",
  "iot-solutions",
]);

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceDetails.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  const profile = getServiceProfile(service);
  const title = profile.seo?.title ?? `${service.name} | Suffix IT Limited`;
  const description = profile.seo?.description ?? service.summary;

  return {
    title,
    description,
    keywords: profile.seo?.keywords,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title,
      description,
      url: `/services/${service.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const mediaConfig = getServiceMedia(slug);
  const profile = getServiceProfile(service);
  const related = serviceDetails.filter((item) => item.slug !== slug).slice(0, 3);

  const canonicalUrl = `https://suffixit.com/services/${service.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${canonicalUrl}#service`,
        name: service.name,
        serviceType: profile.seo?.serviceType ?? service.name,
        description: profile.seo?.description ?? service.summary,
        url: canonicalUrl,
        areaServed: (profile.seo?.areaServed ?? ["Bangladesh", "Global"]).map((area) => ({
          "@type": area === "Bangladesh" ? "Country" : "Place",
          name: area,
        })),
        provider: {
          "@type": "Organization",
          "@id": "https://suffixit.com/#organization",
          name: "Suffix IT Limited",
          url: "https://suffixit.com",
          foundingDate: "2017",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Cha-70, 70/A, Rupayan Millennium Square (9A), Progoti Sharoni, North Badda, Gulshan",
            addressLocality: "Dhaka",
            postalCode: "1212",
            addressCountry: "BD",
          },
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${service.name} Capabilities`,
          itemListElement: service.capabilities.map((cap) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: cap.title,
              description: cap.text,
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://suffixit.com" },
          { "@type": "ListItem", position: 2, name: "Services", item: "https://suffixit.com/services" },
          { "@type": "ListItem", position: 3, name: service.name, item: canonicalUrl },
        ],
      },
      ...(service.questions && service.questions.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: service.questions.map((faq) => ({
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

      {/* 1. HERO SECTION: Bespoke sculpted hero for IoT pages; standard hero for other services */}
      {service.slug === "industrial-energy-monitoring" ? (
        <EnergyMonitoringHero service={service} />
      ) : service.slug === "iot-solutions" ? (
        <IotSculptedHero slug={service.slug} />
      ) : (
        <ServiceDetailHeroNagorik service={service} mediaConfig={mediaConfig} />
      )}

      {/* 2. ABOUT SECTION: Watermark icon + photo + soft yellow accent value card */}
      <ServiceDetailAboutNagorik
        service={service}
        mediaConfig={mediaConfig}
        aboutCard={profile.aboutCard}
      />

      {/* 2B. CAPABILITIES & DELIVERABLES WORKBENCH (Sticky Preview + Hover Expand) */}
      <ServiceCapabilitiesWorkbench service={service} mediaConfig={mediaConfig} />

      {/* 2C. IOT VIDEOS, FOCUS AREAS & PRODUCTS (Brochure + Official Demos) */}
      {service.slug === "iot-solutions" && <IotShowcaseSection />}

      {/* 3. TALENT & CAPABILITY MATRIX: Commented out as requested */}
      {/* <ServiceDetailTalentMatrixNagorik
        service={service}
        customRoles={profile.talentRoles}
      /> */}

      {/* 4. WHY CHOOSE SUFFIX IT: 6 glowing cards in Suffix IT theme palette */}
      <ServiceDetailWhyChooseNagorik
        service={service}
        whyChoose={profile.whyChoose}
        capabilityImages={mediaConfig.capabilityImages}
      />

      {/* 5. TECH WE USE: Commented out on individual service pages — shown on /services only */}
      {/* {TECH_STACK_SLUGS.has(service.slug) && <Tech />} */}

      {/* 6. TESTIMONIALS & STATS BENTO */}
      <ServiceDetailTestimonialsNagorik
        service={service}
        testimonial={profile.testimonial}
        metrics={mediaConfig.metrics}
      />

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <ServiceDetailFAQNagorik
        service={service}
        faqSubtitle={profile.faqSubtitle}
      />

      {/* 8. STRATEGIC CONSULTATION LEAD FORM */}
      <ServiceDetailLeadFormNagorik serviceName={service.name} />

      {/* 9. EXPERTISE THAT CONNECTS: Related service practices */}
      <ServiceDetailRelatedNagorik services={related} />
    </ServiceShell>
  );
}
