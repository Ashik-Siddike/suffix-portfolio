/** Page copy, updated with clean semantic icon identifiers for SVG rendering. */

export type Link = { label: string; href: string; icon?: string };

export const serviceMenu: Link[] = [
  { icon: "globe", label: "Web & E-commerce", href: "#services" },
  { icon: "code", label: "Custom Software", href: "#services" },
  { icon: "smartphone", label: "Mobile Apps", href: "#services" },
  { icon: "cpu", label: "IoT Solutions", href: "#services" },
  { icon: "cloud", label: "Domain & Cloud Hosting", href: "#services" },
  { icon: "database", label: "Storage & Backup", href: "#services" },
  { icon: "target", label: "ERP Consulting", href: "#services" },
  { icon: "megaphone", label: "SEO", href: "#services" },
];

export const productMenu: Link[] = [
  { icon: "compass", label: "Field Force (FFMS)", href: "#fieldforce" },
  { icon: "users", label: "Rupantar HCM", href: "#products" },
  { icon: "layers", label: "Rupantar ERP", href: "#products" },
  { icon: "landmark", label: "Provident Fund", href: "#products" },
  { icon: "shopping-cart", label: "E-commerce", href: "#products" },
  { icon: "receipt", label: "Smart POS", href: "#products" },
  { icon: "hotel", label: "Hotel Booking", href: "#products" },
  { icon: "radio-tower", label: "Interconnect Billing", href: "#products" },
  { icon: "message-square", label: "Bulk SMS", href: "#products" },
  { icon: "video", label: "Web Meeting", href: "#products" },
];

export const mobileMenu: Link[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Field Force", href: "/#fieldforce" },
  { label: "Clients", href: "/#clients" },
  { label: "Contact", href: "/contact" },
];

export const stats = [
  {
    value: Math.max(10, new Date().getFullYear() - 2016),
    suffix: "+",
    label: "Years of Experience",
  },
  {
    value: 60,
    suffix: "+",
    label: "Dedicated Engineers",
  },
  {
    value: 5000,
    suffix: " sq ft",
    label: "Office Space",
  },
  {
    value: 30,
    suffix: "+",
    label: "Ready-Made Products",
  },
  {
    value: 100,
    suffix: "+",
    label: "Completed Projects",
  },
  {
    value: 50,
    suffix: "+",
    label: "Satisfied Clients",
  },
];

export const whyPoints = [
  "Ready products and fully custom development under one roof",
  "Web, mobile, cloud hosting, storage and backup in one place",
  "An engineering team that understands how modern enterprises operate",
  "Clear communication and long-term support after launch",
];

export type Card = { icon: string; bg: string; title: string; text: string; cta?: string; tags?: string[]; core?: boolean };

export const products: Card[] = [
  { icon: "compass", bg: "#e2eefb", title: "Field Force Management (FFMS)", text: "Live tracking, attendance, visits, orders and reports for your field team, on web and mobile.", core: true },
  { icon: "users", bg: "#e2eefb", title: "Rupantar HCM", text: "HR, payroll and employee data in one platform." },
  { icon: "layers", bg: "#ebe4ff", title: "Rupantar ERP", text: "Inventory, sales orders, procurement, invoicing and accounting." },
  { icon: "landmark", bg: "#e2eefb", title: "Suffix Provident Fund", text: "Transparent provident fund management for organizations." },
  { icon: "shopping-cart", bg: "#d6f5e8", title: "Suffix E-commerce", text: "A complete online store with orders, inventory and payments." },
  { icon: "receipt", bg: "#fff0d3", title: "Smart POS & Billing", text: "Fast checkout with stock tracking and clear sales reports." },
  { icon: "hotel", bg: "#ffeadf", title: "Hotel Booking System", text: "Rooms, reservations and guests, simply managed." },
  { icon: "radio-tower", bg: "#e2eefb", title: "Interconnect Billing", text: "Accurate billing for telecom interconnect traffic." },
  { icon: "message-square", bg: "#d6f5e8", title: "Bulk SMS & Web Meeting", text: "Reach customers by SMS and meet teams from anywhere." },
];

export const industries: Card[] = [
  { icon: "store", bg: "#e2eefb", title: "Retail & Distribution", text: "Manage outlets, orders and field teams.", tags: ["Field Force", "POS"] },
  { icon: "building-2", bg: "#dbe6ff", title: "Enterprise", text: "Run HR, payroll, finance and operations.", tags: ["Rupantar HCM", "ERP"] },
  { icon: "hotel", bg: "#fff0d3", title: "Hospitality", text: "Rooms, bookings and guests under control.", tags: ["Hotel Booking"] },
  { icon: "radio-tower", bg: "#ebe4ff", title: "Telecom", text: "Accurate billing for interconnect traffic.", tags: ["Interconnect Billing"] },
  { icon: "shopping-bag", bg: "#d6f5e8", title: "E-commerce", text: "Sell online with orders and inventory.", tags: ["E-commerce", "Hosting"] },
  { icon: "coins", bg: "#e2eefb", title: "Finance & HR", text: "Provident fund and payroll made transparent.", tags: ["Suffix PF", "Payroll"] },
  { icon: "megaphone", bg: "#dbe6ff", title: "Marketing & Comms", text: "Reach customers and meet teams anywhere.", tags: ["Bulk SMS", "Web Meeting"] },
  { icon: "rocket", bg: "#fff0d3", title: "Startups & SMEs", text: "Custom web and mobile apps, built fast.", tags: ["Custom Software", "Mobile"] },
];

export const services: Card[] = [
  { icon: "code", bg: "#e2eefb", title: "Custom Software", text: "Business systems and web platforms built around your workflow." },
  { icon: "smartphone", bg: "#ebe4ff", title: "Mobile Apps", text: "Android and iOS applications with smooth, modern UX." },
  { icon: "globe", bg: "#d6f5e8", title: "Web & E-commerce", text: "Fast websites and online stores that convert visitors." },
  { icon: "cpu", bg: "#e2eefb", title: "IoT Solutions", text: "Connected devices and dashboards for smarter operations." },
  { icon: "cloud", bg: "#fff0d3", title: "Domain, Hosting & Cloud", text: "Reliable domain, hosting and cloud services." },
  { icon: "database", bg: "#d6f5e8", title: "Storage & Backup", text: "Keep your data safe, backed up and recoverable." },
  { icon: "target", bg: "#ebe4ff", title: "ERP Consulting", text: "Expert guidance to choose, set up and grow your ERP." },
  { icon: "megaphone", bg: "#ffeadf", title: "SEO", text: "Be found online and grow your organic audience." },
  { icon: "handshake", bg: "#e2eefb", title: "BPO & Freelancing", text: "Skilled people for outsourced and flexible work." },
];

export const models = [
  { n: "01", bg: "#e6f1fc", title: "Ready-made Products", text: "License proven products like Field Force, Rupantar HCM and ERP and go live quickly." },
  { n: "02", bg: "#e3ecff", title: "Custom Development", text: "Tell us your idea. We design and build web and mobile software around your workflow." },
  { n: "03", bg: "#dcf6ec", title: "Dedicated Team", text: "Extend your team with Suffix developers, designers and QA who work as part of your business." },
  { n: "04", bg: "#fff0d6", title: "Managed Hosting & Support", text: "Domain, cloud hosting, backup and long-term maintenance, handled for you." },
];

export const tech = ["Laravel", "PHP", "React", "Node.js", ".NET", "Flutter", "Android", "iOS", "MySQL", "PostgreSQL", "AWS", "Docker"];

export const steps = [
  { icon: "search", title: "Understand", items: ["Free discovery session", "Goals, users and workflow mapping", "Clear scope and estimate"] },
  { icon: "palette", title: "Design", items: ["Wireframes and UI review", "Feedback before any code", "Brand-aligned interface"] },
  { icon: "settings", title: "Build", items: ["Agile sprints", "Regular demos and updates", "Testing at every step"] },
  { icon: "rocket", title: "Launch & Support", items: ["Smooth deployment", "Training for your team", "Ongoing maintenance"] },
];

export const faqs = [
  {
    q: "What does Suffix IT Limited do?",
    a: "Suffix IT Limited is an ISO 9001, ISO 27001, and ISO 20000-1 certified enterprise software, AI, and ICT solutions company established in 2017. We deliver ready-made platforms including Rupantar ERP, HCM & Payroll, Field Force Management (FFMS), Smart POS, and Interconnect Billing alongside custom web, mobile, cloud, and industrial IoT engineering.",
  },
  {
    q: "Can we request a live demo before choosing a Suffix IT product?",
    a: "Yes. You can book a tailored walkthrough of our web dashboards and mobile applications mapped directly to your organization's daily workflows.",
  },
  {
    q: "Does Suffix IT build custom software and integrate with existing systems?",
    a: "Yes. Our engineering teams design and build custom web portals, Android and iOS mobile apps, AI assistants, and secure API integrations with full source-code ownership.",
  },
  {
    q: "Do you provide managed cloud hosting, backups, and long-term SLA support?",
    a: "Yes. Suffix IT provides managed cloud or on-premise deployment, automated disaster-recovery backups, security updates, and 24/7 post-launch SLA support.",
  },
];

export const certifications = [
  { heading: "Certifications", items: [["shield-check", "ISO 9001:2015", "Quality management"], ["shield-lock", "ISO 27001:2022", "Information security"], ["shield-check", "ISO 20000-1:2018", "IT service management"]] },
  { heading: "Memberships", items: [["landmark", "BASIS", "Software & IT services"], ["monitor", "BACCO", "Contact center & BPO"]] },
  { heading: "Partnerships", items: [["cloud", "Cloud partner", "Hosting & infrastructure"], ["message-circle", "Telecom & security", "Enterprise networking"]] },
];

export const footerColumns: { title: string; links: Link[] }[] = [
  { title: "Products", links: [{ label: "Field Force", href: "#fieldforce" }, { label: "Rupantar HCM", href: "#products" }, { label: "Rupantar ERP", href: "#products" }, { label: "E-commerce", href: "#products" }, { label: "Smart POS", href: "#products" }] },
  { title: "Services", links: [{ label: "Custom Software", href: "#services" }, { label: "Mobile Apps", href: "#services" }, { label: "IoT Solutions", href: "#services" }, { label: "Hosting & Cloud", href: "#services" }, { label: "SEO", href: "#services" }] },
  { title: "Company", links: [{ label: "About Us", href: "/about" }, { label: "Clients", href: "#clients" }, { label: "How we work", href: "#process" }, { label: "FAQ", href: "#faq" }, { label: "Contact", href: "#contact" }] },
];

export const socials = [
  { glyph: "facebook", label: "Facebook", href: "https://www.facebook.com/suffixworld/" },
  { glyph: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/suffix-it-limited/mycompany/" },
  { glyph: "youtube", label: "YouTube", href: "https://youtube.com" },
];

export const featureHeading = {
  eyebrow: "Core products",
  title: ["Mission-critical platforms, ", "web and mobile", " in sync"],
  text: "Explore our flagship systems — from field force telemetry and industrial energy monitoring to omnichannel call center operations.",
};
