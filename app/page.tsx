import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/animations/ScrollProgress";
import JsonLd from "@/components/layout/JsonLd";
import { site } from "@/lib/site";
import Hero, { VideoHero, SpatialHero, EditorialHero } from "@/components/sections/Hero";

export const metadata: Metadata = {
  title: site.title,
  description:
    "Suffix IT Limited builds enterprise ERP, HCM & payroll, field force automation, telecom billing, AI assistants, industrial IoT, and custom software for growing organizations.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.title,
    description:
      "Suffix IT Limited builds enterprise ERP, HCM & payroll, field force automation, telecom billing, AI assistants, industrial IoT, and custom software for growing organizations.",
    images: [
      {
        url: "/assets/services/services-hero-cinematic.jpg",
        width: 1200,
        height: 630,
        alt: `${site.name} — Global Enterprise Software, AI & IoT Solutions`,
      },
    ],
  },
};
import Stats from "@/components/sections/Stats";
import Clients from "@/components/sections/Clients";
import Partnerships from "@/components/sections/Partnerships";
import Products from "@/components/sections/Products";
import Services from "@/components/sections/Services";
import AiSolutions from "@/components/sections/AiSolutions";
import FieldForce from "@/components/sections/FieldForce";

// Code-split heavy below-the-fold interactive sections (keeps SSR HTML & visual design identical)
const IndustriesShowcase = dynamic(() => import("@/components/sections/IndustriesShowcase"));
const Process = dynamic(() => import("@/components/sections/Process"));
const Models = dynamic(() => import("@/components/sections/Models"));
const TechGravityShowcase = dynamic(() => import("@/components/sections/TechGravityShowcase"));
const StaggerTestimonialsSection = dynamic(() =>
  import("@/components/ui/stagger-testimonials").then((m) => m.StaggerTestimonialsSection)
);

export default function HomePage() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <ScrollProgress />
      <Header />
      <main id="main">

        <SpatialHero />
        {/* <Hero /> */}
        {/* <VideoHero /> */}
        {/* <EditorialHero /> */}
        <Stats />

        {/* 2. Client Logos Section */}
        <Clients />

        {/* 2.5 Technology Partnerships Section */}
        <Partnerships />

        {/* 3. Products Section ("Our Products") */}
        <Products />

        {/* Services use the original glass card design. */}
        <Services />

        {/* 4.5 Dedicated AI Solutions Section (Before Core Products) */}
        <AiSolutions />

        {/* 5. Field Force Section */}
        <FieldForce />

        {/* The six industries from the website brief - previous expanding cards commented out */}
        {/* <Industries /> */}
        <IndustriesShowcase />

        {/* 6. How We Work Section */}
        <Process />

        {/* 7. Ways to work with us (Four models, one trusted partner) */}
        <Models />

        {/* 9. Technology We Use (Comment/Uncomment to switch between Tech & TechGravityShowcase) */}
        {/* <Tech /> */}
        <TechGravityShowcase />

        {/* <Why /> - Commented out as requested */}

        {/* Previous 3D Customer Testimonials Section - Commented out as requested */}
        {/* <Testimonials3DSection /> */}

        {/* 10. Stagger Testimonials Interactive Carousel Section */}
        <StaggerTestimonialsSection />

        {/* 11. Contact Section moved to /contact page per meeting notes */}
        {/* <Contact /> */}
      </main>
      <Footer />
      <JsonLd />
    </>
  );
}
