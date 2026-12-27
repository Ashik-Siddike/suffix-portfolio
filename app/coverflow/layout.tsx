import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Product Showcase Preview | Suffix IT",
  robots: { index: false, follow: false },
};

export default function CoverFlowLayout({ children }: { children: React.ReactNode }) {
  return children;
}
