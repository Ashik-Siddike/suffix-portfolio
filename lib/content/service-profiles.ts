import type { Service } from "@/lib/services";
import type { ProductWhyCardConfig } from "./product-profiles";
import type { TalentRole } from "@/components/services/detail/ServiceDetailTalentMatrixNagorik";
import type { ServiceTestimonialProfile } from "@/components/services/detail/ServiceDetailTestimonialsNagorik";

export interface ServiceSEOConfig {
  title: string;
  description: string;
  keywords: string[];
  serviceType: string;
  areaServed?: string[];
}

export interface ServiceAboutCardConfig {
  badge: string;
  heading: string;
  description: string;
  highlights: string[];
}

export interface ServiceProfileOverride {
  seo?: ServiceSEOConfig;
  aboutCard?: ServiceAboutCardConfig;
  faqSubtitle?: string;
  whyChoose?: ProductWhyCardConfig[];
  talentRoles?: TalentRole[];
  testimonial?: ServiceTestimonialProfile;
}

const serviceProfileOverrides: Record<string, ServiceProfileOverride> = {
  "custom-software": {
    seo: {
      title: "Custom Software Development Company | ISO 27001 Enterprise Apps — Suffix IT",
      description:
        "Suffix IT Limited delivers ISO 27001-certified custom software development for global enterprises—covering bespoke web platforms, legacy system modernization, enterprise API integrations, and full-IP dedicated squads.",
      keywords: [
        "custom software development company",
        "enterprise software development",
        "ISO 27001 software company",
        "bespoke business application development",
        "legacy software modernization",
        "dedicated software engineering team",
        "enterprise API and ERP integration services",
        "Suffix IT custom software engineering",
      ],
      serviceType: "Custom Software Development",
      areaServed: ["Worldwide"],
    },
    aboutCard: {
      badge: "ISO 27001 Enterprise Engineering",
      heading: "Engineered Around Your Real Workflows—With 100% Source-Code & IP Ownership.",
      description:
        "Whether you are replacing fragile spreadsheet operations, modernizing a legacy monolith step by step, or launching a multi-tenant SaaS platform, Suffix IT pairs clear discovery blueprints with senior engineers and automated testing.",
      highlights: [
        "Structured Discovery Sprint (SRS, ERD & wireframes) prevents scope creep",
        "Clean APIs connecting ERP, banking, biometric & cloud systems",
        "100% repository & IP ownership backed by ISO 27001 & 24/7 SLA",
      ],
    },
    faqSubtitle:
      "Clear answers on discovery sprints, fixed-scope vs. dedicated teams, legacy modernization, IP ownership, and enterprise SLAs.",
    talentRoles: [
      {
        id: "solution-architects",
        title: "Principal Solution & Cloud Architects",
        summary:
          "Translating complex corporate workflows into clear SRS blueprints, database ERDs, microservice topologies, and low-risk modernization roadmaps.",
        skills: ["System Architecture", "Relational Databases", "Microservices", "Multi-Cloud", "ISO 27001", "OpenAPI"],
        deliverable: "Signed SRS, architecture blueprint, and predictable delivery roadmap.",
      },
      {
        id: "fullstack-engineers",
        title: "Senior Full-Stack Application Engineers",
        summary:
          "Building responsive enterprise portals, multi-tenant SaaS apps, and high-throughput API backends with strict engineering standards.",
        skills: ["Modern Web Apps", "Typed APIs", "Backend Services", "Caching", "RBAC & Audit Logs"],
        deliverable: "Clean, modular, 100% client-owned codebase with weekly sprint demos.",
      },
      {
        id: "integration-modernization",
        title: "Legacy Modernization & Integration Specialists",
        summary:
          "Refactoring aging desktop or monolithic apps incrementally while wiring resilient bridges to ERPs, payment gateways, and hardware devices.",
        skills: ["Incremental Migration", "REST & GraphQL", "Event Queues", "Legacy ETL", "OAuth 2.0 / SSO", "Zero Downtime"],
        deliverable: "Safe incremental cutovers with 100% historical data parity.",
      },
      {
        id: "qa-devops",
        title: "Automated QA & DevOps Release Engineers",
        summary:
          "Guarding every production release with automated regression suites, load testing, containerized pipelines, and 24/7 SLA observability.",
        skills: ["Automated E2E QA", "CI/CD Pipelines", "Containers", "Load Testing", "Security Audits", "24/7 SLA"],
        deliverable: "99.98% production uptime and zero-defect sprint releases.",
      },
    ],
    testimonial: {
      headline: "Trusted by Enterprise CTOs & Operations Directors",
      subheadline:
        "How organizations replace brittle legacy tools and ship mission-critical custom software with Suffix IT.",
      quote:
        "Suffix IT took our tangled legacy workflows, mapped every approval rule during discovery, and delivered a clean, ISO-compliant web platform ahead of schedule. Having 100% code ownership and direct access to their architects made all the difference.",
      author: "Tanvir Ahmed",
      role: "Chief Technology & Operations Lead",
      company: "Enterprise Industrial & Distribution Group",
    },
  },
  "web-ecommerce": {
    seo: {
      title: "Web & E-Commerce Development Agency | Fast Websites & Headless Stores — Suffix IT",
      description:
        "Suffix IT Limited builds ISO 27001-certified corporate websites, headless CMS portals, custom online stores, and ERP-connected e-commerce platforms for global organizations.",
      keywords: [
        "web development company",
        "corporate website development agency",
        "headless web development",
        "custom ecommerce development company",
        "headless CMS portal development",
        "ecommerce replatforming agency",
        "Core Web Vitals speed optimization",
        "enterprise web portal development",
        "Suffix IT web and ecommerce engineering",
      ],
      serviceType: "Web & E-Commerce Development",
      areaServed: ["Worldwide"],
    },
    aboutCard: {
      badge: "95+ Core Web Vitals & CRO",
      heading: "Engineered for Sub-Second Speed, High-Concurrency Sales, and Zero-Friction Checkouts.",
      description:
        "Whether you need a fast corporate website with a headless CMS, an SEO-safe store migration, or an enterprise online shop synced live with payments, couriers, and multi-warehouse ERP stock, Suffix IT builds web platforms designed to convert on mobile.",
      highlights: [
        "95+ Core Web Vitals built for fast loading on mobile networks",
        "Simple CMS workflows so marketing teams update pages without waiting",
        "Secure multi-gateway checkouts synced live with inventory and ERP",
      ],
    },
    faqSubtitle:
      "Clear answers on modern web builds, headless CMS editing, SEO-safe migrations, payment integrations, and launch timelines.",
  },
  "mobile-apps": {
    seo: {
      title: "Mobile App Development Company | Android, iOS & Offline-First Apps — Suffix IT",
      description:
        "Suffix IT Limited delivers ISO 27001-certified Android and iOS mobile apps with encrypted offline sync, strong mobile security, smooth payment flows, and direct store publishing.",
      keywords: [
        "mobile app development company",
        "Android and iOS app development",
        "cross-platform mobile app development",
        "enterprise mobile app agency",
        "offline-first field mobile app development",
        "secure enterprise mobile apps",
        "custom mobile app development",
        "Suffix IT mobile app development",
      ],
      serviceType: "Mobile App Development (Android & iOS)",
      areaServed: ["Worldwide"],
    },
    aboutCard: {
      badge: "Offline-First & OWASP Secured",
      heading: "60fps Android & iOS Apps Built for Both Flagship Phones and Low-Signal Field Networks.",
      description:
        "Whether launching a consumer shopping or fintech app or a rugged offline-first field app, Suffix IT builds encrypted local sync, reliable payment reconciliation, and smooth store approvals under your own developer accounts.",
      highlights: [
        "Encrypted offline local storage prevents data loss in zero-signal zones",
        "OWASP MASVS security: hardware keystore, biometric login & SSL pinning",
        "100% ownership of source code plus your own app store accounts",
      ],
    },
    faqSubtitle:
      "Clear answers on cross-platform vs. native builds, offline sync, payment reliability, mobile security, and store approvals.",
    talentRoles: [
      {
        id: "flutter-rn-leads",
        title: "Senior Cross-Platform Mobile Engineers",
        summary:
          "Shipping smooth 60fps Android and iOS interfaces with native platform channels, responsive layouts, and shared business logic.",
        skills: ["Cross-Platform UI", "Native Channels", "State Management", "60fps Animations", "Deep Linking"],
        deliverable: "Dual-platform Android & iOS release from one maintainable codebase.",
      },
      {
        id: "native-offline-engineers",
        title: "Native Android, iOS & Offline Sync Leads",
        summary:
          "Building encrypted offline databases, background sync workers, barcode/Bluetooth hardware links, and battery-safe GPS tracking.",
        skills: ["Native Mobile", "Encrypted Storage", "Hardware & GPS", "Device Integrity", "Secure Keystores"],
        deliverable: "Crash-free performance across both flagship and budget smartphones.",
      },
      {
        id: "mobile-backend-fintech",
        title: "Mobile API, Push & Payment Architects",
        summary:
          "Building idempotent payment backends, push notification pipelines, and real-time ERP and CRM synchronization.",
        skills: ["REST & GraphQL", "Payment Webhooks", "Push Notifications", "OAuth2 / Biometric", "Message Queues"],
        deliverable: "Zero uncredited transactions and fast mobile API responses.",
      },
      {
        id: "mobile-qa-release",
        title: "Mobile QA, Security & Store Release Engineers",
        summary:
          "Running multi-device regression suites, security checks, automated CI/CD releases, and smooth store submissions.",
        skills: ["Automated Releases", "Device QA", "OWASP MASVS", "Crash Telemetry", "Store Compliance"],
        deliverable: "99.7%+ crash-free sessions and compliant first-pass store approvals.",
      },
    ],
    testimonial: {
      headline: "Trusted by Product Founders & Enterprise Mobility Leaders",
      subheadline:
        "How organizations ship reliable Android and iOS apps for customers and nationwide field teams with Suffix IT.",
      quote:
        "Our previous vendor's mobile app froze on budget phones and lost orders whenever mobile data dropped. Suffix IT rebuilt it with an encrypted offline sync engine and clean API layer—our field adoption jumped above 96% within weeks.",
      author: "Farhana Rahman",
      role: "Head of Digital Products & Mobility",
      company: "National Consumer Goods & Retail Enterprise",
    },
  },
  seo: {
    seo: {
      title: "Technical SEO & GEO Agency | Search & AI Visibility Growth — Suffix IT",
      description:
        "Suffix IT Limited delivers engineering-led Technical SEO, E-Commerce SEO, Local SEO, and Generative Engine Optimization (GEO)—shipping real speed fixes, structured entity schema, llms.txt, and clear buyer-focused content.",
      keywords: [
        "technical SEO company",
        "enterprise SEO agency",
        "GEO generative engine optimization agency",
        "AI search optimization",
        "ecommerce SEO services",
        "local SEO optimization",
        "Core Web Vitals optimization services",
        "white-hat B2B SEO agency",
        "Suffix IT SEO and GEO growth",
      ],
      serviceType: "Technical SEO & Generative Engine Optimization (GEO)",
      areaServed: ["Worldwide"],
    },
    aboutCard: {
      badge: "Code-First Technical SEO + GEO",
      heading: "Win Top Search Rankings and AI Recommendations—Without Unused PDF Audits.",
      description:
        "We remove the gap between SEO strategy and engineering. Suffix IT pairs SEO strategists with software engineers to ship Core Web Vitals fixes, clean site indexation, structured entity schema, llms.txt, and clear commercial content built for search engines and AI assistants.",
      highlights: [
        "Direct production fixes for page speed, rendering, and crawl waste",
        "GEO structure with connected schema, llms.txt, and answer-first pages",
        "White-hat E-E-A-T strategy with transparent analytics and lead tracking",
      ],
    },
    faqSubtitle:
      "Honest answers on Technical SEO implementation, Generative Engine Optimization (GEO), realistic timelines, e-commerce SEO, and white-hat reporting.",
    talentRoles: [
      {
        id: "technical-seo-engineers",
        title: "Full-Stack Technical SEO & Speed Engineers",
        summary:
          "Resolving JavaScript indexing, Core Web Vitals bottlenecks, duplicate filter URLs, and crawl budgets directly in production code.",
        skills: ["Server Rendering", "Core Web Vitals", "Crawl Auditing", "Log Analysis", "Canonicals & Hreflang"],
        deliverable: "95+ Core Web Vitals and clean search and AI-crawler indexation.",
      },
      {
        id: "geo-entity-architects",
        title: "GEO (Generative Engine Optimization) & Schema Architects",
        summary:
          "Structuring brand entities, connected JSON-LD graphs, llms.txt files, and clear FAQs to improve citations inside AI answer engines.",
        skills: ["Entity Schema", "llms.txt", "Entity SEO", "AI Citations", "Answer-First Content"],
        deliverable: "Consistent brand citations across AI answer engines and rich search results.",
      },
      {
        id: "eeat-content-strategists",
        title: "BOFU Keyword & E-E-A-T Content Strategists",
        summary:
          "Mapping high-intent commercial keywords, competitor gaps, and natural multilingual service, product, and comparison hubs that convert readers into demos.",
        skills: ["Keyword Research", "Search Intent Mapping", "Commercial Copywriting", "E-E-A-T Audits", "Internal Linking"],
        deliverable: "Compounding non-branded commercial traffic and higher demo conversions.",
      },
      {
        id: "analytics-local-seo",
        title: "Local SEO & Analytics Attribution Analysts",
        summary:
          "Optimizing regional business listings alongside clean analytics, tag management, and search-console lead-attribution dashboards.",
        skills: ["Business Profiles", "Analytics & Tagging", "Search Console", "Conversion Tracking", "Local Citations"],
        deliverable: "Clear monthly attribution tying organic visibility directly to revenue.",
      },
    ],
    testimonial: {
      headline: "Trusted by B2B SaaS, E-Commerce & Corporate Growth Teams",
      subheadline:
        "How brands replace vanity keyword reports with engineering-led SEO and AI search visibility.",
      quote:
        "Previous SEO vendors only sent monthly checklists our developers never had time to fix. Suffix IT cleaned up our technical crawl bloat, implemented full product schema and Core Web Vitals code fixes, and doubled our non-branded organic leads within five months.",
      author: "Asifur Rahman",
      role: "Head of Digital Marketing & Growth",
      company: "Multi-Brand Retail & B2B Commerce Group",
    },
  },
  "erp-consulting": {
    seo: {
      title: "ERP Consulting & Implementation Partner | BPR, Compliance & Migration — Suffix IT",
      description:
        "Suffix IT Limited delivers enterprise ERP consulting, Business Process Re-Engineering (BPR), data cleansing, statutory localization, and phased ERP implementation for manufacturing and trading groups.",
      keywords: [
        "ERP consulting company",
        "ERP implementation partner",
        "business process reengineering ERP",
        "manufacturing ERP consultants",
        "ERP data migration and cleansing",
        "statutory compliance ERP localization",
        "ERP rescue and audit consultants",
        "ERP change management and UAT",
        "Suffix IT ERP consulting",
      ],
      serviceType: "ERP Consulting & Implementation",
      areaServed: ["Worldwide"],
    },
    aboutCard: {
      badge: "BPR-First ERP Delivery",
      heading: "Fix Broken Departmental Handovers Before Writing a Single Line of ERP Configuration.",
      description:
        "Over half of ERP rollouts stall because teams rush into software without cleaning master data, re-engineering workflows, or planning statutory compliance. Suffix IT pairs senior functional consultants with dedicated hypercare so your teams drop parallel spreadsheets for good.",
      highlights: [
        "Process mapping & phased roadmaps that deliver quick Phase-1 ROI in 4–8 weeks",
        "Pre-cutover master-data cleansing & parallel Trial Balance parity checks",
        "Multi-entity statutory reporting, tax rules & warehouse reconciliation",
      ],
    },
    faqSubtitle:
      "Clear answers on preventing ERP failure, phased rollouts, data cleansing, statutory localization, and staff adoption.",
    talentRoles: [
      {
        id: "bpr-erp-consultants",
        title: "Principal ERP & BPR Functional Consultants",
        summary:
          "Mapping departmental bottlenecks across finance, commercial, procurement, and factory floors into standardized ERP blueprints and SOPs.",
        skills: ["As-Is / To-Be BPR", "Fit-Gap Analysis", "Multi-Company CoA", "Manufacturing Ops", "Phased Roadmaps"],
        deliverable: "Signed functional blueprint preventing costly mid-project scope resets.",
      },
      {
        id: "compliance-finance-specialists",
        title: "Statutory Compliance & Finance Localization Leads",
        summary:
          "Configuring double-entry ledgers, cost centers, tax registers, and warehouse reconciliation rules for audit-ready compliance.",
        skills: ["Statutory Tax Rules", "Automated Audit Ledgers", "Withholding Taxes", "Trade Finance GL", "Cost-Center GL"],
        deliverable: "Audit-ready statutory registers with zero duplicate manual books.",
      },
      {
        id: "data-migration-architects",
        title: "ERP Data Cleansing & Integration Architects",
        summary:
          "Sanitizing legacy SKU masters, BOMs, dealer ledgers, and opening inventory balances while connecting biometric, POS, and banking feeds seamlessly.",
        skills: ["Master Data Cleansing", "ETL Validation", "Opening Balance Cutover", "REST API Bridges", "Parallel Runs"],
        deliverable: "100% Trial Balance and physical-stock parity on Go-Live day.",
      },
      {
        id: "uat-change-leads",
        title: "Exception UAT, Training & Hypercare Leads",
        summary:
          "Running real-world exception testing, role-based workshops, and 3 to 6 months of dedicated hypercare through early month-end closings.",
        skills: ["Exception UAT", "Role-Based Training", "Change Management", "SOP Manuals", "Month-End Hypercare"],
        deliverable: "95%+ departmental user adoption with zero parallel Excel fallback.",
      },
    ],
    testimonial: {
      headline: "Trusted by CFOs, Factory Directors & Group MDs",
      subheadline:
        "How manufacturing and distribution conglomerates achieve predictable, high-adoption ERP rollouts with Suffix IT.",
      quote:
        "We had previously abandoned an ERP project after a year of broken inventory numbers. Suffix IT started by cleaning our SKU and opening ledger data, mapped our real statutory reporting and factory approval flows, and got all four sister concerns live in phases without halting a single shipment.",
      author: "Kamrul Hasan",
      role: "Chief Financial Officer",
      company: "Diversified Manufacturing & Trading Group",
    },
  },
  "system-integration": {
    seo: {
      title: "Enterprise System Integration & IT Consultancy | API, ERP & SSO — Suffix IT",
      description:
        "Suffix IT Limited delivers enterprise IT consultancy and system integration—connecting legacy ERPs, payment switches, single sign-on, and biometric, POS, or IoT hardware via reliable API gateways and event queues.",
      keywords: [
        "system integration company",
        "enterprise IT consultancy",
        "API gateway and middleware development",
        "legacy ERP database integration",
        "event-driven integration services",
        "biometric POS and hardware integration",
        "SSO OAuth2 identity integration",
        "enterprise application integration",
        "Suffix IT consultancy and system integration",
      ],
      serviceType: "IT Consultancy & Enterprise System Integration",
      areaServed: ["Worldwide"],
    },
    aboutCard: {
      badge: "Zero-Data-Loss EAI Architecture",
      heading: "Unite Legacy ERPs, Cloud Apps, Banking Rails & Hardware Into One Resilient Enterprise Bus.",
      description:
        "Stop losing hours to manual CSV uploads and fragile database scripts that break on network blips. Suffix IT builds API gateways, anti-corruption layers, change-data capture, and dead-letter recovery queues so every order, payment, and biometric punch syncs reliably with full audit trails.",
      highlights: [
        "Idempotent event queues & dead-letter replay prevent dropped transactions",
        "Anti-corruption layers & change capture connect legacy ERPs without table locks",
        "Centralized single sign-on plus biometric, weighbridge, POS & IoT bridges",
      ],
    },
    faqSubtitle:
      "Clear answers on zero-data-loss queues, legacy ERP database safety, SSO federation, hardware bridges, and SLA monitoring.",
    talentRoles: [
      {
        id: "eai-middleware-architects",
        title: "Enterprise Integration (EAI) & Middleware Architects",
        summary:
          "Designing decoupled API gateways, anti-corruption layers, event schemas, and idempotent message flows across hybrid cloud and on-premise estates.",
        skills: ["API Gateways", "Anti-Corruption Layer", "Event Brokers", "Dead-Letter Queues", "Circuit Breakers"],
        deliverable: "Fault-tolerant integration blueprint with zero single points of failure.",
      },
      {
        id: "erp-banking-integrators",
        title: "ERP, Banking Switch & CDC Data Engineers",
        summary:
          "Building log-based change-capture pipelines and two-way bridges across enterprise ERPs, banking switches, payment rails, and digital commerce systems.",
        skills: ["Change Data Capture", "ERP Middleware", "ETL Pipelines", "Payment Switches", "Reconciliation Logs"],
        deliverable: "Real-time multi-system financial and stock parity without legacy locks.",
      },
      {
        id: "sso-security-engineers",
        title: "Identity (SSO) & Zero-Trust API Security Leads",
        summary:
          "Unifying corporate directories and identity providers across modern and legacy apps with token checks, mTLS, rate limiting, and audit trails.",
        skills: ["SSO Federation", "OAuth 2.0 / OIDC", "mTLS & TLS 1.3", "Edge Auth", "ISO 27001"],
        deliverable: "Unified single sign-on preserving exact user attribution across every hop.",
      },
      {
        id: "hardware-bridge-engineers",
        title: "Hardware-to-Cloud & SLA Observability Engineers",
        summary:
          "Connecting biometric attendance devices, POS printers, factory weighbridges, barcode/RFID scanners, and industrial gateways with 24/7 monitoring alerts.",
        skills: ["TCP/IP & RS-485", "Biometric Devices", "Industrial Protocols", "Live Monitoring", "24/7 SLA"],
        deliverable: "Continuous live sync observability and fast incident triage.",
      },
    ],
    testimonial: {
      headline: "Trusted by Enterprise CIOs & Infrastructure Architects",
      subheadline:
        "How multi-system organizations eliminate manual CSV bridges and sync failures with Suffix IT.",
      quote:
        "Our retail POS, legacy ERP, and online channels were constantly out of sync every time a branch network flickered. Suffix IT built an event-driven middleware with idempotency checks and live queue monitoring—we have processed over two million synced transactions with zero lost records.",
      author: "Shahriar Kabir",
      role: "Chief Information Officer (CIO)",
      company: "National Retail & Manufacturing Conglomerate",
    },
  },
  "dedicated-teams": {
    seo: {
      title: "Dedicated Development Teams & IT Staff Augmentation | ISO 27001 — Suffix IT",
      description:
        "Scale faster with vetted senior software engineers, mobile developers, DevOps, AI, and QA squads from Suffix IT Limited—embedded in 48 hours with ISO 27001 security, 100% IP ownership, and a 7-day trial.",
      keywords: [
        "IT staff augmentation",
        "dedicated software development team",
        "hire remote software engineers",
        "offshore engineering squad ISO 27001",
        "remote DevOps and QA automation engineers",
        "software team extension company",
        "dedicated engineering pod global overlap",
        "Suffix IT dedicated teams staff augmentation",
      ],
      serviceType: "Dedicated Software Teams & IT Staff Augmentation",
      areaServed: ["Worldwide"],
    },
    aboutCard: {
      badge: "48h Vetted Squad Onboarding",
      heading: "Scale Engineering Velocity Without Recruitment Delays, EOR Headaches, or Attrition Risk.",
      description:
        "Hiring senior engineers takes months, and solo contractors bring IP gaps and churn risk. Suffix IT embeds ISO 27001-governed full-stack, mobile, AI, DevOps, and QA engineers straight into your sprints—backed by clear English communication, global time-zone overlap, and a 7-day trial.",
      highlights: [
        "Vetted senior engineers matched in 24–48 hours with direct client interviews",
        "Clear work-made-for-hire IP assignment, NDAs & ISO 27001 security",
        "Zero local payroll or office overhead—scale smoothly month to month",
      ],
    },
    faqSubtitle:
      "Clear answers on 48-hour onboarding, time-zone overlap, English screening, IP protection, 7-day trials, and scaling flexibility.",
    talentRoles: [
      {
        id: "senior-fullstack-pods",
        title: "Senior Full-Stack & Microservices Developers",
        summary:
          "Shipping clean production code across modern frontend frameworks, typed API services, microservices, and relational databases inside your existing workflow.",
        skills: ["Frontend Frameworks", "Backend Services", "Relational Databases", "Microservices", "Code Reviews"],
        deliverable: "Daily merged PRs with high test coverage and proactive sprint velocity.",
      },
      {
        id: "mobile-squads",
        title: "Dedicated Cross-Platform & Native Mobile Pods",
        summary:
          "Speeding up Android and iOS releases with engineers experienced in 60fps UI, encrypted offline sync, hardware SDKs, and store compliance.",
        skills: ["Cross-Platform Mobile", "Native Mobile", "Offline Sync", "OWASP MASVS", "CI/CD Releases"],
        deliverable: "Predictable bi-weekly mobile releases with 99.7%+ crash-free sessions.",
      },
      {
        id: "cloud-ai-specialists",
        title: "Cloud DevOps, SRE & AI/LLM Engineers",
        summary:
          "Building infrastructure as code, container clusters, zero-downtime CI/CD pipelines, and production AI agents directly inside your cloud estate.",
        skills: ["Multi-Cloud Infra", "Containers", "Infrastructure as Code", "AI & RAG Pipelines", "ISO 27001"],
        deliverable: "Automated deployments, lower cloud spend, and production AI workflows.",
      },
      {
        id: "qa-sdet-specialists",
        title: "Embedded QA Automation (SDET) Specialists",
        summary:
          "Preventing production regressions with automated UI, mobile, API, and load-testing pipelines integrated into every pull request.",
        skills: ["UI Automation", "Mobile QA", "API Automation", "Load Testing", "CI Quality Gates"],
        deliverable: "Faster release confidence with automated regression safety nets.",
      },
    ],
    testimonial: {
      headline: "Trusted by Global CTOs & Engineering VPs",
      subheadline:
        "How scaling product teams double delivery velocity without recruitment bottlenecks using Suffix IT squads.",
      quote:
        "We interviewed four candidates from Suffix IT within 48 hours and embedded two senior full-stack engineers and a QA automation lead into our sprint board the following Monday. Their code discipline, English communication, and ownership feel indistinguishable from our headquarters team.",
      author: "Daniel Lindholm",
      role: "VP of Engineering",
      company: "European B2B SaaS & FinTech Partner",
    },
  },
  "call-center-services": {
    seo: {
      title: "Call Center Outsourcing & Managed BPO Services | 24/7 ISO 27001 — Suffix IT",
      description:
        "Suffix IT Limited delivers ISO 27001-certified outsourced call center and BPO services—24/7 multilingual inbound help desks, order verification, outbound telesales, voice blasts, and omnichannel live chat.",
      keywords: [
        "call center outsourcing company",
        "managed BPO services",
        "24/7 inbound customer support outsourcing",
        "outbound telemarketing and voice blast service",
        "ecommerce COD order confirmation call center",
        "ISO 27001 contact center BPO",
        "multilingual customer care outsourcing",
        "omnichannel live chat BPO",
        "Suffix IT Call Center and Voice Services",
      ],
      serviceType: "Managed Call Center & BPO Voice Services",
      areaServed: ["Worldwide"],
    },
    aboutCard: {
      badge: "ISO 27001 Managed BPO",
      heading: "24/7 Trained Multilingual Support Desks—Backed by Our Own EzyComm Telephony.",
      description:
        "Skip the heavy cost of building a call center floor, managing agent churn, and licensing telephony separately. Suffix IT operates dedicated and shared inbound care, order confirmation, outbound sales, and social-inbox desks with live SLA wallboards and 100% recorded QA.",
      highlights: [
        "80/20 answer-speed SLA with reserve rosters protecting service consistency",
        "Specialized COD verification & social messaging desks for online retail",
        "ISO 27001 PII masking, AES-256 call archiving & weekly QA calibration",
      ],
    },
    faqSubtitle:
      "Clear answers on managed BPO vs. software licensing, 24/7 shifts, order verification, ISO 27001 data security, and launch speed.",
    talentRoles: [
      {
        id: "inbound-support-specialists",
        title: "24/7 Multilingual Inbound Care & Tech Support Agents",
        summary:
          "Handling customer inquiries, order issues, billing support, and Tier-1/Tier-2 troubleshooting in clear neutral English and multilingual support.",
        skills: ["Inbound Voice Care", "Tier-1/2 Tech Desk", "Multilingual Support", "CRM Ticketing", "80/20 SLA", "High FCR"],
        deliverable: "Consistent sub-20-second pickup times and 90%+ customer satisfaction.",
      },
      {
        id: "outbound-cod-specialists",
        title: "Outbound Telesales, Retention & COD Confirmation Leads",
        summary:
          "Running rapid e-commerce COD verification calls, lead qualification, subscription renewals, telephone surveys, and high-volume voice campaigns.",
        skills: ["COD Verification", "Outbound Sales", "Voice Blast & IVR", "EzyComm Dialer", "RTO Reduction", "Lead Qualification"],
        deliverable: "Lower fake COD return rates and measurable outbound conversion lift.",
      },
      {
        id: "omnichannel-chat-desk",
        title: "Omnichannel Messaging & Live Chat Agents",
        summary:
          "Responding to social comments, direct messages, and website live chats in real time so digital ad spend converts immediately.",
        skills: ["Social Messaging", "Web Live Chat", "Order Entry OMS", "Email Ticketing", "CRM Logging"],
        deliverable: "Under-2-minute chat response times across every social and web channel.",
      },
      {
        id: "qa-wfm-supervisors",
        title: "Floor Supervisors, WFM & ISO 27001 QA Auditors",
        summary:
          "Monitoring live EzyComm SLA wallboards, coaching agents via Listen/Whisper/Barge-in, auditing 100% encrypted recordings, and delivering weekly KPIs.",
        skills: ["WFM Scheduling", "QA Calibration", "CSAT / FCR Audits", "Live Wallboards", "ISO 27001 Security", "Weekly Reporting"],
        deliverable: "100% transparent call recordings, SLA compliance, and zero PII leaks.",
      },
    ],
    testimonial: {
      headline: "Trusted by High-Volume E-Commerce, Telecom & Enterprise Brands",
      subheadline:
        "How growing businesses cut COD returns and raise customer satisfaction with Suffix IT's managed contact center.",
      quote:
        "Handing our 24/7 customer hotline and COD order verification desk to Suffix IT cut our return-to-origin rate by 31% in two months. Their supervisors share live EzyComm SLA dashboards and call recordings transparently every week.",
      author: "Nusrat Chowdhury",
      role: "Director of Customer Operations",
      company: "National E-Commerce & Services Brand",
    },
  },
  "bulk-sms": {
    seo: {
      title: "Managed Bulk SMS, Sender ID & WebRTC Hosting Services — Suffix IT",
      description:
        "Suffix IT Limited delivers managed Bulk SMS marketing, branded Sender ID registration, carrier-grade SMPP OTP routing, and private-cloud WebRTC video conferencing under 24/7 ISO 20000-1 SLAs.",
      keywords: [
        "managed bulk SMS service",
        "branded SMS sender ID registration",
        "SMPP aggregator and OTP routing service",
        "managed WebRTC SFU TURN hosting",
        "transactional OTP SMS integration service",
        "private cloud video conferencing hosting",
        "enterprise A2P SMS failover routing",
        "telehealth and banking WebRTC hosting",
        "Suffix IT Bulk SMS and WebRTC services",
      ],
      serviceType: "Managed Bulk SMS & WebRTC Infrastructure Services",
      areaServed: ["Worldwide"],
    },
    aboutCard: {
      badge: "Managed A2P SMS & Private WebRTC",
      heading: "We Run the SMPP Routes, Sender Approvals & Private WebRTC Servers—So You Don't Have To.",
      description:
        "Offload telecom complexity to our specialists. Suffix IT handles branded Sender ID approvals, carrier-grade SMPP failover routing for fast OTPs, multilingual campaign execution, and private-cloud WebRTC relays that traverse strict firewalls reliably.",
      highlights: [
        "Complete branded Sender ID filing across participating mobile operators",
        "Isolated priority SMPP OTP queues with automatic multi-carrier failover",
        "Private-cloud SFU & TURN/STUN servers delivering low-jitter 1080p WebRTC",
      ],
    },
    faqSubtitle:
      "Clear answers on managed operations vs. software licensing, Sender ID approvals, SMPP OTP speed, and private WebRTC hosting.",
    talentRoles: [
      {
        id: "smpp-telco-engineers",
        title: "SMPP Aggregator & Carrier Routing Engineers",
        summary:
          "Managing direct carrier SMSC binds, automatic multi-operator failover, isolated OTP queues, and real-time delivery webhook reliability.",
        skills: ["SMPP v3.4 Binds", "Carrier Failover", "Priority OTP Queues", "DLR Webhooks", "REST APIs"],
        deliverable: "Sub-3-second transactional OTP delivery with 99.95% gateway uptime.",
      },
      {
        id: "btrc-campaign-ops",
        title: "Compliance & Managed Campaign Specialists",
        summary:
          "Handling Sender ID registration paperwork, opt-out scrubbing, Unicode message segmentation, and scheduled SMS broadcasts.",
        skills: ["Sender ID Filing", "Carrier Setup", "Unicode Messaging", "DND Scrubbing", "Campaign ROI Logs"],
        deliverable: "Compliant branded Sender IDs and transparent post-campaign DLR reports.",
      },
      {
        id: "webrtc-media-architects",
        title: "Managed WebRTC SFU & TURN Infrastructure Leads",
        summary:
          "Deploying and tuning scalable SFU clusters and TURN/STUN relays to guarantee crisp HD video across corporate firewalls.",
        skills: ["WebRTC SFU", "TURN / STUN", "Low Latency Media", "QoS Telemetry", "TLS 1.3", "Auto-Scaling"],
        deliverable: "Zero-drop 1080p browser video meetings with sovereign private recording.",
      },
      {
        id: "comms-integration-noc",
        title: "API Integration & 24/7 Telecom NOC Engineers",
        summary:
          "Integrating SMS and WebRTC SDKs into banking, ERP, e-commerce, and telehealth platforms backed by round-the-clock SLA monitoring.",
        skills: ["ERP / App SDK Embed", "Live Alerts", "IP Allowlisting", "ISO 27001 Security", "24/7 NOC"],
        deliverable: "Turnkey platform integration with proactive route and media health alerts.",
      },
    ],
    testimonial: {
      headline: "Trusted by Banks, FinTechs & Telehealth Platforms",
      subheadline:
        "How mission-critical apps rely on Suffix IT for sub-second OTP delivery and private-cloud WebRTC hosting.",
      quote:
        "During peak payment hours our old SMS vendor delayed OTPs by over a minute. Suffix IT migrated us onto managed priority SMPP binds and deployed our private WebRTC consultation rooms—OTP complaints dropped to zero overnight.",
      author: "Mehedi Hasan",
      role: "VP of Platform Engineering",
      company: "Digital Finance & Healthcare Group",
    },
  },
  "cloud-hosting": {
    seo: {
      title: "Managed Cloud & Private NVMe Hosting Solutions | Suffix IT",
      description:
        "Suffix IT Limited delivers ISO 27001-certified enterprise cloud computing, low-latency private NVMe hosting, and managed multi-cloud infrastructure with zero-downtime migrations and 99.98% uptime SLAs.",
      keywords: [
        "managed cloud hosting",
        "enterprise private cloud hosting",
        "managed multi-cloud services",
        "Tier 3 data center cloud hosting",
        "zero-downtime cloud migration services",
        "managed DevOps and container hosting",
        "data residency private cloud",
        "cloud FinOps cost optimization",
        "Suffix IT Cloud and Hosting Solutions",
      ],
      serviceType: "Managed Cloud Computing & Enterprise Hosting",
      areaServed: ["Worldwide"],
    },
    aboutCard: {
      badge: "Tier-3 Private & Multi-Cloud DevOps",
      heading: "Low-Latency Private NVMe Speed, Global Cloud Scale & Predictable Governance.",
      description:
        "Avoid surprise cloud bills, overseas latency, and unmanaged outages. Suffix IT designs, migrates, and manages Tier-3 aligned private NVMe clouds and multi-cloud container clusters with edge WAF security, FinOps cost control, and 24/7 monitoring.",
      highlights: [
        "Private NVMe cloud with data residency and predictable monthly billing",
        "Zero-downtime blue-green & CDC migrations for live ERPs, stores & databases",
        "24/7 NOC alerts, WAF hardening & 25–40% FinOps cost savings",
      ],
    },
    faqSubtitle:
      "Clear answers on private vs. public cloud, predictable billing, zero-downtime migrations, traffic spikes, and FinOps cost reduction.",
    talentRoles: [
      {
        id: "bdix-private-cloud",
        title: "Private Cloud & Virtualization Architects",
        summary:
          "Engineering Tier-3 aligned NVMe private clouds with redundant uplinks, low regional latency, and strict data residency.",
        skills: ["Private Peering", "Virtualization", "NVMe SAN Clusters", "VLAN Isolation", "Data Residency", "99.98% Uptime"],
        deliverable: "Fast enterprise cloud infrastructure with predictable monthly cost.",
      },
      {
        id: "hyperscaler-k8s-leads",
        title: "Multi-Cloud Container & FinOps Leads",
        summary:
          "Automating multi-zone container infrastructure while cutting wasted cloud spend through rightsizing and capacity planning.",
        skills: ["Multi-Cloud", "Containers", "Infrastructure as Code", "Cloud FinOps", "Auto-Scaling", "CI/CD Pipelines"],
        deliverable: "25–40% lower cloud waste with elastic peak-traffic scalability.",
      },
      {
        id: "migration-db-engineers",
        title: "Zero-Downtime Migration & Database SREs",
        summary:
          "Running rehearsed blue-green cutovers, database replication, and DNS transitions with zero lost production transactions.",
        skills: ["Blue-Green Cutover", "Change Data Capture", "HA Databases", "Load Balancing", "Reverse Proxies", "Rollback Plans"],
        deliverable: "Seamless server and cloud transitions with zero business disruption.",
      },
      {
        id: "cloud-sec-noc",
        title: "24/7 Cloud Security, WAF & NOC Engineers",
        summary:
          "Hardening servers with web application firewalls, automated TLS 1.3, DDoS defense, OS patching, and rapid incident escalation.",
        skills: ["Edge WAF", "TLS 1.3 & DDoS", "Server Hardening", "Live Monitoring", "ISO 27001", "24/7 SLA"],
        deliverable: "Continuous 24/7 uptime protection and audit-ready security posture.",
      },
    ],
    testimonial: {
      headline: "Trusted by Enterprise IT Heads & High-Traffic Digital Brands",
      subheadline:
        "How organizations cut latency, control cloud spend, and eliminate outages with Suffix IT managed hosting.",
      quote:
        "Moving our ERP and e-commerce cluster onto Suffix IT's managed hybrid cloud cut page response times by 70%, simplified our monthly billing, and carried us through our biggest seasonal sale with 100% uptime.",
      author: "Mahmudul Hasan",
      role: "Head of IT Infrastructure",
      company: "Multi-Branch Manufacturing & Retail Group",
    },
  },
  "storage-backup": {
    seo: {
      title: "Enterprise Storage, Immutable Backup & Disaster Recovery (DRaaS) — Suffix IT",
      description:
        "Suffix IT Limited delivers ransomware-proof 3-2-1-1-0 immutable backups, enterprise SAN/NAS storage, and offsite Disaster Recovery as a Service (DRaaS)—aligned with ISO 27001 and financial ICT guidelines.",
      keywords: [
        "enterprise data backup and recovery",
        "disaster recovery DRaaS provider",
        "ransomware-proof immutable backup",
        "enterprise SAN and NAS storage",
        "3-2-1-1-0 backup and object lock",
        "offsite cloud backup replication",
        "financial ICT guideline DR site setup",
        "Suffix IT Storage and Backup Solutions",
      ],
      serviceType: "Enterprise Data Storage, Backup & Disaster Recovery (DRaaS)",
      areaServed: ["Worldwide"],
    },
    aboutCard: {
      badge: "3-2-1-1-0 Ransomware-Proof BDR",
      heading: "Immutable WORM Backups & 15-Minute Verified Recovery—Never Pay a Ransom Again.",
      description:
        "Standard shared backups are the first target ransomware encrypts. Suffix IT engineers enterprise SAN and NAS storage paired with hardened immutable vaults, off-domain MFA, offsite replication, and automated quarterly restore drills.",
      highlights: [
        "WORM & object-lock immutability resists malware and compromised admin logins",
        "Instant VM recovery & offsite DR replication for tight 15-min RTO targets",
        "Quarterly sandbox restore verification & ISO 27001 audit logs",
      ],
    },
    faqSubtitle:
      "Clear answers on ransomware-proof 3-2-1-1-0 immutability, SAN/NAS sizing, 15-minute RTO recovery, and regulatory audits.",
    talentRoles: [
      {
        id: "san-nas-architects",
        title: "Enterprise SAN, NAS & ZFS Storage Architects",
        summary:
          "Sizing and deploying high-availability enterprise SANs, RAID-6 rackmount NAS arrays, and ZFS clusters with clean UPS power protection.",
        skills: ["Enterprise SAN", "Rackmount NAS", "ZFS Storage", "iSCSI / Fibre Channel", "RAID-6", "AES-256"],
        deliverable: "High-IOPS resilient primary and backup storage with zero corruption.",
      },
      {
        id: "veeam-immutable-engineers",
        title: "Immutable Backup & Ransomware Defense Engineers",
        summary:
          "Configuring hardened immutable Linux repositories, object-lock WORM retention, off-domain MFA isolation, and application-aware database backups.",
        skills: ["WORM / Object Lock", "Hardened Repos", "Database Backups", "Cloud Suite Vaulting", "Zero-Trust RBAC"],
        deliverable: "100% immutable backup points immune to ransomware encryption or deletion.",
      },
      {
        id: "draas-bcp-specialists",
        title: "Offsite DRaaS & BCP Failover Specialists",
        summary:
          "Architecting secondary DR replication sites, automated virtual cluster failover, and fast Instant VM Recovery runbooks.",
        skills: ["Offsite DRaaS", "Instant VM Recovery", "HA Failover", "RTO / RPO BIA", "WAN Acceleration"],
        deliverable: "Proven disaster failover meeting strict business continuity timelines.",
      },
      {
        id: "audit-recovery-leads",
        title: "Automated Restore QA & Compliance Audit Leads",
        summary:
          "Running scheduled sandbox verification drills, 24/7 backup-job alerting, and signed audit documentation for ISO 27001 and financial inspections.",
        skills: ["Sandbox Restore QA", "ISO 27001 Audits", "ICT Guidelines", "Chain-of-Custody Logs", "24/7 Alerts"],
        deliverable: "Zero-error verified restore proofs ready for internal and external auditors.",
      },
    ],
    testimonial: {
      headline: "Trusted by Banking, FinTech & Enterprise IT Leaders",
      subheadline:
        "How organizations pass strict ICT audits and eliminate ransomware recovery fears with Suffix IT.",
      quote:
        "Before Suffix IT, our backups sat on a single office NAS with no restore testing. They redesigned our storage with hardened immutable repositories and offsite DR replication—our last quarterly sandbox failover restored core ERP VMs in 11 minutes.",
      author: "Rezaul Karim",
      role: "Deputy General Manager, IT & Risk",
      company: "Financial Services & Corporate Group",
    },
  },
  "it-infrastructure": {
    seo: {
      title: "IT Infrastructure Management, Networking & AMC Services — Suffix IT",
      description:
        "Suffix IT Limited delivers turnkey enterprise IT infrastructure—certified Cat6A/fiber cabling, dual-ISP SD-WAN and Wi-Fi 6, server virtualization, directory services, and 24/7 AMC support.",
      keywords: [
        "IT infrastructure management company",
        "turnkey server room and structured cabling",
        "enterprise networking and SD-WAN",
        "multi-branch dual ISP failover",
        "office Wi-Fi 6 deployment and RF survey",
        "enterprise server virtualization",
        "IT Annual Maintenance Contract AMC",
        "managed IT services ISO 20000-1",
        "Suffix IT Infrastructure Management",
      ],
      serviceType: "Enterprise IT Infrastructure & Managed AMC Services",
      areaServed: ["Worldwide"],
    },
    aboutCard: {
      badge: "Turnkey Networks, Compute & AMC",
      heading: "Certified Cabling, Dual-ISP SD-WAN & HA Servers Built for Zero-Downtime Operations.",
      description:
        "Stop troubleshooting undocumented cable tangles, dropped Wi-Fi, and single-ISP blackouts. Suffix IT designs, builds, and maintains end-to-end corporate networks, server rooms, HA clusters, and directory domains backed by ISO 20000-1 AMC SLAs.",
      highlights: [
        "Dual-ISP SD-WAN keeps ERP, voice & cloud apps live through fiber cuts",
        "Certified Cat6A/fiber, VLAN segmentation & RF heat-mapped Wi-Fi 6",
        "High-availability server clusters backed by 24/7 NOC & on-site AMC",
      ],
    },
    faqSubtitle:
      "Clear answers on site surveys, Dual-ISP SD-WAN failover, server virtualization, Wi-Fi 6 heat-mapping, and annual AMC SLAs.",
    talentRoles: [
      {
        id: "network-sdwan-architects",
        title: "Enterprise Network & SD-WAN Architects",
        summary:
          "Engineering segmented multi-VLAN backbones, dual-ISP application-aware SD-WAN, and high-density RF heat-mapped Wi-Fi 6 for offices and factories.",
        skills: ["Core Switching", "SD-WAN", "Wi-Fi 6 RF Survey", "VLAN / Routing", "Site-to-Site VPN", "Dual-ISP Failover"],
        deliverable: "Zero-drop multi-branch connectivity with clean as-built network maps.",
      },
      {
        id: "virtualization-ad-leads",
        title: "Server Virtualization & Directory Services Leads",
        summary:
          "Deploying high-availability enterprise server clusters alongside centralized directory and group-policy governance.",
        skills: ["Server Clustering", "Open Virtualization", "Directory Services", "Hybrid Identity", "GPO & DNS/DHCP"],
        deliverable: "Consolidated, resilient enterprise compute with lower licensing overhead.",
      },
      {
        id: "structured-cabling-leads",
        title: "Turnkey Server Room & Structured Cabling Engineers",
        summary:
          "Installing clean Cat6/Cat6A copper and fiber backbones with rack dressing, certification testing, OTDR fiber reports, and port labeling.",
        skills: ["Cat6A & Fiber", "Copper Certification", "OTDR Splicing", "Rack Architecture", "Patch Scheduling"],
        deliverable: "Certified physical layer with 10 Gbps readiness and full test reports.",
      },
      {
        id: "amc-msp-engineers",
        title: "24/7 NOC Monitoring & On-Site AMC Engineers",
        summary:
          "Delivering proactive health monitoring, scheduled firmware and OS patching, quarterly hardware checks, and SLA-backed on-site support.",
        skills: ["Live Monitoring", "Firmware Patching", "Preventive Audits", "Rapid Hardware Swap", "ISO 20000-1"],
        deliverable: "Predictable year-round infrastructure uptime under one monthly AMC.",
      },
    ],
    testimonial: {
      headline: "Trusted by Multi-Branch Corporate & Manufacturing IT Teams",
      subheadline:
        "How organizations modernize messy networks and achieve uninterrupted branch uptime with Suffix IT.",
      quote:
        "Our factory and head office used to lose ERP access twice a week from ISP drops and messy flat switches. Suffix IT rebuilt our cabling with full certification, rolled out dual-ISP SD-WAN and HA servers, and hasn't missed an AMC SLA in two years.",
      author: "Tariqul Islam",
      role: "Senior Manager, IT Infrastructure",
      company: "Export-Oriented Textile & Manufacturing Group",
    },
  },
  "it-ot-security": {
    seo: {
      title: "IT & OT Cybersecurity, VAPT & SCADA Security Solutions — Suffix IT",
      description:
        "Suffix IT Limited delivers ISO 27001-certified IT & OT cybersecurity—manual OWASP penetration testing, SIEM monitoring, next-gen firewalls, IEC 62443 Purdue-model segmentation, and audit readiness.",
      keywords: [
        "enterprise cybersecurity company",
        "VAPT penetration testing service",
        "IT and OT security solutions",
        "industrial SCADA PLC cybersecurity IEC 62443",
        "Purdue model factory network segmentation",
        "ISO 27001 security consulting",
        "SIEM and SOC monitoring",
        "factory ransomware defense",
        "Suffix IT — IT & OT Security Solutions",
      ],
      serviceType: "IT & Operational Technology (OT) Cybersecurity",
      areaServed: ["Worldwide"],
    },
    aboutCard: {
      badge: "ISO 27001 IT + IEC 62443 OT Defense",
      heading: "Protect Banking Apps, Cloud Estates & Live Factory PLCs From Ransomware Crossover.",
      description:
        "Most vendors only understand office IT—leaving industrial SCADA and PLC networks exposed. Suffix IT combines manual penetration testing, zero-trust firewalls and SIEM detection, Purdue-model segmentation, and passive OT monitoring to defend your entire digital and physical perimeter.",
      highlights: [
        "Manual, PoC-verified Web, API, Mobile & Cloud VAPT with free post-fix re-testing",
        "IEC 62443 Purdue-model IDMZ & protocol-aware industrial firewalls",
        "SIEM correlation, JIT MFA vendor access & ISO 27001 audit readiness",
      ],
    },
    faqSubtitle:
      "Clear answers on manual VAPT, IT vs. OT SCADA defense, ransomware containment, SIEM monitoring, and ISO 27001 compliance.",
    talentRoles: [
      {
        id: "offensive-vapt-engineers",
        title: "Manual VAPT & Offensive Security Engineers",
        summary:
          "Executing manual OWASP web, API, mobile, and cloud penetration tests with reproducible PoCs and developer fix verification.",
        skills: ["Manual VAPT", "OWASP Web / API", "Mobile MASVS", "MITRE ATT&CK", "Cloud Security", "Re-Test Certification"],
        deliverable: "Actionable vulnerability reports accepted by enterprise & banking auditors.",
      },
      {
        id: "ot-scada-architects",
        title: "Industrial OT, SCADA & IEC 62443 Security Architects",
        summary:
          "Designing Purdue-model Level 3.5 IDMZs, protocol-aware industrial firewalls, passive OT detection, and just-in-time vendor access.",
        skills: ["ISA / IEC 62443", "Purdue Model IDMZ", "Industrial DPI", "Passive OT NDR", "JIT Remote Access", "PLC Backups"],
        deliverable: "Zero-disruption plant floor isolation blocking IT-to-OT ransomware pivots.",
      },
      {
        id: "siem-ngfw-engineers",
        title: "Zero-Trust NGFW, EDR & SIEM Detection Leads",
        summary:
          "Deploying next-gen firewalls, east-west micro-segmentation, enterprise EDR, and centralized SIEM threat alerting.",
        skills: ["Next-Gen Firewalls", "Centralized SIEM", "EDR / XDR", "VLAN Micro-Seg", "Incident Response"],
        deliverable: "Real-time lateral-movement detection and rapid threat containment.",
      },
      {
        id: "isms-compliance-consultants",
        title: "ISO 27001 & ICT Compliance Consultants",
        summary:
          "Bridging technical and governance gaps across ISO 27001:2022, NIST, and financial cybersecurity frameworks ahead of external audits.",
        skills: ["ISO 27001:2022", "ICT Guidelines", "Risk Assessments", "ISMS Policies", "Access Audits", "Evidence Packs"],
        deliverable: "Audit-ready compliance posture and verified control documentation.",
      },
    ],
    testimonial: {
      headline: "Trusted by CISOs, Banking Security Teams & Industrial Plant Heads",
      subheadline:
        "How regulated enterprises close VAPT findings and isolate SCADA/PLC operations safely with Suffix IT.",
      quote:
        "Other security firms treated our factory floor like a regular office network. Suffix IT mapped our Purdue-model IDMZ, deployed passive OT monitoring without interrupting a single PLC line, and cleared our annual VAPT and ISO 27001 audit smoothly.",
      author: "Col. (Retd.) Ashraful Alam",
      role: "Head of Information & Plant Security",
      company: "Heavy Manufacturing & Power Infrastructure Group",
    },
  },
  "iot-solutions": {
    seo: {
      title: "Industrial IoT (IIoT) & Factory Automation Solutions | Industry 4.0 — Suffix IT",
      description:
        "Suffix IT Limited delivers Industrial IoT (IIoT) and automation solutions—retrofitting legacy factory machines with industrial edge gateways for real-time OEE, ETP & cold-chain monitoring, and ERP integration.",
      keywords: [
        "industrial IoT company",
        "factory automation and Industry 4.0",
        "smart factory OEE IoT",
        "PLC SCADA MQTT Modbus integration",
        "legacy machine retrofit IIoT",
        "cold chain temperature monitoring IoT",
        "ETP compliance IoT monitoring",
        "IoT to ERP ISA-95 integration",
        "Suffix IT Automation and IoT Solutions",
      ],
      serviceType: "Industrial IoT (IIoT) & Factory Automation",
      areaServed: ["Worldwide"],
    },
    aboutCard: {
      badge: "Industry 4.0 & Non-Invasive Retrofit",
      heading: "Turn Legacy Machinery & Manual Shift Logs Into Automated, Real-Time Plant Intelligence.",
      description:
        "You don't need to replace expensive machinery to build a smart factory. Suffix IT bridges industrial sensors and gateways directly to live OEE, ETP, cold-chain, and Rupantar ERP workflows—reducing manual errors, cutting unplanned downtime, and speeding up ROI.",
      highlights: [
        "Non-invasive CT, vibration & optical retrofits keep machine warranties intact",
        "Live second-by-second OEE, micro-stoppage detection & automated compliance logs",
        "TLS 1.3 secured pipelines feeding directly into Rupantar ERP & MES",
      ],
    },
    faqSubtitle:
      "Clear answers on legacy machine retrofits, supported industrial protocols, OEE ROI, cold-chain/ETP compliance, and pilot timelines.",
    talentRoles: [
      {
        id: "edge-plc-engineers",
        title: "Embedded Edge, PLC & Protocol Gateway Engineers",
        summary:
          "Connecting industrial PLCs and non-invasive current, vibration, and optical sensors over standard fieldbus and wireless protocols.",
        skills: ["Industrial Protocols", "PLC Integration", "Wireless Sensor Mesh", "IP65 Edge Gateways", "Store & Forward"],
        deliverable: "Zero-gap industrial data acquisition from legacy and modern assets.",
      },
      {
        id: "oee-scada-architects",
        title: "Smart Factory OEE & SCADA Dashboard Architects",
        summary:
          "Engineering live plant-floor OEE displays, micro-stoppage diagnostics, ETP audit trails, and pharmaceutical cold-chain excursion alerts.",
        skills: ["Real-Time OEE", "Custom SCADA / HMI", "Time-Series DB", "ETP Telemetry", "Cold-Chain Logs"],
        deliverable: "Instant operational visibility replacing lagging paper shift sheets.",
      },
      {
        id: "isa95-erp-integrators",
        title: "ISA-95 Workflow Automation & ERP Integrators",
        summary:
          "Closing the loop between machine signals and business systems—streaming live production counts, scrap rates, and fault work orders straight into ERP.",
        skills: ["ISA-95 Architecture", "ERP Integration", "REST & Webhooks", "Auto Work Orders", "Inventory Sync"],
        deliverable: "Automated shop-floor-to-boardroom costing and maintenance triggers.",
      },
      {
        id: "iiot-security-sla",
        title: "OT-Safe IoT Security & 24/7 Field SLA Engineers",
        summary:
          "Hardening wireless and cellular IoT deployments with TLS 1.3 device certificates, VLAN isolation, and responsive hardware/software SLA care.",
        skills: ["TLS 1.3 Device Auth", "IEC 62443 OT Safe", "Wireless Ops", "Remote OTA Updates", "ISO 27001"],
        deliverable: "Resilient round-the-clock industrial telemetry with rapid field support.",
      },
    ],
    testimonial: {
      headline: "Trusted by Industrial Plant Directors & Operations Heads",
      subheadline:
        "How factories eliminate blind downtime and manual clipboard logs with Suffix IT Automation & IoT.",
      quote:
        "Retrofitting our production and utility lines with Suffix IT's edge gateways exposed micro-stoppages our paper shift sheets completely missed. Within four months our line OEE climbed 14% and environmental audit reporting became fully automated.",
      author: "Engr. Moniruzzaman",
      role: "Director of Plant Operations",
      company: "Composite Textile & Manufacturing Plant",
    },
  },
  "industrial-energy-monitoring": {
    seo: {
      title: "Industrial Energy Monitoring System (EcoMetrix / IEMS) | Multi-Utility & Billing — Suffix IT",
      description:
        "Suffix IT Limited delivers Industrial Energy & Multi-Utility Monitoring (EcoMetrix / IEMS) for factories and economic zones—unifying electricity (grid, solar, gensets, MDBs), water/CETP/CWTP flow, boiler steam, diesel fuel, BMS temp/humidity, carbon footprint (t-CO2e), and automated utility billing.",
      keywords: [
        "industrial energy monitoring system",
        "EcoMetrix energy monitoring Suffix IT",
        "factory multi-utility monitoring software",
        "solar genset and MDB energy dashboard",
        "boiler steam and diesel flow monitoring",
        "CWTP CETP water flow telemetry",
        "BMS temperature humidity dry room monitoring",
        "automated utility billing economic zone",
        "plant carbon footprint CO2e dashboard",
        "Suffix IT Industrial Energy Monitoring",
      ],
      serviceType: "Industrial Energy & Multi-Utility Monitoring System (IEMS)",
      areaServed: ["Global"],
    },
    aboutCard: {
      badge: "Live Monitoring · On/Off Control · Real-Time Alerts",
      heading: "Monitor & Control Electricity, Water, Compressors, Boilers & Climate Live.",
      description:
        "Track Electricity, Water, Air Compressors, Boilers, and Temperature/Humidity from one unified console—with remote On/Off controlling, instant real-time fault alerts, daily carbon footprint (t-CO2eq), and automated utility billing.",
      highlights: [
        "Energy, Electricity, Water, Air Compressor, Boiler & Temp/Humidity live",
        "Remote On/Off controlling with instant real-time threshold & offline alerts",
        "Daily carbon footprint (t-CO2eq), interval reports & automated utility billing",
      ],
    },
    faqSubtitle:
      "Quick answers on Electricity, Water, Compressor, Boiler, Temp/Humidity monitoring, remote On/Off control, and real-time alerts.",
    talentRoles: [
      {
        id: "ems-submeter-engineers",
        title: "RS-485 Modbus & Multi-Utility Field Engineers",
        summary:
          "Connecting MDB energy meters, solar inverters, standby generators, CWTP/CETP water meters, boiler steam/diesel flow sensors, and compressor gauges via EMU-2.0 gateways.",
        skills: ["RS-485 Modbus", "4-20 mA Flow Sensors", "MDB & Genset Metering", "Solar PV Telemetry", "Boiler & Steam Sensors", "Device Health"],
        deliverable: "100% live plant-wide utility telemetry with instant active/inactive device detection.",
      },
      {
        id: "power-quality-leads",
        title: "Peak Demand, Load Balance & BMS Specialists",
        summary:
          "Configuring live kW gauges, hourly demand curves, In/Out energy & water balance charts, and BMS Dry Room / CTPAT temperature and humidity dashboards.",
        skills: ["Hourly Peak Demand", "Energy In/Out Balance", "Water IN/OUT Tracking", "BMS Temp & RH", "Alarm Thresholds", "Multi-Unit Views"],
        deliverable: "Zero blind energy waste and continuous environmental compliance.",
      },
      {
        id: "sec-erp-analysts",
        title: "Utility Billing & Interval Reporting Engineers",
        summary:
          "Building automated utility billing workflows (Bill Generation, DUE/PAID tracking, PDF invoices) and Daily/Summary/Interval audit exports.",
        skills: ["Utility Billing", "PDF Bill Preview", "Interval Reports", "Electricity History", "Water History", "Customer Accounts"],
        deliverable: "Automated meter-to-bill accuracy and instant audit report downloads.",
      },
      {
        id: "iso50001-esg-specialists",
        title: "Carbon Footprint, Maintenance & Device Health Leads",
        summary:
          "Automating Daily Plant Carbon Footprint (t-CO2eq) tracking, digital preventive maintenance checklists, device calibration, and QR-coded utility asset lists.",
        skills: ["Daily t-CO2(eq) Tracking", "Maintenance Checklists", "QR Asset Inventory", "Device Calibration", "Inactive Device Logs", "24/7 SLA"],
        deliverable: "Audit-ready sustainability, maintenance, and device health records in one portal.",
      },
    ],
    whyChoose: [
      {
        title: "All Plant Utilities in One Console",
        desc: "Monitor Electricity, Solar, Generators, Water, Air Compressors, Boilers, Diesel, and BMS Temp/Humidity live in one dashboard.",
        tag: "Multi-Utility Live",
        backTag: "Unified Telemetry",
        backTitle: "Zero Blind Spots",
        backSub: "See total running kW load, daily MWh, water m³, boiler steam tons, and room climate simultaneously.",
        statusTag: "Live 24/7",
      },
      {
        title: "Real-Time Alerts & Remote On/Off",
        desc: "Instant active/inactive device and threshold alerts with remote On/Off controlling support for connected plant equipment.",
        tag: "Instant Response",
        backTag: "Control & Alarms",
        backTitle: "Proactive Fault Action",
        backSub: "Timestamped notification logs flag offline meters, overload spikes, and climate breaches immediately.",
        statusTag: "Real-Time Alerts",
      },
      {
        title: "Live Demand & Flow Analytics",
        desc: "Track hourly peak demand curves (kW), Energy In/Out balance, water flow rates (m³/h), and steam flow (kg/h) effortlessly.",
        tag: "Peak Control",
        backTag: "Trend Analytics",
        backTitle: "Actionable Load Curves",
        backSub: "Compare monthly and hourly utility trends across main lines, MDB floors, and treatment plants.",
        statusTag: "Demand Insights",
      },
      {
        title: "Automated Utility Billing",
        desc: "Generate period bills straight from live meter readings with Units Consumed, DUE/PAID status, Bill Preview, and PDF downloads.",
        tag: "Auto Billing",
        backTag: "Meter-to-Bill",
        backTitle: "Zero Manual Calculation",
        backSub: "Maintain complete customer lists, pending bills, payment status, and downloadable billing history.",
        statusTag: "PDF Invoices",
      },
      {
        title: "Carbon Footprint & Audit Reports",
        desc: "Track Daily Plant Carbon Footprint in t-CO2(eq) and export Daily, Summary, Interval, Electricity History, and Water History reports.",
        tag: "Audit Ready",
        backTag: "Reporting Engine",
        backTitle: "1-Click Export Packs",
        backSub: "Filter reports by Electricity, Boiler Steam, Water Resource, or Diesel consumption across any date/time interval.",
        statusTag: "CO2e Tracked",
      },
      {
        title: "Device Health & Maintenance Tools",
        desc: "Monitor Active vs. Inactive meters, device calibration, daily inspection checklists, and QR-coded utility asset inventories.",
        tag: "Preventive Ops",
        backTag: "Asset Governance",
        backTitle: "Reliable Field Sensors",
        backSub: "Catch disconnected meters early and standardize daily plant log sheets and equipment inspections.",
        statusTag: "QR Asset Ready",
      },
    ],
    testimonial: {
      headline: "Proven in Live Manufacturing Plants & Special Economic Zones",
      subheadline:
        "Real feedback from enterprise operations leaders running mission-critical telemetry and management systems with Suffix IT.",
      quote:
        "Suffix IT brings together an all-in-one software platform. It measures, analyzes, and improves operational visibility across every connected site.",
      author: "Kazi Anowarul Rafique",
      role: "Head of Operations",
      company: "New Generation Telecom Ltd.",
    },
  },
  "video-conferencing": {
    seo: {
      title: "Enterprise Video Conferencing & Boardroom AV Solution | Private Cloud — Suffix IT",
      description:
        "Suffix Video Conferencing by Suffix IT Limited delivers private-cloud, zero-download 1080p HD video conferencing, hybrid boardroom AV, and virtual classroom solutions with full data residency.",
      keywords: [
        "enterprise video conferencing solution",
        "private cloud video conferencing",
        "boardroom AV and video conferencing",
        "on-premise video meeting software",
        "browser-based HD video conferencing",
        "virtual classroom and webinar software",
        "self-hosted WebRTC enterprise",
        "Suffix Video Conferencing Suffix IT",
      ],
      serviceType: "Enterprise Video Conferencing & Hybrid Boardroom Solutions",
      areaServed: ["Worldwide"],
    },
    aboutCard: {
      badge: "Sovereign Private-Cloud & On-Premise HD",
      heading: "Replace Recurring Per-Seat Licenses With Private-Cloud HD Meetings & Hybrid Boardrooms.",
      description:
        "Connect executive boards, distributed branches, classrooms, and clients through crisp 1080p browser audio and video without sending recordings to external clouds. Suffix Video Conferencing combines zero-download WebRTC rooms, directory SSO, local encrypted archives, and boardroom AV integration.",
      highlights: [
        "100% browser-based 1080p HD audio/video, screen share, whiteboards & breakout rooms",
        "On-premise or private-cloud hosting with directory SSO, MFA & local recordings",
        "Turnkey boardroom PTZ camera, beamforming mic & LMS/telehealth SDK integration",
      ],
    },
    faqSubtitle:
      "Clear answers on private hosting, data residency, hybrid boardroom AV hardware, participant scale, and LMS embedding.",
    talentRoles: [
      {
        id: "vc-platform-architects",
        title: "Sovereign Video Conferencing & SFU Architects",
        summary:
          "Deploying horizontally scalable SFU clusters, TURN/STUN relays, and white-label meeting portals with adaptive 1080p HD quality.",
        skills: ["WebRTC SFU Clusters", "Private / On-Premise", "1080p Adaptive HD", "Breakout & Polls", "Local Recordings"],
        deliverable: "Zero-download branded meeting platform under 100% organizational control.",
      },
      {
        id: "boardroom-av-engineers",
        title: "Hybrid Boardroom AV & SIP/H.323 Integrators",
        summary:
          "Integrating auto-tracking PTZ cameras, beamforming microphones, echo cancellation, and legacy hardware room codecs.",
        skills: ["PTZ Tracking Cameras", "Beamforming Mics", "AEC / DSP Audio", "4K Smart Panels", "SIP / H.323 Bridge"],
        deliverable: "One-tap executive boardrooms and conference halls with studio-clear audio.",
      },
      {
        id: "vc-security-sso",
        title: "Enterprise Security, AD SSO & Compliance Leads",
        summary:
          "Hardening bank, government, and enterprise meeting servers with directory SSO, MFA, waiting-room lobbies, and AES-256 local archives.",
        skills: ["Directory / OIDC SSO", "MFA Access", "ISO 27001", "Data Residency", "TLS 1.3 / DTLS"],
        deliverable: "Compliance-ready sovereign collaboration passing strict security audits.",
      },
      {
        id: "lms-telehealth-integrators",
        title: "LMS, Telehealth & Custom Portal SDK Engineers",
        summary:
          "Embedding live video rooms, automated attendance logs, and lecture or consultation recording inside learning, hospital, and ERP apps.",
        skills: ["LMS APIs", "Telehealth Embeds", "Attendance Webhooks", "Live RTMP Stream", "REST SDK"],
        deliverable: "Seamless in-app virtual classrooms and remote client consultations.",
      },
    ],
    testimonial: {
      headline: "Trusted by Banks, Universities & Executive Leadership Teams",
      subheadline:
        "How regulated institutions cut travel and recurring SaaS costs with private-cloud Suffix Video Conferencing.",
      quote:
        "Our board required all executive meeting recordings to stay strictly inside our own servers. Suffix IT deployed our branded private-cloud video conferencing with directory login and upgraded our boardroom AV—we saved 65% over annual international licenses.",
      author: "Zafar Iqbal",
      role: "EVP & Head of Digital Workplace",
      company: "Leading Private Commercial Institution",
    },
  },
  "learning-management": {
    seo: {
      title: "Learning Management System (LMS) Software | Corporate, DRM & EdTech — Suffix IT",
      description:
        "Suffix IT Limited builds enterprise Learning Management Systems (LMS) and e-learning platforms—with SCORM/xAPI, anti-piracy video DRM, timed exam proctoring, automated checkout, and embedded live classes.",
      keywords: [
        "learning management system LMS",
        "corporate training LMS software",
        "e-learning platform development",
        "DRM video piracy protection LMS",
        "SCORM xAPI compliant LMS software",
        "online exam proctoring software",
        "employee onboarding and compliance LMS",
        "Suffix IT Learning Management System",
      ],
      serviceType: "Learning Management System (LMS) & EdTech Development",
      areaServed: ["Worldwide"],
    },
    aboutCard: {
      badge: "SCORM/xAPI + Anti-Piracy DRM LMS",
      heading: "Scale Corporate Compliance Academies & Monetized EdTech Without Video Piracy.",
      description:
        "Stop losing paid course revenue to leaks and stop tracking employee training on spreadsheets. Suffix IT builds mobile-friendly web and app LMS platforms with multi-DRM encryption, timed exam proctoring, automated enrollment, SCORM/xAPI, and embedded live classes.",
      highlights: [
        "Multi-DRM encryption, screen-capture blocks & moving learner watermarks",
        "SCORM/xAPI corporate hierarchies synced natively with Rupantar HCM & QR certs",
        "Timed math & MCQ proctoring, instant checkout & zero-install live classes",
      ],
    },
    faqSubtitle:
      "Clear answers on video DRM piracy protection, SCORM/xAPI corporate training, exam proctoring, payments, and custom builds.",
    talentRoles: [
      {
        id: "lms-platform-architects",
        title: "Enterprise LMS & SCORM / xAPI Architects",
        summary:
          "Engineering multi-tenant corporate academies, university portals, SCORM/xAPI players, QR certificates, and Rupantar HCM integrations.",
        skills: ["SCORM & xAPI", "Modern Web Stack", "HRIS / HCM Sync", "QR Certificates", "Multi-Tenant RBAC"],
        deliverable: "Audit-ready corporate and academic LMS scaled for thousands of learners.",
      },
      {
        id: "drm-video-engineers",
        title: "Anti-Piracy Video DRM & Adaptive Streaming Leads",
        summary:
          "Securing paid video courses with multi-DRM encryption, screen-recording blocks, dynamic forensic watermarks, and adaptive mobile bitrates.",
        skills: ["Multi-DRM", "Forensic Watermarks", "Adaptive HLS / CDN", "Offline App Sync", "Single-Device Lock"],
        deliverable: "Zero unauthorized downloads and smooth playback on mobile networks.",
      },
      {
        id: "exam-proctoring-engineers",
        title: "High-Concurrency Exam & Proctoring Engineers",
        summary:
          "Building timed multilingual and LaTeX math MCQ engines with randomized banks, webcam/tab-switch proctoring, and instant merit rankings.",
        skills: ["Multilingual & LaTeX MCQ", "Webcam Proctoring", "Tab-Switch Logs", "Negative Marking", "Auto Grading"],
        deliverable: "Cheat-resistant exams handling thousands of simultaneous test-takers.",
      },
      {
        id: "edtech-payments-live",
        title: "Live WebRTC Class & Monetization Engineers",
        summary:
          "Integrating embedded Suffix Video Conferencing live rooms, automated attendance, coupon funnels, and instant multi-gateway subscriptions.",
        skills: ["WebRTC Live Classes", "Payment APIs", "Batch Management", "Attendance Logs", "24/7 SLA"],
        deliverable: "Frictionless paid enrollment with instant automated student onboarding.",
      },
    ],
    testimonial: {
      headline: "Trusted by Training Academies, Universities & Corporate HR Teams",
      subheadline:
        "How institutions protect course IP and scale compliance training with Suffix IT LMS.",
      quote:
        "Before switching to Suffix IT, our paid exam courses were being screen-recorded and resold within days. Their DRM watermarking, exam engine, and automated enrollment doubled our paid completion rate in one quarter.",
      author: "Dr. Mahfuzur Rahman",
      role: "Director of Digital Learning & Assessments",
      company: "National Professional Training Academy",
    },
  },
  "hospital-management": {
    seo: {
      title: "Hospital Management Software (HMS) & Diagnostic ERP | OPD, IPD & LIS — Suffix IT",
      description:
        "Hospital Management System (HMS / HIS) by Suffix IT Limited unites OPD/IPD EMR, ASTM/HL7 pathology lab analyzer interfacing, PACS/DICOM radiology, FEFO pharmacy POS, referral ledgers, and hybrid uptime.",
      keywords: [
        "hospital management software",
        "diagnostic center management software",
        "HMS HIS ERP software",
        "pathology LIS lab analyzer interface ASTM HL7",
        "OPD IPD hospital billing software",
        "doctor referral commission software",
        "hospital pharmacy expiry FEFO POS software",
        "PACS DICOM radiology EMR software",
        "hybrid offline hospital management system",
        "Suffix IT Hospital Management System",
      ],
      serviceType: "Hospital Management System (HMS) & Diagnostic ERP",
      areaServed: ["Worldwide"],
    },
    aboutCard: {
      badge: "Unified EMR, LIS & Hybrid Uptime",
      heading: "Connect OPD, IPD, Lab Analyzers & Pharmacy on One Patient Record—Even Offline.",
      description:
        "Replace disconnected billing, manual lab typing errors, and slow discharge reconciliations. Suffix IT's Hospital & Diagnostic ERP runs fast queues, direct analyzer interfacing, auditable referral ledgers, and FEFO pharmacy control on hybrid local + cloud servers.",
      highlights: [
        "Single Patient ID eliminates duplicate data entry from reception to discharge",
        "Direct ASTM/HL7 lab analyzer bridge + PACS/DICOM & QR-verified online reports",
        "Live itemized IPD ledgers, referral auditing & FEFO pharmacy POS",
      ],
    },
    faqSubtitle:
      "Clear answers on single-ID EMR flow, lab analyzer interfacing, IPD billing, referral commissions, pharmacy expiry, and hybrid offline uptime.",
    talentRoles: [
      {
        id: "his-clinical-architects",
        title: "Clinical EMR, OPD & IPD Workflow Architects",
        summary:
          "Engineering fast registration, doctor chamber queues, ICU and ward bed maps, digital prescriptions, and unified Patient ID EMR records.",
        skills: ["OPD / IPD EMR", "Token & Queue UX", "ICU / OT Scheduling", "Discharge Summaries", "RBAC Privacy"],
        deliverable: "Smooth rush-hour clinical workflows with zero duplicate typing.",
      },
      {
        id: "lis-pacs-integrators",
        title: "Pathology LIS, Analyzer Bridge & PACS Engineers",
        summary:
          "Connecting automated pathology analyzers via ASTM/HL7 alongside barcode sample tracking, pathologist sign-off, and DICOM imaging.",
        skills: ["ASTM / HL7 Bridge", "Analyzer Integration", "Barcode LIS", "PACS / DICOM", "QR PDF Reports"],
        deliverable: "Zero manual decimal transcription errors and faster lab turnaround.",
      },
      {
        id: "healthcare-finance-leads",
        title: "Hospital Billing, Referral & Pharmacy Leads",
        summary:
          "Automating consolidated IPD ledgers, advance-deposit alerts, auditable doctor referral ledgers, FEFO pharmacy POS, and Rupantar ERP GL sync.",
        skills: ["Itemized IPD Billing", "Referral Ledgers", "FEFO Pharmacy POS", "Split Payments", "Rupantar ERP GL"],
        deliverable: "100% revenue capture across rooms, diagnostics, and dispensaries.",
      },
      {
        id: "hybrid-health-infra",
        title: "Hybrid Local/Cloud & ISO 27001 Healthcare Engineers",
        summary:
          "Deploying resilient on-premise hospital servers synced to private cloud backups so clinical counters never stop during internet or power drops.",
        skills: ["Hybrid Local + Cloud", "Encrypted Patient Data", "ISO 27001", "Automated Backups", "Telehealth Embed"],
        deliverable: "Non-stop 24/7 hospital continuity backed by responsive SLA support.",
      },
    ],
    testimonial: {
      headline: "Trusted by Hospital Directors & Diagnostic Center Owners",
      subheadline:
        "How healthcare institutions cut discharge delays and eliminate lab and billing leakage with Suffix IT HMS.",
      quote:
        "Connecting our lab analyzers directly into Suffix IT's barcode LIS eliminated manual typing errors completely. Our IPD discharge time dropped from two hours to ten minutes, and every pharmacy and referral transaction now reconciles automatically.",
      author: "Dr. Syed Tariqul Alam",
      role: "Managing Director",
      company: "Multi-Specialty Hospital & Diagnostic Complex",
    },
  },
  "power-cooling": {
    seo: {
      title: "Data Center Power, Precision Cooling (PAC) & Online UPS — Suffix IT",
      description:
        "Suffix IT Limited delivers turnkey server room and data center power and precision cooling—redundant online UPS, precision AC, metered PDUs, clean-agent fire suppression, raised flooring, and 24/7 thermal telemetry.",
      keywords: [
        "data center precision cooling PAC",
        "server room power and cooling solution",
        "online UPS installation",
        "server room fire suppression",
        "turnkey server room buildout raised floor",
        "precision air conditioning vs comfort AC",
        "N+1 UPS and intelligent PDU setup",
        "server room environmental monitoring",
        "data center preventive maintenance",
        "Suffix IT Infrastructure Power and Cooling",
      ],
      serviceType: "Data Center & Server Room Power, Precision Cooling & Safety",
      areaServed: ["Worldwide"],
    },
    aboutCard: {
      badge: "ASHRAE Precision Cooling & N+1 Power",
      heading: "Engineered for High Humidity, Grid Spikes & 24/7 Server Heat Loads.",
      description:
        "Stop risking server condensation, burned-out split ACs, and heat-damaged UPS batteries. Suffix IT builds turnkey server rooms with precision air conditioning, tested N+1 online UPS systems, metered PDUs, clean-agent fire suppression, and 24/7 alerts.",
      highlights: [
        "24/7 continuous-duty PAC units prevent AC burnout & condensation shorts",
        "Redundant N+1 / 2N online UPS with 22–25°C battery protection & load tests",
        "Turnkey raised floors, clean-agent fire suppression & 24/7 leak telemetry",
      ],
    },
    faqSubtitle:
      "Clear answers on Precision AC vs. Comfort AC, battery heat failure, N+1 online UPS, fire safety, and preventive maintenance drills.",
    talentRoles: [
      {
        id: "precision-cooling-engineers",
        title: "Precision Cooling (PAC) & Thermal Airflow Engineers",
        summary:
          "Sizing kW/BTU heat loads and installing continuous-duty precision coolers, in-row units, vapor barriers, and hot/cold aisle containment.",
        skills: ["Precision Cooling", "kW / BTU Heat Sizing", "ASHRAE 45–55% RH", "Hot/Cold Aisles", "Vapor Sealing"],
        deliverable: "Stable 22°C / 50% RH server environments with zero hot spots or condensation.",
      },
      {
        id: "ups-power-architects",
        title: "N+1 Online UPS, PDU & Clean Earthing Architects",
        summary:
          "Deploying double-conversion online UPS systems, metered PDUs, isolated server earthing, transfer-switch sync, and climate-controlled battery rooms.",
        skills: ["Online UPS", "N+1 / 2N Power", "Metered PDUs", "Clean Earthing", "Battery Care", "Load-Bank Tests"],
        deliverable: "Zero power-dip reboots and verified automatic generator/UPS switchovers.",
      },
      {
        id: "whitespace-fire-engineers",
        title: "Turnkey White-Space & Fire Suppression Leads",
        summary:
          "Installing anti-static raised flooring, enterprise rack containment, clean-agent gas suppression, and under-floor water-leak detection.",
        skills: ["Clean-Agent Fire", "NFPA Compliance", "Raised Flooring", "Leak Detection Rope", "Access Control"],
        deliverable: "Audit-ready, residue-free protected server room delivered under one BOQ.",
      },
      {
        id: "dcim-amc-specialists",
        title: "24/7 Environmental Telemetry & AMC Leads",
        summary:
          "Configuring live rack temperature, humidity, PDU load, and battery impedance alerts alongside quarterly preventive maintenance and failover drills.",
        skills: ["Environmental Telemetry", "Thermal Alerts", "Battery Impedance", "Quarterly Drills", "ISO 20000-1"],
        deliverable: "Early-warning anomaly detection preventing silent standby failures.",
      },
    ],
    testimonial: {
      headline: "Trusted by Banking, Telecom & Enterprise Data Center Managers",
      subheadline:
        "How mission-critical facilities eliminate thermal shutdowns and UPS battery failures with Suffix IT.",
      quote:
        "Two split ACs failed back-to-back during last summer's heatwave and ruined our UPS battery bank. Suffix IT engineered a proper N+1 precision cooling setup, vapor-sealed raised floor, redundant online UPS, and 24/7 rack telemetry—our server room now stays rock-solid at 21°C and 50% humidity.",
      author: "Engr. Ashfaqur Rahman",
      role: "Head of Data Center & Facility Operations",
      company: "Enterprise Financial & Telecom Hub",
    },
  },
};

export function getServiceProfile(service: Service): ServiceProfileOverride {
  const override = serviceProfileOverrides[service.slug];
  return {
    seo: override?.seo,
    aboutCard: override?.aboutCard,
    faqSubtitle: override?.faqSubtitle,
    whyChoose: override?.whyChoose ?? getServiceWhyChoose(service),
    talentRoles: override?.talentRoles ?? getServiceTalentRoles(service),
    testimonial: override?.testimonial ?? getServiceTestimonial(service),
  };
}

const softwareWhyChoose: ProductWhyCardConfig[] = [
  {
    title: "100% Source Code & IP Ownership",
    desc: "You retain full ownership of all repositories, architecture diagrams, database schemas, and deployment scripts.",
    tag: "Zero Vendor Lock-In",
    backTag: "Full IP Rights",
    backTitle: "Your Codebase, Your Control",
    backSub: "Clean Git history, modular TypeScript/API architecture, and complete technical documentation.",
    statusTag: "100% IP Ownership",
  },
  {
    title: "API-First & Microservices Ready",
    desc: "Clean REST/GraphQL endpoints connect seamlessly with your existing ERP, payment gateways, and mobile apps.",
    tag: "Clean Integrations",
    backTag: "Open Architecture",
    backTitle: "Connected Enterprise Stack",
    backSub: "Event-driven webhooks and documented OpenAPI specs ensure effortless third-party sync.",
    statusTag: "< 30ms API Latency",
  },
  {
    title: "Role-Based Access & Audit Trails",
    desc: "Granular permissions, encrypted credentials, and immutable activity logs protect sensitive business workflows.",
    tag: "Enterprise Security",
    backTag: "Zero-Trust Ready",
    backTitle: "Strict Access Governance",
    backSub: "Every approval, export, and record change is logged with user identity and timestamp.",
    statusTag: "ISO 27001 Aligned",
  },
  {
    title: "Agile Sprints & Transparent QA",
    desc: "Weekly sprint demos, automated test suites, and staging previews keep delivery predictable and defect-free.",
    tag: "Predictable Delivery",
    backTag: "Engineering Rigor",
    backTitle: "Automated CI/CD & QA",
    backSub: "End-to-end regression testing and zero-downtime staging-to-production pipelines.",
    statusTag: "99.9% Release Quality",
  },
  {
    title: "Scalable Cloud or On-Premise",
    desc: "Containerized Docker/Kubernetes deployments scale horizontally under peak load or run in private servers.",
    tag: "Cloud Native",
    backTag: "Flexible Hosting",
    backTitle: "Auto-Scaling Containers",
    backSub: "Deploy on AWS, Azure, GCP, or private data centers without rewriting application code.",
    statusTag: "99.98% Uptime",
  },
  {
    title: "Dedicated Post-Launch SLA",
    desc: "Ongoing maintenance, security patching, and feature evolution backed by responsive engineering support.",
    tag: "Long-Term Support",
    backTag: "Managed Care",
    backTitle: "24/7 Production Monitoring",
    backSub: "Proactive uptime alerts, performance tuning, and scheduled backup verification.",
    statusTag: "Guaranteed SLA",
  },
];

const cloudInfraWhyChoose: ProductWhyCardConfig[] = [
  {
    title: "Multi-AZ High Availability",
    desc: "Redundant compute nodes, load balancers, and automated failover keep mission-critical apps online 24/7.",
    tag: "99.98% Uptime SLA",
    backTag: "Resilience",
    backTitle: "Zero Single Point of Failure",
    backSub: "Automated health checks reroute traffic instantaneously during node maintenance or faults.",
    statusTag: "High Availability",
  },
  {
    title: "Zero-Trust Security & Firewalls",
    desc: "Next-gen WAF rules, TLS 1.3 encryption, VLAN segmentation, and continuous threat monitoring.",
    tag: "Hardened Perimeter",
    backTag: "IT & OT Defense",
    backTitle: "Deep Packet & Access Control",
    backSub: "Protects corporate networks, cloud workloads, and industrial OT environments from intrusions.",
    statusTag: "Zero-Trust Ready",
  },
  {
    title: "Automated Offsite Backups & DR",
    desc: "Immutable encrypted snapshots with point-in-time recovery protect against accidental deletion or ransomware.",
    tag: "Disaster Recovery",
    backTag: "Data Continuity",
    backTitle: "Verified Restore Drills",
    backSub: "Automated daily database snapshots replicated across geographically isolated storage.",
    statusTag: "Zero Data Loss",
  },
  {
    title: "Proactive 24/7 Telemetry & Alerts",
    desc: "Real-time CPU, memory, disk I/O, and network latency monitoring catches bottlenecks before users notice.",
    tag: "Live Observability",
    backTag: "NOC Monitoring",
    backTitle: "Instant Incident Triage",
    backSub: "Prometheus & Grafana dashboards with automated threshold alerts to on-call engineers.",
    statusTag: "< 15m Response",
  },
  {
    title: "Structured Networking & Fiber",
    desc: "Enterprise switching, Wi-Fi 6 coverage, and clean server rack architecture built for high-density offices.",
    tag: "Turnkey ICT",
    backTag: "Infrastructure",
    backTitle: "Certified Network Design",
    backSub: "Clean cable management, redundant uplinks, and N+1 power/cooling readiness.",
    statusTag: "10 Gbps Ready",
  },
  {
    title: "Compliance & Audit Readiness",
    desc: "Aligned with ISO 27001 and ISO 20000-1 IT service management standards for enterprise governance.",
    tag: "ISO Aligned",
    backTag: "Governance",
    backTitle: "Documented Runbooks",
    backSub: "Full asset inventories, access logs, and incident response procedures for auditors.",
    statusTag: "Audit Ready",
  },
];

const consultingBpoWhyChoose: ProductWhyCardConfig[] = [
  {
    title: "Domain-Expert Architects & Leads",
    desc: "Work directly with senior ERP, telecom, AI, and operations specialists who understand enterprise workflows.",
    tag: "Senior Advisory",
    backTag: "Advisory",
    backTitle: "Practical Blueprints",
    backSub: "Actionable architecture and rollout plans tailored to your budget and operational timeline.",
    statusTag: "10+ Years Experience",
  },
  {
    title: "Dedicated Embedded Teams",
    desc: "Scale your engineering or call center capacity within days using vetted full-time specialists.",
    tag: "Rapid Onboarding",
    backTag: "Team Extension",
    backTitle: "Direct Workflow Sync",
    backSub: "Teams join your daily standups, Git/Jira boards, or CRM queues seamlessly.",
    statusTag: "48h Squad Match",
  },
  {
    title: "24/7 Omnichannel Support Ops",
    desc: "Trained inbound help desk, outbound campaign, and live chat agents backed by EzyComm analytics.",
    tag: "Managed BPO",
    backTag: "Customer Care",
    backTitle: "SLA-Backed Resolution",
    backSub: "Real-time call/chat QA, escalation workflows, and transparent CSAT reporting.",
    statusTag: "24/7 Coverage",
  },
  {
    title: "Seamless Legacy Migration",
    desc: "Cleanly transition from fragmented spreadsheets or legacy systems without halting daily operations.",
    tag: "Zero Downtime",
    backTag: "Data Integrity",
    backTitle: "Sanitized Data Cutover",
    backSub: "Structured validation, parallel verification runs, and staff training before switchover.",
    statusTag: "100% Data Parity",
  },
  {
    title: "Transparent KPIs & Governance",
    desc: "Weekly executive status reports, sprint velocity tracking, and clear SLA accountability.",
    tag: "Full Visibility",
    backTag: "Governance",
    backTitle: "Measurable Outcomes",
    backSub: "Clear milestones, burn-down metrics, and predictable monthly retainers.",
    statusTag: "Weekly Reporting",
  },
  {
    title: "Long-Term Partnership Mindset",
    desc: "We stay involved post-launch with continuous optimization, staff training, and system upgrades.",
    tag: "Trusted Partner",
    backTag: "Lifecycle Care",
    backTitle: "Built to Grow With You",
    backSub: "Flexible engagement models that adapt as your transaction volume and team expand.",
    statusTag: "Long-Term SLA",
  },
];

export function getServiceWhyChoose(service: Service): ProductWhyCardConfig[] | undefined {
  // web-ecommerce keeps its dedicated e-commerce flip cards inside ServiceDetailWhyChooseNagorik
  if (service.slug === "web-ecommerce") return undefined;

  if (["cloud", "backup", "iot"].includes(service.kind)) {
    return cloudInfraWhyChoose;
  }

  if (["erp", "team"].includes(service.kind) || ["dedicated-teams", "call-center-services", "system-integration"].includes(service.slug)) {
    return consultingBpoWhyChoose;
  }

  return softwareWhyChoose;
}

const cloudInfraRoles: TalentRole[] = [
  {
    id: "cloud-architects",
    title: "Cloud & Multi-AZ Infrastructure Architects",
    summary: "Designing resilient Kubernetes, AWS, and private-cloud topologies with automated failover and zero single points of failure.",
    skills: ["AWS / Azure / GCP", "Docker & Kubernetes", "Terraform", "Nginx", "Load Balancing", "Multi-AZ"],
    deliverable: "99.98% uptime SLA with automated cluster scaling.",
  },
  {
    id: "security-engineers",
    title: "Zero-Trust IT & OT Security Engineers",
    summary: "Hardening corporate networks, SCADA/OT perimeters, and cloud workloads with next-gen firewalls, SIEM monitoring, and VAPT audits.",
    skills: ["Fortinet / Palo Alto", "Zero-Trust WAF", "VLAN Segmentation", "Wazuh SIEM", "TLS 1.3", "VAPT"],
    deliverable: "Continuous threat detection and audit-ready security posture.",
  },
  {
    id: "backup-dr",
    title: "Backup, Storage & Disaster Recovery Leads",
    summary: "Implementing immutable 3-2-1 offsite backup pipelines and rapid point-in-time database restoration drills.",
    skills: ["Veeam", "TrueNAS ZFS", "S3 Immutable Vaults", "PostgreSQL Replication", "RTO / RPO", "Encryption"],
    deliverable: "15-minute recovery objective with zero ransomware exposure.",
  },
  {
    id: "noc-observability",
    title: "24/7 NOC & Observability Specialists",
    summary: "Configuring Prometheus, Grafana, and automated alert escalation for servers, fiber links, and industrial edge gateways.",
    skills: ["Prometheus", "Grafana", "Linux", "SNMP / Modbus", "Alertmanager", "Incident Runbooks"],
    deliverable: "Proactive anomaly detection before end-users are impacted.",
  },
];

const consultingBpoRoles: TalentRole[] = [
  {
    id: "erp-architects",
    title: "Enterprise ERP & Process Consultants",
    summary: "Mapping finance, procurement, inventory, and HR workflows into structured Rupantar ERP configurations and clean data migrations.",
    skills: ["Rupantar ERP", "General Ledger", "Supply Chain", "Tax & Audit", "Data Migration", "UAT"],
    deliverable: "Predictable ERP rollouts with full departmental adoption.",
  },
  {
    id: "integration-leads",
    title: "System Integration & API Engineers",
    summary: "Connecting legacy databases, biometric hardware, banking portals, and third-party SaaS into one synchronized enterprise bus.",
    skills: ["REST & GraphQL", "RabbitMQ / Kafka", "Webhook Sync", "SQL Bridges", "OAuth 2.0", "Legacy ETL"],
    deliverable: "Real-time cross-system data consistency with zero manual re-entry.",
  },
  {
    id: "bpo-ops",
    title: "Managed Call Center & Support Leads",
    summary: "Operating 24/7 inbound help desks, outbound telemarketing, live chat, and voice blast campaigns backed by EzyComm QA.",
    skills: ["EzyComm ACD", "Inbound Support", "Outbound Campaigns", "Live Chat", "SLA Wallboards", "QA Audits"],
    deliverable: "Sub-15-second pickup times and 100% recorded quality assurance.",
  },
  {
    id: "dedicated-pods",
    title: "Embedded Full-Stack & QA Engineering Pods",
    summary: "Senior TypeScript, React, Node.js, Flutter, and QA specialists integrated directly into your daily sprint cadence.",
    skills: ["Next.js", "React", "Flutter", "Node.js / NestJS", "PostgreSQL", "Automated QA"],
    deliverable: "Rapid squad onboarding within 48 hours with 100% IP ownership.",
  },
];

export function getServiceTalentRoles(service: Service): TalentRole[] | undefined {
  if (service.slug === "web-ecommerce") return undefined;
  if (["cloud", "backup", "iot"].includes(service.kind)) return cloudInfraRoles;
  if (["erp", "team"].includes(service.kind) || ["dedicated-teams", "call-center-services", "system-integration"].includes(service.slug)) {
    return consultingBpoRoles;
  }
  return undefined;
}

export function getServiceTestimonial(service: Service): ServiceTestimonialProfile | undefined {
  if (service.slug === "web-ecommerce") {
    return {
      headline: "Trusted by Fast-Growing Brands & Global Retailers",
      subheadline: "Real feedback from enterprise founders and digital directors who scale their online revenue with Suffix IT.",
      quote: "Suffix IT transformed our fragmented e-commerce setup into a unified headless flagship. During our peak flash campaigns, we saw a 42% jump in mobile checkout completion with zero downtime.",
      author: "Rafiqul Islam",
      role: "Head of E-Commerce & Digital Growth",
      company: "Apex Brands • Enterprise",
    };
  }
  if (["cloud", "backup", "iot"].includes(service.kind)) {
    return {
      headline: "Trusted by Mission-Critical Infrastructure & Plant Teams",
      subheadline: `How operations and IT security leaders rely on Suffix IT for ${service.name}.`,
      quote: "Moving our core workloads and industrial monitoring onto Suffix IT's resilient architecture eliminated unplanned downtime and gave our engineers instant visibility across every site.",
      author: "Mahmudul Hasan",
      role: "Head of IT Infrastructure & Security",
      company: "Enterprise Manufacturing Group",
    };
  }
  if (["call-center-services", "dedicated-teams", "bulk-sms"].includes(service.slug)) {
    return {
      headline: "Trusted by High-Volume Support & Engineering Leaders",
      subheadline: `How fast-growing organizations scale capacity and customer satisfaction with ${service.name}.`,
      quote: "Suffix IT onboarded a dedicated team within days and integrated directly with our internal workflows. Their SLA discipline and transparent reporting exceeded our expectations.",
      author: "Nusrat Chowdhury",
      role: "Director of Customer Operations",
      company: "Regional Telecom & Services Partner",
    };
  }
  return undefined;
}
