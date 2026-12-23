export type NavigationChild = { label: string; href: string; icon: string; description: string; group?: string; external?: boolean };
export type NavigationItem = {
  id: string; label: string; href: string; sectionHash?: string;
  children?: NavigationChild[]; description?: string;
};

/** One menu source for desktop and mobile. */
export const navigation: NavigationItem[] = [
  { id: "home", label: "Home", href: "/" },
  {
    id: "company",
    label: "Company",
    href: "/about",
    description: "Learn about Suffix IT Limited, our leadership, and our engineering sister concern.",
    children: [
      { label: "About Us", href: "/about", icon: "users", description: "Our story, mission, leadership & certifications" },
      { label: "Our Sister Concern", href: "https://suffixengineering.com/", icon: "globe", description: "Suffix Engineering — Industrial & engineering solutions", external: true },
    ],
  },
  {
    id: "products", label: "Products", href: "/products", sectionHash: "#products",
    description: "Ready-made software for your people, customers and everyday operations.",
    children: [
      { label: "Rupantar ERP Suite", href: "/products/rupantar-erp", icon: "layers", description: "Connected business operations", group: "Enterprise Software" },
      { label: "Rupantar HCM & Payroll", href: "/products/rupantar-hcm", icon: "users", description: "People, attendance and payroll", group: "Enterprise Software" },
      { label: "Provident Fund Management", href: "/products/provident-fund", icon: "landmark", description: "Employee fund records and reporting", group: "Enterprise Software" },
      { label: "Inventory & Requisition Management", href: "/products/rupantor-inventory", icon: "store", description: "Warehouses, stock and requisitions", group: "Enterprise Software" },
      { label: "Interconnect Billing (ICX)", href: "/products/interconnect-billing", icon: "radio-tower", description: "Telecom rating and billing workflows", group: "Telecom" },
      { label: "Bulk SMS & WebRTC Meeting", href: "/products/bulk-sms-meeting", icon: "message-square", description: "OTP gateway and encrypted meetings", group: "Telecom" },
      { label: "EzyComm Call Center & Voice", href: "/products/call-center-software", icon: "phone", description: "Omnichannel ACD, voice blast and SMS", group: "Telecom" },
      { label: "Video Conferencing", href: "/services/video-conferencing", icon: "video", description: "Online meeting rooms and collaboration", group: "Telecom" },
      { label: "Field Force Management (FFMS)", href: "/products/field-force", icon: "compass", description: "GPS tracking, visits and field orders", group: "Sales & Distribution" },
      { label: "Smart POS & Billing", href: "/products/smart-pos", icon: "receipt", description: "Retail checkout and stock visibility", group: "Sales & Distribution" },
      { label: "Order & Distributor Management", href: "/products/odms", icon: "shopping-bag", description: "Distributor orders and fulfilment", group: "Sales & Distribution" },
      { label: "Consumer Contact & Survey", href: "/products/consumer-survey", icon: "users", description: "Customer outreach and feedback reports", group: "Sales & Distribution" },
      { label: "Suffix E-commerce", href: "/products/ecommerce", icon: "shopping-cart", description: "Products, customers and orders", group: "Customised Solution" },
      { label: "Hotel & Resort Booking Suite", href: "/products/hotel-booking", icon: "hotel", description: "Rooms, reservations and guests", group: "Customised Solution" },
      { label: "ERP Consulting", href: "/services/erp-consulting", icon: "target", description: "ERP selection, rollout and support", group: "Customised Solution" },
      { label: "Custom Applications", href: "/services/custom-software", icon: "code", description: "Tailored apps around your workflows", group: "Customised Solution" },
      { label: "Android & iOS Apps", href: "/services/mobile-apps", icon: "smartphone", description: "Mobile experiences for teams & users", group: "Customised Solution" },
    ],
  },
  {
    id: "ai", label: "AI", href: "/ai", sectionHash: "#ai-solutions",
    description: "Enterprise AI assistants, predictive analytics, and intelligent workflow automation.",
    children: [
      { label: "AI Chatbot & Virtual Assistant", href: "/ai/ai-chatbot", icon: "message-square", description: "24/7 Bangla & English conversational support" },
      { label: "AI Business Intelligence (AI BI)", href: "/ai/ai-bi", icon: "cpu", description: "Automated executive insights & forecasting" },
      { label: "AI Call Center Software", href: "/ai/ai-call-center", icon: "phone", description: "Smart voice routing, sentiment & QA" },
      { label: "AI Agent & Workflow Automation", href: "/ai/ai-agents", icon: "bot", description: "Autonomous task execution across ERP & CRM" },
    ],
  },
  {
    id: "iot", label: "IoT", href: "/iot", sectionHash: "#iot",
    description: "Connected industrial devices, remote telemetry and automated monitoring.",
    children: [
      { label: "Transformer Monitoring", href: "/products/transformer-monitoring", icon: "monitor", description: "Real-time transformer telemetry & protection" },
      { label: "Industrial Energy Monitoring", href: "/services/industrial-energy-monitoring", icon: "bolt", description: "Power quality, load telemetry & billing" },
      { label: "Automation & IoT", href: "/services/iot-solutions", icon: "bot", description: "Smart hardware, sensors & telematics" },
      { label: "Vehicle Management", href: "/iot/vehicle-management", icon: "compass", description: "Fleet tracking, trip records & maintenance" },
    ],
  },
  {
    id: "services", label: "Services", href: "/services", sectionHash: "#services",
    description: "Software, systems and support. Find the expertise your business needs.",
    children: [
      { label: "Custom Software", href: "/services/custom-software", icon: "code", description: "Applications around your workflows", group: "Software & Digital" },
      { label: "Web & E-commerce", href: "/services/web-ecommerce", icon: "globe", description: "Websites, portals and online stores", group: "Software & Digital" },
      { label: "Mobile Apps", href: "/services/mobile-apps", icon: "smartphone", description: "Tools for customers and field teams", group: "Software & Digital" },
      { label: "SEO & Growth", href: "/services/seo", icon: "megaphone", description: "Make your business easier to find", group: "Software & Digital" },
      { label: "ERP Consulting", href: "/services/erp-consulting", icon: "target", description: "Connect your business processes", group: "Enterprise & Industry" },
      { label: "System Integration", href: "/services/system-integration", icon: "layers", description: "Connect applications and systems", group: "Enterprise & Industry" },
      { label: "AI & IoT Consultancy", href: "/contact-sales?solution=ai-iot-consultancy", icon: "cpu", description: "AI strategy, sensors and smart automation", group: "Enterprise & Industry" },
      { label: "BPO & Staffing", href: "/services/dedicated-teams", icon: "handshake", description: "Dedicated teams and managed operations", group: "Enterprise & Industry" },
      { label: "Call Center & Voice Services", href: "/services/call-center-services", icon: "phone", description: "Managed inbound desk, outbound dialers & voice ops", group: "Enterprise & Industry" },
      { label: "Bulk SMS & WebRTC Services", href: "/services/bulk-sms", icon: "message-square", description: "Managed OTP routing, SMS campaigns & video rooms", group: "Enterprise & Industry" },
      { label: "Cloud & Hosting", href: "/services/cloud-hosting", icon: "cloud", description: "A home for your applications", group: "Cloud, Infrastructure & Security" },
      { label: "Storage & Backup", href: "/services/storage-backup", icon: "database", description: "Data protection and recovery planning", group: "Cloud, Infrastructure & Security" },
      { label: "IT Infrastructure", href: "/services/it-infrastructure", icon: "cloud", description: "Networks, servers and support", group: "Cloud, Infrastructure & Security" },
      { label: "IT & OT Security", href: "/services/it-ot-security", icon: "shield-check", description: "Plan protection for your environment", group: "Cloud, Infrastructure & Security" },
    ],
  },
  { id: "blog", label: "Blog", href: "/blog" },
  { id: "career", label: "Career", href: "/career" },
  { id: "contact-sales", label: "Contact Sales", href: "/contact-sales" },
  { id: "contact", label: "Book A Demo", href: "/contact" },
];

export function isNavigationActive(item: NavigationItem, pathname: string, hash: string): boolean {
  const path = pathname.replace(/\/$/, "") || "/";
  if (item.id === "home") return path === "/" && !navigation.some(other => other.sectionHash === hash && hash !== "");
  if (item.sectionHash && path === "/" && hash === item.sectionHash) return true;
  if (item.href.startsWith("/#")) return false;

  // Top-level dedicated routes own their pages exclusively.
  if (path === "/contact-sales" || path === "/contact" || path.startsWith("/about") || path.startsWith("/blog") || path.startsWith("/career")) {
    return path === item.href || path.startsWith(item.href + "/");
  }

  // IoT owns /iot and its specific product/service pages exclusively over Services/Products.
  const iotItem = navigation.find((n) => n.id === "iot");
  const iotOwnsPath =
    path === "/iot" ||
    path.startsWith("/iot/") ||
    (iotItem?.children?.some((c) => c.href.split("#")[0].split("?")[0] === path) ?? false);
  if (iotOwnsPath) {
    return item.id === "iot";
  }

  // Services, Products, and AI own their respective route prefixes exclusively.
  if (path === "/ai" || path.startsWith("/ai/")) {
    return item.id === "ai";
  }
  if (path === "/services" || path.startsWith("/services/")) {
    return item.id === "services";
  }
  if (path === "/products" || path.startsWith("/products/")) {
    return item.id === "products";
  }

  return path === item.href || path.startsWith(item.href + "/");
}
export function isChildActive(child: NavigationChild, pathname: string, hash: string): boolean {
  const [path, anchor] = child.href.split("#");
  return pathname === path && (!anchor || hash === "#" + anchor);
}
