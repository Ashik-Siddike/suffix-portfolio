import { homeProducts } from "./home-products";
import { productDetails } from "./products";
import { serviceDetails } from "./services";
import { navigation } from "./navigation";

export const inquiryCategories = [
  { id: "enterprise", label: "Enterprise Software", group: "Products & Solutions" },
  { id: "telecom", label: "Telecom & Communication", group: "Products & Solutions" },
  { id: "sales", label: "Sales & Distribution", group: "Products & Solutions" },
  { id: "iot", label: "IoT Operations / Solutions", group: "Products & Solutions" },
  { id: "digital", label: "Customised Solution", group: "Products & Solutions" },
  { id: "ai", label: "AI-related Products", group: "Products & Solutions" },
  { id: "others", label: "Others", group: "Products & Solutions" },
  { id: "service-software", label: "Software, Apps & Digital Services", group: "Services" },
  { id: "service-infrastructure", label: "Cloud, Infrastructure & IoT Services", group: "Services" },
  { id: "service-consulting", label: "ERP Consulting & Dedicated Teams", group: "Services" },
] as const;

export type InquiryCategory = (typeof inquiryCategories)[number]["id"];
export type InquirySolution = { id: string; label: string; category: InquiryCategory; aliases: string[] };

const products: InquirySolution[] = homeProducts.map(product => ({
  id: product.id,
  label: product.title,
  category: product.category,
  aliases: [product.actionHref.split("/").pop() ?? "", new URL(product.actionHref, "https://suffixit.com").searchParams.get("solution") ?? ""],
}));

// Include detail-page products that are not featured on the home page.
for (const product of productDetails) {
  if (products.some(item => item.aliases.includes(product.slug))) continue;
  const category: InquiryCategory = product.slug === "rupantor-inventory" || product.category === "ERP & people"
    ? "enterprise" : product.category === "Communication" ? "telecom" : product.kind === "iot" ? "iot" : "sales";
  products.push({ id: product.slug, label: product.name, category, aliases: [product.slug] });
}

// The AI menu also contains solutions which are not featured in the home cards.
for (const item of navigation.find(item => item.id === "ai")?.children ?? []) {
  const parsed = new URL(item.href, "https://suffixit.com");
  const id = parsed.searchParams.get("solution") ?? parsed.pathname.split("/").pop();
  if (!id) continue;
  const existing = products.find(product => product.id === id || product.aliases.includes(id));
  if (existing) {
    if (existing.label !== item.label && !existing.label.includes(item.label)) {
      existing.aliases.push(existing.label);
      existing.label = `${item.label} (${existing.label})`;
    }
    continue;
  }
  products.push({ id, label: item.label, category: "ai", aliases: [id] });
}

const services: InquirySolution[] = serviceDetails.map(service => ({
  id: `service:${service.slug}`,
  label: service.name,
  category: (service.kind === "erp" || ["dedicated-teams", "system-integration"].includes(service.slug)) ? "service-consulting"
    : ["cloud", "backup", "iot"].includes(service.kind) ? "service-infrastructure" : "service-software",
  aliases: [`service:${service.slug}`],
}));

const otherSolutions: InquirySolution[] = [
  {
    id: "other-requirement",
    label: "Other / Custom Requirement",
    category: "others",
    aliases: ["others", "other", "custom", "general"],
  },
];

export const inquirySolutions: InquirySolution[] = [...products, ...services, ...otherSolutions];

export function findInquirySolution(value?: string | null) {
  return value ? inquirySolutions.find(item => item.id === value || item.aliases.includes(value) || item.label === value) : undefined;
}
