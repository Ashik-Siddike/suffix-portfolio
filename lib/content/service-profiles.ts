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
        "Suffix IT Limited delivers ISO 27001-certified custom software development for local enterprises and global clients—covering bespoke web platforms, legacy system modernization, enterprise API integrations, and full-IP dedicated squads.",
      keywords: [
        "custom software development company for enterprises",
        "enterprise software development",
        "ISO 27001 software company",
        "bespoke business application development BD",
        "legacy software modernization",
        "offshore custom software outsourcing",
        "fixed scope and dedicated software team",
        "full-stack Next.js Node.js Java Python development BD",
        "enterprise API and ERP integration services",
        "Suffix IT custom software engineering",
      ],
      serviceType: "Custom Software Development",
      areaServed: ["", "Global"],
    },
    aboutCard: {
      badge: "ISO 27001 Enterprise Engineering",
      heading: "Engineered Around Your Real Workflows—With 100% Source-Code & IP Ownership.",
      description:
        "Whether you are replacing fragile multi-sheet Excel operations, modernizing a legacy.NET/PHP/Java monolith using the Strangler-Fig pattern, or launching a multi-tenant SaaS platform, Suffix IT pairs structured Discovery & SRS blueprints with senior full-stack squads and automated QA.",
      highlights: [
        "Structured Discovery Sprint (SRS, ERD & wireframes) eliminates scope creep",
        "Clean REST/GraphQL APIs connecting ERP, banking, biometric & cloud stacks",
        "100% Git repository & IP ownership backed by ISO 27001 & 24/7 SLA",
      ],
    },
    faqSubtitle:
      "Clear answers on discovery sprints, fixed-scope vs. dedicated teams, legacy modernization, IP ownership, and enterprise SLAs.",
    talentRoles: [
      {
        id: "solution-architects",
        title: "Principal Solution & Cloud Architects",
        summary:
          "Translating complex corporate workflows into clear SRS blueprints, domain-driven database ERDs, microservices topologies, and Strangler-Fig modernization roadmaps.",
        skills: ["System Architecture", "PostgreSQL / Oracle", "Microservices", "AWS / Azure / BDIX", "ISO 27001", "OpenAPI"],
        deliverable: "Signed SRS, architecture blueprint, and predictable delivery roadmap.",
      },
      {
        id: "fullstack-engineers",
        title: "Senior Full-Stack Application Engineers",
        summary:
          "Building responsive enterprise portals, multi-tenant SaaS apps, and high-throughput API backends with strict TypeScript/Java/Python code quality.",
        skills: ["Next.js / React", "Node.js / NestJS", "Java Spring Boot", "Python /.NET", "Redis", "RBAC & Audit Logs"],
        deliverable: "Clean, modular, 100% client-owned codebase with weekly sprint demos.",
      },
      {
        id: "integration-modernization",
        title: "Legacy Modernization & Integration Specialists",
        summary:
          "Refactoring aging desktop or monolithic apps incrementally while wiring resilient bridges to ERPs, payment gateways, and hardware devices.",
        skills: ["Strangler-Fig Migration", "REST & GraphQL", "RabbitMQ / Kafka", "Legacy ETL", "OAuth 2.0 / SSO", "Zero Downtime"],
        deliverable: "Safe incremental cutovers with 100% historical data parity.",
      },
      {
        id: "qa-devops",
        title: "Automated QA & DevOps Release Engineers",
        summary:
          "Guarding every production release with automated Playwright regression suites, load testing, containerized Docker/Kubernetes pipelines, and 24/7 SLA observability.",
        skills: ["Playwright / Cypress", "CI/CD Pipelines", "Docker & Kubernetes", "Load Testing", "Security Audits", "24/7 SLA"],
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
      title: "Web & E-Commerce Development Agency | Next.js, Headless CMS & CRO — Suffix IT",
      description:
        "Suffix IT Limited is an ISO 27001-certified web and e-commerce development agency for global enterprises—engineering 95+ Core Web Vitals Next.js corporate websites, Headless CMS portals, Shopify/WooCommerce replatforms, and SSLCommerz/bKash/ERP-connected online stores.",
      keywords: [
        "web development company for enterprises",
        "corporate website development agency",
        "Next.js web development agency",
        "custom ecommerce development company",
        "headless CMS Strapi Sanity development BD",
        "WooCommerce and Shopify replatforming",
        "Core Web Vitals speed optimization agency BD",
        "SSLCommerz bKash Nagad website integration",
        "enterprise web portal development",
        "Suffix IT web and ecommerce engineering",
      ],
      serviceType: "Web & E-Commerce Development",
      areaServed: ["", "Global"],
    },
    aboutCard: {
      badge: "95+ Core Web Vitals & CRO",
      heading: "Engineered for Sub-Second Speed, High-Concurrency Sales, and Zero-Friction Checkouts.",
      description:
        "Whether you need an authoritative Next.js corporate website with a Headless CMS, a zero-SEO-loss replatform from sluggish WooCommerce/Magento, or an enterprise online store synced live with bKash, couriers, and multi-warehouse ERP stock, Suffix IT builds web platforms designed to convert on 4G mobile.",
      highlights: [

      ],
    },
    faqSubtitle:
      "Clear answers on Next.js vs. WordPress, Headless CMS editing, zero-loss SEO migrations, local payment gateways, and timelines.",
  },
  "mobile-apps": {
    seo: {
      title: "Mobile App Development Company | Android, iOS, Flutter & Offline — Suffix IT",
      description:
        "Suffix IT Limited is an ISO 27001-certified Android and iOS mobile app development company for global enterprises—engineering Flutter, React Native, Kotlin, and Swift apps with offline SQLCipher sync, OWASP security, bKash/SSLCommerz payments, and Play Store/App Store launches.",
      keywords: [
        "mobile app development company for enterprises",
        "Android and iOS app development",
        "Flutter app development company",
        "React Native enterprise app agency BD",
        "offline-first field mobile app development",
        "fintech and bKash integrated mobile app BD",
        "OWASP secure enterprise mobile apps",
        "custom mobile app outsourcing",
        "Play Store and App Store publishing agency BD",
        "Suffix IT mobile app development",
      ],
      serviceType: "Mobile App Development (Android & iOS)",
      areaServed: ["", "Global"],
    },
    aboutCard: {
      badge: "Offline-First & OWASP Secured",
      heading: "60fps Android & iOS Apps Built for Both Flagship Phones and Rural 4G Field Networks.",
      description:
        "Whether launching a high-retention D2C shopping or fintech app in Flutter/React Native or a rugged offline-first field app in native Kotlin/Swift, Suffix IT engineers encrypted SQLCipher sync, idempotent bKash/card flows, and frictionless Play Store & App Store approvals.",
      highlights: [
        "Offline SQLite + SQLCipher AES encryption prevents data loss in zero-signal zones",
        "OWASP MASVS security: KeyStore/Keychain, BiometricPrompt/FaceID & SSL pinning",
        "100% ownership of source code plus your own Google Play & Apple Developer accounts",
      ],
    },
    faqSubtitle:
      "Clear answers on Flutter vs. Native, offline SQLite sync, bKash/IAP policies, OWASP security, and App Store approvals.",
    talentRoles: [
      {
        id: "flutter-rn-leads",
        title: "Senior Flutter & React Native Engineers",
        summary:
          "Shipping smooth 60fps cross-platform Android and iOS interfaces with native platform channels, animated UX, and shared business logic.",
        skills: ["Flutter / Dart", "React Native", "TypeScript", "State Management", "60fps Animations", "Deep Linking"],
        deliverable: "Dual-platform Android & iOS release from one maintainable codebase.",
      },
      {
        id: "native-offline-engineers",
        title: "Native Android (Kotlin), iOS (Swift) & Offline Sync Leads",
        summary:
          "Engineering resilient Room/SQLCipher offline databases, WorkManager background sync, BLE/barcode hardware links, and battery-safe GPS tracking.",
        skills: ["Kotlin / Jetpack", "Swift / SwiftUI", "SQLite & SQLCipher", "BLE / NFC / GPS", "Play Integrity", "KeyStore / Keychain"],
        deliverable: "Zero-crash performance across both flagship iPhones and budget Android phones.",
      },
      {
        id: "mobile-backend-fintech",
        title: "Mobile API, Push & MFS Payment Architects",
        summary:
          "Building idempotent bKash/Nagad/SSLCommerz/Stripe payment backends, FCM/APNs push pipelines, and real-time ERP/CRM synchronization.",
        skills: ["Node.js / NestJS", "REST & GraphQL", "bKash & SSLCommerz", "FCM / APNs Push", "OAuth2 / Biometric", "Redis Queues"],
        deliverable: "Zero orphan wallet transactions and sub-100ms mobile API responses.",
      },
      {
        id: "mobile-qa-release",
        title: "Mobile QA, Security & Store Release Engineers",
        summary:
          "Running multi-device regression suites, OWASP MASVS security checks, Fastlane CI/CD pipelines, and smooth Play Store / App Store / ABM submissions.",
        skills: ["Fastlane CI/CD", "Appium / Maestro", "OWASP MASVS", "Firebase Crashlytics", "Play Console", "App Store Connect"],
        deliverable: "99.7%+ crash-free sessions and compliant first-pass store approvals.",
      },
    ],
    testimonial: {
      headline: "Trusted by Product Founders & Enterprise Mobility Leaders",
      subheadline:
        "How organizations ship reliable Android and iOS apps for customers and nationwide field teams with Suffix IT.",
      quote:
        "Our previous vendor's mobile app froze on budget Android phones and lost orders whenever rural 4G dropped. Suffix IT rebuilt it with an encrypted offline SQLite engine and clean API sync—our field adoption jumped above 96% within weeks.",
      author: "Farhana Rahman",
      role: "Head of Digital Products & Mobility",
      company: "National Consumer Goods & Retail Enterprise",
    },
  },
  seo: {
    seo: {
      title: "Technical SEO & GEO Agency | Google & AI Search Growth — Suffix IT",
      description:
        "Suffix IT Limited delivers engineering-led Technical SEO, E-Commerce SEO, Local SEO, and Generative Engine Optimization (GEO) for global enterprises—shipping Core Web Vitals fixes, @graph JSON-LD schema, llms.txt, and E-E-A-T content to rank on Google, ChatGPT, and Perplexity.",
      keywords: [
        "SEO agency for enterprises",
        "technical SEO company",
        "GEO generative engine optimization agency",
        "AI search optimization ChatGPT Perplexity BD",
        "ecommerce SEO services",
        "local SEO and Google Business Profile",
        "Next.js React technical SEO agency",
        "Core Web Vitals optimization services BD",
        "white-hat B2B SaaS SEO agency",
        "Suffix IT SEO and GEO growth",
      ],
      serviceType: "Technical SEO & Generative Engine Optimization (GEO)",
      areaServed: ["", "Global"],
    },
    aboutCard: {
      badge: "Code-First Technical SEO + GEO",
      heading: "Win Google Top Rankings and AI Search Recommendations—Without Unused PDF Audits.",
      description:
        "We eliminate the developer-marketer disconnect. Suffix IT pairs senior SEO strategists with full-stack engineers to ship Core Web Vitals code fixes, clean Next.js/Shopify/WooCommerce indexation, `@graph` JSON-LD entity markup, `llms.txt`, and high-converting BOFU content built for Google, ChatGPT, and Perplexity.",
      highlights: [
        "Direct production fixes for Core Web Vitals (LCP/INP/CLS), JS SSR & crawl waste",
        "GEO architecture (`llms.txt`, `@graph` JSON-LD & answer-first BOFU entities)",
        "100% White-Hat E-E-A-T strategy with transparent GA4 & Search Console ROI",
      ],
    },
    faqSubtitle:
      "Honest answers on Technical SEO implementation, Generative Engine Optimization (GEO), realistic timelines, e-commerce SEO, and white-hat reporting.",
    talentRoles: [
      {
        id: "technical-seo-engineers",
        title: "Full-Stack Technical SEO & Speed Engineers",
        summary:
          "Resolving JavaScript/Next.js hydration indexing, Core Web Vitals bottlenecks, faceted e-commerce duplicate URLs, and server-level crawl budgets directly in code.",
        skills: ["Next.js / React SSR", "Core Web Vitals", "Screaming Frog", "Log Analysis", "Canonicals & Hreflang", "Cloudflare Edge"],
        deliverable: "95+ Core Web Vitals and 100% clean Googlebot & AI-crawler indexation.",
      },
      {
        id: "geo-entity-architects",
        title: "GEO (Generative Engine Optimization) & Schema Architects",
        summary:
          "Structuring brand entities, `@graph` JSON-LD graphs, `llms.txt` indexes, and conversational BOFU FAQs to maximize Share of Answer in ChatGPT, Perplexity, and AI Overviews.",
        skills: ["JSON-LD @graph", "llms.txt", "Entity SEO", "ChatGPT Search", "Perplexity Citations", "Google AI Overviews"],
        deliverable: "Verified brand citations across top AI answer engines and rich SERP snippets.",
      },
      {
        id: "eeat-content-strategists",
        title: "BOFU Keyword & E-E-A-T Content Strategists",
        summary:
          "Mapping high-intent commercial keywords, competitor gaps, and humanized Bangla/English service, product, and comparison hubs that convert readers into demos.",
        skills: ["Ahrefs / Semrush", "Search Intent Mapping", "BOFU Copywriting", "E-E-A-T Audits", "Internal Linking", "Digital PR"],
        deliverable: "Compounding non-branded commercial traffic and higher demo conversions.",
      },
      {
        id: "analytics-local-seo",
        title: "Local SEO, GBP & GA4 Attribution Analysts",
        summary:
          "Optimizing /Map Pack rankings alongside server-side GA4, Google Tag Manager, and Search Console lead-attribution dashboards.",
        skills: ["Google Business Profile", "GA4 & GTM", "Search Console", "Looker Studio", "Conversion Tracking", "Local Citations"],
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
        "Suffix IT Limited delivers enterprise ERP consulting, Business Process Re-Engineering (BPR), data cleansing, statutory & financial localization, and phased ERP implementation for manufacturing, RMG, and trading groups.",
      keywords: [
        "ERP consulting company for enterprises",
        "ERP implementation partner",
        "business process reengineering BPR ERP",
        "RMG and manufacturing ERP consultants",
        "ERP data migration and cleansing services BD",
        "statutory compliance ERP localization",
        "stalled ERP rescue and audit consultants BD",
        "Odoo SAP Rupantar ERP advisory",
        "ERP change management and UAT consulting",
        "Suffix IT ERP consulting",
      ],
      serviceType: "ERP Consulting & Implementation",
      areaServed: ["", "Global"],
    },
    aboutCard: {
      badge: "BPR-First ERP Delivery",
      heading: "Fix Broken Departmental Handovers Before Writing a Single Line of ERP Configuration.",
      description:
        "Over half of ERP rollouts stall because teams rush into software without cleaning master data, re-engineering workflows, or planning local statutory tax and Bonded Warehouse compliance. Suffix IT pairs senior functional consultants with local hypercare so your teams drop parallel Excel sheets for good.",
      highlights: [
        "As-Is / To-Be BPR & phased roadmaps that deliver quick Phase-1 ROI in 4–8 weeks",
        "Pre-cutover master-data cleansing & parallel Trial Balance parity checks",
        "Native regional statutory reporting, VDS/TDS & B2B LC localization",
      ],
    },
    faqSubtitle:
      "Clear answers on preventing ERP failure, phased rollouts, data cleansing, statutory financial localization, and staff adoption.",
    talentRoles: [
      {
        id: "bpr-erp-consultants",
        title: "Principal ERP & BPR Functional Consultants",
        summary:
          "Mapping As-Is departmental bottlenecks across finance, commercial, procurement, and factory floors into standardized To-Be ERP blueprints and SOPs.",
        skills: ["As-Is / To-Be BPR", "Fit-Gap Analysis", "Multi-Company CoA", "RMG & Manufacturing", "Phased Roadmaps", "TCO Advisory"],
        deliverable: "Signed functional blueprint preventing costly mid-project scope resets.",
      },
      {
        id: "compliance-finance-specialists",
        title: "Statutory Compliance & Finance Localization Leads",
        summary:
          "Configuring double-entry ledgers, cost centers, statutory compliance registers and audit rules, and Bonded Warehouse reconciliation for 100% statutory compliance.",
        skills: ["Statutory Tax Rules", "Automated Audit Ledgers", "VDS & TDS", "B2B LC Accounting", "Bonded Warehouse", "Cost-Center GL"],
        deliverable: "Audit-ready statutory registers with zero duplicate manual books.",
      },
      {
        id: "data-migration-architects",
        title: "ERP Data Cleansing & Integration Architects",
        summary:
          "Sanitizing legacy SKU masters, BOMs, dealer ledgers, and opening inventory balances while connecting biometric, POS, and banking feeds seamlessly.",
        skills: ["Master Data Cleansing", "ETL Validation", "Opening Balance Cutover", "REST API Bridges", "Parallel Runs", "SQL Auditing"],
        deliverable: "100% Trial Balance and physical-stock parity on Go-Live day.",
      },
      {
        id: "uat-change-leads",
        title: "Exception UAT, Training & Hypercare Leads",
        summary:
          "Running real-world exception UAT simulations, bilingual Bangla/English role workshops, and 3–6 month dedicated hypercare through early month-end closings.",
        skills: ["Exception UAT", "Bangla/EN Training", "Change Management", "Role SOP Manuals", "Month-End Hypercare", "SLA Support"],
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
      company: "Diversified Manufacturing & Trading Group,",
    },
  },
  "system-integration": {
    seo: {
      title: "Enterprise System Integration & IT Consultancy | API, ERP & SSO — Suffix IT",
      description:
        "Suffix IT Limited delivers enterprise IT consultancy and system integration for global enterprises—connecting legacy ERPs, banking/MFS switches, SSO identity layers, and biometric/POS/IoT hardware via zero-data-loss API gateways and Kafka/RabbitMQ queues.",
      keywords: [
        "system integration company for enterprises",
        "enterprise IT consultancy",
        "API gateway and middleware development",
        "legacy ERP database integration SAP Oracle Odoo BD",
        "zero data loss Kafka RabbitMQ integration services",
        "biometric POS and hardware integration",
        "SSO OAuth2 Keycloak Entra ID integration",
        "banking MFS payment switch integration",
        "enterprise application integration EAI BD",
        "Suffix IT consultancy and system integration",
      ],
      serviceType: "IT Consultancy & Enterprise System Integration",
      areaServed: ["", "Global"],
    },
    aboutCard: {
      badge: "Zero-Data-Loss EAI Architecture",
      heading: "Unite Legacy ERPs, Cloud Apps, Banking Rails & Hardware Into One Resilient Enterprise Bus.",
      description:
        "Stop losing hours to manual CSV uploads and brittle database scripts that break on network blips. Suffix IT architects API Gateways, Anti-Corruption Layers, CDC sync, and RabbitMQ/Kafka Dead-Letter Queues so every order, payment, and biometric punch synchronizes reliably with full audit trails.",
      highlights: [
        "Idempotent Kafka/RabbitMQ queues + DLQ replay guarantee zero dropped transactions",
        "Anti-Corruption Layers & CDC connect legacy SQL/SOAP ERPs without table locks",
        "End-to-end OAuth2/OIDC SSO plus biometric, weighbridge, POS & Modbus bridges",
      ],
    },
    faqSubtitle:
      "Clear answers on zero-data-loss queues, legacy ERP database safety, SSO federation, hardware bridges, and SLA monitoring.",
    talentRoles: [
      {
        id: "eai-middleware-architects",
        title: "Enterprise Integration (EAI) & Middleware Architects",
        summary:
          "Designing decoupled API Gateways, Anti-Corruption Layers (ACL), event schemas, and idempotent message topologies across hybrid cloud and on-premise estates.",
        skills: ["API Gateways", "Anti-Corruption Layer", "Kafka / RabbitMQ", "Dead-Letter Queues", "Circuit Breakers", "OpenAPI / GraphQL"],
        deliverable: "Fault-tolerant integration blueprint with zero single points of failure.",
      },
      {
        id: "erp-banking-integrators",
        title: "ERP, Banking Switch & CDC Data Engineers",
        summary:
          "Building log-based CDC pipelines and bi-directional bridges for SAP, Oracle, Odoo, Rupantar ERP, ISO 8583 banking switches, BEFTN, and bKash/SSLCommerz.",
        skills: ["Debezium CDC", "SAP / Oracle / Odoo", "SQL / ETL Pipelines", "bKash & SSLCommerz", "ISO 8583 / BEFTN", "Reconciliation Logs"],
        deliverable: "Real-time multi-system financial and stock parity without legacy locks.",
      },
      {
        id: "sso-security-engineers",
        title: "Identity (SSO) & Zero-Trust API Security Leads",
        summary:
          "Federating Keycloak, Azure Entra ID, and Active Directory across modern and legacy apps with JWT validation, mTLS, rate limiting, and RBAC audit trails.",
        skills: ["Keycloak / Entra ID", "OAuth 2.0 / OIDC", "mTLS & TLS 1.3", "JWT Edge Auth", "LDAP / AD Bridge", "ISO 27001"],
        deliverable: "Unified single sign-on preserving exact user attribution across every hop.",
      },
      {
        id: "hardware-bridge-engineers",
        title: "Hardware-to-Cloud & SLA Observability Engineers",
        summary:
          "Integrating biometric attendance devices, POS printers, factory weighbridges, barcode/RFID scanners, and Modbus gateways with 24/7 Prometheus/Grafana alerts.",
        skills: ["TCP/IP & RS-485", "Biometric Devices", "Modbus / MQTT", "Prometheus & Grafana", "DLQ Monitoring", "24/7 SLA"],
        deliverable: "Continuous live sync observability and sub-15-minute incident triage.",
      },
    ],
    testimonial: {
      headline: "Trusted by Enterprise CIOs & Infrastructure Architects",
      subheadline:
        "How multi-system organizations eliminate manual CSV bridges and sync failures with Suffix IT.",
      quote:
        "Our retail POS, legacy ERP, and online channels were constantly out of sync every time a branch network flickered. Suffix IT built a RabbitMQ event middleware with idempotency checks and live DLQ monitoring—we have processed over two million synced transactions with zero lost records.",
      author: "Shahriar Kabir",
      role: "Chief Information Officer (CIO)",
      company: "National Retail & Manufacturing Conglomerate",
    },
  },
  "dedicated-teams": {
    seo: {
      title: "Dedicated Development Teams & IT Staff Augmentation | ISO 27001 — Suffix IT",
      description:
        "Scale faster with pre-vetted senior software engineers, Flutter/Next.js developers, DevOps, AI, and QA squads from Suffix IT Limited for global enterprises—embedded in 48 hours with ISO 27001 security, 100% IP ownership, and a 7-day trial.",
      keywords: [
        "IT staff augmentation",
        "dedicated software development team",
        "hire remote developers for enterprises",
        "offshore engineering squad ISO 27001",
        "hire senior Next.js Node.js Flutter developers BD",
        "remote DevOps and QA automation engineers",
        "software team extension company",
        "dedicated engineering pod EU UK US overlap",
        "risk-free trial remote software developers BD",
        "Suffix IT dedicated teams staff augmentation",
      ],
      serviceType: "Dedicated Software Teams & IT Staff Augmentation",
      areaServed: ["", "Global"],
    },
    aboutCard: {
      badge: "48h Vetted Squad Onboarding",
      heading: "Scale Engineering Velocity Without Recruitment Delays, EOR Headaches, or Attrition Risk.",
      description:
        "Hiring senior engineers locally takes months and hiring solo contractors risks IP gaps and sudden churn. Suffix IT embeds ISO 27001-governed full-stack, mobile, AI, DevOps, and QA engineers straight into your Slack, Jira, and GitHub—backed by proactive English communication, EU/UK/US overlap, and a 7-day trial.",
      highlights: [
        "Pre-vetted senior engineers matched in 24–48 hours with direct client interviews",
        "Airtight Work-Made-for-Hire IP assignment, NDAs & ISO 27001 repo security",
        "Zero local EOR, payroll, or office overhead—scale seamlessly month to month",
      ],
    },
    faqSubtitle:
      "Clear answers on 48-hour onboarding, time-zone overlap, English screening, IP protection, 7-day trials, and scaling flexibility.",
    talentRoles: [
      {
        id: "senior-fullstack-pods",
        title: "Senior Full-Stack & Microservices Developers",
        summary:
          "Shipping clean production code across Next.js, React, Node.js, NestJS, Java/Spring Boot, Go, Python, and PostgreSQL inside your existing Git/Jira workflow.",
        skills: ["Next.js / React", "Node.js / NestJS", "Java / Python / Go", "PostgreSQL & Redis", "Microservices", "Code Reviews"],
        deliverable: "Daily merged PRs with high test coverage and proactive sprint velocity.",
      },
      {
        id: "mobile-squads",
        title: "Dedicated Flutter, React Native & Native Mobile Pods",
        summary:
          "Accelerating Android and iOS releases with engineers experienced in 60fps UI, offline SQLite/SQLCipher sync, hardware SDKs, and store compliance.",
        skills: ["Flutter / Dart", "React Native", "Kotlin & Swift", "Offline Sync", "OWASP MASVS", "Fastlane CI/CD"],
        deliverable: "Predictable bi-weekly mobile releases with 99.7%+ crash-free sessions.",
      },
      {
        id: "cloud-ai-specialists",
        title: "Cloud DevOps, SRE & AI/LLM Engineers",
        summary:
          "Building Terraform IaC, Kubernetes clusters, zero-downtime CI/CD pipelines, and production RAG/LLM automation agents directly inside your cloud estate.",
        skills: ["AWS / Azure / GCP", "Docker & Kubernetes", "Terraform IaC", "Python / LLM RAG", "Prometheus", "ISO 27001"],
        deliverable: "Automated deployments, lower cloud spend, and production AI workflows.",
      },
      {
        id: "qa-sdet-specialists",
        title: "Embedded QA Automation (SDET) Specialists",
        summary:
          "Eliminating production regressions with automated Playwright, Cypress, Appium, API, and k6 load-testing pipelines integrated into every pull request.",
        skills: ["Playwright / Cypress", "Appium / Maestro", "API Automation", "k6 Load Testing", "CI Quality Gates", "Bug Triage"],
        deliverable: "Faster release confidence with automated regression safety nets.",
      },
    ],
    testimonial: {
      headline: "Trusted by Global CTOs & Engineering VPs",
      subheadline:
        "How scaling product teams double delivery velocity without recruitment bottlenecks using Suffix IT squads.",
      quote:
        "We interviewed four candidates from Suffix IT within 48 hours and embedded two senior full-stack engineers and a QA automation lead into our Jira board the following Monday. Their code discipline, English communication, and ownership feel indistinguishable from our headquarters team.",
      author: "Daniel Lindholm",
      role: "VP of Engineering",
      company: "European B2B SaaS & FinTech Partner",
    },
  },
  "call-center-services": {
    seo: {
      title: "Call Center Outsourcing & Managed BPO Services | 24/7 ISO 27001 — Suffix IT",
      description:
        "Suffix IT Limited delivers BACCO-affiliated, ISO 27001-certified outsourced call center and BPO services for global enterprises—24/7 Bangla & English inbound help desks, e-commerce COD confirmation, outbound telesales, voice blast, and omnichannel live chat.",
      keywords: [
        "call center outsourcing company for enterprises",
        "managed BPO services BACCO",
        "24/7 inbound customer support outsourcing BD",
        "outbound telemarketing and voice blast service",
        "ecommerce COD order confirmation call center BD",
        "ISO 27001 contact center BPO",
        "English and Bangla customer care outsourcing",
        "omnichannel WhatsApp Messenger live chat BPO BD",
        "dedicated call center seats pricing",
        "Suffix IT Call Center and Voice Services",
      ],
      serviceType: "Managed Call Center & BPO Voice Services",
      areaServed: ["", "Global"],
    },
    aboutCard: {
      badge: "BACCO & ISO 27001 Managed BPO",
      heading: "24/7 Trained Bangla & English Support Desks—Backed by Our Own EzyComm Telephony.",
      description:
        "Skip the heavy CAPEX of building a call center floor, managing agent churn, and licensing telephony separately. Suffix IT operates dedicated and shared inbound care, e-commerce COD confirmation, outbound sales, and social-inbox desks from our redundant Gulshan hub with live SLA wallboards and 100% recorded QA.",
      highlights: [
        "80/20 answer-speed SLA with shadow-trained reserve rosters eliminating churn dips",
        "Specialized COD verification & Messenger/WhatsApp desks built for BD e-commerce",
        "ISO 27001 PII masking, AES-256 call archiving & weekly CSAT/FCR calibration reports",
      ],
    },
    faqSubtitle:
      "Clear answers on managed BPO vs. software licensing, 24/7 shifts, COD verification, ISO 27001 data security, and launch speed.",
    talentRoles: [
      {
        id: "inbound-support-specialists",
        title: "24/7 Bilingual Inbound Care & Tech Support Agents",
        summary:
          "Handling customer inquiries, order issues, billing support, and Tier-1/Tier-2 troubleshooting in fluent Bangla and neutral English with empathetic call discipline.",
        skills: ["Inbound Voice Care", "Tier-1/2 Tech Desk", "Bangla & English", "Zendesk / Freshdesk", "80/20 SLA", "High FCR"],
        deliverable: "Consistent sub-20-second pickup times and 90%+ customer satisfaction.",
      },
      {
        id: "outbound-cod-specialists",
        title: "Outbound Telesales, Retention & COD Confirmation Leads",
        summary:
          "Running rapid e-commerce COD verification calls, lead qualification, subscription renewals, telephone surveys, and 10k+/hr automated voice blast campaigns.",
        skills: ["COD Verification", "Outbound Sales", "Voice Blast & IVR", "EzyComm Dialer", "RTO Reduction", "Lead Qualification"],
        deliverable: "Lower fake COD return rates and measurable outbound conversion lift.",
      },
      {
        id: "omnichannel-chat-desk",
        title: "Omnichannel WhatsApp, Messenger & Live Chat Agents",
        summary:
          "Responding to Facebook comments, Messenger DMs, WhatsApp orders, and website live chats in real time so digital ad spend converts immediately.",
        skills: ["WhatsApp Business", "Facebook Messenger", "Web Live Chat", "Order Entry OMS", "Email Ticketing", "CRM Logging"],
        deliverable: "Under-2-minute chat response times across every social and web channel.",
      },
      {
        id: "qa-wfm-supervisors",
        title: "Floor Supervisors, WFM & ISO 27001 QA Auditors",
        summary:
          "Monitoring live EzyComm SLA wallboards, coaching agents via Listen/Whisper/Barge-in, auditing 100% encrypted recordings, and delivering weekly executive KPIs.",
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
      company: "National E-Commerce & Services Brand,",
    },
  },
  "bulk-sms": {
    seo: {
      title: "Managed Bulk SMS, BTRC Masking & WebRTC Hosting Services for enterprises — Suffix IT",
      description:
        "Suffix IT Limited delivers managed Bulk SMS marketing, BTRC Masking Sender ID registration, direct SMPP OTP routing, and BDIX-hosted private WebRTC video conferencing operations under 24/7 ISO 20000-1 SLAs.",
      keywords: [
        "managed bulk SMS service",
        "BTRC masking SMS registration service",
        "SMPP aggregator and OTP routing service",
        "managed WebRTC SFU TURN hosting BDIX",
        "Bangla Unicode bulk SMS campaign management BD",
        "transactional OTP SMS integration service",
        "private cloud video conferencing hosting",
        "enterprise A2P SMS failover routing BD",
        "telehealth and banking WebRTC managed hosting",
        "Suffix IT Bulk SMS and WebRTC services",
      ],
      serviceType: "Managed Bulk SMS & WebRTC Infrastructure Services",
      areaServed: ["", "Global"],
    },
    aboutCard: {
      badge: "Managed A2P SMS & BDIX WebRTC",
      heading: "We Run the SMPP Routes, BTRC Masking Paperwork & Private WebRTC Servers—So You Don't Have To.",
      description:
        "Offload telecom complexity to our senior specialists. Suffix IT handles end-to-end BTRC Masking approvals, carrier-grade SMPP failover routing for sub-3-second OTPs, Bangla campaign execution, and BDIX-hosted WebRTC SFU + coturn relays that pierce ISP CGNATs reliably.",
      highlights: [
        "Complete BTRC Masking filing (GP, Robi, Banglalink, Teletalk) in 3–7 working days",
        "Isolated priority SMPP OTP queues with automatic multi-carrier congestion failover",
        "BDIX-connected SFU & coturn TURN/STUN servers delivering low-jitter 1080p WebRTC",
      ],
    },
    faqSubtitle:
      "Clear answers on managed operations vs. software licensing, BTRC Masking approvals, SMPP OTP speed, and BDIX WebRTC hosting.",
    talentRoles: [
      {
        id: "smpp-telco-engineers",
        title: "SMPP Aggregator & Carrier Routing Engineers",
        summary:
          "Managing direct MNO SMSC binds, multi-carrier automatic failover, isolated OTP queues, and real-time DLR webhook reliability at enterprise scale.",
        skills: ["SMPP v3.4 Binds", "MNO Failover Routing", "Priority OTP Queues", "DLR Webhooks", "REST APIs", "500k/min Throughput"],
        deliverable: "Sub-3-second transactional OTP delivery with 99.95% gateway uptime.",
      },
      {
        id: "btrc-campaign-ops",
        title: "BTRC Compliance & Managed Campaign Specialists",
        summary:
          "Handling Masking Sender ID registration paperwork, DND opt-out scrubbing, Bangla Unicode segmentation, and scheduled high-ROI SMS broadcasts.",
        skills: ["BTRC Masking Filing", "GP/Robi/BL/TT Setup", "Bangla Unicode", "DND Scrubbing", "Merge Tags", "Campaign ROI Logs"],
        deliverable: "Compliant branded Sender IDs and transparent post-campaign DLR reports.",
      },
      {
        id: "webrtc-media-architects",
        title: "Managed WebRTC SFU & Coturn Infrastructure Leads",
        summary:
          "Deploying and tuning Mediasoup/Jitsi/FreeSWITCH SFU clusters and BDIX-local coturn TURN/STUN relays to guarantee crisp HD video across corporate firewalls.",
        skills: ["WebRTC SFU", "Coturn TURN / STUN", "BDIX Low Latency", "MOS QoS Telemetry", "TLS 1.3", "Auto-Scaling"],
        deliverable: "Zero-drop 1080p browser video meetings with sovereign private recording.",
      },
      {
        id: "comms-integration-noc",
        title: "API Integration & 24/7 Telecom NOC Engineers",
        summary:
          "Integrating SMS/WebRTC SDKs into client banking, ERP, e-commerce, and telehealth platforms backed by round-the-clock SLA monitoring.",
        skills: ["ERP / App SDK Embed", "Prometheus Alerts", "IP Allowlisting", "ISO 27001 Security", "24/7 NOC", "SLA Governance"],
        deliverable: "Turnkey platform integration with proactive route and media health alerts.",
      },
    ],
    testimonial: {
      headline: "Trusted by Banks, FinTechs & Telehealth Platforms",
      subheadline:
        "How mission-critical apps rely on Suffix IT for sub-second OTP delivery and private-cloud WebRTC hosting.",
      quote:
        "During peak payment hours our old SMS vendor delayed OTPs by over a minute. Suffix IT migrated us onto managed priority SMPP binds and deployed our private BDIX WebRTC consultation rooms—OTP complaints dropped to zero overnight.",
      author: "Mehedi Hasan",
      role: "VP of Platform Engineering",
      company: "Digital Finance & Healthcare Group,",
    },
  },
  "cloud-hosting": {
    seo: {
      title: "Managed Cloud & BDIX Hosting Solutions | AWS, Azure & Private Cloud — Suffix IT",
      description:
        "Suffix IT Limited delivers ISO 27001-certified enterprise cloud computing, Tier-3 aligned BDIX NVMe private hosting (< 5ms RTT), and managed AWS/Azure/GCP services for global enterprises—with audit-compliant BDT invoicing, FinOps, and 99.98% uptime SLAs.",
      keywords: [
        "managed cloud hosting",
        "enterprise BDIX VPS and private cloud",
        "AWS Azure GCP managed service partner",
        "Tier 3 data center cloud hosting",
        "BDT invoicing enterprise cloud hosting BD",
        "zero-downtime cloud migration services",
        "Kubernetes and DevOps managed hosting",
        "local data residency private cloud",
        "cloud FinOps cost optimization agency BD",
        "Suffix IT Cloud and Hosting Solutions",
      ],
      serviceType: "Managed Cloud Computing & Enterprise Hosting",
      areaServed: ["", "Global"],
    },
    aboutCard: {
      badge: "Tier-3 BDIX & Multi-Cloud DevOps",
      heading: "Sub-5ms Local BDIX Speed, Global AWS/Azure Scale & Predictable BDT Governance.",
      description:
        "Avoid USD card-limit disruptions, 120ms overseas latency, and unmanaged server crashes. Suffix IT designs, migrates, and manages Tier-3 aligned BDIX NVMe private clouds and AWS/Azure/GCP Kubernetes clusters with Cloudflare WAF, FinOps cost control, and 24/7 NOC monitoring.",
      highlights: [
        "Local BDIX data residency (< 5ms RTT) with audit-compliant BDT corporate invoicing",
        "Zero-downtime blue-green & CDC migrations for live ERPs, stores & SQL clusters",
        "24/7 Prometheus/Grafana NOC alerts, WAF hardening & 25–40% FinOps savings",
      ],
    },
    faqSubtitle:
      "Clear answers on BDIX vs. AWS/Azure, local BDT invoicing, zero-downtime migrations, traffic spikes, and FinOps cost reduction.",
    talentRoles: [
      {
        id: "bdix-private-cloud",
        title: "BDIX Private Cloud & Virtualization Architects",
        summary:
          "Engineering Tier-3 aligned KVM/OpenStack NVMe private clouds inside facilities with redundant IIG uplinks, sub-5ms BDIX peering, and data residency.",
        skills: ["BDIX Peering", "KVM / OpenStack", "NVMe SAN Clusters", "VLAN Isolation", "Data Residency", "99.98% Uptime"],
        deliverable: "Blazing-fast domestic cloud infrastructure with flat BDT predictability.",
      },
      {
        id: "hyperscaler-k8s-leads",
        title: "AWS, Azure & GCP Kubernetes / FinOps Leads",
        summary:
          "Automating multi-AZ EKS/AKS/GKE infrastructure via Terraform while cutting wasted USD cloud spend through aggressive rightsizing and spot/reserved planning.",
        skills: ["AWS / Azure / GCP", "Docker & Kubernetes", "Terraform IaC", "Cloud FinOps", "Auto-Scaling", "CI/CD Pipelines"],
        deliverable: "25–40% lower cloud waste with elastic flash-sale scalability.",
      },
      {
        id: "migration-db-engineers",
        title: "Zero-Downtime Migration & Database SREs",
        summary:
          "Executing rehearsed blue-green cutovers, PostgreSQL/MySQL/Oracle CDC replication, and DNS transitions with zero lost production transactions.",
        skills: ["Blue-Green Cutover", "Debezium / CDC", "PostgreSQL / Oracle", "Load Balancing", "Nginx / HAProxy", "Rollback Plans"],
        deliverable: "Seamless server and cloud transitions with zero business disruption.",
      },
      {
        id: "cloud-sec-noc",
        title: "24/7 Cloud Security, WAF & NOC Engineers",
        summary:
          "Hardening Linux/Windows servers with Cloudflare WAF, automated TLS 1.3, DDoS mitigation, OS patching, and sub-15-minute P1 incident escalation.",
        skills: ["Cloudflare WAF", "TLS 1.3 & DDoS", "Linux Hardening", "Prometheus & Grafana", "ISO 27001", "< 15m P1 SLA"],
        deliverable: "Continuous 24/7 uptime protection and audit-ready security posture.",
      },
    ],
    testimonial: {
      headline: "Trusted by Enterprise IT Heads & High-Traffic Digital Brands",
      subheadline:
        "How organizations cut latency, control cloud spend, and eliminate outages with Suffix IT managed hosting.",
      quote:
        "Moving our ERP and e-commerce cluster onto Suffix IT's managed BDIX hybrid cloud cut domestic page response times by 70%, simplified our BDT Compliance billing, and carried us through our biggest Eid sale with 100% uptime.",
      author: "Mahmudul Hasan",
      role: "Head of IT Infrastructure",
      company: "Multi-Branch Manufacturing & Retail Group,",
    },
  },
  "storage-backup": {
    seo: {
      title: "Enterprise Storage, Immutable Backup & Disaster Recovery (DRaaS) for enterprises — Suffix IT",
      description:
        "Suffix IT Limited delivers ransomware-proof 3-2-1-1-0 immutable backups, Veeam, Synology NAS, SAN/TrueNAS storage, and offsite BDIX Disaster Recovery (DRaaS) for global enterprises—aligned with ISO 27001 and central banking ICT guidelines.",
      keywords: [
        "enterprise data backup and recovery",
        "disaster recovery DRaaS provider",
        "ransomware-proof immutable backup",
        "Veeam backup implementation partner",
        "Synology NAS and enterprise SAN storage BD",
        "3-2-1-1-0 backup and S3 Object Lock",
        "offsite cloud backup BDIX",
        "banking ICT guideline DR site setup",
        "TrueNAS ZFS enterprise storage",
        "Suffix IT Storage and Backup Solutions",
      ],
      serviceType: "Enterprise Data Storage, Backup & Disaster Recovery (DRaaS)",
      areaServed: ["", "Global"],
    },
    aboutCard: {
      badge: "3-2-1-1-0 Ransomware-Proof BDR",
      heading: "Immutable WORM Backups & 15-Minute Verified Recovery—Never Pay a Ransom Again.",
      description:
        "Standard shared NAS backups are the first target modern ransomware encrypts. Suffix IT engineers enterprise SAN/Synology/TrueNAS storage paired with Veeam Hardened Immutable Repositories, off-domain MFA, local offsite DRaaS, and automated quarterly restore drills.",
      highlights: [
        "WORM & S3 Object-Lock immutability resists malware and compromised admin logins",
        "Veeam Instant VM Recovery & local BDIX DR replication for tight 15-min RTO targets",
        "Quarterly sandbox restore verification & ISO 27001 / banking ICT audit logs",
      ],
    },
    faqSubtitle:
      "Clear answers on ransomware-proof 3-2-1-1-0 immutability, Veeam/Synology/SAN sizing, 15-minute RTO recovery, and regulatory audits.",
    talentRoles: [
      {
        id: "san-nas-architects",
        title: "Enterprise SAN, Synology NAS & ZFS Storage Architects",
        summary:
          "Sizing and deploying high-availability Dell/HPE/Lenovo SANs, RAID-6 Synology RackStation arrays, and TrueNAS ZFS clusters with Online-UPS power protection.",
        skills: ["Dell / HPE SAN", "Synology RackStation", "TrueNAS ZFS", "iSCSI / Fibre Channel", "RAID-6 & Btrfs", "AES-256"],
        deliverable: "High-IOPS resilient primary and backup storage with zero filesystem corruption.",
      },
      {
        id: "veeam-immutable-engineers",
        title: "Veeam & Immutable Ransomware Defense Engineers",
        summary:
          "Configuring Veeam Hardened Linux Repositories, S3 Object Lock WORM retention, off-domain MFA isolation, and automated Oracle/SQL/ERP application-aware backups.",
        skills: ["Veeam B&R", "WORM / Object Lock", "Hardened Linux Repo", "MS SQL / Oracle", "M365 / Workspace", "Zero-Trust RBAC"],
        deliverable: "100% immutable backup points immune to ransomware encryption or deletion.",
      },
      {
        id: "draas-bcp-specialists",
        title: "Offsite BDIX DRaaS & BCP Failover Specialists",
        summary:
          "Architecting secondary DR replication sites, automated VMware/Hyper-V/Proxmox failover orchestration, and sub-15-minute Instant VM Recovery runbooks.",
        skills: ["BDIX Offsite DRaaS", "Instant VM Recovery", "VMware / Proxmox", "RTO / RPO BIA", "WAN Acceleration", "Failover Drills"],
        deliverable: "Proven disaster failover meeting strict business continuity timelines.",
      },
      {
        id: "audit-recovery-leads",
        title: "Automated Restore QA & Compliance Audit Leads",
        summary:
          "Running scheduled SureBackup sandbox verification drills, 24/7 backup-job NOC alerting, and signed audit documentation for ISO 27001 and central banking inspections.",
        skills: ["SureBackup QA", "ISO 27001 Audits", "BB ICT Guidelines", "Chain-of-Custody Logs", "24/7 NOC Alerts", "SLA Governance"],
        deliverable: "Zero-error verified restore proofs ready for internal and regulatory auditors.",
      },
    ],
    testimonial: {
      headline: "Trusted by Banking, FinTech & Enterprise IT Leaders",
      subheadline:
        "How organizations pass strict ICT audits and eliminate ransomware recovery fears with Suffix IT.",
      quote:
        "Before Suffix IT, our backups sat on a single office NAS with no restore testing. They redesigned our storage with Veeam Hardened Immutable Repositories and offsite DR replication—our last quarterly sandbox failover restored core ERP VMs in 11 minutes.",
      author: "Rezaul Karim",
      role: "Deputy General Manager, IT & Risk",
      company: "Financial Services & Corporate Group,",
    },
  },
  "it-infrastructure": {
    seo: {
      title: "IT Infrastructure Management, Networking & AMC Services for enterprises — Suffix IT",
      description:
        "Suffix IT Limited delivers turnkey enterprise IT infrastructure for global enterprises—Fluke-tested Cat6A/fiber cabling, Cisco/Aruba/Fortinet SD-WAN & Wi-Fi 6, VMware/Proxmox virtualization, Active Directory, and 24/7 AMC support.",
      keywords: [
        "IT infrastructure management company for enterprises",
        "turnkey server room and structured cabling",
        "enterprise networking Cisco Aruba Fortinet",
        "multi-branch SD-WAN and dual ISP failover BD",
        "office Wi-Fi 6 deployment and RF survey",
        "VMware to Proxmox VE server virtualization",
        "IT Annual Maintenance Contract AMC",
        "Active Directory and Entra ID setup",
        "managed IT services MSP ISO 20000-1",
        "Suffix IT Infrastructure Management",
      ],
      serviceType: "Enterprise IT Infrastructure & Managed AMC Services",
      areaServed: ["", "Global"],
    },
    aboutCard: {
      badge: "Turnkey Networks, Compute & AMC",
      heading: "Fluke-Tested Cabling, Dual-ISP SD-WAN & HA Servers Built for Zero-Downtime Operations.",
      description:
        "Stop troubleshooting undocumented cable tangles, dropped factory Wi-Fi, and single-ISP blackouts. Suffix IT designs, builds, and maintains end-to-end corporate networks, server rooms, VMware/Proxmox HA clusters, and Active Directory domains backed by ISO 20000-1 AMC SLAs.",
      highlights: [
        "Dual-ISP SD-WAN keeps ERP, VoIP & M365 live through fiber cuts",
        "Fluke-certified Cat6A/fiber, VLAN segmentation & RF heat-mapped Wi-Fi 6",
        "Dell/HPE VMware & Proxmox VE HA clusters backed by 24/7 NOC & on-site AMC",
      ],
    },
    faqSubtitle:
      "Clear answers on site surveys, Dual-ISP SD-WAN failover, VMware-to-Proxmox migration, Wi-Fi 6 heat-mapping, and annual AMC SLAs.",
    talentRoles: [
      {
        id: "network-sdwan-architects",
        title: "Cisco, Aruba & Fortinet Network / SD-WAN Architects",
        summary:
          "Engineering segmented multi-VLAN enterprise backbones, Dual-ISP application-aware SD-WAN, and high-density RF heat-mapped Wi-Fi 6 for offices and factories.",
        skills: ["Cisco & Aruba", "FortiGate SD-WAN", "Wi-Fi 6 RF Survey", "VLAN / BGP / OSPF", "Site-to-Site VPN", "Dual-ISP Failover"],
        deliverable: "Zero-drop multi-branch connectivity with clean as-built network maps.",
      },
      {
        id: "virtualization-ad-leads",
        title: "Server Virtualization & Active Directory Leads",
        summary:
          "Deploying Dell PowerEdge & HPE ProLiant HA clusters on VMware vSphere, Proxmox VE, and Hyper-V alongside centralized Active Directory / Entra ID policies.",
        skills: ["VMware vSphere", "Proxmox VE HA", "Windows Server AD", "Entra ID Hybrid", "Dell / HPE Servers", "GPO & DNS/DHCP"],
        deliverable: "Consolidated, resilient enterprise compute with lower licensing overhead.",
      },
      {
        id: "structured-cabling-leads",
        title: "Turnkey Server Room & Structured Cabling Engineers",
        summary:
          "Executing clean Cat6/Cat6A copper and single/multi-mode fiber backbones with rack dressing, Fluke certification, OTDR fiber testing, and port labeling.",
        skills: ["Cat6A & Fiber", "Fluke Certification", "OTDR Splicing", "Rack Architecture", "Patch Scheduling", "BOQ Planning"],
        deliverable: "Certified physical layer with 10 Gbps readiness and full test reports.",
      },
      {
        id: "amc-msp-engineers",
        title: "24/7 NOC Monitoring & On-Site AMC Engineers",
        summary:
          "Delivering proactive SNMP/Prometheus monitoring, scheduled firmware/OS patching, quarterly hardware checks, and SLA-backed on-site support across enterprise operations.",
        skills: ["SNMP / Prometheus", "Firmware Patching", "Preventive Audits", "Rapid Hardware Swap", "ISO 20000-1", "On-Site SLA"],
        deliverable: "Predictable year-round infrastructure uptime under one monthly AMC.",
      },
    ],
    testimonial: {
      headline: "Trusted by Multi-Branch Corporate & Manufacturing IT Teams",
      subheadline:
        "How organizations modernize messy networks and achieve uninterrupted branch uptime with Suffix IT.",
      quote:
        "Our factory and head office used to lose ERP access twice a week from ISP drops and messy flat switches. Suffix IT rebuilt our cabling with Fluke certification, rolled out FortiGate Dual-ISP SD-WAN and Proxmox HA servers, and hasn't missed an AMC SLA in two years.",
      author: "Tariqul Islam",
      role: "Senior Manager, IT Infrastructure",
      company: "Export-Oriented Textile & Garments Group",
    },
  },
  "it-ot-security": {
    seo: {
      title: "IT & OT Cybersecurity, VAPT & SCADA Security Solutions for enterprises — Suffix IT",
      description:
        "Suffix IT Limited delivers ISO 27001-certified IT & OT cybersecurity for global enterprises—manual OWASP VAPT, SIEM/SOC monitoring, Fortinet/Palo Alto NGFW, IEC 62443 Purdue-model SCADA/PLC segmentation, and banking regulatory compliance readiness.",
      keywords: [
        "cybersecurity company for enterprises",
        "VAPT penetration testing service",
        "IT and OT security solutions",
        "industrial SCADA PLC cybersecurity IEC 62443 BD",
        "Purdue model factory network segmentation",
        "ISO 27001 and banking ICT security consulting",
        "Wazuh Elastic SIEM and SOC monitoring",
        "Fortinet Palo Alto NGFW firewall setup",
        "factory ransomware defense and OT NDR BD",
        "Suffix IT — IT & OT Security Solutions",
      ],
      serviceType: "IT & Operational Technology (OT) Cybersecurity",
      areaServed: ["", "Global"],
    },
    aboutCard: {
      badge: "ISO 27001 IT + IEC 62443 OT Defense",
      heading: "Protect Banking Apps, Cloud Estates & Live Factory PLCs From Ransomware Crossover.",
      description:
        "Most vendors only understand office IT—leaving industrial SCADA and PLC networks dangerously exposed. Suffix IT combines manual OWASP/API VAPT, Zero-Trust NGFW & SIEM detection, Purdue-model IDMZ segmentation, and passive OT monitoring to defend your entire digital and physical perimeter.",
      highlights: [
        "Manual, PoC-verified Web, API, Mobile & Cloud VAPT with free post-fix re-testing",
        "IEC 62443 Purdue-model IDMZ & protocol-aware Modbus/OPC-UA industrial firewalls",
        "SIEM correlation, JIT MFA vendor access & ISO 27001 / BB ICT audit readiness",
      ],
    },
    faqSubtitle:
      "Clear answers on manual VAPT, IT vs. OT SCADA defense, ransomware containment, SIEM monitoring, and ISO 27001 / banking regulatory compliance.",
    talentRoles: [
      {
        id: "offensive-vapt-engineers",
        title: "Manual VAPT & Offensive Security Engineers",
        summary:
          "Executing manual OWASP Top 10, API Top 10, OWASP MASVS mobile, and cloud penetration tests with reproducible PoCs and developer fix verification.",
        skills: ["Manual VAPT", "OWASP Web / API", "Mobile MASVS", "MITRE ATT&CK", "Cloud Security", "Re-Test Certification"],
        deliverable: "Actionable vulnerability reports accepted by enterprise & banking auditors.",
      },
      {
        id: "ot-scada-architects",
        title: "Industrial OT, SCADA & IEC 62443 Security Architects",
        summary:
          "Designing Purdue-model Level 3.5 IDMZs, protocol-aware DPI industrial firewalls (Modbus/TCP, PROFINET, OPC-UA), passive OT NDR, and JIT vendor access.",
        skills: ["ISA / IEC 62443", "Purdue Model IDMZ", "Modbus / OPC-UA DPI", "Passive OT NDR", "JIT Remote Access", "PLC Backups"],
        deliverable: "Zero-disruption plant floor isolation blocking IT-to-OT ransomware pivots.",
      },
      {
        id: "siem-ngfw-engineers",
        title: "Zero-Trust NGFW, EDR & SIEM Detection Leads",
        summary:
          "Deploying Fortinet/Palo Alto firewalls, east-west micro-segmentation, enterprise EDR, and centralized Wazuh/Elastic/Sentinel SIEM threat alerting.",
        skills: ["Fortinet / Palo Alto", "Wazuh / Elastic SIEM", "Microsoft Sentinel", "EDR / XDR", "VLAN Micro-Seg", "Incident Response"],
        deliverable: "Real-time lateral-movement detection and rapid threat containment.",
      },
      {
        id: "isms-compliance-consultants",
        title: "ISO 27001 & banking regulatory compliance Consultants",
        summary:
          "Bridging technical and governance gaps across ISO 27001:2022, NIST, and central banking Cybersecurity Framework mandates ahead of external audits.",
        skills: ["ISO 27001:2022", "BB ICT Guidelines", "Risk Assessments", "ISMS Policies", "Access Audits", "Evidence Packs"],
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
      company: "Heavy Manufacturing & Power Infrastructure Group,",
    },
  },
  "iot-solutions": {
    seo: {
      title: "Industrial IoT (IIoT) & Factory Automation Solutions | Industry 4.0 — Suffix IT",
      description:
        "Suffix IT Limited delivers Industrial IoT (IIoT) and automation solutions for global enterprises—retrofitting legacy factory machines with Modbus/OPC-UA/MQTT/LoRaWAN gateways for real-time OEE, ETP & cold-chain monitoring, and ERP integration.",
      keywords: [
        "industrial IoT company for enterprises",
        "factory automation and Industry 4.0",
        "RMG smart factory OEE IoT",
        "PLC SCADA MQTT Modbus integration BD",
        "legacy machine retrofit IIoT",
        "cold chain temperature monitoring IoT",
        "ETP compliance IoT monitoring",
        "LoRaWAN wireless sensor network factory BD",
        "IoT to ERP ISA-95 integration",
        "Suffix IT Automation and IoT Solutions",
      ],
      serviceType: "Industrial IoT (IIoT) & Factory Automation",
      areaServed: ["", "Global"],
    },
    aboutCard: {
      badge: "Industry 4.0 & Non-Invasive Retrofit",
      heading: "Turn Legacy Machinery & Manual Shift Logs Into Automated, Real-Time Plant Intelligence.",
      description:
        "You don't need to replace multimillion-taka machines to build a Smart Factory. Suffix IT bridges industrial PLC/Modbus/LoRaWAN sensors directly to live OEE, ETP, cold-chain, and Rupantar ERP workflows—minimizing human error, cutting unplanned downtime, and unlocking fast ROI.",
      highlights: [
        "Non-invasive CT, vibration & optical retrofits keep machine warranties intact",
        "Live second-by-second OEE, micro-stoppage detection & automated ETP/cold-chain logs",
        "TLS 1.3 secured MQTT/OPC-UA pipelines feeding directly into Rupantar ERP & MES",
      ],
    },
    faqSubtitle:
      "Clear answers on legacy machine retrofits, supported PLC/LoRaWAN protocols, OEE ROI, cold-chain/ETP compliance, and pilot timelines.",
    talentRoles: [
      {
        id: "edge-plc-engineers",
        title: "Embedded Edge, PLC & Protocol Gateway Engineers",
        summary:
          "Connecting Siemens, Schneider, Delta, and Omron PLCs plus non-invasive CT/vibration/optical sensors over RS-485 Modbus, OPC-UA, MQTT, and LoRaWAN.",
        skills: ["Modbus RTU/TCP", "OPC-UA & MQTT", "LoRaWAN Mesh", "Siemens / Delta PLC", "IP65 Edge Gateways", "Store & Forward"],
        deliverable: "Zero-gap industrial data acquisition from legacy and modern assets.",
      },
      {
        id: "oee-scada-architects",
        title: "Smart Factory OEE & SCADA Dashboard Architects",
        summary:
          "Engineering live plant-floor OEE displays, micro-stoppage diagnostics, RMG ETP audit trails, and pharmaceutical cold-chain excursion alerts.",
        skills: ["Real-Time OEE", "Custom SCADA / HMI", "Time-Series DB", "ETP Telemetry", "Cold-Chain Logs", "Predictive Alerts"],
        deliverable: "Instant operational visibility replacing lagging paper shift sheets.",
      },
      {
        id: "isa95-erp-integrators",
        title: "ISA-95 Workflow Automation & ERP Integrators",
        summary:
          "Closing the loop between machine signals and business systems—streaming live production counts, scrap rates, and fault work orders straight into ERP.",
        skills: ["ISA-95 Architecture", "Rupantar ERP / SAP", "REST & Webhooks", "Auto Work Orders", "Inventory Sync", "Kafka / MQTT"],
        deliverable: "Automated shop-floor-to-boardroom costing and maintenance triggers.",
      },
      {
        id: "iiot-security-sla",
        title: "OT-Safe IoT Security & 24/7 Field SLA Engineers",
        summary:
          "Hardening wireless and cellular IoT deployments with TLS 1.3 device certificates, VLAN isolation, and responsive hardware/software SLA care.",
        skills: ["TLS 1.3 Device Auth", "IEC 62443 OT Safe", "4G / LoRaWAN Ops", "Remote OTA Updates", "ISO 27001", "24/7 Field SLA"],
        deliverable: "Resilient round-the-clock industrial telemetry with rapid local support.",
      },
    ],
    testimonial: {
      headline: "Trusted by Industrial Plant Directors & Operations Heads",
      subheadline:
        "How factories eliminate blind downtime and manual clipboard logs with Suffix IT Automation & IoT.",
      quote:
        "Retrofitting our knitting and utility lines with Suffix IT's Modbus and LoRaWAN gateways exposed micro-stoppages our paper shift sheets completely missed. Within four months our line OEE climbed 14% and ETP buyer audit reporting became fully automated.",
      author: "Engr. Moniruzzaman",
      role: "Director of Plant Operations",
      company: "Composite Textile & Manufacturing Plant, Savar",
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
        "Suffix Video Conferencing by Suffix IT Limited delivers private-cloud, zero-download 1080p HD video conferencing, hybrid boardroom AV, and virtual classroom solutions for global enterprises—replacing USD Zoom/Teams licenses with 100% data sovereignty.",
      keywords: [
        "enterprise video conferencing solution",
        "private cloud Zoom alternative",
        "boardroom AV and video conferencing",
        "on-premise video meeting software bank government BD",
        "browser-based HD video conferencing",
        "virtual classroom and webinar software",
        "self-hosted Jitsi WebRTC enterprise",
        "SIP H.323 boardroom PTZ integration",
        "BDIX low latency video conferencing BD",
        "Suffix Video Conferencing Suffix IT",
      ],
      serviceType: "Enterprise Video Conferencing & Hybrid Boardroom Solutions",
      areaServed: ["", "Global"],
    },
    aboutCard: {
      badge: "Sovereign BDIX & On-Premise HD",
      heading: "Replace Recurring USD Zoom Licenses With Private-Cloud HD Meetings & Hybrid Boardrooms.",
      description:
        "Connect executive boards, distributed branches, classrooms, and remote clients through crisp 1080p browser audio/video without sending confidential recordings to foreign clouds. Suffix Video Conferencing combines zero-download WebRTC rooms, Active Directory SSO, local encrypted archiving, and physical boardroom AV integration.",
      highlights: [
        "100% browser-based 1080p HD audio/video, screen share, whiteboards & breakout rooms",
        "On-premise or BDIX private-cloud hosting with AD/LDAP/MFA & local recordings",
        "Turnkey boardroom PTZ camera, beamforming mic & LMS/telehealth SDK integration",
      ],
    },
    faqSubtitle:
      "Clear answers on Zoom/Teams replacement, on-premise data sovereignty, hybrid boardroom AV hardware, participant scale, and LMS embedding.",
    talentRoles: [
      {
        id: "vc-platform-architects",
        title: "Sovereign Video Conferencing & SFU Architects",
        summary:
          "Deploying horizontally scalable SFU clusters, local BDIX coturn TURN/STUN relays, and white-label meeting portals with adaptive 1080p HD quality.",
        skills: ["WebRTC SFU Clusters", "BDIX / On-Premise", "1080p Adaptive HD", "Breakout & Polls", "Local Recordings", "High Concurrency"],
        deliverable: "Zero-download branded meeting platform under 100% organizational control.",
      },
      {
        id: "boardroom-av-engineers",
        title: "Hybrid Boardroom AV & SIP/H.323 Integrators",
        summary:
          "Integrating PTZ tracking cameras (Logitech/Aver/Sony), Shure/Sennheiser beamforming mics, DSP echo cancellation, and legacy hardware room codecs.",
        skills: ["PTZ Tracking Cameras", "Beamforming Mics", "AEC / DSP Audio", "4K Smart Panels", "SIP / H.323 Bridge", "Touch Control"],
        deliverable: "One-tap executive boardrooms and senate halls with studio-clear audio.",
      },
      {
        id: "vc-security-sso",
        title: "Enterprise Security, AD SSO & Compliance Leads",
        summary:
          "Hardening government, bank, and enterprise meeting servers with Active Directory/LDAP SSO, MFA, waiting-room lobbies, and AES-256 local archives.",
        skills: ["AD / LDAP / OIDC", "MFA Access", "ISO 27001", "BB Data Residency", "TLS 1.3 / DTLS", "Audit Logs"],
        deliverable: "Compliance-ready sovereign collaboration passing strict security audits.",
      },
      {
        id: "lms-telehealth-integrators",
        title: "LMS, Telehealth & Custom Portal SDK Engineers",
        summary:
          "Embedding live video rooms, automated attendance logs, and lecture/consultation recording directly inside university LMS, hospital, and ERP apps.",
        skills: ["Moodle / Canvas API", "Telehealth Embeds", "Attendance Webhooks", "Live RTMP Stream", "REST SDK", "24/7 SLA"],
        deliverable: "Seamless in-app virtual classrooms and remote client consultations.",
      },
    ],
    testimonial: {
      headline: "Trusted by Banks, Universities & Executive Leadership Teams",
      subheadline:
        "How regulated institutions cut travel and USD SaaS costs with private-cloud Suffix Video Conferencing.",
      quote:
        "Our board required all executive meeting recordings to stay strictly inside. Suffix IT deployed our branded private-cloud video conferencing with Active Directory login and upgraded our Gulshan boardroom AV—we saved 65% over annual international licenses.",
      author: "Zafar Iqbal",
      role: "EVP & Head of Digital Workplace",
      company: "Leading Private Commercial Institution,",
    },
  },
  "learning-management": {
    seo: {
      title: "Learning Management System (LMS) Software | Corporate, DRM & EdTech — Suffix IT",
      description:
        "Suffix IT Limited builds enterprise Learning Management Systems (LMS) and EdTech e-learning platforms for global enterprises—with SCORM/xAPI, Widevine/FairPlay anti-piracy video DRM, Bangla MCQ proctoring, bKash/SSLCommerz checkout, and embedded live classes.",
      keywords: [
        "learning management system LMS",
        "corporate training LMS software",
        "EdTech e-learning platform development",
        "DRM video piracy protection LMS",
        "SCORM xAPI compliant LMS software BD",
        "Bangla MCQ online exam proctoring software",
        "bKash SSLCommerz course selling LMS",
        "Moodle enterprise partner and custom LMS",
        "employee onboarding and compliance LMS BD",
        "Suffix IT Learning Management System",
      ],
      serviceType: "Learning Management System (LMS) & EdTech Development",
      areaServed: ["", "Global"],
    },
    aboutCard: {
      badge: "SCORM/xAPI + Anti-Piracy DRM LMS",
      heading: "Scale Corporate Compliance Academies & Monetized EdTech Without Video Piracy.",
      description:
        "Stop losing paid course revenue to Telegram leaks and stop tracking employee training on spreadsheets. Suffix IT builds 4G-optimized web and mobile LMS platforms with Widevine/FairPlay DRM, Bangla MCQ proctoring, bKash instant enrollment, SCORM/xAPI, and embedded live classes.",
      highlights: [
        "Widevine/FairPlay DRM, screen-capture blocks & moving learner watermarks",
        "SCORM/xAPI corporate hierarchies synced natively with Rupantar HCM & QR certs",
        "Timed Bangla/math MCQ proctoring, bKash checkout & zero-install live classes",
      ],
    },
    faqSubtitle:
      "Clear answers on video DRM piracy protection, SCORM/xAPI corporate training, Bangla MCQ proctoring, bKash payments, and custom vs. Moodle builds.",
    talentRoles: [
      {
        id: "lms-platform-architects",
        title: "Enterprise LMS & SCORM / xAPI Architects",
        summary:
          "Engineering multi-tenant corporate academies, university portals, SCORM 1.2/2004 & xAPI players, QR certificates, and Rupantar HCM / Moodle integrations.",
        skills: ["SCORM & xAPI", "Moodle Enterprise", "Next.js / Node.js", "HRIS / HCM Sync", "QR Certificates", "Multi-Tenant RBAC"],
        deliverable: "Audit-ready corporate and academic LMS scaled for thousands of learners.",
      },
      {
        id: "drm-video-engineers",
        title: "Anti-Piracy Video DRM & Adaptive Streaming Leads",
        summary:
          "Securing paid video courses with Widevine/FairPlay multi-DRM, mobile screen-recording blocks, dynamic forensic watermarks, and 4G adaptive HLS bitrates.",
        skills: ["Widevine & FairPlay", "Forensic Watermarks", "Adaptive HLS / CDN", "Offline App Sync", "Single-Device Lock", "Low-Bandwidth 4G"],
        deliverable: "Zero IDM downloads and smooth 4G playback on budget Android phones.",
      },
      {
        id: "exam-proctoring-engineers",
        title: "High-Concurrency Exam & Proctoring Engineers",
        summary:
          "Building timed Bangla/English & LaTeX math MCQ engines with randomized question banks, webcam/tab-switch proctoring, and instant merit rankings.",
        skills: ["Bangla & LaTeX MCQ", "Webcam Proctoring", "Tab-Switch Logs", "Redis Leaderboards", "Negative Marking", "Auto Grading"],
        deliverable: "Cheat-resistant exams handling thousands of simultaneous test-takers.",
      },
      {
        id: "edtech-payments-live",
        title: "Live WebRTC Class & MFS Monetization Engineers",
        summary:
          "Integrating embedded Suffix Video Conferencing live rooms, automated attendance, coupon funnels, and instant bKash/Nagad/SSLCommerz subscriptions.",
        skills: ["WebRTC Live Classes", "bKash & Nagad API", "SSLCommerz / Stripe", "Batch Management", "Attendance Logs", "24/7 SLA"],
        deliverable: "Frictionless paid enrollment with instant automated student onboarding.",
      },
    ],
    testimonial: {
      headline: "Trusted by Training Academies, Universities & Corporate HR Teams",
      subheadline:
        "How institutions protect course IP and scale compliance training nationwide with Suffix IT LMS.",
      quote:
        "Before switching to Suffix IT, our paid exam courses were being screen-recorded and resold on Telegram within days. Their DRM watermarking, Bangla MCQ engine, and automated bKash enrollment doubled our paid completion rate in one quarter.",
      author: "Dr. Mahfuzur Rahman",
      role: "Director of Digital Learning & Assessments",
      company: "National Professional Training Academy,",
    },
  },
  "hospital-management": {
    seo: {
      title: "Hospital Management Software (HMS) & Diagnostic ERP | OPD, IPD & LIS — Suffix IT",
      description:
        "Hospital Management System (HMS / HIS) by Suffix IT Limited unites OPD/IPD EMR, ASTM/HL7 pathology lab analyzer interfacing, PACS/DICOM radiology, FEFO pharmacy POS, doctor referral commissions, and hybrid cloud/local uptime for hospitals and diagnostic centers.",
      keywords: [
        "hospital management software for enterprises",
        "diagnostic center management software",
        "HMS HIS ERP software",
        "pathology LIS lab analyzer interface ASTM HL7 BD",
        "OPD IPD hospital billing software",
        "doctor referral commission PC software diagnostic BD",
        "hospital pharmacy expiry FEFO POS software",
        "PACS DICOM radiology EMR software",
        "hybrid offline hospital management system BD",
        "Suffix IT Hospital Management System",
      ],
      serviceType: "Hospital Management System (HMS) & Diagnostic ERP",
      areaServed: ["", "Global"],
    },
    aboutCard: {
      badge: "Unified EMR, LIS & Hybrid Uptime",
      heading: "Connect OPD, IPD, Lab Analyzers & Pharmacy on One Patient Record—Even Offline.",
      description:
        "Replace disconnected billing, manual lab typing errors, and chaotic discharge reconciliations. Suffix IT's Hospital & Diagnostic ERP runs keyboard-fast morning queues, direct Sysmex/Mindray/Roche analyzer interfacing, automated doctor referral ledgers, and FEFO pharmacy control on hybrid local + cloud servers.",
      highlights: [
        "Single Patient ID eliminates duplicate data entry from reception to discharge",
        "Direct ASTM/HL7 lab analyzer bridge + PACS/DICOM & QR-verified online reports",
        "Live itemized IPD ledgers, doctor PC commission auditing & FEFO pharmacy POS",
      ],
    },
    faqSubtitle:
      "Clear answers on single-ID EMR flow, Sysmex/Mindray lab analyzer interfacing, IPD billing, doctor PC commissions, pharmacy expiry, and hybrid offline uptime.",
    talentRoles: [
      {
        id: "his-clinical-architects",
        title: "Clinical EMR, OPD & IPD Workflow Architects",
        summary:
          "Engineering keyboard-fast registration, doctor chamber queues, ICU/cabin bed maps, digital prescriptions, and unified Patient ID EMR records.",
        skills: ["OPD / IPD EMR", "Token & Queue UX", "ICU / OT Scheduling", "Discharge Summaries", "Bangla/EN Reports", "RBAC Privacy"],
        deliverable: "Frictionless morning rush-hour workflows with zero duplicate typing.",
      },
      {
        id: "lis-pacs-integrators",
        title: "Pathology LIS, Analyzer Bridge & PACS Engineers",
        summary:
          "Connecting Sysmex, Mindray, Roche, and Erba analyzers via ASTM/HL7 alongside barcode sample tracking, pathologist verification, and DICOM imaging.",
        skills: ["ASTM / HL7 Bridge", "Sysmex / Mindray / Roche", "Barcode LIS", "PACS / DICOM", "QR PDF Reports", "SMS Report Alerts"],
        deliverable: "Zero manual decimal transcription errors and faster lab turnaround.",
      },
      {
        id: "healthcare-finance-leads",
        title: "Hospital Billing, Referral (PC) & Pharmacy Leads",
        summary:
          "Automating consolidated IPD ledgers, advance-deposit alerts, auditable doctor referral commission ledgers, FEFO pharmacy POS, and Rupantar ERP GL sync.",
        skills: ["Itemized IPD Billing", "Doctor PC Ledgers", "FEFO Pharmacy POS", "bKash / Card Split", "Rupantar ERP GL", "Audit Trails"],
        deliverable: "100% revenue capture across cabins, diagnostics, and dispensaries.",
      },
      {
        id: "hybrid-health-infra",
        title: "Hybrid Local/Cloud & ISO 27001 Healthcare Engineers",
        summary:
          "Deploying resilient on-premise hospital servers synced to private cloud backups so clinical counters never halt during internet or power drops.",
        skills: ["Hybrid Local + Cloud", "Encrypted Patient Data", "ISO 27001", "Automated Backups", "Telehealth Embed", "24/7 SLA"],
        deliverable: "Non-stop 24/7 hospital continuity backed by rapid local SLA support.",
      },
    ],
    testimonial: {
      headline: "Trusted by Hospital Directors & Diagnostic Center Owners",
      subheadline:
        "How healthcare institutions cut discharge delays and eliminate lab/billing leakage with Suffix IT HMS.",
      quote:
        "Connecting our biochemistry and hematology analyzers directly into Suffix IT's barcode LIS eliminated manual typing errors completely. Our IPD discharge time dropped from two hours to ten minutes, and every pharmacy and doctor referral taka is now reconciled automatically.",
      author: "Dr. Syed Tariqul Alam",
      role: "Managing Director",
      company: "Multi-Specialty Hospital & Diagnostic Complex,",
    },
  },
  "power-cooling": {
    seo: {
      title: "Data Center Power, Precision Cooling (PAC) & Online UPS for enterprises — Suffix IT",
      description:
        "Suffix IT Limited delivers turnkey server room and data center power & precision cooling for global enterprises—Vertiv/APC N+1 Online UPS, Precision AC (PAC), metered PDUs, FM-200 fire suppression, raised flooring, and 24/7 thermal telemetry.",
      keywords: [
        "data center precision cooling PAC",
        "server room power and cooling solution",
        "Vertiv APC online UPS installation",
        "FM-200 Novec 1230 server room fire suppression",
        "turnkey server room buildout raised floor",
        "precision air conditioning vs comfort AC server room BD",
        "N+1 UPS and intelligent PDU setup",
        "server room temperature humidity IoT monitoring BD",
        "data center preventive AMC maintenance",
        "Suffix IT Infrastructure Power and Cooling",
      ],
      serviceType: "Data Center & Server Room Power, Precision Cooling & Safety",
      areaServed: ["", "Global"],
    },
    aboutCard: {
      badge: "ASHRAE Precision Cooling & N+1 Power",
      heading: "Engineered for 's 80% Monsoon Humidity, Grid Spikes & 24/7 Server Heat Loads.",
      description:
        "Stop risking server chassis condensation, burned-out split ACs, and heat-damaged UPS batteries. Suffix IT builds turnkey server rooms with Vertiv/APC Precision Air Conditioning (SHR > 0.90, 45–55% RH), tested N+1 Online UPS, metered PDUs, FM-200 fire suppression, and 24/7 environmental SMS alerts.",
      highlights: [
        "24/7 continuous-duty PAC units eliminate comfort-AC burnout & condensation shorts",
        "N+1 / 2N Vertiv & APC Online UPS with 22–25°C battery protection & load-bank tests",
        "Turnkey raised floors, FM-200 / Novec 1230 suppression & 24/7 leak/thermal telemetry",
      ],
    },
    faqSubtitle:
      "Clear answers on Precision AC vs. Comfort AC, VRLA battery heat failure, Vertiv/APC N+1 UPS, FM-200 fire safety, and preventive AMC drills.",
    talentRoles: [
      {
        id: "precision-cooling-engineers",
        title: "Precision Cooling (PAC) & Thermal Airflow Engineers",
        summary:
          "Sizing kW/BTU heat loads and installing continuous-duty Vertiv Liebert / APC Uniflair PACs, In-Row coolers, vapor barriers, and hot/cold aisle containment.",
        skills: ["Vertiv / APC PAC", "kW / BTU Heat Sizing", "ASHRAE 45–55% RH", "Hot/Cold Aisles", "Vapor Sealing", "G4/F7 Filtration"],
        deliverable: "Stable 22°C / 50% RH server environments with zero hot spots or condensation.",
      },
      {
        id: "ups-power-architects",
        title: "N+1 Online UPS, PDU & Clean Earthing Architects",
        summary:
          "Deploying double-conversion 3-phase and rackmount Online UPS systems, metered PDUs, isolated server earthing, ATS sync, and climate-controlled battery rooms.",
        skills: ["Vertiv / APC UPS", "N+1 / 2N Power", "Metered PDUs", "Clean Earthing", "VRLA / Li-Ion Care", "Load-Bank Tests"],
        deliverable: "Zero power-dip reboots and verified automatic generator/UPS switchovers.",
      },
      {
        id: "whitespace-fire-engineers",
        title: "Turnkey White-Space & FM-200 / Novec 1230 Leads",
        summary:
          "Executing anti-static raised flooring, enterprise rack containment, NFPA-compliant FM-200/Novec 1230 gas suppression, and under-floor water-leak detection.",
        skills: ["FM-200 / Novec 1230", "NFPA Compliance", "Raised Flooring", "Leak Detection Rope", "Access Control", "Turnkey BOQ"],
        deliverable: "Audit-ready, residue-free protected server room delivered under one BOQ.",
      },
      {
        id: "dcim-amc-specialists",
        title: "24/7 DCIM Environmental Telemetry & AMC Leads",
        summary:
          "Configuring live rack temperature, RH%, PDU load, and UPS battery impedance alerts alongside quarterly preventive maintenance and failover drills.",
        skills: ["SNMP / Modbus DCIM", "Thermal SMS Alerts", "Battery Impedance", "Quarterly Drills", "ISO 20000-1", "24/7 SLA"],
        deliverable: "Early-warning anomaly detection preventing silent standby failures.",
      },
    ],
    testimonial: {
      headline: "Trusted by Banking, Telecom & Enterprise Data Center Managers",
      subheadline:
        "How mission-critical facilities eliminate thermal shutdowns and UPS battery failures with Suffix IT.",
      quote:
        "Two split ACs failed back-to-back during last summer's heatwave and ruined our UPS battery bank. Suffix IT engineered a proper N+1 Precision AC, vapor-sealed raised floor, Vertiv Online UPS, and 24/7 rack telemetry—our server room now stays rock-solid at 21°C and 50% humidity.",
      author: "Engr. Ashfaqur Rahman",
      role: "Head of Data Center & Facility Operations",
      company: "Enterprise Financial & Telecom Hub, Gulshan,",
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
    tag: "",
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
