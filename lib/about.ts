/** Content adapted from the public Suffix IT site. Provenance: docs/about-content-sources.md. */
export const about = {
  summary: "We’re Suffix IT Limited, a global enterprise software and ICT solutions company. Since 2017, we’ve helped organizations turn their technology needs into practical, scalable solutions.",
  story: "We develop custom applications, websites and e-commerce platforms alongside ready-made products for HR, payroll, ERP and field operations. Our expertise also covers enterprise AI, cloud hosting, IT infrastructure and industrial IoT. From understanding a business requirement to maintaining the systems behind it, we bring software and technical services together for organizations worldwide.",
  vision: "To become a globally recognised ICT solutions provider that responds to society’s needs and contributes positively to people’s lives.",
  mission: "To use our passion for technology to help clients succeed, create rewarding opportunities for our people and contribute to the wider community.",
  images: {
    hero: "/assets/about/suffix-office-build-whats-next.jpg",
    collaboration: "/assets/about/suffix-office-team-mentorship.jpg",
    culture: "/assets/about/suffix-office-engineering-floor.jpg",
    detail: "/assets/about/suffix-office-idea-loading.jpg",
    team: "/assets/about/suffix-office-vision-coding.jpg",
  },
};

export const values = [
  { title: "Understand the business", text: "We begin with the people, workflows and challenges behind a requirement. Understanding how a business operates helps us shape a solution that fits.", tag: "Start with understanding" },
  { title: "Build with care", text: "Thoughtful design, careful development and quality testing belong together. We focus on software that is dependable, straightforward to use and suited to its purpose.", tag: "Quality in every detail" },
  { title: "Keep learning", text: "Technology moves forward, and so do we. We develop our skills and explore practical ways for new tools and connected systems to support our clients.", tag: "Curiosity with a purpose" },
  { title: "Grow through partnership", text: "Our work continues beyond delivery through maintenance, upgrades and technical support. We value lasting client relationships and opportunities for our colleagues to grow.", tag: "Progress, together" },
];

export const strengths = [
  { title: "Practical engineering expertise", text: "Our engineers work across business software, web and mobile applications, infrastructure and connected systems.", icon: "people" },
  { title: "A solution that fits your operations", text: "Choose from ready-made products or develop a custom application around your organisation’s requirements.", icon: "focus" },
  { title: "A clear scope from the start", text: "Discovery and software consulting help turn business requirements into a defined scope, with time and budget in view.", icon: "clock" },
  { title: "Support after launch", text: "Application maintenance, system upgrades and technical support help keep your technology working as your needs change.", icon: "support" },
  { title: "Expertise beyond software", text: "Cloud services, networks, servers, storage, backup and industrial IoT support the wider systems your business depends on.", icon: "layers" },
  { title: "Global outlook. Built to scale.", text: "We partner with enterprises worldwide, bringing dedicated engineering teams and international delivery standards to every engagement.", icon: "globe" },
];

// Preview-only employee names and portraits. Replace name, image, title and description with supplied team details.
export const practices = [
  { title: "Software engineering", name: "Arif Rahman", image: "/assets/about/portrait-engineering.jpg", description: "Custom applications, ERP and business systems", initials: "SE", tone: "blue" },
  { title: "Web & e-commerce", name: "Nusrat Jahan", image: "/assets/about/portrait-web.jpg", description: "Websites, business portals and online stores", initials: "WE", tone: "cyan" },
  { title: "Mobile applications", name: "Tanvir Ahmed", image: "/assets/about/portrait-mobile.jpg", description: "Mobile solutions for customers and field teams", initials: "MA", tone: "violet" },
  { title: "Cloud & infrastructure", name: "Mahmud Hasan", image: "/assets/about/portrait-cloud.jpg", description: "Hosting, networks, servers and data protection", initials: "CI", tone: "teal" },
  { title: "Industrial IoT", name: "Farhana Islam", image: "/assets/about/portrait-iot.jpg", description: "Connected devices, monitoring and automation", initials: "IoT", tone: "blue" },
  { title: "Client support", name: "Rafiul Islam", image: "/assets/about/portrait-support.jpg", description: "Technical assistance, maintenance and upgrades", initials: "CS", tone: "cyan" },
];

export const recognition = [
  { title: "ISO 9001:2015", description: "Quality management", image: "/assets/img/iso-9001.png" },
  { title: "ISO 27001:2022", description: "Information security", image: "/assets/img/iso-27001.png" },
  { title: "ISO 20000-1:2018", description: "IT service management", image: "/assets/img/iso-20000.png" },
];

export const trustedStats = [
  { value: "10+ Years", label: "Engineering Excellence", detail: "Delivering enterprise software & ICT solutions across industries." },
  { value: "50+", label: "Enterprise Deployments", detail: "Trusted by telecom carriers, conglomerates & public-sector bodies." },
  { value: "99.9%", label: "Operational Uptime", detail: "Mission-critical ERP, billing & telemetry systems running 24/7." },
  { value: "3 ISO", label: "Certified Standards", detail: "ISO 9001, ISO 27001 & ISO 20000-1 certified processes." },
];

export const fullSpectrumPillars = [
  {
    title: "Enterprise Software & ERP",
    tag: "Rupantar Suite",
    href: "/products",
    icon: "layers",
    text: "End-to-end Rupantar ERP, HCM & Payroll, Field Force (FFMS), and Smart POS engineered for multi-branch operations.",
  },
  {
    title: "Enterprise AI & Automation",
    tag: "AI Products",
    href: "/ai",
    icon: "sparkles",
    text: "Bangla & English AI chatbots, predictive AI Business Intelligence, smart call center QA, and autonomous ERP workflow agents.",
  },
  {
    title: "Web, Mobile & Telecom",
    tag: "Digital & ICX",
    href: "/services",
    icon: "smartphone",
    text: "High-speed web portals, e-commerce platforms, offline-first Android & iOS apps, and carrier-grade telecom billing systems.",
  },
  {
    title: "Industrial IoT, Cloud & Security",
    tag: "Edge · Cloud",
    href: "/iot",
    icon: "cpu",
    text: "Smart transformer & energy telemetry, automated sensor networks, managed cloud hosting, and IT/OT cybersecurity defense.",
  },
] as const;

export const ceoMessage = {
  name: "Md. Akter-Uz-Zaman",
  role: "Managing Director & CEO, Suffix IT Limited",
  image: "/assets/about/executive-consultant.jpg",
  quote:
    "When we started Suffix IT in 2017, our vision was clear: build software and technology that solve real business challenges without unnecessary complexity. From enterprise ERP, mobile apps, and web platforms to AI automation and industrial IoT, our commitment remains unchanged—listen closely, engineer with integrity, and grow alongside our clients.",
  highlights: [
    "CSE Graduate & Enterprise Software Architect",
    "Enterprise ERP, Telecom & ICT Pioneer",
    "Leading Suffix IT Since 2017",
  ],
};
