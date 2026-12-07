import type { ServiceTone } from "./service-palette";

export type ServiceKind = "software" | "web" | "mobile" | "iot" | "cloud" | "backup" | "erp" | "seo" | "team";
export type Service = {
  slug: string; name: string; icon: string; kind: ServiceKind; tone: ServiceTone;
  headline: [string, string]; summary: string; introduction: string;
  outcome: string; benefits: string[];
  capabilities: { title: string; text: string; deliverables: string[] }[];
  questions: { q: string; a: string }[];
};
const additionalServiceDefinitions: { slug: string; name: string; icon: string; kind: ServiceKind; tone: ServiceTone; headline: [string, string]; summary: string; areas: string[] }[] = [
  { slug: "learning-management", name: "Learning Management System", icon: "monitor", kind: "software", tone: "lavender", headline: ["Learning, organised.", "Progress, connected."], summary: "Explore learning management software around course content, learners and the training workflows your organisation needs.", areas: ["Course & content requirements", "Learner access", "Training workflows", "Progress & reporting"] },
  { slug: "video-conferencing", name: "Suffix Video Conferencing", icon: "video", kind: "team", tone: "sky", headline: ["Bring your people", "into the conversation."], summary: "Discuss video conferencing and online collaboration around the way your team, customers or learners meet.", areas: ["Meeting requirements", "Participant experience", "Online collaboration", "System connections"] },
  { slug: "power-cooling", name: "Infrastructure Power & Cooling", icon: "settings", kind: "cloud", tone: "mint", headline: ["Support the systems", "your business runs on."], summary: "Discuss power and cooling requirements as part of planning and maintaining your IT infrastructure.", areas: ["Site & environment review", "Power requirements", "Cooling requirements", "Operational handover"] },
  { slug: "hospital-management", name: "Hospital Management", icon: "building-2", kind: "software", tone: "blue", headline: ["Connected information.", "Clearer hospital workflows."], summary: "Explore hospital management requirements around patient information, appointments and everyday administration.", areas: ["Patient information requirements", "Appointment workflows", "Billing requirements", "Operational reporting"] },
  { slug: "it-infrastructure", name: "IT Infrastructure", icon: "cloud", kind: "cloud", tone: "sky", headline: ["A practical foundation", "for everyday operations."], summary: "Plan networks, servers and the IT environment behind your applications and business operations.", areas: ["Infrastructure assessment", "Network & server planning", "Deployment requirements", "Maintenance & support"] },
  { slug: "it-ot-security", name: "IT & OT Security Solutions", icon: "shield-check", kind: "backup", tone: "blue", headline: ["Understand your environment.", "Plan its protection."], summary: "Discuss information and operational technology security needs in the context of your infrastructure and workflows.", areas: ["Environment review", "Access & network requirements", "Protection requirements", "Monitoring & response planning"] },
  { slug: "industrial-energy-monitoring", name: "Industrial Energy Monitoring", icon: "cpu", kind: "iot", tone: "mint", headline: ["Bring energy use", "into a clearer view."], summary: "Explore connected monitoring around the energy information your industrial operations need.", areas: ["Meter & device requirements", "Energy data requirements", "Monitoring views", "Alerts & reporting"] },
];
const additionalServiceQuestions: Record<string, { q: string; a: string }[]> = {
  "it-ot-security": [
    { q: "How do you protect industrial OT networks alongside corporate IT?", a: "We enforce strict VLAN micro-segmentation, next-gen firewall policies, and encrypted VPN tunnels so SCADA/PLC networks remain isolated from public IT traffic." },
    { q: "Do you perform vulnerability assessments and penetration testing (VAPT)?", a: "Yes. We conduct comprehensive VAPT audits, patch hardening, and continuous SIEM threat monitoring aligned with ISO 27001." },
  ],
  "industrial-energy-monitoring": [
    { q: "Which meters and industrial protocols are supported?", a: "We support Modbus RTU/TCP, MQTT, OPC-UA, and standard digital energy meters across factories, gensets, and substations." },
    { q: "Can it generate automated tenant or department energy bills?", a: "Yes. Sub-meter consumption, peak-hour demand, and power factor data flow into automated billing and cost-center reports." },
  ],
};

const additionalServices: Service[] = additionalServiceDefinitions.map(item => ({
  ...item,
  introduction: item.summary,
  outcome: "The right solution starts with understanding your requirements.",
  benefits: ["Define the operational requirements", "Review the available technical approach", "Agree the delivery and support scope"],
  capabilities: item.areas.map(title => ({ title, text: "We review " + title.toLowerCase() + " with your team and define the relevant work within the agreed project scope.", deliverables: ["Requirements review", "A practical approach", "Agreed next steps"] })),
  questions: additionalServiceQuestions[item.slug] ?? [
    { q: `What does ${item.name} cover?`, a: item.summary + " The exact architecture and deliverables are tailored to your operational scope." },
    { q: "Can this integrate with our existing software and infrastructure?", a: "Yes. We assess your current applications, APIs, and security rules during discovery to ensure seamless compatibility." },
    { q: "What post-launch support and SLA options are available?", a: "We provide flexible monthly SLA retainers covering 24/7 monitoring, security patching, and dedicated engineering support." },
  ],
}));

export const serviceDetails: Service[] = [
  {
    slug: "custom-software", name: "Custom Software Development", icon: "code", kind: "software", tone: "blue",
    headline: ["Your Workflow.", "Engineered to Scale."],
    summary: "ISO 27001-certified custom software development in Bangladesh for enterprises and global teams—covering bespoke web platforms, legacy system modernization, enterprise API integrations, and full-IP ownership with guaranteed SLAs.",
    introduction: "Custom Software Development by Suffix IT Limited transforms complex business rules, disconnected spreadsheets, and aging legacy monoliths into secure, scalable digital platforms built in Dhaka, Bangladesh for local enterprises and global clients. Backed by ISO 9001, ISO 27001, and ISO 20000-1 certification, we deliver structured discovery blueprints, clean full-stack TypeScript/Java/Python/Node.js engineering, automated QA, and 100% source-code ownership.",
    outcome: "Zero vendor lock-in, predictable Agile delivery, and software molded cleanly around your real operations.",
    benefits: [
      "Structured Discovery & SRS blueprints eliminate scope creep before code starts",
      "100% source code, database schema, and IP ownership under strict NDAs",
      "Incremental Strangler-Fig legacy modernization with zero operational downtime",
      "ISO 27001 security controls, RBAC audit trails, and tiered post-launch SLAs",
    ],
    capabilities: [
      { title: "Enterprise Web Platforms & Core Apps", text: "Replace manual spreadsheets and fragmented tools with high-concurrency business applications, approval portals, and multi-tenant SaaS platforms.", deliverables: ["SRS & architecture blueprint", "Role-based web portals", "Executive BI reporting"] },
      { title: "Legacy System Modernization", text: "Modernize aging .NET, PHP, Java, or on-premise desktop monoliths incrementally using the Strangler-Fig pattern and automated regression nets.", deliverables: ["Codebase & DB audit", "Zero-downtime migration", "Cloud-native microservices"] },
      { title: "Enterprise API & Hardware Integration", text: "Unify ERP, banking gateways, biometric hardware, payment rails, and third-party SaaS through resilient REST/GraphQL APIs and event queues.", deliverables: ["OpenAPI specifications", "Idempotent webhook sync", "End-to-end integration QA"] },
      { title: "Automated QA, DevOps & Post-Launch SLA", text: "Ship reliably with containerized Docker/Kubernetes pipelines, automated Playwright/unit tests, and guaranteed P1 incident-response SLAs.", deliverables: ["CI/CD & staging pipelines", "Automated regression suites", "24/7 SLA maintenance"] },
    ],
    questions: [
      { q: "What makes Suffix IT a trusted custom software development company in Bangladesh?", a: "Established in Dhaka in 2017, Suffix IT Limited is ISO 9001:2015, ISO 27001:2022, and ISO 20000-1:2018 certified and serves 50+ enterprise, banking, RMG, telecom, FMCG, and public-sector clients. We combine senior-led architecture, structured discovery sprints, automated QA, and 100% IP ownership without big-agency bureaucracy." },
      { q: "How do you prevent scope creep and accurately estimate custom software projects?", a: "Every complex engagement starts with a focused Discovery & Architecture Sprint producing a clear Software Requirements Specification (SRS), clickable wireframes, database ERD, and milestone schedule—so budgets and timelines stay transparent before full engineering begins." },
      { q: "Should we choose Fixed-Scope milestones or a Dedicated Engineering Team?", a: "Fixed-Scope works best for well-defined modules, compliance builds, or MVPs with locked requirements. Dedicated Engineering Squads fit evolving enterprise platforms and multi-year digital transformations where your product owners reprioritize sprint backlogs continuously." },
      { q: "Can you modernize our existing legacy software without disrupting daily operations?", a: "Yes. Rather than risky big-bang rewrites, we audit your legacy database and workflows, build automated regression safety nets, and migrate modules incrementally using the Strangler-Fig pattern so your teams keep running uninterrupted." },
      { q: "Who owns the source code, database schemas, and intellectual property (IP)?", a: "You retain 100% ownership of all custom source code, Git repositories, architecture documentation, and cloud/on-premise deployment scripts upon milestone sign-off—protected under strict NDAs and zero vendor lock-in." },
      { q: "Which technology stacks and deployment environments do you support?", a: "Our senior engineers build across TypeScript, Next.js, React, Node.js, NestJS, Java/Spring Boot, Python, .NET, Flutter, PostgreSQL, MySQL, Oracle, and Redis—deploying seamlessly to AWS, Azure, GCP, local BDIX cloud, or private on-premise servers." },
      { q: "What post-launch support, security patching, and SLA guarantees do you offer?", a: "We offer flexible post-launch SLA retainers covering 24/7 uptime monitoring, tiered incident response (P1 critical outages addressed rapidly), ISO 27001 security patching, database optimization, and continuous feature evolution." },
    ],
  },
  {
    slug: "web-ecommerce", name: "Web & E-Commerce Development", icon: "globe", kind: "web", tone: "mint",
    headline: ["Faster Websites.", "Higher-Converting Stores."],
    summary: "Enterprise web development and custom e-commerce engineering in Bangladesh—building sub-second Next.js corporate websites, headless CMS portals, Shopify Plus & WooCommerce replatforms, and ERP-connected online stores.",
    introduction: "Web & E-Commerce Development by Suffix IT Limited pairs conversion-focused UX design with modern Next.js, React, Node.js, and Headless CMS engineering in Dhaka, Bangladesh. Whether launching a high-authority corporate website, replatforming a sluggish WooCommerce or Magento store, or wiring bKash, SSLCommerz, Stripe, Pathao/Steadfast couriers, and live ERP inventory sync, we engineer web platforms that score 95+ on Core Web Vitals and convert on 4G mobile networks.",
    outcome: "Sub-second LCP load speed, effortless CMS publishing, and frictionless checkout journeys that maximize ad ROAS.",
    benefits: [
      "95+ Google Core Web Vitals (LCP, INP, CLS) engineered for Bangladesh 4G mobile networks",
      "Decoupled Headless CMS (Strapi, Sanity, Payload) so marketing teams launch campaigns fast",
      "Zero-SEO-loss replatforming from legacy WooCommerce, Magento, or Shopify monoliths",
      "ISO 27001 WAF security, SSLCommerz/bKash/Stripe payment rails, and live ERP/POS sync",
    ],
    capabilities: [
      { title: "Corporate Websites & Headless CMS Portals", text: "Engineer high-authority Next.js brand sites, multilingual investor portals, and editorial hubs backed by Strapi, Sanity, or custom CMS workflows.", deliverables: ["Figma UX & design system", "Next.js SSR/ISR frontend", "Headless CMS & SEO schema"] },
      { title: "Custom E-Commerce & Replatforming", text: "Build bespoke online stores or migrate slow WordPress/WooCommerce and Magento builds into high-concurrency headless storefronts without losing search rankings.", deliverables: ["Zero-loss 301 SEO migration", "1-page mobile checkout UX", "Flash-sale auto-scaling"] },
      { title: "Payment, Courier & ERP/POS Integrations", text: "Connect SSLCommerz, bKash, Nagad, aamarpay, Stripe, Pathao/Steadfast/RedX webhooks, and live Rupantar ERP or SAP stock sync cleanly.", deliverables: ["Multi-gateway payment failover", "Courier & COD webhook sync", "Real-time POS/ERP stock lock"] },
      { title: "Core Web Vitals, CRO & Security Hardening", text: "Optimize LCP/INP/CLS, implement server-side GTM/Meta CAPI/GA4 tracking, and harden sites with Cloudflare WAF, TLS 1.3, and automated backups.", deliverables: ["95+ Lighthouse optimization", "Server-side GTM & CAPI", "WAF, DDoS & SLA care"] },
    ],
    questions: [
      { q: "What types of websites and e-commerce platforms does Suffix IT build in Bangladesh?", a: "We engineer high-speed Next.js corporate websites, B2B customer portals, Headless CMS brand hubs (Strapi/Sanity), custom D2C and B2B online stores, multi-vendor marketplaces, and custom Shopify Plus or WooCommerce builds for enterprises in Bangladesh and globally." },
      { q: "Why choose a Next.js / Headless web build over a standard WordPress or WooCommerce site?", a: "Plugin-heavy WordPress and WooCommerce sites often suffer from slow mobile LCP load times, security vulnerabilities, and crashes during Eid or flash-sale spikes. Our Next.js SSR/ISR architecture delivers sub-second speed (95+ Core Web Vitals), stronger Google SEO, WAF-hardened security, and clean API integration with ERPs." },
      { q: "Can our marketing team update pages, banners, and products without calling developers?", a: "Yes. Every corporate website and store includes an intuitive Headless CMS or custom admin panel with role-based permissions, Bangla/English content toggles, SEO meta controls, and hands-on team training." },
      { q: "Can you integrate local Bangladeshi payment gateways and courier APIs?", a: "Yes. We natively integrate SSLCommerz, direct bKash and Nagad APIs, aamarpay, Shurjopay, Stripe, and PayPal—alongside automated Pathao, Steadfast, RedX, and Paperfly booking and live tracking webhooks." },
      { q: "Can you replatform our existing WooCommerce, Magento, or Shopify site without losing Google rankings?", a: "Yes. We execute a structured migration checklist preserving customer records, order history, canonical tags, structured Product/Organization JSON-LD, and full 301 URL redirect maps—typically lifting organic traffic via faster Core Web Vitals." },
      { q: "Do you integrate server-side Meta CAPI, Google Analytics 4 (GA4), and CRO tracking?", a: "Yes. We configure clean GTM data layers, GA4 enhanced e-commerce funnels, and server-side Meta Conversions API (CAPI) so your paid ads retain accurate attribution despite browser cookie blockers." },
      { q: "How long does it take to launch a corporate website or custom e-commerce platform?", a: "High-craft corporate websites with Headless CMS typically launch in 3 to 6 weeks; custom ERP-connected e-commerce platforms and replatforming projects generally launch in 5 to 10 weeks with full source-code ownership." },
    ],
  },
  {
    slug: "mobile-apps", name: "Android & iOS Mobile Apps", icon: "smartphone", kind: "mobile", tone: "lavender",
    headline: ["Built for Real Devices.", "Engineered to Sync Anywhere."],
    summary: "ISO 27001-certified Android and iOS mobile app development in Bangladesh—building Flutter, React Native, Kotlin, and Swift apps with offline-first SQLCipher sync, OWASP security, bKash/SSLCommerz payments, and smooth Play Store/App Store launches.",
    introduction: "Android & iOS Mobile App Development by Suffix IT Limited delivers production-grade consumer, fintech, e-commerce, and enterprise field apps from Dhaka, Bangladesh. Engineered in Flutter, React Native, native Kotlin, and Swift, our mobile apps combine 60fps UX, AES-encrypted offline SQLite sync for weak 4G zones, idempotent bKash/Nagad/card payments, OWASP MASVS security, and end-to-end Google Play & Apple App Store publishing with 100% source-code and store-account ownership.",
    outcome: "Smooth 60fps performance across flagship and budget smartphones—even when mobile data drops.",
    benefits: [
      "Flutter, React Native, or native Kotlin/Swift chosen honestly for your hardware & budget",
      "Offline-first SQLite + SQLCipher encrypted outbox sync built for weak rural 4G networks",
      "OWASP MASVS security: Android KeyStore, iOS Keychain, SSL pinning & biometric login",
      "100% ownership of source code plus direct Google Play & Apple App Store publishing",
    ],
    capabilities: [
      { title: "Cross-Platform Flutter & React Native Apps", text: "Ship crisp 60fps Android and iOS apps from a single shared codebase—cutting time-to-market by 40% for D2C commerce, booking, and SaaS platforms.", deliverables: ["Figma mobile design system", "Shared Flutter/RN codebase", "Push alerts & deep links"] },
      { title: "Native Kotlin, Swift & Enterprise Field Apps", text: "Engineer rugged field-force, logistics, healthcare, and IoT apps with background GPS, BLE/NFC hardware links, barcode scanning, and offline SQLCipher storage.", deliverables: ["Encrypted offline SQLite sync", "Anti-spoof GPS & camera proof", "Budget-Android optimization"] },
      { title: "bKash, Card Payments & ERP/API Backends", text: "Connect mobile frontends to scalable Node.js/Java/Python microservices, Rupantar ERP, and idempotent bKash, Nagad, SSLCommerz, or Stripe webhooks.", deliverables: ["Idempotent MFS/card flows", "Biometric & OAuth2/JWT auth", "Real-time API & WebSockets"] },
      { title: "Store Compliance, QA & Managed Releases", text: "Eliminate Play Store and App Store rejections with compliant permission declarations, automated device-farm QA, Crashlytics telemetry, and CI/CD Fastlane releases.", deliverables: ["Play Store & App Store launch", "Managed Play / ABM enterprise", "Crash & SLA monitoring"] },
    ],
    questions: [
      { q: "Should we build our Android and iOS app with Flutter, React Native, or Native Kotlin/Swift?", a: "For most consumer, e-commerce, booking, and B2B apps, Flutter or React Native delivers near-native 60fps performance while cutting development and maintenance costs by 35–45%. We recommend native Kotlin/Swift when your app relies heavily on low-level Bluetooth/IoT firmware, complex background telemetry, or strict banking SDKs." },
      { q: "How do Suffix IT mobile apps work reliably in rural Bangladesh or weak 4G areas?", a: "We architect offline-first mobile databases using SQLite/Room with an outbox queue (`PENDING` to `SYNCED`) and AES SQLCipher encryption. Users keep capturing orders, forms, or photos offline, and background workers sync cleanly without duplicate records or data loss once signal returns." },
      { q: "How do you prevent failed or 'orphan' bKash, Nagad, or card payments on unstable mobile networks?", a: "Our backend acts as the single source of truth using idempotent webhook verification and status-query reconciliation against bKash, Nagad, SSLCommerz, and Stripe—ensuring a dropped 4G screen never leaves a debited wallet uncredited." },
      { q: "How do you secure enterprise and FinTech mobile apps against data leaks or rooted phones?", a: "We follow OWASP MASVS security standards: hardware-backed Android KeyStore and iOS Keychain token storage, BiometricPrompt/FaceID login with safe fallbacks, SSL certificate pinning, SQLCipher local encryption, and Play Integrity / jailbreak detection." },
      { q: "Will you handle Google Play Store and Apple App Store approval—and who owns the accounts?", a: "Yes. We prepare compliant privacy declarations, background-location justifications, and reviewer sandbox accounts so apps pass Apple and Google review smoothly—and we publish directly under your own corporate Google Play and Apple Developer accounts with 100% source-code ownership." },
      { q: "Can our mobile app integrate directly with Rupantar ERP, SAP, or our existing backend?", a: "Yes. We build clean REST/GraphQL gateways, push notification pipelines (FCM/APNs), and bi-directional sync layers connecting your mobile app natively to Rupantar ERP, Suffix E-Commerce, SAP, Odoo, or legacy databases." },
      { q: "How long does it take to design, build, and launch a custom Android & iOS app?", a: "Focused MVPs and companion customer apps typically launch on both Google Play and the App Store in 6 to 10 weeks; complex offline-first enterprise or fintech apps generally take 10 to 16 weeks with weekly TestFlight and Android beta builds." },
    ],
  },
  {
    slug: "iot-solutions", name: "IoT Solutions", icon: "cpu", kind: "iot", tone: "sky",
    headline: ["Connect your devices.", "Understand your operations."],
    summary: "Bring connected hardware, monitoring and business software together for a clearer view of what is happening.",
    introduction: "Device data becomes useful when it reaches the people making decisions. We connect industrial IoT requirements with practical dashboards and operational workflows.",
    outcome: "From a sensor reading to a useful decision.",
    benefits: ["Bring device activity into view", "Make monitoring easier to understand", "Connect operational data with business workflows"],
    capabilities: [
      { title: "Device connectivity", text: "Plan how the hardware in your environment communicates with your software.", deliverables: ["Device requirements", "Connectivity planning", "Data interfaces"] },
      { title: "Monitoring dashboards", text: "Present readings and activity in a way your operators can use.", deliverables: ["Operational views", "Status reporting", "Data visualisation"] },
      { title: "Alerts & workflows", text: "Define how teams respond when readings or conditions need attention.", deliverables: ["Alert rules", "Notification flows", "Response requirements"] },
      { title: "System integration", text: "Connect monitoring with the wider systems your organisation uses.", deliverables: ["API connections", "Data storage planning", "Integration checks"] },
    ],
    questions: [
      { q: "Can you work with our existing devices?", a: "We first review their protocols, connectivity and access to data before proposing a technical approach." },
      { q: "Can you create a monitoring dashboard?", a: "Dashboards can be designed around the readings, history and operational decisions your team needs." },
      { q: "Where do we start with an IoT project?", a: "Start with the operational problem, site conditions and available hardware. That helps us define a useful pilot scope." },
    ],
  },
  {
    slug: "cloud-hosting", name: "Cloud & Hosting Solutions", icon: "cloud", kind: "cloud", tone: "blue",
    headline: ["Sub-5ms Local BDIX.", "Global Cloud Scale."],
    summary: "ISO 27001-certified enterprise cloud computing, BDIX NVMe private hosting, and managed AWS/Azure/GCP services in Bangladesh—with VAT-compliant BDT invoicing, data residency, zero-downtime migrations, and 99.98% uptime SLAs.",
    introduction: "Cloud & Hosting Solutions by Suffix IT Limited powers secure, scalable, and high-performance digital infrastructure for Bangladesh enterprises and global apps from Dhaka. Whether you need sub-5ms Tier-3 aligned BDIX NVMe private cloud with local data residency and BDT Mushak invoicing, or FinOps-optimized managed AWS, Azure, and Google Cloud Kubernetes clusters, our certified cloud engineers manage security hardening, auto-scaling, and 24/7 NOC monitoring end-to-end.",
    outcome: "Predictable cloud economics, sub-5ms domestic BDIX latency, and 99.98% uptime backed by 24/7 Dhaka DevOps.",
    benefits: [
      "Tier-3 aligned BDIX NVMe private cloud (< 5ms domestic RTT) with local data residency",
      "Managed AWS, Azure & GCP Kubernetes engineering with 25–40% FinOps cost optimization",
      "VAT-compliant local BDT invoicing eliminates USD corporate credit-card endorsement bottlenecks",
      "Zero-downtime blue-green/CDC migrations, Cloudflare WAF & < 15-min P1 NOC response",
    ],
    capabilities: [
      { title: "Managed BDIX Private Cloud & NVMe Hosting", text: "Host ERPs, local e-commerce, banking portals, and corporate apps inside Tier-3 aligned Dhaka data centers with 1Gbps BDIX peering, local data residency, and flat BDT billing.", deliverables: ["NVMe KVM & private clusters", "Sub-5ms BDIX routing", "VAT-compliant BDT billing"] },
      { title: "Managed AWS, Azure, GCP & Hybrid Cloud", text: "Architect multi-AZ VPCs, Docker/Kubernetes (EKS/AKS) clusters, Terraform Infrastructure-as-Code, and hybrid setups pairing local PII databases with global CDN edge caching.", deliverables: ["Multi-AZ Terraform IaC", "Auto-scaling Kubernetes", "Hybrid local + global cloud"] },
      { title: "Zero-Downtime Cloud & Server Migrations", text: "Migrate legacy on-premise servers, cPanel hosts, or live SQL databases safely via off-peak blue-green cutovers and CDC replication with zero lost transactions.", deliverables: ["Dependency & sizing audit", "Blue-green / CDC cutover", "Verified rollback runbooks"] },
      { title: "24/7 Managed DevOps, WAF Security & FinOps", text: "Protect workloads with Cloudflare WAF/DDoS defense, TLS 1.3 automation, OS kernel patching, Prometheus/Grafana alerts, and monthly cloud spend rightsizing.", deliverables: ["24/7 NOC observability", "OS hardening & SSL auto-renew", "Monthly FinOps cost audits"] },
    ],
    questions: [
      { q: "Should our organization choose local BDIX cloud hosting in Dhaka or AWS / Azure / GCP?", a: "If your primary users are in Bangladesh (ERPs, local e-commerce, corporate portals, healthcare, or regulated banking data requiring local residency), Tier-3 aligned BDIX NVMe cloud cuts latency from 90–150ms down to under 5ms with predictable BDT billing. For global multi-region SaaS or advanced AI PaaS, we manage AWS, Azure, or hybrid architectures combining both." },
      { q: "Do you provide VAT-compliant BDT invoicing to avoid USD corporate card limits?", a: "Yes. Suffix IT provides local, NBR VAT-compliant BDT invoices payable via bank EFT/RTGS or account-payee cheque for managed hosting, private cloud, and infrastructure retainers—eliminating USD dual-currency card limit headaches." },
      { q: "Can you migrate our live website, ERP, or multi-terabyte database without downtime?", a: "Yes. We execute rehearsed blue-green and Change Data Capture (CDC) database-shadowing migrations during off-peak Dhaka windows, validating data parity and DNS cutover so daily operations keep running uninterrupted." },
      { q: "How do you handle sudden traffic spikes during Eid flash sales or national campaigns?", a: "Our containerized Docker/Kubernetes topologies combine Cloudflare edge caching, read-replica load balancing, and horizontal auto-scaling so your site absorbs 10x traffic surges cleanly without paying for idle servers year-round." },
      { q: "What security and uptime SLA come with Suffix IT's managed hosting?", a: "All managed cloud environments align with ISO 27001:2022 and ISO 20000-1:2018—featuring next-gen WAF/DDoS protection, automated SSL/TLS 1.3, isolated VLANs, off-server daily backups, 24/7 Prometheus/Grafana alerting, and 99.98% uptime SLAs." },
      { q: "Can you optimize our existing AWS or Azure bill if our USD cloud costs are spiraling?", a: "Yes. Our cloud FinOps audits routinely uncover oversized EC2/RDS instances, unattached volumes, and egress leaks—cutting monthly AWS/Azure/GCP spend by 25% to 40% while improving performance." },
      { q: "Do we keep full root ownership of our domains, cloud accounts, and data?", a: "Always. Domains, SSL keys, cloud IAM root credentials, Terraform IaC repositories, and backups stay 100% under your company's ownership with full administrative transparency." },
    ],
  },
  {
    slug: "storage-backup", name: "Storage & Backup Solutions", icon: "database", kind: "backup", tone: "mint",
    headline: ["Ransomware-Proof Backups.", "Verified 15-Minute Recovery."],
    summary: "ISO 27001-certified enterprise data storage, 3-2-1-1-0 immutable backups, Veeam/Synology/SAN architecture, and Disaster Recovery (DRaaS) in Bangladesh—protecting ERPs and databases from ransomware, hardware failure, and outages.",
    introduction: "Storage & Backup Solutions by Suffix IT Limited protects mission-critical corporate databases, ERPs, virtual machines, and file servers in Bangladesh against ransomware, hardware faults, and site disasters. Built around the 3-2-1-1-0 golden rule—combining enterprise SAN/NAS arrays (Dell, HPE, Synology, TrueNAS ZFS), Veeam Hardened Immutable Repositories (WORM/S3 Object Lock), local Dhaka offsite DRaaS replication, and quarterly sandbox restore drills—we turn backups into guaranteed business continuity aligned with ISO 27001 and Bangladesh Bank ICT Security Guidelines.",
    outcome: "Zero ransomware backup compromise, verified RTO/RPO recovery drills, and audit-ready data availability.",
    benefits: [
      "3-2-1-1-0 immutable WORM & S3 Object-Lock vaults—untouchable even if Domain Admin is breached",
      "Enterprise SAN, Synology RackStation & TrueNAS ZFS arrays hardened for Dhaka power grids",
      "Veeam Instant VM Recovery & local BDIX offsite DRaaS hit aggressive 15-minute RTO targets",
      "Quarterly automated restore verification drills & audit logs aligned with ISO 27001 / BB ICT",
    ],
    capabilities: [
      { title: "Enterprise SAN, Synology NAS & TrueNAS ZFS Storage", text: "Size and deploy high-IOPS Fibre Channel/iSCSI SANs, RAID-6 Synology RackStation NAS, and TrueNAS ZFS arrays with Btrfs snapshots and Online-UPS power protection.", deliverables: ["Capacity & IOPS sizing", "RAID-6 SAN/NAS deployment", "AES-256 encryption at rest"] },
      { title: "3-2-1-1-0 Ransomware-Proof Immutable Backups", text: "Orchestrate Veeam Hardened Linux Repositories and S3 Object-Locked immutable vaults isolated from your primary Active Directory with strict off-domain MFA.", deliverables: ["WORM immutable vaults", "Off-domain RBAC & MFA", "Automated SQL/ERP backups"] },
      { title: "Offsite BDIX Replication & Disaster Recovery (DRaaS)", text: "Replicate live VMware, Hyper-V, Proxmox, Oracle, MS SQL, and PostgreSQL workloads to a secondary Dhaka DR site for fast failover without international bandwidth lag.", deliverables: ["RTO / RPO BIA design", "Encrypted offsite DRaaS", "Instant VM failover runbooks"] },
      { title: "Automated Restore Drills & Compliance Auditing", text: "Eliminate silent backup corruption via automated sandbox testing (SureBackup), signed quarterly disaster recovery reports, and 24/7 backup failure NOC alerts.", deliverables: ["Quarterly sandbox restore tests", "ISO 27001 / BB ICT audit logs", "24/7 backup job monitoring"] },
    ],
    questions: [
      { q: "Why do standard NAS or shared-folder backups fail against modern ransomware?", a: "Modern ransomware actively scans corporate networks to encrypt or delete mapped NAS drives and backup consoles. Suffix IT prevents this using the 3-2-1-1-0 architecture with WORM/S3 Object-Lock immutable repositories isolated completely from Active Directory—so neither malware nor a stolen admin credential can alter or delete locked snapshots." },
      { q: "What is the 3-2-1-1-0 backup rule and how does Suffix IT implement it?", a: "It keeps 3 copies of your data across 2 different storage media, with 1 offsite copy in a secondary Dhaka or cloud DR facility, 1 immutable air-gapped/object-locked copy resistant to ransomware, and 0 recovery errors verified through automated sandbox restore testing." },
      { q: "Which storage hardware and backup platforms do you deploy and support in Bangladesh?", a: "We design, deploy, and manage Dell PowerStore/EMC, HPE, and Lenovo SANs, Synology Enterprise RackStation NAS (Btrfs/RAID-6), TrueNAS ZFS appliances, Veeam Backup & Replication, and S3-compatible immutable cloud object storage." },
      { q: "How fast can we recover our ERP or SQL database after a server crash (RTO & RPO)?", a: "Depending on your Business Impact Analysis (BIA), our Veeam Instant VM Recovery and continuous local BDIX replication achieve Recovery Time Objectives (RTO) as low as 15 minutes and near-zero Recovery Point Objectives (RPO) for Tier-1 financial and ERP servers." },
      { q: "Does your backup and DR setup meet ISO 27001 and Bangladesh Bank ICT Security Guidelines?", a: "Yes. We provide encrypted backups in transit and at rest (AES-256), off-domain access controls, documented BCP/DR runbooks, and signed quarterly sandbox restore drill logs required for ISO 27001, financial, and Bangladesh Bank ICT audits." },
      { q: "Can you back up Microsoft 365, Google Workspace, VMware, Proxmox, Oracle, and MS SQL?", a: "Yes. We protect hybrid estates—including on-premise VMware/Hyper-V/Proxmox clusters, Oracle/MS SQL/PostgreSQL databases, Linux/Windows file servers, and cloud SaaS data (Microsoft 365 & Google Workspace)—from one unified console." },
      { q: "How do you guarantee our backups will actually restore when an emergency happens?", a: "A backup isn't real until tested. We run automated isolated sandbox verification (SureBackup) to boot backed-up VMs and validate database consistency automatically—alerting our 24/7 NOC immediately if any job or checksum fails." },
    ],
  },
  {
    slug: "erp-consulting", name: "ERP Consulting & Implementation", icon: "target", kind: "erp", tone: "lavender",
    headline: ["Fix the Process First.", "Deploy ERP Without Failure."],
    summary: "Enterprise ERP consulting, Business Process Re-Engineering (BPR), data cleansing, NBR VAT/Mushak localization, and phased implementation in Bangladesh—for Rupantar ERP, Odoo, SAP, and legacy ERP rescue.",
    introduction: "ERP Consulting & Implementation by Suffix IT Limited helps manufacturing plants, RMG groups, trading houses, and multi-company enterprises in Bangladesh avoid the 55–75% ERP failure trap. Our senior Dhaka functional consultants lead As-Is/To-Be Business Process Re-Engineering (BPR), Chart of Accounts & NBR VAT (Mushak-6.1/6.2/6.3/9.1) localization, master-data cleansing, exception-driven UAT, and phased go-lives with 3–6 months of dedicated hypercare.",
    outcome: "High departmental adoption, audit-ready Mushak/GL books, and zero parallel Excel spreadsheets.",
    benefits: [
      "As-Is vs. To-Be Business Process Re-Engineering (BPR) prevents digitizing broken workflows",
      "Strict pre-launch master-data cleansing eliminates Garbage-In-Garbage-Out (GIGO) stock errors",
      "Native NBR VAT (Mushak-6.3, 6.1/6.2, 9.1), VDS/TDS & Bonded Warehouse localization",
      "Exception-tested UAT, Bangla/English role training & local Dhaka post-go-live hypercare",
    ],
    capabilities: [
      { title: "Business Process Re-Engineering (BPR) & Gap Analysis", text: "Audit finance, procurement, Back-to-Back LC, BOM/subcontracting, and inventory handovers across departments to design clean To-Be SOPs before touching software.", deliverables: ["As-Is / To-Be process maps", "Fit-gap & TCO assessment", "Phased ERP blueprint"] },
      { title: "NBR VAT, Mushak & Statutory Localization", text: "Configure Chart of Accounts, cost centers, Mushak-6.1/6.2/6.3/9.1 registers, VDS/TDS rules, and Bonded Warehouse reconciliation across Rupantar ERP or global ERPs.", deliverables: ["Localized CoA & tax rules", "Mushak & bond audit templates", "Multi-company consolidation"] },
      { title: "Master-Data Cleansing & Opening-Balance Migration", text: "Deduplicate SKU codes, BOMs, vendor/dealer lists, and physical opening stock balances—running parallel shadow closings to verify 100% financial parity before cutover.", deliverables: ["Cleansed SKU & ledger masters", "ETL migration validation", "Parallel trial-balance sign-off"] },
      { title: "Exception-Driven UAT, Change Management & Rescue", text: "Stress-test real operational exceptions (partial shipments, returns, fabric rejections), train floor and finance teams in Bangla/English, and rescue stalled ERP projects.", deliverables: ["Real-world UAT scripts", "Role-based user manuals", "3–6 month Dhaka hypercare"] },
    ],
    questions: [
      { q: "Why do most ERP implementations fail in Bangladesh, and how does Suffix IT prevent it?", a: "Most ERP projects fail due to rushing software setup without Business Process Re-Engineering (BPR), migrating dirty Excel master data, ignoring Bangladesh NBR Mushak VAT compliance, or treating staff training as a one-day formality. Suffix IT prevents failure through structured As-Is/To-Be BPR, strict data cleansing, real-world exception UAT, phased rollouts, and 3–6 months of Dhaka hypercare." },
      { q: "Do you consult only on Rupantar ERP, or also on Odoo, SAP, Oracle, and legacy ERP rescue?", a: "We provide vendor-honest ERP consulting. We implement and customize our flagship Rupantar ERP, advise on platform selection and NBR VAT localization for Odoo, SAP, or Dynamics ecosystems, and regularly audit and rescue stalled third-party ERP deployments." },
      { q: "Can we implement ERP in phases instead of a risky all-at-once big-bang launch?", a: "Yes—we strongly recommend phased rollouts. Most manufacturing and trading groups launch Phase 1 (Core Finance, NBR VAT, Procurement & Inventory) in 4–8 weeks to win quick ROI, then layer Phase 2 (Manufacturing BOM, HCM/Payroll, ODMS, or Field Force) cleanly." },
      { q: "How do you handle messy historical spreadsheets and opening stock/ledger data migration?", a: "Our data-migration specialists run structured deduplication and validation templates weeks before cutover—reconciling physical warehouse counts, open POs, and customer/vendor aging balances with a parallel Trial Balance sign-off before go-live." },
      { q: "Can you localize global or custom ERPs for Bangladesh NBR VAT (Mushak) and Bonded Warehouses?", a: "Yes. We map Mushak-6.1, 6.2, 6.3, 6.10, and 9.1 registers, VDS/TDS withholdings, Back-to-Back LC accounting, and RMG Bonded Warehouse utilization tracking so your finance team never maintains duplicate manual books." },
      { q: "How do you ensure mid-management and factory staff actually adopt the ERP?", a: "We establish joint client-vendor project champions, conduct hands-on role-based workshops in Bangla and English using real company transactions (not toy demos), and keep Dhaka hypercare consultants on hand during the first several month-end closings." },
      { q: "What should our leadership team prepare before an ERP discovery consultation?", a: "Simply bring a list of your active business units/sister concerns, top 3 reporting bottlenecks (such as stock discrepancies, month-end close delays, or Mushak compliance), and your current software or Excel tools—our architects guide the rest." },
    ],
  },
  {
    slug: "seo", name: "Technical SEO & GEO Growth", icon: "megaphone", kind: "seo", tone: "sky",
    headline: ["Rank #1 on Google.", "Get Cited by AI Search."],
    summary: "Engineering-led Technical SEO, E-Commerce SEO, Local SEO, and Generative Engine Optimization (GEO) in Bangladesh—shipping real Core Web Vitals code fixes, JSON-LD entity schema, llms.txt, and BOFU content that ranks on Google, ChatGPT, Perplexity, and AI Overviews.",
    introduction: "Technical SEO & GEO Growth by Suffix IT Limited bridges the gap between SEO strategy and real software engineering in Dhaka, Bangladesh. Instead of handing you a 50-page PDF audit that never gets built, our full-stack SEO engineers deploy Core Web Vitals optimizations, clean Next.js/WordPress/Shopify rendering, `@graph` JSON-LD entity schema, `llms.txt` AI discovery files, and human-edited E-E-A-T content—driving measurable organic leads across Google Search, Google AI Overviews, ChatGPT, and Perplexity.",
    outcome: "Real code shipped—not unused PDF audits—turning organic search and AI answers into compounding pipeline.",
    benefits: [
      "Engineering-led Technical SEO: we fix Core Web Vitals, crawl bloat & JS rendering directly in code",
      "Generative Engine Optimization (GEO): get recommended in ChatGPT, Perplexity & Google AI Overviews",
      "E-Commerce & Local Dhaka SEO: eliminate filter duplicate bloat and dominate Google Map Pack",
      "100% White-Hat E-E-A-T content & transparent GA4 / Search Console lead attribution—zero PBN spam",
    ],
    capabilities: [
      { title: "Technical SEO & Core Web Vitals Engineering", text: "Fix JavaScript/React/Next.js crawlability, LCP/INP/CLS speed bottlenecks, broken canonicals, XML sitemaps, hreflang, and server log crawl waste directly in production code.", deliverables: ["Full technical & crawl audit", "95+ Core Web Vitals fixes", "Clean canonical & index rules"] },
      { title: "Generative Engine Optimization (GEO / AEO)", text: "Engineer your brand entity to win Share of Answer inside ChatGPT Search, Perplexity, Gemini, and Google AI Overviews via `@graph` JSON-LD, `llms.txt`, and claim-led BOFU hubs.", deliverables: ["Entity @graph JSON-LD schema", "Official llms.txt architecture", "AI citation & SoA tracking"] },
      { title: "E-Commerce & Local Bangladesh SEO", text: "Resolve multi-thousand SKU faceted filter bloat on WooCommerce, Shopify, and custom stores while capturing high-intent Dhaka/Bangladesh Google Business Profile Map Pack searches.", deliverables: ["Category & SKU schema SEO", "GBP Map Pack optimization", "Faceted filter index control"] },
      { title: "Human E-E-A-T Content & GA4 Attribution", text: "Publish subject-matter-expert comparison guides, localized commercial landing pages, and digital PR authority backed by monthly Search Console, GA4, and pipeline ROI dashboards.", deliverables: ["BOFU keyword & topic clusters", "Human-edited E-E-A-T copy", "Live GA4 & GSC ROI reports"] },
    ],
    questions: [
      { q: "How is Suffix IT's SEO & GEO service different from typical SEO agencies in Dhaka?", a: "Most SEO agencies only hand over spreadsheet audits and cannot touch Next.js, React, or server code—leaving critical speed and schema fixes undeployed. Because Suffix IT is an ISO-certified software engineering firm, our team implements Technical SEO, Core Web Vitals, JSON-LD `@graph` schema, and GEO architecture directly in production alongside human E-E-A-T content." },
      { q: "What is Generative Engine Optimization (GEO) and why does it matter now?", a: "GEO (Generative Engine Optimization) optimizes your website's technical structure, entity schema, `llms.txt`, and answer-first content so AI search engines—ChatGPT Search, Perplexity, Google AI Overviews, Gemini, and Claude—cite and recommend your brand directly when B2B or retail buyers ask buying questions." },
      { q: "Do you guarantee #1 Google rankings in 30 days?", a: "No ethical white-hat SEO partner can guarantee instant #1 rankings in 30 days—agencies promising that rely on risky spam backlinks or PBNs that trigger Google penalties. We deliver measurable technical fixes in month 1, compounding keyword and AI-citation growth in months 3 to 6, and full GA4 lead attribution." },
      { q: "Can you optimize complex React, Next.js, WooCommerce, or Shopify e-commerce stores?", a: "Yes. We solve modern JS/SSR indexing gaps on Next.js/React apps as well as faceted navigation duplicate-URL bloat, slow LCP media, and rich Product/Review Schema across thousands of SKUs on Shopify, WooCommerce, and custom stores." },
      { q: "Is your content AI-generated spam or written for Google E-E-A-T compliance?", a: "Every page is backed by live competitor keyword research and crafted into humanized, domain-accurate, answer-first copy aligned with Google's E-E-A-T guidelines—zero thin AI fluff." },
      { q: "Do you handle Local SEO and Google Business Profile (GBP) optimization in Bangladesh?", a: "Yes. We optimize Google Business Profiles, NAP citations, localized Bangla/English service pages, and review velocity workflows safely within Google's guidelines to win high-intent local Map Pack calls." },
      { q: "How do you report SEO & GEO performance each month?", a: "You get transparent live dashboards tracking Google Search Console impressions/clicks, non-branded BOFU rankings, Core Web Vitals scores, AI citation Share of Answer, and GA4 organic form/call conversions." },
    ],
  },
  {
    slug: "dedicated-teams", name: "Dedicated Teams & Staff Augmentation", icon: "handshake", kind: "team", tone: "mint",
    headline: ["Vetted Senior Squads.", "Embedded in 48 Hours."],
    summary: "ISO 27001-certified IT staff augmentation and dedicated software development teams in Bangladesh—embedding vetted senior full-stack, mobile, AI, DevOps, and QA engineers directly into your Slack, Jira, and GitHub with 100% IP ownership.",
    introduction: "Dedicated Teams & Staff Augmentation by Suffix IT Limited gives CTOs, startups, and global enterprises immediate access to pre-vetted senior software engineers, cloud architects, AI/ML specialists, and QA squads in Dhaka, Bangladesh—without 3-month hiring cycles, EOR payroll complexity, or freelance attrition risk. Backed by ISO 9001, ISO 27001, and ISO 20000-1 controls, our engineers embed directly into your daily sprints with core-hour EU/UK/US/MENA overlap, Work-Made-for-Hire IP assignment, and a 7-day risk-free trial.",
    outcome: "Zero hiring overhead, zero attrition shock, and senior engineers shipping production PRs in your repo from Week 1.",
    benefits: [
      "48-hour candidate shortlists screened for both system architecture and proactive English",
      "Direct Slack/Teams, Jira/Linear & GitHub/GitLab embedding with EU/UK/MENA/US overlap",
      "ISO 27001 endpoint security, VPN/MFA repo controls & airtight Work-Made-for-Hire IP rights",
      "7-day risk-free trial, zero local payroll/EOR overhead & institutional attrition continuity",
    ],
    capabilities: [
      {
        title: "Full-Stack & Backend Engineering Squads",
        text: "Embed senior engineers fluent in TypeScript, React, Next.js, Node.js, NestJS, Java/Spring Boot, Go, Python, .NET, and PostgreSQL microservice architectures.",
        deliverables: ["Production-ready PRs & APIs", "Clean modular frontend UIs", "Database & query tuning"],
      },
      {
        title: "Android, iOS & Cross-Platform Mobile Pods",
        text: "Scale mobile velocity with dedicated Flutter, React Native, Kotlin, and Swift developers skilled in offline SQLite sync, MFS/Stripe payments, and OWASP security.",
        deliverables: ["60fps Flutter / Native apps", "Offline SQLCipher sync", "CI/CD store releases"],
      },
      {
        title: "AI, Data, DevOps & Cloud Architects",
        text: "Augment your team with LLM/RAG AI engineers, AWS/Azure/GCP Kubernetes architects, and Terraform infrastructure specialists automating CI/CD and zero-downtime releases.",
        deliverables: ["Terraform & Kubernetes IaC", "RAG & AI agent pipelines", "99.98% cloud observability"],
      },
      {
        title: "Dedicated QA Automation & Performance Engineers",
        text: "Protect release velocity with embedded SDETs writing Playwright, Cypress, Appium, and k6 load-test suites wired directly into your GitHub Actions or GitLab CI gates.",
        deliverables: ["Automated Playwright suites", "API & k6 stress tests", "Zero-defect release gates"],
      },
    ],
    questions: [
      {
        q: "How quickly can a dedicated engineer or full squad from Suffix IT start?",
        a: "Following a 20-minute technical alignment call, we share pre-vetted senior candidate profiles within 24 to 48 hours. You interview candidates directly, and approved engineers onboard into your repos and sprints within days.",
      },
      {
        q: "How do you handle time-zone overlap and English communication with global teams?",
        a: "From Dhaka (UTC+6), we maintain 4+ hours of live daily overlap with Europe, the UK, the Middle East, and APAC, plus dedicated morning/evening sync windows for US East Coast teams. Every candidate is screened for clear spoken English and proactive blocker reporting—backed by crisp async Jira and GitHub documentation.",
      },
      {
        q: "How do you protect our intellectual property (IP) and code security?",
        a: "All dedicated team engagements are governed by ISO 27001:2022 security practices, corporate NDAs, and explicit Work-Made-for-Hire global IP assignment agreements. Engineers work exclusively inside your MFA/VPN-protected GitHub, GitLab, and cloud environments.",
      },
      {
        q: "What happens if an engineer is not the right fit or leaves the project?",
        a: "Every placement includes a 7-day risk-free trial with free replacement if the technical or cultural fit isn't right. Long-term, Suffix IT buffers attrition risk through competitive local retention, documented code handovers, and seamless shadow replacements.",
      },
      {
        q: "Do we need a local entity or Employer of Record (EOR) in Bangladesh to hire through Suffix IT?",
        a: "No. Suffix IT handles all local employment contracts, BDT payroll, Bangladesh Labour Act compliance, statutory tax, festival bonuses, hardware provisioning, and office infrastructure under one transparent monthly invoice.",
      },
      {
        q: "How do we manage daily tasks, sprints, and code reviews with our dedicated team?",
        a: "Your engineers plug straight into your Slack/Microsoft Teams channels, Jira/Linear boards, and GitHub/GitLab pull-request workflows—joining your daily standups, sprint planning, and retrospectives just like in-house staff, with zero middleman friction.",
      },
      {
        q: "Can we scale team size up or down as our product roadmap evolves?",
        a: "Yes. You can start with 1–2 senior specialists for targeted Staff Augmentation or spin up a complete cross-functional Dedicated Squad (Tech Lead, Full-Stack, QA, DevOps), adjusting headcount smoothly with simple monthly notice.",
      },
    ],
  },
  {
    slug: "system-integration", name: "Consultancy & System Integration", icon: "layers", kind: "cloud", tone: "blue",
    headline: ["Disconnected Silos.", "One Real-Time Enterprise Bus."],
    summary: "Enterprise IT consultancy and system integration in Bangladesh—connecting legacy ERPs, core banking switches, biometric & POS hardware, SSO identity layers, and cloud SaaS via zero-data-loss API gateways and event queues.",
    introduction: "Consultancy & System Integration by Suffix IT Limited unites fragmented legacy databases, ERPs (SAP, Oracle, Odoo, Rupantar), banking payment rails, and physical factory/retail hardware into one resilient enterprise bus in Dhaka, Bangladesh. Using API Gateways, Change Data Capture (CDC), RabbitMQ/Kafka message queues, Dead-Letter Queues (DLQ), and Anti-Corruption Layers (ACL), we guarantee idempotent, zero-data-loss synchronization without locking legacy tables.",
    outcome: "Zero manual re-entry, zero dropped transactions, and full identity auditability across every connected system.",
    benefits: [
      "Event-driven Kafka/RabbitMQ queues + idempotency keys eliminate duplicate or dropped syncs",
      "Anti-Corruption Layers (ACL) & CDC bridge legacy SQL/SOAP ERPs without table locking",
      "Unified OAuth 2.0 / OIDC SSO (Keycloak, Entra ID) preserves user audit trails end-to-end",
      "Hardware-to-cloud bridges for ZKTeco biometrics, POS terminals, barcode/RFID & Modbus IoT",
    ],
    capabilities: [
      { title: "Enterprise IT Advisory & Integration Blueprinting", text: "Audit existing databases, legacy SOAP/SQL monoliths, network topologies, and security gaps to architect a decoupled integration roadmap with zero single points of failure.", deliverables: ["System & data-flow audit", "API & ACL architecture spec", "Risk & rollback playbook"] },
      { title: "API Gateways, Middleware & Event-Driven Queues", text: "Engineer high-throughput REST/GraphQL gateways, RabbitMQ/Kafka event brokers, Dead-Letter Queues (DLQ), and circuit breakers with automated replay and monitoring.", deliverables: ["Hardened API gateway", "Idempotent message queues", "DLQ alerting & replay UI"] },
      { title: "ERP, Banking, MFS & Legacy Database Sync", text: "Synchronize SAP, Oracle, Odoo, Rupantar ERP, ISO 8583 / local payment switches (bKash, Nagad, SSLCommerz, BEFTN), and e-commerce stores via log-based CDC and ETL.", deliverables: ["Bi-directional ERP bridges", "Banking & MFS reconciliation", "Zero-lock CDC pipelines"] },
      { title: "SSO Identity & Hardware-to-Software Integration", text: "Implement centralized SSO (Keycloak, Azure Entra ID) alongside real-time TCP/IP and serial connectors for biometric devices, weighbridges, POS printers, and industrial sensors.", deliverables: ["OAuth2/OIDC SSO federation", "Biometric & POS SDK bridges", "24/7 SLA sync observability"] },
    ],
    questions: [
      { q: "What systems can Suffix IT connect under Consultancy & System Integration?", a: "We integrate legacy ERPs (SAP, Oracle, Tally, Odoo, Rupantar ERP), core banking and payment switches (SSLCommerz, bKash, Nagad, BEFTN), e-commerce storefronts, CRMs, Active Directory/SSO providers, and physical hardware including ZKTeco/Hikvision biometrics, barcode/RFID scanners, weighbridges, and Modbus IoT gateways." },
      { q: "How do you guarantee zero data loss when a legacy ERP or network link goes offline?", a: "We never rely on fragile direct database triggers. Instead, we decouple systems using persistent RabbitMQ or Apache Kafka message queues, unique `idempotency_key` deduplication, exponential-backoff retries, and Dead-Letter Queues (DLQ) with instant NOC alerts so failed payloads are inspected and replayed cleanly with zero lost orders or duplicate entries." },
      { q: "How do you sync legacy ERPs or on-premise SQL databases without crashing or locking them?", a: "We deploy an Anti-Corruption Layer (ACL) paired with log-based Change Data Capture (CDC) or rate-limited proxy middleware—translating modern JSON/REST events into legacy schemas safely without heavy table-locking polling scripts." },
      { q: "Can you unify login and security (SSO) across both modern web apps and older internal tools?", a: "Yes. We implement centralized Identity Providers (Keycloak, Microsoft Entra ID/Azure AD, or Okta) behind an API Gateway that validates OAuth 2.0 / OIDC JWT tokens at the edge and forwards authenticated user context headers downstream for clean end-to-end audit trails." },
      { q: "Do you bridge physical hardware like biometric attendance, factory weighbridges, or POS peripherals?", a: "Yes. Our hardware-software integration engineers build reliable TCP/IP, RS-485/Modbus, BLE, and local agent connectors that push real-time biometric punch logs, weighbridge weights, and POS receipts straight into your cloud ERP." },
      { q: "Do you provide post-deployment monitoring and SLA management for live integrations?", a: "Yes. Integration pipelines are actively monitored with Prometheus/Grafana dashboards, latency/DLQ alerts, automated reconciliation reports, and ISO 20000-1 Dhaka SLA retainers." },
      { q: "How do we kick off an enterprise system integration engagement?", a: "We begin with a focused 1–2 week Architecture & Schema Discovery Sprint inspecting your source/target APIs, database schemas, and security perimeter—delivering an exact blueprint, timeline, and fixed milestone estimate." },
    ],
  },
  {
    slug: "call-center-services", name: "Call Center & Voice Services", icon: "phone", kind: "team", tone: "blue",
    headline: ["24/7 Trained Agents.", "Guaranteed SLA & QA."],
    summary: "BACCO-affiliated, ISO 27001-certified outsourced call center and BPO services in Bangladesh—operating 24/7 Bangla & English inbound help desks, e-commerce COD order confirmation, outbound telemarketing, voice blasts, and omnichannel live chat.",
    introduction: "Call Center & Voice Services by Suffix IT Limited provides turnkey managed contact center and BPO operations from our redundant Gulshan, Dhaka hub. Combining trained Bangla and English customer-care agents with our proprietary EzyComm ACD/IVR telephony platform, ISO 27001:2022 data protection, and shadow-trained reserve rosters, we deliver strict 80/20 pickup SLAs, higher First Contact Resolution (FCR), and lower e-commerce COD return losses—without you building a call center floor from scratch.",
    outcome: "Zero facility CAPEX, 100% recorded QA transparency, and measurable CSAT and FCR lift from Week 1.",
    benefits: [
      "BACCO-affiliated, ISO 27001 & ISO 20000-1 certified Dhaka floor with dual power & fiber",
      "Dedicated or shared 24/7 Bangla & neutral-English seats powered natively by EzyComm",
      "Specialized e-commerce COD order verification desks that slash Return-to-Origin (RTO)",
      "Shadow-trained reserve agent bench buffers churn while guaranteeing 80/20 pickup SLAs",
    ],
    capabilities: [
      { title: "24/7 Inbound Help Desk & Technical Support", text: "Operate branded Bangla and English customer care, billing inquiries, and Tier-1/Tier-2 tech support desks backed by strict 80% in 20-second answer SLAs and live wallboards.", deliverables: ["Dedicated or shared BPO seats", "Bilingual SOP & knowledge base", "Live SLA & FCR scorecards"] },
      { title: "E-Commerce COD Verification & Retention Desks", text: "Verify Cash-on-Delivery (COD) addresses and intent rapidly before courier booking to cut fake returns, while converting inbound inquiries and abandoned carts into orders.", deliverables: ["Rapid COD order confirmation", "Courier exception follow-ups", "Customer win-back calling"] },
      { title: "Outbound Telesales, Surveys & Voice Blasts", text: "Run compliant outbound lead qualification, appointment setting, payment reminders, telephone surveys, and 10k+/hr automated Bangla/English Voice Blast & IVR campaigns.", deliverables: ["Predictive dialer campaigns", "Managed 10k/hr voice blasts", "Daily conversion & CDR logs"] },
      { title: "Omnichannel Chat, Social Inbox & ISO 27001 QA", text: "Unify Facebook Messenger, WhatsApp, email, and live web chat alongside voice inside your Zendesk, Freshdesk, Salesforce, or EzyComm CRM—with 100% AES-256 call recording.", deliverables: ["Voice + WhatsApp + Messenger", "100% recorded QA calibration", "ISO 27001 PII masking"] },
    ],
    questions: [
      { q: "How is Call Center & Voice Services different from licensing EzyComm Call Center Software?", a: "With EzyComm software you run your own internal agents; with Call Center & Voice Services, Suffix IT operates the entire managed BPO contact center for you—providing trained Bangla/English agents, supervisors, QA auditors, redundant Gulshan floor infrastructure, 096XX SIP lines, and EzyComm telephony under one predictable monthly SLA." },
      { q: "What channels and languages do your managed contact center agents cover?", a: "Our agents deliver 24/7 coverage across inbound and outbound voice, Facebook Messenger, WhatsApp, email, and live web chat in natural Bangla and clear neutral English for domestic Bangladesh and international UK/US/EU/MENA customers." },
      { q: "How do you prevent BPO agent churn from hurting our First Contact Resolution (FCR) and CSAT?", a: "We pair structured nesting training and guided CRM knowledge bases with a shadow-trained reserve bench and weekly QA calibration sessions—so unexpected absenteeism or attrition never breaks your 80/20 answer SLA or customer quality." },
      { q: "Can your team handle high-volume e-commerce COD order confirmation and courier follow-ups?", a: "Yes. Our specialized e-commerce desks call COD buyers within minutes of checkout to verify addresses and intent, update Pathao/Steadfast/RedX delivery statuses, and handle exchanges—significantly lowering Return-to-Origin (RTO) shipping losses." },
      { q: "How do you protect sensitive banking, FinTech, or customer PII data on the call center floor?", a: "Our Dhaka contact center operates under ISO 27001:2022 controls with biometric floor access, clean-desk policies, role-based PII masking, MFA-protected VPN tunnels, and AES-256 encrypted call recordings." },
      { q: "Can your agents work directly inside our existing Zendesk, Freshdesk, Zoho, or custom ERP?", a: "Yes. Our managed agents can operate directly inside your existing ticketing or CRM portal, or work on our EzyComm platform connected via 200ms REST APIs for instant caller screen-pops." },
      { q: "How quickly can we launch a managed 5-seat or 50-seat support desk with Suffix IT?", a: "Shared-desk support and COD confirmation campaigns can launch in 5 to 7 business days; dedicated 24/7 branded teams with custom IVR scripting and CRM integration typically go live within 1 to 3 weeks." },
    ],
  },
  {
    slug: "bulk-sms", name: "Bulk SMS & WebRTC Services", icon: "message-square", kind: "team", tone: "lavender",
    headline: ["Managed A2P Messaging.", "BDIX-Hosted WebRTC."],
    summary: "End-to-end managed Bulk SMS operations, BTRC Masking registration, SMPP carrier routing, and BDIX-hosted private WebRTC video conferencing management in Bangladesh—engineered for sub-3-second OTPs and crystal-clear HD collaboration.",
    introduction: "Bulk SMS & WebRTC Services by Suffix IT Limited provides fully managed enterprise messaging and real-time video infrastructure operations from Dhaka, Bangladesh. Rather than leaving your IT team to wrestle with BTRC Masking paperwork, congested SMS routes, or local ISP CGNAT video drops, our telecom engineers manage direct SMPP carrier binds with automatic failover, Bangla Unicode campaign execution, and BDIX-connected SFU + coturn TURN/STUN WebRTC servers under 24/7 ISO 20000-1 SLAs.",
    outcome: "Zero BTRC filing friction, sub-3-second OTP reliability, and zero-lag private video rooms managed 24/7.",
    benefits: [
      "Done-for-you BTRC 11-character Masking Sender ID registration across GP, Robi, BL & Teletalk",
      "Managed SMPP v3.4 carrier binds with automatic operator failover & live DLR telemetry",
      "BDIX-hosted SFU media servers + local coturn TURN/STUN traverse ISP CGNATs smoothly",
      "Hands-on API integration into banking apps, ERPs, telehealth portals & e-commerce stores",
    ],
    capabilities: [
      { title: "BTRC Masking Filing & Managed SMS Campaigns", text: "Handle complete Trade License/TIN/MNO Brand Sender ID approvals (3–7 working days), DND scrubbing, Bangla Unicode optimization, and scheduled promotional/billing campaigns.", deliverables: ["BTRC Masking approvals", "Managed campaign execution", "Live DLR & ROI audit logs"] },
      { title: "Managed SMPP Aggregator & Priority OTP Routing", text: "Operate dedicated Transmitter/Receiver/Transceiver SMPP binds and REST endpoints with isolated OTP priority queues and automated carrier-congestion failover.", deliverables: ["Direct MNO SMPP routing", "< 3s priority OTP delivery", "Webhook & ERP integration"] },
      { title: "Managed BDIX WebRTC SFU & TURN/STUN Hosting", text: "Deploy, harden, and maintain private-cloud Mediasoup/Jitsi/FreeSWITCH SFU video servers and local Dhaka coturn relays for low-jitter HD audio/video behind strict firewalls.", deliverables: ["BDIX SFU & coturn hosting", "SSL/TLS & lobby hardening", "MOS voice/video QoS alerts"] },
      { title: "24/7 Telecom NOC Monitoring & API Support", text: "Proactively monitor SMS queue depth, operator DLR drops, WebRTC bandwidth, and automated recording storage with 99.95% uptime SLAs and responsive Dhaka engineers.", deliverables: ["24/7 NOC route monitoring", "Auto-scaling media nodes", "ISO 27001 encrypted logs"] },
    ],
    questions: [
      { q: "How is Bulk SMS & WebRTC Services different from buying the Bulk SMS & WebRTC software product?", a: "Our product provides the licensed or self-hosted software platform; our managed service handles the complete ongoing operations—BTRC Masking approvals, direct SMPP carrier routing and failover, campaign scheduling, API integration, and 24/7 BDIX WebRTC SFU/TURN server hosting and maintenance." },
      { q: "Do you handle BTRC Masking Sender ID registration with GP, Robi, Banglalink, and Teletalk?", a: "Yes. Our compliance team guides your Trade License, TIN/BIN, letterhead, and authorization filing across all Bangladeshi mobile operators—typically securing approved 11-character branded Masking IDs within 3 to 7 working days." },
      { q: "How do you guarantee sub-3-second OTP delivery during Eid or peak flash-sale blasts?", a: "We isolate transactional OTP traffic onto priority SMPP carrier binds with automatic failover across multiple operator routes, preventing promotional marketing blasts from ever delaying 2FA login or banking alert codes." },
      { q: "Why does local Dhaka / BDIX hosting matter for enterprise WebRTC video conferencing?", a: "Routing real-time WebRTC audio and video through international servers adds jitter and packet loss, and local ISP CGNATs frequently block peer-to-peer streams. Our BDIX-connected SFU media servers and local coturn TURN/STUN relays keep calls inside Bangladesh with crisp HD quality and full data sovereignty." },
      { q: "Can your engineers integrate SMS OTPs and WebRTC video rooms directly into our app or ERP?", a: "Yes. Our integration team wires REST/SMPP webhooks and embeddable WebRTC rooms straight into banking apps, Rupantar ERP, Suffix E-Commerce checkouts, hospital telehealth portals, and EdTech LMS platforms." },
      { q: "Do you manage both English and Bangla Unicode promotional SMS campaigns with DND compliance?", a: "Yes. We manage contact segmentation, DND/opt-out list scrubbing, Bangla character-count optimization, and post-campaign delivery-receipt (DLR) reporting so every taka spent is fully accounted for." },
      { q: "What uptime SLA and security standards back your managed messaging and WebRTC infrastructure?", a: "All managed infrastructure runs under ISO 27001:2022 and ISO 20000-1:2018 governance with TLS 1.3 encryption, IP-allowlisted API keys, 24/7 NOC monitoring, and 99.95% uptime SLAs." },
    ],
  },
  ...additionalServices,
];
export const getService = (slug: string) => serviceDetails.find((service) => service.slug === slug);
