import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Poppins } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { site, siteUrl } from "@/lib/site";
import RouteScrollReset from "@/components/animations/RouteScrollReset";
import PageEffects from "@/components/animations/PageEffects";
import DevToolsGuard from "@/components/common/DevToolsGuard";

// Poppins from Google Fonts + self-hosted Instrument Serif italic.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});
const serif = localFont({
  src: "./fonts/instrument-serif-latin-400-italic.woff2",
  weight: "400",
  style: "italic",
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: site.title,
    template: "%s",
  },
  description: site.description,
  applicationName: site.shortName,
  keywords: [
    "Suffix IT Limited",
    "enterprise software development",
    "ERP software",
    "HCM and payroll software",
    "field force management software",
    "telecom interconnect billing",
    "enterprise AI solutions",
    "industrial IoT monitoring",
    "custom software engineering",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/android-chrome-192x192.png",
    shortcut: "/android-chrome-192x192.png",
    apple: "/android-chrome-192x192.png",
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [
      {
        url: "/assets/services/services-hero-cinematic.jpg",
        width: 1200,
        height: 630,
        alt: `${site.name} — Enterprise Software, AI & IoT Solutions`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/assets/services/services-hero-cinematic.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${serif.variable}`}>
      <body suppressHydrationWarning>
        <RouteScrollReset />
        <PageEffects />
        <DevToolsGuard />
        {children}
        <Link className="btn p fab" href="/contact">
          Book A Demo
        </Link>
      </body>
    </html>
  );
}
