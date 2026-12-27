import { faqs } from "@/lib/content";
import { site, siteUrl } from "@/lib/site";

/** Global Organization, WebSite, and FAQPage structured data for search and AI answer engines. */
export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: site.name,
        alternateName: site.shortName,
        url: `${siteUrl}/`,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}${site.logo}`,
          width: site.logoSize.width,
          height: site.logoSize.height,
        },
        foundingDate: "2017",
        email: site.email,
        telephone: site.phone,
        description: site.description,
        sameAs: [
          "https://www.linkedin.com/company/suffix-it-limited/mycompany/",
          "https://www.facebook.com/suffixworld/",
        ],
        knowsAbout: [
          "Enterprise Resource Planning (ERP)",
          "Human Capital Management & Payroll Software",
          "Field Force Automation",
          "Telecom Interconnect Billing",
          "Enterprise Conversational AI & Business Intelligence",
          "Industrial IoT & Energy Monitoring",
          "Custom Software & Mobile Application Engineering",
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Cha-70, 70/A, Rupayan Millennium Square (9A), Progoti Sharoni, North Badda, Gulshan",
          addressLocality: "Dhaka",
          postalCode: "1212",
          addressCountry: "BD",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: site.name,
        inLanguage: "en",
        publisher: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
