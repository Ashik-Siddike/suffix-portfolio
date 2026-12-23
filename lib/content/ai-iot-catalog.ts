import type { Product } from "@/lib/products";
import type { ProductModule } from "@/lib/product-content";
import type { ProductMediaConfig } from "@/components/products/productDataMap";
import type { ProductProfile } from "./product-profiles";

export interface DedicatedSolutionEntry {
  product: Product;
  modules: ProductModule[];
  profile: ProductProfile;
  mediaConfig: ProductMediaConfig;
}

export const aiSolutionsCatalog: Record<string, DedicatedSolutionEntry> = {
  "ai-chatbot": {
    product: {
      slug: "ai-chatbot",
      name: "AI Chatbot & Virtual Assistant",
      category: "AI & Automation",
      kind: "software",
      tone: "blue",
      image: "/assets/products/ai-chatbot/live-demo.jpg",
      badge: "Bangla / EN RAG AI",
      version: "Enterprise",
      highlightMetric: { label: "Query Resolution", value: "75%+ Auto" },
      summary:
        "Enterprise Bangla, Banglish, and English RAG AI Chatbot & Virtual Assistant —automating 24/7 WhatsApp, Facebook Messenger, and web support with zero hallucinations, live ERP/order lookups, and warm human handoffs.",
      features: ["Bangla, English & Banglish NLU", "Citation-grounded RAG & RBAC", "WhatsApp, Messenger & Web sync", "Live ERP lookup & human handoff"],
    },
    modules: [
      { title: "Bangla, English & Banglish Conversational NLU", text: "Understands natural Bangla script, formal English, and everyday Banglish ('Bhai, delivery charge koto?') with multi-turn context memory and localized tone." },
      { title: "Citation-Enforced RAG & RBAC Document Filtering", text: "Ingests product catalogs, PDFs, pricing sheets, and SOPs into hybrid semantic+keyword search—enforcing user-level RBAC before retrieval so answers stay grounded with zero hallucinations." },
      { title: "Live ERP, E-Commerce & MFS Action Triggers", text: "Authenticate customers via OTP to check live parcel tracking, COD order status, invoices, bKash/Nagad payment confirmations, or employee HR leave balances securely via REST APIs." },
      { title: "Omnichannel Web, WhatsApp & Messenger Inbox", text: "Deploy one synchronized AI brain across your website widget, WhatsApp Business API, Facebook Messenger, Instagram DMs, and Android/iOS mobile apps." },
      { title: "Warm Human Agent Handoff to EzyComm / CRM", text: "When frustration or complex edge cases arise, transfer chats seamlessly to live agents with full transcript history, sentiment score, and an AI summary so customers never repeat themselves." },
      { title: "Private VPC / On-Premise LLM & Guardrails", text: "Protect banking and corporate data with prompt-injection filters, PII redaction, zero public-model training retention, and optional private on-premise LLM deployment." },
    ],
    mediaConfig: {
      heroImage: "/assets/ai/ai-chatbot-dashboard.jpg",
      architectureImage: "/assets/products/ai-chatbot/architecture.jpg",
      version: "Enterprise AI",
      releaseBadge: "Bilingual RAG Conversational AI",
      tagline: "Automate 75%+ of Customer & Employee Queries Across Web, WhatsApp, Messenger & ERP",
      telemetry: [
        { value: "< 1.2s", label: "Response Time", sub: "Streaming RAG inference" },
        { value: "75%+", label: "Auto-Resolution", sub: "Routine support deflection" },
        { value: "24/7", label: "Bangla & EN Desk", sub: "Native Banglish fluency" },
        { value: "100%", label: "Audit Logged", sub: "Zero public LLM training" },
      ],
      personas: [],
      deploymentSpecs: {
        cloud: ["Zero-Retention LLM Gateway", "Hybrid Semantic + Keyword RAG", "TLS 1.3 & Webhook Auth", "99.95% Uptime SLA"],
        onPremise: ["Private VPC / On-Premise LLM", "Air-Gapped Vector Store", "RBAC ERP DB Bridge", "100% Data Sovereignty"],
      },
      hardwareIntegrations: ["WhatsApp Business API", "Facebook Messenger", "EzyComm Contact Center", "Rupantar ERP"],
    },
    profile: {
      seo: {
        title: "AI Chatbot & Virtual Assistant | Bangla/EN RAG, WhatsApp & ERP — Suffix IT",
        description:
          "AI Chatbot & Virtual Assistant by Suffix IT Limited automates 24/7 customer support, lead qualification, and live ERP order lookups across Web, WhatsApp, and Facebook Messenger in fluent Bangla, Banglish, and English with zero-hallucination RAG guardrails.",
        keywords: [
          "AI chatbot development company for enterprises",
          "Bangla and Banglish AI chatbot software",
          "WhatsApp and Facebook Messenger AI chatbot BD",
          "enterprise RAG virtual assistant",
          "ecommerce AI chatbot COD order tracking BD",
          "banking and fintech private AI chatbot",
          "zero hallucination RAG chatbot ERP integration",
          "AI customer support automation with live handoff",
          "on-premise private LLM virtual assistant",
          "Suffix IT AI Chatbot and Virtual Assistant",
        ],
        applicationCategory: "CommunicationApplication",
        operatingSystem: "Web Widget, WhatsApp Business API, Facebook Messenger, iOS/Android & On-Premise",
      },
      aboutText:
        "AI Chatbot & Virtual Assistant by Suffix IT Limited is an enterprise conversational AI platform engineered for e-commerce brands, banks, telecoms, hospitals, and corporate portals. Built on citation-enforced Retrieval-Augmented Generation (RAG), it understands Bangla, English, and Banglish naturally across Web, WhatsApp, and Facebook Messenger—answering queries in under 1.2 seconds, fetching live ERP/order data via secure APIs, and handing off escalations warmly to human agents.",
      previewSummary:
        "See how Suffix IT's AI Chatbot answers Bangla, Banglish, and English queries from your verified docs, fetches real-time order and invoice data from ERP, and transfers complex chats with full summaries to live agents.",
      pillarsSubtitle:
        "Move beyond clunky button-click bots and hallucinating generic wrappers—deploy a private, citation-grounded Bangla & English assistant wired straight into your live business systems.",
      pillars: [
        {
          title: "Fluent Bangla, Banglish & English Conversational AI",
          desc: "Handles code-switched customer messages across WhatsApp, Facebook Messenger, and Web naturally—remembering multi-turn context to guide shoppers, book appointments, and resolve inquiries 24/7.",
          highlight: "Native Banglish NLU",
        },
        {
          title: "Citation-Enforced RAG, RBAC & Live ERP Actions",
          desc: "Grounds every reply strictly in your approved PDFs, catalogs, and SOPs with pre-retrieval RBAC permission checks—while executing authenticated REST lookups for order tracking, invoices, and HR requests.",
          highlight: "Zero Hallucinations",
        },
        {
          title: "Warm Human Handoff & ISO 27001 Private Deployment",
          desc: "Transfers edge cases cleanly to EzyComm or CRM agents with sentiment scores and summaries, backed by zero-data-retention APIs or 100% on-premise LLM hosting for banks and enterprises.",
          highlight: "Private & Guardrailed",
        },
      ],
      moduleVisualOverrides: {
        0: {
          badge: "Bangla, EN & Banglish",
          card1Image: "/assets/products/ai-chatbot/mod-01-bilingual-nlu.jpg",
          card1Caption: "Natural Multi-Turn Chat Across Script & Local Phrasing",
          card2Role: "Customer Experience Director",
          card3Stat: "< 1.2s Reply Speed",
        },
        1: {
          badge: "Citation-Grounded RAG",
          card1Image: "/assets/products/ai-chatbot/mod-02-citation-rag.jpg",
          card1Caption: "Hybrid Vector + Keyword Search & Pre-Retrieval RBAC",
          card2Role: "Knowledge & Compliance Lead",
          card3Stat: "Zero Hallucinations",
        },
        2: {
          badge: "Live ERP & COD Sync",
          card1Image: "/assets/products/ai-chatbot/mod-03-erp-actions.jpg",
          card1Caption: "Authenticated Order Tracking, Invoices & MFS Verification",
          card2Role: "E-Commerce & Operations Head",
          card3Stat: "75%+ Auto-Resolved",
        },
        3: {
          badge: "WhatsApp, FB & Web",
          card1Image: "/assets/products/ai-chatbot/mod-04-omnichannel-inbox.jpg",
          card1Caption: "1 AI Brain Synced Across Web, WhatsApp & Messenger",
          card2Role: "Omnichannel Digital Manager",
          card3Stat: "24/7 Always-On",
        },
        4: {
          badge: "Warm EzyComm Handoff",
          card1Image: "/assets/products/ai-chatbot/mod-05-human-handoff.jpg",
          card1Caption: "Instant Transcript Summary, Sentiment & Department Routing",
          card2Role: "Support Desk Supervisor",
          card3Stat: "Zero Repeated Info",
        },
        5: {
          badge: "Private LLM & ISO 27001",
          card1Image: "/assets/products/ai-chatbot/mod-06-private-llm.jpg",
          card1Caption: "PII Redaction, Prompt Guardrails & On-Premise Option",
          card2Role: "CISO & Enterprise Architect",
          card3Stat: "Zero Data Leakage",
        },
      },
      ecosystem: {
        eyebrow: "Enterprise RAG Conversational AI",
        heading: "Built for Both",
        highlight: "Customers & Support Teams",
        subtitle:
          "Automate 75%+ of repetitive customer and employee conversations around the clock in Bangla, Banglish, and English—while giving human agents warm context-rich escalations.",
        tab1Label: "Customer & Employee Experience",
        tab1Items: [
          { title: "24/7 Instant Answers in Bangla, Banglish & English", desc: "Responds naturally in under 1.2 seconds across Website, WhatsApp Business, Facebook Messenger, and mobile apps." },
          { title: "Self-Service Order, Delivery & Invoice Lookup", desc: "Authenticates customers via OTP to check live Suffix E-Commerce, Pathao/Steadfast parcel, or Rupantar ERP balances." },
          { title: "Automated Lead Qualification & Appointment Booking", desc: "Captures buyer requirements, verifies phone numbers, schedules demos or doctor slots, and pushes structured leads to CRM." },
          { title: "Internal HR, IT & SOP Policy Copilot", desc: "Answers employee leave, payroll, PF, and IT helpdesk questions securely with document-level RBAC permissions." },
          { title: "Rich Product Cards, Size Guides & Media", desc: "Guides shoppers through variants, pricing, and step-by-step troubleshooting without leaving chat." },
        ],
        tab2Label: "Support, Governance & Engineering Ops",
        tab2Items: [
          { title: "Zero-Code Knowledge Base Auto-Sync", desc: "Upload PDFs, policy docs, Excel price lists, or website URLs to refresh RAG vector embeddings in minutes." },
          { title: "Citation Enforcement & Safe Fallback Rules", desc: "Forces answers to anchor strictly to verified documents—triggering polite fallbacks instead of guessing." },
          { title: "Warm Agent Handoff to EzyComm / Helpdesk", desc: "Routes frustrated or complex chats directly to Tier-2 staff with full transcript, sentiment score, and concise summary." },
          { title: "Prompt-Injection & PII Security Guardrails", desc: "Filters jailbreak attempts and masks sensitive card/NID numbers before inference with zero public-model training." },
          { title: "Live Deflection, Intent & CSAT Analytics", desc: "Inspect top customer questions, containment rates, unanswered knowledge gaps, and conversion attribution live." },
        ],
        image: "/assets/products/ai-chatbot/ecosystem.jpg",
      },
      whyChoose: [
        { title: "True Bangla, Banglish & EN Fluency", desc: "Understands real regional customer phrasing—including Romanized Banglish—far better than brittle keyword-button bots.", tag: "Native Banglish", backTag: "Language AI", backTitle: "Zero Language Friction", backSub: "Replies smoothly in the exact language and brand voice your customer uses.", statusTag: "Bilingual NLU" },
        { title: "Zero-Hallucination Citation RAG", desc: "Hybrid semantic + keyword retrieval with strict source grounding ensures the bot never invents fake prices or policies.", tag: "Grounded RAG", backTag: "Accuracy", backTitle: "Verified Answers Only", backSub: "Enforces user-level RBAC before retrieval so restricted internal docs never leak.", statusTag: "Citation Checked" },
        { title: "Actionable ERP & E-Commerce Sync", desc: "Moves beyond static FAQs by authenticating users to track orders, verify MFS payments, create tickets, or check leave.", tag: "Live API Actions", backTag: "Transactional AI", backTitle: "Real-Time Lookups", backSub: "Cleanly separates read-only RAG from token-scoped write actions in ERP/CRM.", statusTag: "ERP Connected" },
        { title: "75%+ Support Cost Deflection", desc: "Absorbs thousands of concurrent Eid-sale or billing inquiries instantly in under 1.2s without adding night-shift headcount.", tag: "Instant Scale", backTag: "Efficiency", backTitle: "24/7 Conversion Lift", backSub: "Turns midnight Facebook/WhatsApp inquiries into qualified orders automatically.", statusTag: "< 1.2s Reply" },
        { title: "Seamless EzyComm Human Handoff", desc: "Knows when to escalate—handing live agents an instant summary, sentiment indicator, and full chat history in one click.", tag: "Human-in-Loop", backTag: "Warm Transfer", backTitle: "Zero Repeated Context", backSub: "Works natively with EzyComm Contact Center, Zendesk, Freshdesk, and custom CRMs.", statusTag: "Warm Transfer" },
        { title: "ISO 27001 Private Cloud or On-Prem", desc: "Zero public LLM training retention, PII redaction, and full on-premise open-weight LLM options for banks and regulated firms.", tag: "Data Sovereign", backTag: "Enterprise Safe", backTitle: "Zero Data Leakage", backSub: "Engineered and supported by Suffix IT's ISO 27001 AI engineering team.", statusTag: "Private LLM Ready" },
      ],
      steps: [
        { step: "01", title: "Knowledge Audit, Intents & Guardrail Design", desc: "Collect approved catalogs, PDFs, FAQs, RBAC boundaries, and select target channels (Web, WhatsApp, Messenger, internal portal)." },
        { step: "02", title: "Hybrid RAG Indexing & ERP/CRM API Wiring", desc: "Build clean chunked vector indexes, configure OTP-verified REST hooks to ERP/order systems, and connect live agent handoff." },
        { step: "03", title: "Bangla/Banglish Red-Teaming & Accuracy QA", desc: "Stress-test Banglish phrasing, hallucination edge cases, prompt-injection filters, and live escalation routing before launch." },
        { step: "04", title: "24/7 Go-Live & Continuous Deflection Tuning", desc: "Launch live across all channels with real-time intent, containment, and CSAT dashboards backed by AI support." },
      ],
      faqs: [
        { q: "Can Suffix IT's AI Chatbot understand Bangla, English, and Romanized 'Banglish' accurately?", a: "Yes. It is specifically tuned for enterprise's real conversational patterns—understanding Bangla script, formal English, and mixed Banglish ('Bhai, delivery kobe pabo?') and replying naturally in the customer's chosen language." },
        { q: "How do you prevent the AI Chatbot from hallucinating wrong prices or fake policies?", a: "We use citation-enforced Hybrid RAG (semantic + keyword search) anchored strictly to your approved catalogs, PDFs, and SOPs. If a query isn't backed by verified company data, the bot triggers a safe fallback or escalates to a human agent rather than guessing." },
        { q: "Can it connect to our website, WhatsApp Business, Facebook Messenger, and ERP simultaneously?", a: "Yes. One centrally managed AI brain connects across your website widget, official WhatsApp Business API, Facebook Messenger, Instagram DMs, and mobile apps—while authenticating users to fetch live order, parcel, invoice, or HR data from Rupantar ERP or custom APIs." },
        { q: "How does live human agent handoff work when a customer needs personal assistance?", a: "When a customer asks for a human or our sentiment radar detects frustration, the chat transfers instantly to EzyComm or your live support desk with the entire transcript, customer profile, and a concise AI summary so the customer never repeats themselves." },
        { q: "Will our confidential corporate or banking data be used to train public AI models?", a: "Never. We deploy over zero-data-retention enterprise API agreements or 100% private VPC / on-premise open-weight LLM servers inside, complete with pre-retrieval RBAC permission checks, PII redaction, and ISO 27001 security." },
        { q: "Can we also use it internally as an HR, IT, or SOP Virtual Assistant for employees?", a: "Yes. Many enterprises deploy it inside their intranet or Rupantar HCM portal so employees get instant answers on leave balances, PF rules, payroll policies, and IT troubleshooting with strict role-based document access." },
        { q: "How quickly can we launch an enterprise AI Chatbot with Suffix IT?", a: "A RAG-grounded omnichannel website and WhatsApp/Messenger assistant typically launches in 2 to 3 weeks; deep transactional ERP/banking integrations or private on-premise LLM setups usually roll out in 3 to 6 weeks." },
      ],
      teamTags: ["Bangla/EN RAG + Guardrails", "ISO 9001 & 27001"],
      showVideoTeaser: false,
      showPortfolio: false,
    },
  },
  "ai-bi": {
    product: {
      slug: "ai-bi",
      name: "AI-Powered Business Intelligence",
      category: "AI & Automation",
      kind: "software",
      tone: "lavender",
      image: "/assets/products/ai-bi/live-demo.jpg",
      badge: "Predictive Analytics · NL2SQL",
      version: "Insights",
      highlightMetric: { label: "Query Mode", value: "Governed NL2SQL" },
      summary:
        "Leverage AI, machine learning, and governed analytics to turn raw ERP, POS, and financial data into instant conversational charts, predictive forecasts, anomaly alerts, and automated executive reports.",
      features: [
        "Governed natural-language SQL",
        "ML demand & cashflow forecasting",
        "Automated margin & risk alerts",
        "Scheduled executive digests",
      ],
    },
    modules: [
      {
        title: "Conversational Analytics & Governed NL2SQL",
        text: "Ask plain-language questions over sales, inventory, and financial ledgers and get verified charts in under 3 seconds—backed by an audited semantic layer so formulas never hallucinate.",
      },
      {
        title: "Predictive Demand, Revenue & Cashflow Forecasting",
        text: "Run time-series machine learning models across SKU sales, seasonal cycles (including Eid and regional peaks), and debtor aging to forecast stock needs and incoming cashflow.",
      },
      {
        title: "Automated Anomaly, Margin & Risk Detection",
        text: "Continuously scan daily transactions to flag unusual margin drops, unauthorized discount spikes, dead-stock buildup, credit-limit breaches, and delayed branch collections.",
      },
      {
        title: "Automated Executive Reporting & Morning Digests",
        text: "Eliminate manual Excel consolidation with scheduled narrative KPI briefings delivered every morning via Email, WhatsApp, or interactive boardroom dashboards.",
      },
      {
        title: "Unified ERP, POS & Multi-Database Data Layer",
        text: "Blend live read-replica streams from Rupantar ERP, Smart POS, Field Force, ODMS, SAP, Odoo, SQL Server, PostgreSQL, and Oracle into one governed analytical model.",
      },
      {
        title: "Row-Level Governance (RBAC) & Query Lineage",
        text: "Enforce strict branch, territory, and cost-center data isolation per user while exposing exact SQL filters and metric definitions behind every dashboard figure.",
      },
    ],
    mediaConfig: {
      heroImage: "/assets/ai/ai-bi-dashboard.jpg",
      architectureImage: "/assets/products/ai-bi/architecture.jpg",
      version: "Insights",
      releaseBadge: "AI-Powered Enterprise BI",
      tagline: "Turn Raw ERP, POS & Financial Data Into Verified Forecasts, Anomaly Alerts & Executive Decisions",
      telemetry: [
        { value: "< 3s", label: "Insight Latency", sub: "Semantic NL2SQL engine" },
        { value: "94%+", label: "Forecast Fit", sub: "Time-series ML models" },
        { value: "100%", label: "RBAC Scoped", sub: "Row-level read security" },
        { value: "Zero", label: "Manual Pivots", sub: "Automated daily digests" },
      ],
      personas: [],
      deploymentSpecs: {
        cloud: ["Read-Replica Warehouse Sync", "Audited Semantic Layer", "Scheduled Digest Engine", "SSO & Row-Level RBAC"],
        onPremise: ["Private VPC / On-Premise BI", "Direct Rupantar & SQL Bridge", "Zero External Data Egress", "Local Model Inference"],
      },
      hardwareIntegrations: ["Rupantar ERP & Smart POS", "SAP / Odoo / Oracle", "PostgreSQL / SQL Server / MySQL", "Power BI & REST APIs"],
    },
    profile: {
      seo: {
        title: "AI-Powered Business Intelligence Software | Predictive Analytics & NL2SQL BI | Suffix IT",
        description:
          "Transform raw ERP, POS, and financial data into instant forecasts and automated executive reports with Suffix IT's AI-Powered Business Intelligence. Governed NL2SQL, ML demand forecasting, anomaly detection, and RBAC security.",
        keywords: [
          "AI business intelligence software",
          "AI powered BI platform",
          "predictive analytics software",
          "conversational analytics NL2SQL ERP",
          "automated executive reporting",
          "demand forecasting software FMCG retail",
          "Power BI alternative ERP analytics",
          "machine learning business intelligence",
          "enterprise data analytics company",
          "governed BI software Rupantar ERP",
        ],
      },
      aboutText:
        "AI-Powered Business Intelligence by Suffix IT Limited (global enterprises & global) leverages artificial intelligence, machine learning, and governed data analytics to transform raw ERP, POS, supply chain, and financial records into clear executive decisions. Running strictly over read-only analytical replicas with a verified semantic layer, it lets leaders query metrics in plain language, spot anomalies early, predict SKU demand and cashflow, and automate daily reporting—without manual spreadsheets or hallucinated numbers.",
      previewSummary:
        "Unify multi-branch ERP, POS, field sales, and accounting data into governed conversational BI, machine learning forecasts, real-time margin alerts, and automated boardroom digests.",
      pillarsSubtitle:
        "Move beyond static backward-looking spreadsheets with governed conversational queries, machine learning forecasting, and proactive risk intelligence.",
      pillars: [
        {
          title: "Governed Semantic NL2SQL (Zero Hallucinated Metrics)",
          desc: "Every natural-language question compiles against CFO-approved KPI definitions—net sales, gross margin, DSO, inventory turnover—with full inspectable query lineage.",
          highlight: "Audited Semantic Layer",
        },
        {
          title: "Predictive ML Forecasting & Scenario Planning",
          desc: "Time-series models factor in historical velocity, lead times, and seasonal peaks so procurement and finance teams anticipate stockouts and cash crunches weeks ahead.",
          highlight: "94%+ Forecast Fit",
        },
        {
          title: "Proactive Risk Radar & Automated Reporting",
          desc: "Catch abnormal discounts, shrinking SKU margins, and overdue receivables automatically, while executive summaries arrive in leaders' inboxes before morning standups.",
          highlight: "Zero Manual Excel",
        },
      ],
      moduleVisualOverrides: {
        0: {
          badge: "< 3s Verified SQL",
          card1Image: "/assets/products/ai-bi/mod-01-governed-nl2sql.jpg",
          card1Caption: "Plain-Language Queries Compiled Against Audited KPI Formulas",
          card2Role: "Chief Executive & Managing Director",
          card3Stat: "< 3s Query Speed",
        },
        1: {
          badge: "94%+ Forecast Fit",
          card1Image: "/assets/products/ai-bi/mod-02-ml-forecasting.jpg",
          card1Caption: "SKU Demand, Replenishment & Cashflow ML Time-Series Models",
          card2Role: "Supply Chain & Planning Head",
          card3Stat: "Seasonal ML Ready",
        },
        2: {
          badge: "24/7 Risk Radar",
          card1Image: "/assets/products/ai-bi/mod-03-anomaly-radar.jpg",
          card1Caption: "Automated Margin Drop, Discount Spike & Credit-Limit Alerts",
          card2Role: "Chief Financial Officer",
          card3Stat: "Zero Blind Spots",
        },
        3: {
          badge: "Automated Digests",
          card1Image: "/assets/products/ai-bi/mod-04-executive-digests.jpg",
          card1Caption: "Scheduled Morning KPI Narratives via Email, WhatsApp & PDF",
          card2Role: "Group Operations Director",
          card3Stat: "Zero Manual Pivots",
        },
        4: {
          badge: "Unified Data Layer",
          card1Image: "/assets/products/ai-bi/mod-05-unified-data-layer.jpg",
          card1Caption: "Live Connectors for Rupantar ERP, POS, SAP, Odoo & SQL",
          card2Role: "Head of Data & Enterprise IT",
          card3Stat: "Single Truth Hub",
        },
        5: {
          badge: "Row-Level RBAC",
          card1Image: "/assets/products/ai-bi/mod-06-rbac-lineage.jpg",
          card1Caption: "Strict Read-Only Replicas, Branch Isolation & Private VPC",
          card2Role: "CISO & Data Governance Lead",
          card3Stat: "100% Read-Safe",
        },
      },
      ecosystem: {
        eyebrow: "AI-Powered Decision Intelligence",
        heading: "Built for Both",
        highlight: "Executives & Data Teams",
        subtitle:
          "Stop waiting three days for analyst spreadsheets—give directors instant plain-language answers while finance and IT maintain strict governance over every formula.",
        tab1Label: "CXOs & Business Leaders",
        tab1Items: [
          { title: "Ask Questions in Plain Language", desc: "Type 'Compare Q3 gross margin by division vs target' and get verified tables, charts, and narrative takeaways instantly." },
          { title: "Automated Morning KPI Briefings", desc: "Receive concise daily summaries of yesterday's revenue, collections, stock alerts, and top branch variances on email or WhatsApp." },
          { title: "Early Margin, Churn & Cash Warnings", desc: "Spot shrinking product margins, slowing distributor reorders, or rising overdue receivables weeks before quarter-end." },
          { title: "Multi-Branch & Territory Benchmarks", desc: "Rank outlets, factories, territories, and product categories side by side without chasing regional Excel sheets." },
          { title: "1-Click Boardroom Exports", desc: "Export clean visual packs and executive commentary ready for board meetings and bank reviews." },
        ],
        tab2Label: "Finance, Data & IT Teams",
        tab2Items: [
          { title: "Read-Only Governed Semantic Layer", desc: "Lock official accounting and operational definitions once so every NL2SQL query returns audited, single-source numbers." },
          { title: "Automated ML Forecasting Pipelines", desc: "Run Prophet, gradient-boosted, and time-series models over historical ERP ledgers without maintaining ad-hoc notebooks." },
          { title: "Row-Level Access Control (RBAC)", desc: "Enforce branch, company, and department security predicates automatically on every generated query and digest." },
          { title: "Cross-System ERP & SQL Blending", desc: "Unify Rupantar ERP, Smart POS, FFMS, ODMS, SAP, Odoo, and legacy SQL databases without brittle manual CSV imports." },
          { title: "Full SQL Lineage & Cost Governance", desc: "Inspect exact underlying queries, execution latency, and user audit logs—with zero production database lockups." },
        ],
        image: "/assets/products/ai-bi/ecosystem.jpg",
      },
      whyChoose: [
        { title: "Zero SQL or Pivot Delays", desc: "Directors and managers explore live company metrics in plain language instead of queuing analyst tickets.", tag: "Self-Service BI", backTag: "Governed NL2SQL", backTitle: "Instant Answers", backSub: "Translates plain questions into audited charts in under 3 seconds.", statusTag: "< 3s Query" },
        { title: "ML Demand & Cash Forecasting", desc: "Predict seasonal surges, SKU reorder dates, and cashflow gaps before stockouts or liquidity squeezes hit.", tag: "Predictive ML", backTag: "Supply & Finance", backTitle: "Look Ahead", backSub: "Cuts dead stock and missed sales with SKU- and branch-level projections.", statusTag: "94%+ Fit" },
        { title: "24/7 Anomaly & Risk Radar", desc: "Flags irregular discounts, margin drops, billing errors, and overdue accounts automatically.", tag: "Risk Control", backTag: "Proactive Alerts", backTitle: "Zero Blind Spots", backSub: "Catches operational leaks mid-month instead of after closing.", statusTag: "Live Alerts" },
        { title: "Read-Only Semantic Governance", desc: "Queries run exclusively on read replicas through verified metric definitions—never hallucinating financial KPIs.", tag: "Data Safe", backTag: "Single Truth", backTitle: "Audit-Grade Numbers", backSub: "Production ERP ledgers remain isolated with strict row-level RBAC.", statusTag: "RBAC Enforced" },
        { title: "Unifies ERP, POS & Field Data", desc: "Connects Rupantar ERP, Smart POS, ODMS, SAP, Odoo, PostgreSQL, SQL Server, and Oracle in one hub.", tag: "Unified Data", backTag: "No Silos", backTitle: "One Executive View", backSub: "Eliminates conflicting department spreadsheets permanently.", statusTag: "Multi-Source" },
        { title: "Private Hosting & No Seat Tax", desc: "Deploy on your private VPC or on-premise servers without escalating per-viewer BI license fees.", tag: "Lower TCO", backTag: "Data Sovereignty", backTitle: "You Own Your Data", backSub: "Zero external LLM training on confidential financials—ISO 27001 ready.", statusTag: "Private VPC" },
      ],
      steps: [
        { step: "01", title: "Data Audit & KPI Blueprint", desc: "Connect read replicas from your ERP, POS, or SQL databases and lock official executive KPI formulas." },
        { step: "02", title: "Semantic Layer & RBAC Setup", desc: "Map business terms (margin, net sales, DSO, aging) and enforce branch- and role-level security rules." },
        { step: "03", title: "ML Forecasting & Alert Calibration", desc: "Train demand, revenue, and cashflow models on historical data and tune anomaly alert thresholds." },
        { step: "04", title: "Executive Launch & Digest Rollout", desc: "Go live with conversational BI dashboards, automated daily leadership briefings, and team enablement." },
      ],
      faqs: [
        { q: "Does AI-Powered Business Intelligence ever modify or slow down our live ERP database?", a: "Never. All conversational queries, dashboards, and forecasting pipelines run strictly in read-only mode against isolated analytical views or dedicated read replicas, keeping your production ERP transactions completely unaffected." },
        { q: "How do you prevent AI from hallucinating financial or sales numbers?", a: "Our NL2SQL engine never guesses math in prose. It translates plain-language questions into deterministic SQL over a CFO-approved semantic layer, executes against your real database, renders exact database figures, and shows the underlying query lineage." },
        { q: "How does Suffix IT's AI BI compare to Microsoft Power BI or Tableau?", a: "Power BI and Tableau excel at analyst-built static dashboards, but non-technical leaders still wait on DAX/SQL specialists and pay growing per-seat licenses. Suffix IT delivers native conversational analytics, automated ML forecasting, proactive anomaly alerts, and private VPC hosting—and can also sit alongside Power BI as an executive AI layer." },
        { q: "Which ERPs and databases can AI BI connect to?", a: "It connects natively to Rupantar ERP, Smart POS, Field Force, ODMS, PostgreSQL, MySQL, Microsoft SQL Server, Oracle, SAP, Odoo, and REST APIs—unifying multi-branch finance, retail, manufacturing, and distribution datasets." },
        { q: "Can we restrict which branches, companies, or profit figures each manager sees?", a: "Yes. Mandatory row-level access control (RBAC) enforces company, branch, territory, and department boundaries on every conversational query, dashboard chart, and scheduled digest." },
        { q: "How accurate are the demand and cashflow forecasting models for enterprise market seasonality?", a: "Models are trained directly on your multi-year SKU, distributor, and collection history—explicitly accounting for local seasonal spikes such as Eid, Pohela Boishakh, monsoon cycles, and supplier lead times—and retrain automatically as new data flows in." },
        { q: "Can we host AI BI on-premise or in a private VPC, and how long does implementation take?", a: "Yes. We support private VPC and full on-premise deployment with zero external data egress for banks, groups of companies, and regulated enterprises. Core conversational BI and automated digests typically launch in 3 to 5 weeks, with custom ML forecasting models calibrated over weeks 4 to 6." },
      ],
      teamTags: ["Governed NL2SQL & ML", "ISO 9001 & 27001"],
      showVideoTeaser: false,
      showPortfolio: false,
    },
  },
  "ai-call-center": {
    product: {
      slug: "ai-call-center",
      name: "AI Call Center Software",
      category: "AI & Automation",
      kind: "software",
      tone: "sky",
      image: "/assets/products/ai-call-center/live-demo.jpg",
      badge: "Bangla Voice AI · 100% QA",
      version: "Voice AI",
      highlightMetric: { label: "QA Coverage", value: "100% Calls" },
      summary:
        "Intelligent AI contact center software automating inbound and outbound calls with Bangla/English voice bots, real-time agent assist, live sentiment alerts, auto-summaries, and 100% call QA scoring.",
      features: [
        "Bangla & English AI voice bots",
        "Real-time agent assist copilot",
        "Live acoustic sentiment alerts",
        "Automated 100% call QA scoring",
      ],
    },
    modules: [
      {
        title: "Bangla, Banglish & English Voice Bots (Inbound & Outbound)",
        text: "Replace rigid 'Press 1, Press 2' DTMF menus with conversational ASR/TTS tuned for regional accents—resolving tier-1 inquiries and running automated outbound COD confirmations, reminders, and voice surveys 24/7.",
      },
      {
        title: "Real-Time Agent Assist & Compliance Copilot",
        text: "Listen to live customer conversations and instantly display verified RAG policy answers, troubleshooting steps, and mandatory KYC/script disclosures on the agent's screen.",
      },
      {
        title: "Acoustic & Lexical Live Sentiment Radar",
        text: "Detect rising caller stress from speech tone, interruptions, and frustration phrasing in real time—alerting floor supervisors to whisper or barge in before high-value customers churn.",
      },
      {
        title: "Automated 100% Call QA Scoring & Coaching",
        text: "Eliminate blind 2% manual call sampling by evaluating every single inbound and outbound call against custom rubrics for greeting, verification, accuracy, empathy, and First Contact Resolution.",
      },
      {
        title: "Zero-Typing After-Call Summaries & CRM Sync",
        text: "Auto-generate structured post-call summaries, disposition codes, and follow-up tickets the moment a call hangs up—cutting After-Call Work (ACW) and Average Handle Time by up to 35%.",
      },
      {
        title: "Dual-Channel Searchable Transcripts & EzyComm / 096 SIP Core",
        text: "Index 100% of AES-256 encrypted stereo recordings into searchable Bangla/English text logs—deployed natively on Suffix EzyComm or overlaid onto existing 096XX SIP trunks and Asterisk/FreeSWITCH PBXs.",
      },
    ],
    mediaConfig: {
      heroImage: "/assets/ai/ai-call-center-dashboard.jpg",
      architectureImage: "/assets/products/ai-call-center/architecture.jpg",
      version: "Voice AI",
      releaseBadge: "AI-Powered Contact Center",
      tagline: "Streamline Inbound & Outbound Calls With Bangla Voice AI, Live Agent Copilot & 100% Automated QA",
      telemetry: [
        { value: "100%", label: "Call QA Audited", sub: "Up from ~2% manual sampling" },
        { value: "-35%", label: "Handle Time", sub: "Live assist & auto-wrap-up" },
        { value: "< 800ms", label: "Voice Bot Turn", sub: "Bangla, Banglish & English ASR" },
        { value: "24/7", label: "Inbound & Outbound", sub: "096XX SIP, WebRTC & CRM sync" },
      ],
      personas: [],
      deploymentSpecs: {
        cloud: ["096XX SIP & WebRTC Core", "Streaming Bangla/EN ASR", "AES-256 Encrypted Archives", "Real-Time CRM Webhooks"],
        onPremise: ["Private Telecom Cluster", "Local GPU Speech Inference", "On-Premise Call Vault", "Native EzyComm / PBX Bridge"],
      },
      hardwareIntegrations: ["Suffix EzyComm Core", "BTRC 096XX SIP Trunks", "Asterisk / FreeSWITCH PBX", "Rupantar ERP & CRM"],
    },
    profile: {
      seo: {
        title: "AI Call Center Software | Bangla Voice Bot, Agent Assist & 100% QA | Suffix IT",
        description:
          "Automate and scale customer support with Suffix IT's AI Call Center Software. Natural Bangla/English voice bots, outbound COD verification, live agent assist, sentiment alerts, and 100% automated call QA over 096XX SIP & EzyComm.",
        keywords: [
          "AI call center software",
          "Bangla AI voice bot contact center",
          "automated call center QA software",
          "conversational IVR software",
          "AI contact center agent assist",
          "call transcription and sentiment analysis Bangla",
          "automated COD order confirmation call",
          "096 SIP AI call center solution",
          "on-premise AI contact center software",
          "EzyComm AI voice automation Suffix IT",
        ],
      },
      aboutText:
        "AI Call Center Software by Suffix IT Limited (global enterprises & global) is an intelligent contact center automation and conversation-intelligence platform built for banks, telecoms, e-commerce brands, hospitals, ISPs, and BPOs. Powered natively by Suffix EzyComm or integrated with existing 096XX SIP trunks and PBXs, it combines Bangla, Banglish, and English AI voice bots for inbound and outbound calls with real-time agent assist, live sentiment alerts, instant CRM wrap-up notes, and 100% automated QA scoring.",
      previewSummary:
        "Handle tier-1 inbound inquiries and outbound COD/reminder calls with natural Bangla/English Voice AI while giving human agents live knowledge prompts, zero-typing call wrap-ups, and 100% automated QA coverage.",
      pillarsSubtitle:
        "Replace frustrating keypad IVR trees, manual wrap-up typing, and 2% random call audits with localized Voice AI and full-floor conversation intelligence.",
      pillars: [
        {
          title: "Natural Bangla, Banglish & English Voice Automation",
          desc: "Understands regional accents and code-switched speech to resolve inbound inquiries, book appointments, and execute automated outbound COD confirmations and payment reminders round the clock.",
          highlight: "< 800ms Voice Turn",
        },
        {
          title: "Live Agent Copilot & Instant Post-Call Wrap-Up",
          desc: "Prompts human agents mid-call with exact policy answers and compliance checklists, then writes structured CRM summaries and disposition tags automatically to cut handle time by 35%.",
          highlight: "-35% Handle Time",
        },
        {
          title: "100% Automated Call QA & Live Sentiment Escalation",
          desc: "Scores every single conversation objectively against your QA scorecard while acoustic and text sentiment alerts let supervisors rescue frustrated callers before they hang up.",
          highlight: "100% Calls Scored",
        },
      ],
      moduleVisualOverrides: {
        0: {
          badge: "Bangla & EN Voice Bot",
          card1Image: "/assets/products/ai-call-center/mod-01-voice-bots.jpg",
          card1Caption: "Natural Spoken IVR & Outbound COD / Reminder Calling",
          card2Role: "Head of Customer Experience",
          card3Stat: "< 800ms Voice Reply",
        },
        1: {
          badge: "Live Agent Copilot",
          card1Image: "/assets/products/ai-call-center/mod-02-agent-assist.jpg",
          card1Caption: "Real-Time RAG Knowledge Cards & Compliance Checklists",
          card2Role: "Contact Center Floor Lead",
          card3Stat: "+28% First-Call Fix",
        },
        2: {
          badge: "Live Sentiment Radar",
          card1Image: "/assets/products/ai-call-center/mod-03-sentiment-radar.jpg",
          card1Caption: "Acoustic Tone & Frustration Alerts With Whisper / Barge-In",
          card2Role: "Live Operations Supervisor",
          card3Stat: "Instant Churn Save",
        },
        3: {
          badge: "100% Automated QA",
          card1Image: "/assets/products/ai-call-center/mod-04-automated-qa.jpg",
          card1Caption: "Every Call Scored on Greeting, KYC, Accuracy & Empathy",
          card2Role: "Quality Assurance Manager",
          card3Stat: "100% QA Coverage",
        },
        4: {
          badge: "Zero Manual ACW",
          card1Image: "/assets/products/ai-call-center/mod-05-auto-summaries.jpg",
          card1Caption: "1-Click Structured Call Summaries & Auto-CRM Ticket Sync",
          card2Role: "Senior Support Specialist",
          card3Stat: "-35% Wrap-Up Time",
        },
        5: {
          badge: "096 SIP & On-Premise",
          card1Image: "/assets/products/ai-call-center/mod-06-searchable-transcripts.jpg",
          card1Caption: "Searchable Stereo Transcripts Over EzyComm or Existing PBX",
          card2Role: "Telecom & Security Architect",
          card3Stat: "AES-256 Encrypted",
        },
      },
      ecosystem: {
        eyebrow: "AI-Augmented Contact Center",
        heading: "Built for Both",
        highlight: "Agents & QA Leaders",
        subtitle:
          "Eliminate manual post-call typing, night-shift queue bottlenecks, and 2% random QA sampling—empower every seat with live AI assist and score 100% of calls automatically.",
        tab1Label: "Support & Outbound Agents",
        tab1Items: [
          { title: "Live Knowledge Cards While Customers Speak", desc: "AI transcribes caller questions live and pops up the exact policy, tariff, or troubleshooting answer without tab-switching." },
          { title: "Zero Manual Post-Call Note Typing", desc: "Structured call summaries, action items, and disposition tags sync straight into your CRM or ERP the instant a call ends." },
          { title: "Voice Bot Pre-Triage & Warm Context Transfer", desc: "Routine order checks, COD confirmations, and balance lookups resolve automatically; complex calls arrive with a clean summary." },
          { title: "Instant Caller History Screen-Pop", desc: "View recent orders, open tickets, payment status, and prior call sentiment before greeting the caller." },
          { title: "Real-Time KYC & Script Compliance Cues", desc: "Dynamic checklists remind agents of mandatory verification and regulatory disclosures while the call is still active." },
        ],
        tab2Label: "QA Managers & Supervisors",
        tab2Items: [
          { title: "100% Automated QA Scorecards", desc: "Audit every single inbound and outbound call for greeting, verification, accuracy, politeness, and resolution—never missing compliance breaches." },
          { title: "Live Frustration Alerts & Whisper / Barge-In", desc: "Spot rising negative sentiment on the live wallboard and whisper guidance or join the call before escalation." },
          { title: "Searchable Bangla & English Call Transcripts", desc: "Search thousands of hours of dual-channel recordings by keyword, product complaint, competitor mention, or agent." },
          { title: "Automated Outbound Campaign Analytics", desc: "Track answer rates, COD confirmation ratios, promise-to-pay outcomes, and callback schedules in real time." },
          { title: "Targeted Agent Coaching Benchmarks", desc: "Pinpoint exact coaching moments, talk-to-listen ratios, and winning objection-handling scripts across shifts." },
        ],
        image: "/assets/products/ai-call-center/ecosystem.jpg",
      },
      whyChoose: [
        { title: "Bangla & Banglish Voice AI", desc: "Tuned for regional dialects and natural Bangla-English code-switching across inbound IVR and outbound voice bots.", tag: "Localized ASR", backTag: "Voice Bot", backTitle: "Zero IVR Frustration", backSub: "Resolves routine calls and COD confirmations 24/7 without keypad mazes.", statusTag: "< 800ms Turn" },
        { title: "100% Automated Call QA", desc: "Replaces slow 1–2% manual call sampling with objective rubric scoring on every single customer conversation.", tag: "Full QA Audit", backTag: "Compliance", backTitle: "Zero Blind Spots", backSub: "Flags script misses, rude tone, and compliance risks automatically.", statusTag: "100% Audited" },
        { title: "35% Faster Call Wrap-Up", desc: "Live agent copilot plus instant post-call summaries slash Average Handle Time and eliminate manual note typing.", tag: "Zero ACW Typing", backTag: "Productivity", backTitle: "More Calls Handled", backSub: "Agents stay focused on customers while CRM notes populate automatically.", statusTag: "-35% AHT" },
        { title: "Live Acoustic Sentiment Radar", desc: "Combines voice tone and live transcript cues to alert supervisors when a caller grows frustrated mid-call.", tag: "Churn Defense", backTag: "Live Floor", backTitle: "Proactive Saves", backSub: "Whisper or barge in immediately to rescue critical accounts.", statusTag: "Real-Time Alerts" },
        { title: "Native 096XX SIP & EzyComm", desc: "Runs natively on Suffix EzyComm or plugs straight into your existing BTRC 096XX IPTSP trunks and Asterisk/FreeSWITCH PBX.", tag: "Plug & Upgrade", backTag: "Telephony", backTitle: "No Rip-and-Replace", backSub: "Keep your existing hotline numbers and SIP carriers with zero downtime.", statusTag: "SIP & WebRTC" },
        { title: "No USD Per-Seat CCaaS Tax", desc: "Avoid $150+/seat monthly global CCaaS bills with private VPC or full on-premise speech inference inside.", tag: "Data Sovereign", backTag: "Lower TCO", backTitle: "Bank-Grade Privacy", backSub: "AES-256 call archives and ISO 27001 security with local in-house engineering.", statusTag: "On-Prem Ready" },
      ],
      steps: [
        { step: "01", title: "SIP Trunk, Queue & Rubric Audit", desc: "Connect EzyComm or your existing 096XX SIP/PBX trunks and map inbound/outbound flows and QA scorecards." },
        { step: "02", title: "Bangla ASR, Knowledge & CRM Sync", desc: "Connect SOPs for live agent assist, configure voice bot intents, and map CRM/ERP webhook fields." },
        { step: "03", title: "Sentiment & QA Scorecard Calibration", desc: "Tune Bangla/Banglish domain vocabulary, escalation thresholds, and automated QA evaluation weights." },
        { step: "04", title: "Floor Go-Live & 100% QA Activation", desc: "Launch voice bots, live agent desktop copilot, and automated supervisor QA dashboards across all shifts." },
      ],
      faqs: [
        { q: "Can the AI Voice Bot and transcription engine accurately understand regional Bangla and 'Banglish'?", a: "Yes. Unlike generic global voice bots that fail on code-switched speech, our ASR and NLU pipelines are calibrated for regional accents and natural Bangla-English mixing (for example, 'Amar order status ki?' or 'Internet slow kaj korche'), plus domain product names." },
        { q: "Can it automate both incoming customer inquiries and outgoing calls like COD confirmation or bill reminders?", a: "Yes. Inbound voice bots triage FAQs, check order/account status, and route complex calls by spoken intent, while outbound AI dialers run automated e-commerce Cash-on-Delivery (COD) confirmations, appointment reminders, EMI alerts, and CSAT voice polls." },
        { q: "Do we need to replace our existing 096XX hotline or PBX to deploy Suffix IT's AI Call Center Software?", a: "No. You can deploy it as an all-in-one stack on Suffix IT's EzyComm platform or connect it seamlessly over SIP/RTP recording and streaming bridges to your existing BTRC-approved 096XX IPTSP trunks, Asterisk, FreeSWITCH, or enterprise PBX." },
        { q: "How does automated 100% Call QA scoring work compared to traditional manual QA?", a: "Manual QA teams typically listen to only 1% to 2% of calls. Our engine transcribes dual-channel audio (agent and caller separated) on 100% of calls and evaluates every conversation against your custom checklist—greeting, KYC verification, script accuracy, politeness, and resolution—flagging low-scoring calls for targeted coaching." },
        { q: "How does Suffix IT compare to global platforms like Genesys Cloud, Five9, or Observe.AI?", a: "Global CCaaS and QA overlays often cost $120 to $240+ USD per seat monthly, struggle with spoken Bangla/Banglish, and keep voice recordings outside. Suffix IT combines localized Voice AI, Live Agent Assist, and 100% Auto-QA with native 096XX SIP support, local BDT billing, and on-premise deployment options." },
        { q: "Can supervisors intervene live when a caller becomes angry or frustrated?", a: "Yes. Our live wallboard tracks acoustic tone, speaking overlap, and frustration keywords in real time—sending instant alerts so supervisors can listen in, whisper private guidance to the agent, or barge into the call before churn occurs." },
        { q: "Can call recordings and AI models run on-premise for banks, telecoms, and regulated enterprises?", a: "Yes. All recordings and transcripts are encrypted with AES-256 under strict role-based access control, and we offer private BDIX VPC or 100% air-gapped on-premise deployment with local GPU speech inference. Typical rollout takes 2 to 5 weeks." },
      ],
      teamTags: ["Bangla Voice AI & 100% QA", "096 SIP · ISO 27001"],
      showVideoTeaser: false,
      showPortfolio: false,
    },
  },
  "ai-agents": {
    product: {
      slug: "ai-agents",
      name: "AI Agents & Workflow Automation",
      category: "AI & Automation",
      kind: "software",
      tone: "mint",
      image: "/assets/products/ai-agents/live-demo.jpg",
      badge: "Autonomous Agents · HITL",
      version: "Orchestrator",
      highlightMetric: { label: "Manual Work", value: "-90% Entry" },
      summary:
        "Streamline enterprise operations with autonomous AI agents and multi-system workflow automation—handling invoice & challan OCR, 3-way PO matching, human-in-the-loop approvals, and ERP/CRM execution.",
      features: [
        "Bangla/EN invoice & challan OCR",
        "Automated 3-way PO-GRN matching",
        "Human-in-the-loop approval gates",
        "Idempotent ERP & API workflows",
      ],
    },
    modules: [
      {
        title: "Intelligent Document, Invoice & Challan OCR (IDP)",
        text: "Extract structured line items, quantities, BIN/TIN tax IDs, statutory challan numbers, LC shipping fields, and MFS/bank payment slips from messy PDFs, scans, and emails with 99%+ field validation.",
      },
      {
        title: "Deterministic 3-Way PO, GRN & Tax Matching",
        text: "Cross-check extracted vendor invoices against ERP Purchase Orders and warehouse Goods Receipt Notes—catching duplicate bills, price variances, short deliveries, and VDS/TDS discrepancies automatically.",
      },
      {
        title: "Human-in-the-Loop (HITL) Exception & Approval Gates",
        text: "Pause execution whenever spend limits or variance tolerances are exceeded, dispatching side-by-side PDF comparison cards to managers via Web, Email, WhatsApp, or Teams for 1-click sign-off.",
      },
      {
        title: "Multi-System ERP, CRM, Email & Webhook Orchestration",
        text: "Connect end-to-end operational chains across Rupantar ERP, SAP, Odoo, CRM, IMAP inboxes, courier portals, and bank feeds with idempotent execution keys and Dead-Letter Queue (DLQ) retries.",
      },
      {
        title: "Autonomous Operations, Procurement & Triage Agents",
        text: "Deploy domain agents that classify inbound customer/vendor emails, chase missing compliance documents, reconcile daily bank/MFS statements, and trigger inventory replenishment drafts.",
      },
      {
        title: "Private Self-Hosted Runtime & Immutable Audit Trails",
        text: "Run entirely inside your private VPC or on-premise servers without per-task SaaS penalties—logging every parsed document, rule evaluation, human approval, and API payload for statutory audits.",
      },
    ],
    mediaConfig: {
      heroImage: "/assets/ai/ai-agents-workflow-dashboard.jpg",
      architectureImage: "/assets/products/ai-agents/architecture.jpg",
      version: "Orchestrator",
      releaseBadge: "Guardrailed Agentic Automation",
      tagline: "Eliminate Repetitive Data Entry & Manual Handoffs With Guardrailed AI Agents Connected to Your ERP",
      telemetry: [
        { value: "90%", label: "Less Manual Entry", sub: "IDP OCR & auto-vouchers" },
        { value: "100%", label: "Policy Guardrailed", sub: "Deterministic math & caps" },
        { value: "1-Click", label: "HITL Escalation", sub: "Side-by-side exception sign-off" },
        { value: "Zero", label: "Per-Task SaaS Tax", sub: "Private VPC / on-premise engine" },
      ],
      personas: [],
      deploymentSpecs: {
        cloud: ["Isolated Container Workers", "AES-256 Document Vault", "Idempotent Webhook & Cron Bus", "RBAC Approval Center"],
        onPremise: ["Self-Hosted Private VPC / LAN", "Local OCR & LLM Inference", "Direct Rupantar / SAP / SQL Bridge", "Zero External Data Egress"],
      },
      hardwareIntegrations: ["Rupantar ERP & SAP / Odoo", "Email (IMAP / M365 / Gmail)", "High-Speed ADF Scanners", "WhatsApp, Teams & REST APIs"],
    },
    profile: {
      seo: {
        title: "AI Agents & Workflow Automation Software | Invoice OCR & ERP Automation | Suffix IT",
        description:
          "Automate repetitive back-office tasks, invoice & challan OCR, 3-way PO matching, and multi-system ERP/CRM workflows with Suffix IT's AI Agents & Workflow Automation. Human-in-the-loop guardrails, private self-hosted deployment, and full audit trails.",
        keywords: [
          "AI agents and workflow automation",
          "business process automation software",
          "invoice OCR and 3-way PO matching AI",
          "enterprise AI agent development",
          "ERP workflow automation Rupantar SAP Odoo",
          "intelligent document processing IDP",
          "self-hosted n8n RPA alternative",
          "human in the loop AI financial automation",
          "automated bank and MFS reconciliation AI",
          "private on-premise AI workflow engine Suffix IT",
        ],
      },
      aboutText:
        "AI Agents & Workflow Automation by Suffix IT Limited (global enterprises & global) streamlines enterprise operations by combining autonomous AI agents—capable of reading unstructured documents, analyzing business context, and making rule-governed decisions—with resilient multi-system workflow orchestration across ERP, CRM, email, banking, and messaging. Built with deterministic financial guardrails, Human-in-the-Loop (HITL) approval gates, and private VPC or on-premise hosting, it cuts manual data entry by up to 90% while eliminating costly human errors.",
      previewSummary:
        "Connect unstructured emails, PDFs, Compliance challans, and payment slips straight into Rupantar ERP, SAP, Odoo, and CRM through guardrailed AI agents, 3-way matching, and 1-click human exception approvals.",
      pillarsSubtitle:
        "Go beyond fragile Zapier scripts and expensive legacy screen-scraping RPA—combine LLM document intelligence with deterministic ERP controls and complete auditability.",
      pillars: [
        {
          title: "Autonomous Document & Context Intelligence (IDP)",
          desc: "Reads multi-page vendor invoices, delivery challans, statutory tax forms, LC packs, and bKash/bank payment advices—normalizing messy SKU names and tax lines without rigid template breakage.",
          highlight: "90% Less Data Entry",
        },
        {
          title: "Deterministic Guardrails & Human-in-the-Loop Safety",
          desc: "Every financial tolerance, VDS/TDS check, and spend limit runs on strict deterministic rules—pausing mismatches automatically for 1-click manager approval instead of guessing.",
          highlight: "Zero Rogue Postings",
        },
        {
          title: "Idempotent Multi-System Workflow Execution",
          desc: "Links email, ERP, warehouse, CRM, and messaging into one reliable pipeline with deduplication keys, Dead-Letter Queue retries, and immutable audit logs—hosted privately without per-task SaaS fees.",
          highlight: "100% Audit Trailed",
        },
      ],
      moduleVisualOverrides: {
        0: {
          badge: "Bangla/EN IDP OCR",
          card1Image: "/assets/products/ai-agents/mod-01-document-ocr.jpg",
          card1Caption: "Multi-Line Invoice, Statutory Challan & LC Document Extraction",
          card2Role: "Accounts Payable Manager",
          card3Stat: "90% Faster Intake",
        },
        1: {
          badge: "3-Way PO Matching",
          card1Image: "/assets/products/ai-agents/mod-02-3way-matching.jpg",
          card1Caption: "Automated PO, Warehouse GRN & Vendor Bill Reconciliation",
          card2Role: "Financial Controller",
          card3Stat: "Zero Duplicate Bills",
        },
        2: {
          badge: "Human-in-the-Loop",
          card1Image: "/assets/products/ai-agents/mod-03-hitl-approvals.jpg",
          card1Caption: "Side-by-Side Variance Highlight & 1-Click Manager Sign-Off",
          card2Role: "Procurement & Treasury Head",
          card3Stat: "100% Policy Safe",
        },
        3: {
          badge: "Cross-System Flows",
          card1Image: "/assets/products/ai-agents/mod-04-workflow-orchestration.jpg",
          card1Caption: "Idempotent Orchestration Across ERP, CRM, Email & Couriers",
          card2Role: "Enterprise Integration Lead",
          card3Stat: "DLQ Fault-Tolerant",
        },
        4: {
          badge: "Domain AI Agents",
          card1Image: "/assets/products/ai-agents/mod-05-autonomous-agents.jpg",
          card1Caption: "Autonomous Email Triage, Vendor Chasing & Bank Statement Match",
          card2Role: "Shared Services Director",
          card3Stat: "24/7 Back-Office",
        },
        5: {
          badge: "Private & Audited",
          card1Image: "/assets/products/ai-agents/mod-06-private-runtime-audit.jpg",
          card1Caption: "Self-Hosted VPC Runtime & Step-by-Step Compliance Logs",
          card2Role: "CISO & Internal Auditor",
          card3Stat: "ISO 27001 Ready",
        },
      },
      ecosystem: {
        eyebrow: "Guardrailed Agentic Orchestration",
        heading: "Built for Both",
        highlight: "Operations & Compliance",
        subtitle:
          "Free finance, supply chain, and customer operations teams from repetitive copy-pasting—while giving CFOs, auditors, and CISOs strict policy gates and full traceability.",
        tab1Label: "Finance, Procurement & Ops",
        tab1Items: [
          { title: "Zero-Touch Vendor Invoice & Challan Intake", desc: "Ingest PDFs and scanned bills from email or scanners, extracting vendor BIN, SKUs, quantities, Compliance, and totals automatically." },
          { title: "Automated 3-Way PO & GRN Reconciliation", desc: "Instantly verify billed quantities and unit prices against approved Purchase Orders and warehouse Goods Receipt Notes." },
          { title: "Daily Bank, MFS & Courier Settlement Matching", desc: "Reconcile commercial bank statements, bKash/Nagad merchant settlements, and COD courier remittances against ERP ledgers." },
          { title: "Smart Email, Ticket & Order Triage", desc: "Classify inbound customer or supplier emails, extract attachments, create CRM/ERP drafts, and chase missing documents." },
          { title: "1-Click Exception Review Workspace", desc: "Managers review only the 8–10% of flagged variances with highlighted diffs instead of manually checking every routine voucher." },
        ],
        tab2Label: "IT, Security & Audit Leaders",
        tab2Items: [
          { title: "Deterministic Spend & Policy Guardrails", desc: "Hard-coded mathematical tolerances, VDS/TDS rules, and DOA approval matrices ensure agents never execute unauthorized postings." },
          { title: "Immutable Step-by-Step Audit Lineage", desc: "Every extracted field, confidence score, rule check, human sign-off, and API payload links permanently to the source PDF." },
          { title: "Idempotent ERP & Legacy Connectors", desc: "Integrates cleanly with Rupantar ERP, SAP, Odoo, Oracle, SQL databases, and REST/GraphQL APIs without duplicate writes." },
          { title: "Dead-Letter Queues & Auto-Retry Resilience", desc: "Gracefully survives downstream network blips or third-party API downtime without dropping a single business transaction." },
          { title: "Private VPC / On-Premise & Zero Per-Task Fees", desc: "Deploy inside your own servers with zero public LLM training retention and flat predictable infrastructure costs." },
        ],
        image: "/assets/products/ai-agents/ecosystem.jpg",
      },
      whyChoose: [
        { title: "90% Less Manual Data Entry", desc: "Turns unstructured PDFs, scanned challans, and email attachments into validated ERP drafts automatically.", tag: "IDP + OCR", backTag: "Productivity", backTitle: "Instant Voucher Intake", backSub: "Eliminates hours of repetitive typing and spreadsheet copy-pasting.", statusTag: "-90% Effort" },
        { title: "Human-in-the-Loop Control", desc: "High-value disbursements and price/quantity mismatches always pause for 1-click manager sign-off.", tag: "Safe Autonomy", backTag: "Governance", backTitle: "Zero Rogue Actions", backSub: "Combines AI speed on routine work with human judgment on exceptions.", statusTag: "HITL Guarded" },
        { title: "3-Way PO & Compliance Verification", desc: "Catches duplicate vendor bills, short deliveries, and wrong tax/TDS calculations before cash leaves.", tag: "Leakage Defense", backTag: "Finance", backTitle: "100% Cross-Checked", backSub: "Matches PO, warehouse GRN, and vendor invoice line by line in seconds.", statusTag: "Zero Overpay" },
        { title: "No Per-Task SaaS Penalties", desc: "Avoid runaway Zapier/Make task bills or $25k+ UiPath bot licenses with self-hosted private execution.", tag: "Predictable TCO", backTag: "Self-Hosted", backTitle: "Scale Without Tax", backSub: "Process tens of thousands of monthly documents on flat infrastructure.", statusTag: "Flat Cost" },
        { title: "Idempotent API & ERP Sync", desc: "Connects Rupantar ERP, SAP, Odoo, CRM, M365/Gmail, WhatsApp, and bank feeds with DLQ retry safety.", tag: "Enterprise Bus", backTag: "Reliability", backTitle: "Zero Duplicate Writes", backSub: "Engineered with transaction deduplication and dead-letter monitoring.", statusTag: "Fault-Tolerant" },
        { title: "ISO 27001 Private Execution", desc: "Deploy in an isolated BDIX VPC or air-gapped on-premise cluster with immutable statutory audit logs.", tag: "Data Sovereign", backTag: "Security", backTitle: "100% Confidential", backSub: "Your contracts, invoices, and ledgers never train external AI models.", statusTag: "On-Prem Ready" },
      ],
      steps: [
        { step: "01", title: "Process & Exception Audit", desc: "Map high-volume repetitive workflows (AP invoices, reconciliations, order intake) and failure modes." },
        { step: "02", title: "Guardrails, HITL & API Wiring", desc: "Configure deterministic tolerances, DOA approval gates, and idempotent ERP/email connectors." },
        { step: "03", title: "Shadow Run on Real Documents", desc: "Benchmark extraction and decision accuracy on historical batches alongside your team before auto-posting." },
        { step: "04", title: "Production Rollout & Audit SLA", desc: "Go live with automated execution, 1-click exception queues, and real-time SLA/audit dashboards." },
      ],
      faqs: [
        { q: "What is the difference between an AI Agent, traditional RPA, and tools like Zapier or n8n?", a: "Zapier handles simple linear triggers and becomes expensive at high volume, while legacy RPA breaks whenever a PDF layout or UI button shifts. Suffix IT combines layout-agnostic AI Agents (capable of reading messy documents and reasoning over context) with deterministic workflow orchestration, idempotent ERP APIs, and self-hosted execution." },
        { q: "Can an AI Agent post financial vouchers or payments without human approval?", a: "Only within the exact deterministic boundaries you authorize. Most enterprises auto-stage or auto-post 100%-matched routine items under a set cap while routing any price/quantity variance, low-confidence OCR field, or high-value disbursement to a Human-in-the-Loop (HITL) manager queue for 1-click sign-off." },
        { q: "Can the OCR and document agent handle enterprise invoices, statutory delivery challans, LC docs, and MFS slips?", a: "Yes. Our Intelligent Document Processing (IDP) pipeline reads multi-page English and Bangla PDFs, scanned delivery challans, statutory tax forms, commercial LC packing lists, commercial bank advices, and bKash/Nagad settlement statements—validating BIN/TIN numbers and line-item math automatically." },
        { q: "How do you prevent duplicate ERP entries if an API or internet connection drops mid-workflow?", a: "Every workflow step uses cryptographic idempotency keys, transactional state checkpoints, and Dead-Letter Queues (DLQ). If a downstream ERP or email server times out, the orchestrator retries safely without ever creating duplicate invoices or journal vouchers." },
        { q: "Which ERPs, accounting platforms, and business tools can Suffix IT integrate with?", a: "We integrate natively with Rupantar ERP, Rupantar HCM, Smart POS, ODMS, SAP, Odoo, Oracle, Microsoft Dynamics, custom SQL/PostgreSQL databases, Microsoft 365, Google Workspace, WhatsApp Business API, Slack/Teams, and local courier/payment gateways." },
        { q: "Will our confidential financial documents or contracts be exposed to public AI model training?", a: "Never. We deploy over zero-data-retention enterprise endpoints or 100% self-hosted open-weight vision/language models inside your private VPC or on-premise servers, governed by ISO 27001 security controls and AES-256 encryption." },
        { q: "How long does it take to deploy a production AI Agent workflow?", a: "A focused high-ROI workflow—such as automated invoice OCR + 3-way PO matching or daily bank/COD settlement reconciliation—typically reaches shadow testing in 2 to 3 weeks and full production go-live in 4 to 6 weeks." },
      ],
      teamTags: ["IDP Agents & HITL Flows", "ISO 9001 & 27001"],
      showVideoTeaser: false,
      showPortfolio: false,
    },
  },
  "ai-iot-consultancy": {
    product: {
      slug: "ai-iot-consultancy",
      name: "AI & IoT Consultancy",
      category: "AI & Automation",
      kind: "software",
      tone: "blue",
      image: "/assets/products/ai-iot-consultancy/live-demo.jpg",
      badge: "AIoT Strategy · 3-Week PoC",
      version: "Enterprise Advisory",
      highlightMetric: { label: "Validation", value: "3-Wk PoC" },
      summary:
        "Help your enterprise leverage Artificial Intelligence and Industrial IoT to automate processes, unlock predictive insights, and move from ROI blueprint to 3-week live PoC and secure production.",
      features: [
        "ROI & data-readiness audits",
        "Private VPC / on-prem LLM design",
        "IIoT sensor, PLC & SCADA blueprints",
        "3-week validated PoC to production",
      ],
    },
    modules: [
      {
        title: "Value-Stream, Data Readiness & ROI Blueprinting",
        text: "Audit operational bottlenecks across plants, warehouses, finance, and customer desks—scoring AI & IoT candidates by TCO, data hygiene, technical feasibility, and 12-month payback.",
      },
      {
        title: "Private LLM, RAG & Agentic AI Architecture",
        text: "Design zero-data-leakage generative AI, Bangla/English RAG, NL2SQL BI, and IDP agent architectures hosted on isolated BDIX VPCs or local on-premise GPU clusters.",
      },
      {
        title: "Industrial IoT (IIoT), PLC Retrofit & Edge Specifications",
        text: "Specify vendor-neutral sensor BOMs, non-invasive legacy machine retrofits, IP65 edge gateways, offline store-and-forward buffers, and RS-485 Modbus / OPC-UA / MQTT / LoRaWAN topologies.",
      },
      {
        title: "ISA/IEC 62443 OT-IT Security & AI Governance",
        text: "Architect Purdue-Model Level 3.5 IDMZ network segmentation, prompt-injection guardrails, Human-in-the-Loop mandates, and ISO 27001 / banking regulatory compliance controls.",
      },
      {
        title: "Time-Boxed 3-Week Proof of Concept (PoC) Sprints",
        text: "Eliminate 'PoC Purgatory' by building and testing a live working AI or IIoT pilot on your real historical datasets or factory equipment before full CapEx approval.",
      },
      {
        title: "ERP/SCADA Integration & Production MLOps Handover",
        text: "Connect edge telemetry and AI pipelines directly into Rupantar ERP, SAP, Odoo, MES, or SCADA—complete with model-drift monitoring, 100% IP handover, and 24/7 SLAs.",
      },
    ],
    mediaConfig: {
      heroImage: "/assets/product-service/ai-iot-consulting.jpeg",
      architectureImage: "/assets/products/ai-iot-consultancy/architecture.jpg",
      version: "10+ Yrs Enterprise Advisory",
      releaseBadge: "ISO 9001 · 27001 · 20000-1 Certified",
      tagline: "Bridge Factory Sensors, Private Enterprise AI & Core ERP Systems With De-Risked ROI Blueprints",
      telemetry: [
        { value: "3 Weeks", label: "Live Working PoC", sub: "Tested on your real data" },
        { value: "100%", label: "Vendor-Neutral BOM", sub: "Zero hardware/LLM lock-in" },
        { value: "IEC 62443", label: "OT/IT Segmented", sub: "ISO 27001 private AI design" },
        { value: "10+ Yrs", label: "Full-Stack Depth", sub: "Edge sensors to ERP & AI" },
      ],
      personas: [],
      deploymentSpecs: {
        cloud: ["Private VPC AI & Vector Core", "TLS 1.3 MQTT & Time-Series DB", "Zero-Trust API & RBAC Mesh", "MLOps Cost & Drift Guardrails"],
        onPremise: ["Air-Gapped On-Premise GPU AI", "Purdue Level 3.5 OT/IT IDMZ", "Local Edge Store-and-Forward", "Direct SCADA, PLC & ERP Bridge"],
      },
      hardwareIntegrations: ["Modbus / OPC-UA / MQTT Gateways", "Siemens / Schneider / Delta PLCs", "Private GPU & BDIX Servers", "Rupantar ERP, SAP & SCADA"],
    },
    profile: {
      seo: {
        title: "AI & IoT Consultancy | Enterprise AI Strategy, IIoT Blueprints & PoC | Suffix IT",
        description:
          "De-risk enterprise AI and Industrial IoT adoption with Suffix IT's AI & IoT Consultancy. ROI roadmaps, private on-premise LLM/RAG design, Modbus/MQTT/SCADA architecture, IEC 62443 OT security, and 3-week live PoCs.",
        keywords: [
          "AI and IoT consultancy",
          "enterprise AI consulting company",
          "Industrial IoT consulting",
          "AIoT architecture and PoC development",
          "private on-premise LLM consulting",
          "Industry 4.0 smart factory consultancy RMG",
          "SCADA Modbus MQTT IoT consultant",
          "AI strategy and ROI roadmap enterprise",
          "OT IT cybersecurity IEC 62443 consulting",
          "Suffix IT AI and IoT advisory",
        ],
      },
      aboutText:
        "AI & IoT Consultancy by Suffix IT Limited (global enterprises & global) helps manufacturing groups, RMG exporters, utilities, banks, telecoms, and multi-branch enterprises leverage Artificial Intelligence and Internet of Things (AIoT) technologies to automate workflows, gain predictive operational insights, and engineer smarter production systems. Backed by 10+ years of engineering delivery and ISO 9001, ISO 27001, and ISO 20000-1 certifications, our architects deliver vendor-neutral hardware/software blueprints, private LLM & OT-security designs, and 3-week live Proofs of Concept that transition cleanly into full-scale ROI.",
      previewSummary:
        "Go from executive AI/IoT ambition to an audited architecture blueprint, vendor-neutral hardware/LLM BOM, IEC 62443 security design, and a working 3-week Proof of Concept wired to your real data.",
      pillarsSubtitle:
        "Avoid theoretical slide-deck consultants and dead-end lab pilots—partner with senior architects who engineer both industrial edge telemetry and private enterprise AI.",
      pillars: [
        {
          title: "ROI-First Use-Case Audit & Honest Build-vs-Buy",
          desc: "We quantify CapEx, OpEx, data readiness, and payback periods upfront—telling you candidly when an off-the-shelf module beats custom ML, and prioritizing high-return bottlenecks first.",
          highlight: "Hard TCO & ROI Model",
        },
        {
          title: "Unified Sensor-to-Boardroom Architecture (IT + OT)",
          desc: "Bridges physical RS-485 Modbus/OPC-UA sensors, legacy machine retrofits, and SCADA feeds with time-series ML, private RAG/LLM copilots, and live Rupantar ERP / SAP workflows.",
          highlight: "Edge Hardware + AI",
        },
        {
          title: "Private AI Sovereignty, IEC 62443 Security & 3-Week PoC",
          desc: "Keeps confidential ledgers and plant schematics inside isolated VPC or on-premise GPUs with Purdue-model OT segmentation—validated on a live 3-week PoC before scale-up.",
          highlight: "3-Week Live PoC",
        },
      ],
      moduleVisualOverrides: {
        0: {
          badge: "ROI & Data Audit",
          card1Image: "/assets/products/ai-iot-consultancy/mod-01-roi-blueprint.jpg",
          card1Caption: "Value-Stream Bottleneck Scoring, TCO Model & Build-vs-Buy Plan",
          card2Role: "Chief Executive & Strategy Lead",
          card3Stat: "12-Mo Payback Map",
        },
        1: {
          badge: "Private LLM & RAG",
          card1Image: "/assets/products/ai-iot-consultancy/mod-02-private-llm.jpg",
          card1Caption: "Isolated VPC / On-Premise GPU AI With Pre-Retrieval RBAC",
          card2Role: "Chief Technology Officer",
          card3Stat: "Zero Data Leakage",
        },
        2: {
          badge: "IIoT & Edge BOM",
          card1Image: "/assets/products/ai-iot-consultancy/mod-03-iiot-retrofit.jpg",
          card1Caption: "Vendor-Neutral Sensors, PLC Retrofits & Modbus/MQTT Gateways",
          card2Role: "Head of Plant Engineering",
          card3Stat: "100% Open Protocols",
        },
        3: {
          badge: "IEC 62443 & ISO 27001",
          card1Image: "/assets/products/ai-iot-consultancy/mod-04-ot-it-security.jpg",
          card1Caption: "Purdue Level 3.5 OT/IT Isolation & Guardrailed HITL AI",
          card2Role: "CISO & Compliance Director",
          card3Stat: "Zero PLC Exposure",
        },
        4: {
          badge: "3-Week Working PoC",
          card1Image: "/assets/products/ai-iot-consultancy/mod-05-3week-poc.jpg",
          card1Caption: "Time-Boxed Pilot Tested on Real Enterprise Data & Telemetry",
          card2Role: "VP of Operations",
          card3Stat: "De-Risked CapEx",
        },
        5: {
          badge: "Turnkey Scale-Up",
          card1Image: "/assets/products/ai-iot-consultancy/mod-06-mlops-handover.jpg",
          card1Caption: "Closed-Loop ERP/SCADA Sync, MLOps & 24/7 Production SLA",
          card2Role: "Enterprise Transformation Head",
          card3Stat: "100% IP Ownership",
        },
      },
      ecosystem: {
        eyebrow: "Strategic AI & IIoT Advisory",
        heading: "Bridging",
        highlight: "Strategy & Production",
        subtitle:
          "Eliminate the gap between boardroom AI/Industry-4.0 goals and real-world factory floors, legacy ERPs, and strict corporate security compliance.",
        tab1Label: "CEOs, CFOs & Plant Directors",
        tab1Items: [
          { title: "Hard Financial ROI & Payback Modeling", desc: "Tie every AI or IoT investment to measurable downtime cuts, kWh energy savings, scrap reduction, or FTE hours saved." },
          { title: "3-Week De-Risked Proof of Concept", desc: "Validate accuracy and workflow adoption on one real line, substation, or department before multi-site rollout." },
          { title: "Vendor-Neutral Build vs Buy Guidance", desc: "Independent hardware BOM and model selection so you never overpay for proprietary vendor lock-in." },
          { title: "Legacy Machine & ERP Retrofit Strategy", desc: "Extract live telemetry from older non-smart machinery and legacy databases without rip-and-replace CapEx." },
          { title: "Operator Adoption & Change Playbooks", desc: "Bilingual SOPs and floor training so technicians, analysts, and managers actually trust and use the system." },
        ],
        tab2Label: "CTOs, CISOs & OT Engineers",
        tab2Items: [
          { title: "Private VPC & Air-Gapped On-Premise LLMs", desc: "Size local GPU hardware and open-weight RAG/IDP pipelines so sensitive schematics and financials never hit public APIs." },
          { title: "ISA/IEC 62443 OT-IT Network Segmentation", desc: "Enforce Purdue Level 3.5 IDMZ brokers and read-only telemetry diodes so AI pipelines never endanger live PLCs." },
          { title: "Resilient Edge-to-Warehouse Data Architecture", desc: "Design offline store-and-forward edge buffers, time-series historians, clean ETL, and vector/semantic layers." },
          { title: "Closed-Loop ERP, MES & SCADA Integration", desc: "Blueprint idempotent APIs and webhooks linking anomalies directly to maintenance tickets and ERP purchase requisitions." },
          { title: "Production MLOps, LLMOps & Latency SLAs", desc: "Define automated model-drift checks, token/compute cost caps, hallucination evals, and disaster-recovery runbooks." },
        ],
        image: "/assets/products/ai-iot-consultancy/ecosystem.jpg",
      },
      whyChoose: [
        { title: "Rare AI + Industrial IoT Depth", desc: "One in-house engineering partner covering edge sensors, Modbus/SCADA, private LLMs, and enterprise ERP integration.", tag: "IT + OT Stack", backTag: "Full-Spectrum", backTitle: "Sensor to Boardroom", backSub: "No finger-pointing between separate hardware and AI vendors.", statusTag: "10+ Yrs Depth" },
        { title: "3-Week Working PoC First", desc: "We prove technical feasibility and ROI on your real data or machines in 3 weeks before full investment.", tag: "Zero Hype", backTag: "Validation", backTitle: "Escape PoC Purgatory", backSub: "Production-grade pilot criteria defined from Day 1.", statusTag: "3-Wk Pilot" },
        { title: "Private AI & OT Cybersecurity", desc: "ISO 27001 and IEC 62443 aligned designs keep corporate financials and industrial PLCs strictly protected.", tag: "Private & Safe", backTag: "Governance", backTitle: "Zero Data Leakage", backSub: "On-premise GPU and isolated VPC architectures with HITL gates.", statusTag: "ISO 27001" },
        { title: "100% Vendor-Neutral BOM", desc: "Open protocols (MQTT, OPC-UA, REST) and swappable LLM/sensor specs ensure you never face vendor lock-in.", tag: "Open Standards", backTag: "Ownership", backTitle: "Full IP Control", backSub: "You own every schematic, model pipeline, and line of code.", statusTag: "Zero Lock-In" },
        { title: "Hard TCO & Payback Math", desc: "Clear CapEx + OpEx breakdowns covering edge gateways, GPU/cloud compute, licensing, and expected payback.", tag: "CFO-Ready", backTag: "Financials", backTitle: "Predictable Budget", backSub: "Eliminates surprise cloud token bills or hidden hardware costs.", statusTag: "ROI Audited" },
        { title: "Advisors Who Actually Build", desc: "Unlike slide-deck consultancies, our 50+ in-house engineers can build, deploy, and run the entire solution under SLA.", tag: "Turnkey Team", backTag: "Execution", backTitle: "Blueprint to Live", backSub: "Backed by ISO 9001 & ISO 20000-1 certified delivery governance.", statusTag: "24/7 SLA" },
      ],
      steps: [
        { step: "01", title: "Discovery, Plant & Data Audit", desc: "Assess operational bottlenecks, legacy PLCs/ERPs, data hygiene, and security/compliance boundaries." },
        { step: "02", title: "Architecture, BOM & ROI Blueprint", desc: "Deliver complete system schematics, vendor-neutral sensor/compute BOM, OT security plan, and TCO/ROI model." },
        { step: "03", title: "3-Week Live Proof of Concept", desc: "Deploy a time-boxed working AI or IIoT pilot on real enterprise data/equipment and measure hard KPIs." },
        { step: "04", title: "Multi-Site Scale-Up & Managed SLA", desc: "Transition seamlessly into full production engineering, team training, MLOps monitoring, and 24/7 support." },
      ],
      faqs: [
        { q: "What tangible deliverables do we receive from an AI & IoT Consultancy engagement?", a: "You receive an executive ROI & prioritized use-case matrix, end-to-end reference architecture diagrams, a vendor-neutral hardware/sensor and GPU/cloud Bill of Materials (BOM), an ISA/IEC 62443 & ISO 27001 security governance plan, and a phased implementation budget—followed optionally by a working 3-week Proof of Concept." },
        { q: "How do you prevent our AI or IoT pilot from getting stuck in 'PoC Purgatory'?", a: "Most pilots fail because they test toy datasets without considering ERP integration, dirty sensor telemetry, or OT security. We design every 3-week PoC against real operational data, production security boundaries, and measurable business KPIs (downtime saved, kWh cut, or hours automated) so scaling up is frictionless." },
        { q: "Can we connect older non-smart factory machinery and legacy ERPs without replacing them?", a: "Yes. For legacy textile, RMG, pharma, power, and manufacturing equipment lacking modern ports, we specify non-invasive clamp-on CT current sensors, PT100 thermal probes, optical counters, and IP65 RS-485 Modbus/MQTT edge gateways—bridging data cleanly into legacy SQL, SAP, Odoo, or Rupantar ERP." },
        { q: "Can you architect a 100% private AI system that never sends company data to public cloud LLMs?", a: "Yes. For banks, telecoms, government bodies, and industrial groups, we size and architect air-gapped on-premise GPU servers or isolated BDIX VPC deployments running open-weight LLMs and local RAG/OCR engines with pre-retrieval RBAC and zero external data egress." },
        { q: "How do you ensure connecting IoT sensors and AI systems won't expose factory PLCs to cyberattacks?", a: "We follow ISA/IEC 62443 Purdue-Model segmentation—isolating Level 0–2 sensors and PLCs behind a Level 3.5 Industrial DMZ with encrypted MQTT brokers, read-only telemetry paths, and strict Human-in-the-Loop (HITL) controls so AI agents can never autonomously trigger unsafe actuator commands." },
        { q: "Are we locked into buying specific hardware or hiring Suffix IT for the full build after consulting?", a: "No. Every architecture blueprint and hardware/software BOM uses open industrial and software standards (Modbus, OPC-UA, MQTT, PostgreSQL, Docker, open-weight/standard LLM APIs) that any qualified team can execute—though our 50+ engineers are ready whenever you want turnkey PoC-to-production delivery." },
        { q: "How long does the advisory and Proof of Concept process take?", a: "An executive Discovery, Data/Site Audit, and Architecture + ROI Blueprint typically completes in 2 weeks, and a focused live working Proof of Concept takes an additional 3 weeks (5 weeks total from kickoff to validated pilot results)." },
      ],
      teamTags: ["AIoT Strategy & 3-Wk PoC", "ISO 27001 · IEC 62443"],
      showVideoTeaser: false,
      showPortfolio: false,
    },
  },
};

export const iotSolutionsCatalog: Record<string, DedicatedSolutionEntry> = {
  "vehicle-management": {
    product: {
      slug: "vehicle-management",
      name: "Vehicle Management System",
      category: "Industrial IoT",
      kind: "iot",
      tone: "lavender",
      image: "/assets/products/vehicle-management/real-03-live-anpr-tracking.jpg",
      badge: "ANPR · AI OCR · Gate Control",
      version: "ANPR VMS",
      highlightMetric: { label: "Recognition", value: "Real-Time ANPR" },
      summary:
        "AI-powered Automatic Number Plate Recognition (ANPR) & Vehicle Management System—capturing license plates in real time for automated gate entry/exit, authorized & unauthorized alerts, gate passes, and multi-zone reporting.",
      features: [
        "High-accuracy AI OCR in low light & blur",
        "Real-time Entry/Exit gate camera tracking",
        "Unauthorized & stolen vehicle instant alerts",
        "Searchable vehicle logs, Gate Pass & reports",
      ],
    },
    modules: [
      {
        title: "High Accuracy AI Number Plate Recognition",
        text: "Uses advanced AI and Optical Character Recognition (OCR) algorithms to identify vehicle license plates accurately even in low light, motion blur, or bad weather.",
      },
      {
        title: "Real-Time Entry & Exit Gate Processing",
        text: "Captures live Entry and Exit gate camera feeds, vehicle photos, cropped number plates, and timestamps in real time for instant identification and response.",
      },
      {
        title: "Smart Filtering & Seamless Camera Integration",
        text: "Automatically filters out non-relevant objects to focus strictly on vehicles and license plates while integrating with existing surveillance cameras, access control, barrier gates, and APIs.",
      },
      {
        title: "Vehicle Logs, Authorized List & Gate Pass Management",
        text: "Securely stores plate data, vehicle images, and IN/OUT logs with advanced date/plate search, Authorized Vehicle Lists, comments, and digital Gate Pass workflows.",
      },
      {
        title: "Instant Alerts & Security Notifications",
        text: "Sends immediate alerts for unauthorized vehicles, stolen vehicles, or custom security rules across restricted zones and industrial premises.",
      },
      {
        title: "Scalable Multi-Zone & Back-Office Deployment",
        text: "Adaptable from standalone gates to large-scale multi-zone deployments with Fixed & Mobile ANPR cameras, Terminal Boxes, and centralized Back Office System Software.",
      },
      {
        title: "Analytics Dashboard & Exportable Reports",
        text: "Monitor Today Entry/Exit, Stickered Vehicles, Vehicles Staying Inside Zone, and Authorized/Unauthorized totals—and download Vehicle, Entry/Exit, and Gate Pass Summary reports (XLS/PDF).",
      },
    ],
    mediaConfig: {
      heroImage: "/assets/products/vehicle-management/real-03-live-anpr-tracking.jpg",
      architectureImage: "/assets/products/vehicle-management/real-02-anpr-dashboard.jpg",
      version: "ANPR VMS",
      releaseBadge: "AI Automatic Number Plate Recognition",
      tagline: "Automate Vehicle Entry & Exit With Real-Time AI Number Plate Detection",
      telemetry: [
        { value: "AI OCR", label: "High Accuracy", sub: "Low-light, motion blur & all-weather capture" },
        { value: "Live", label: "Entry / Exit", sub: "Real-time camera & barrier gate processing" },
        { value: "Instant", label: "Security Alerts", sub: "Unauthorized & stolen vehicle detection" },
        { value: "Multi-Zone", label: "Scalable", sub: "Standalone gate to multi-EPZ deployments" },
      ],
      personas: [],
      deploymentSpecs: {
        cloud: ["Centralized Back-Office ANPR Portal", "Multi-Zone Entry/Exit Dashboards", "Real-Time Unauthorized Vehicle Alerts", "Exportable XLS/PDF Vehicle & Gate Pass Reports"],
        onPremise: ["Fixed & Mobile ANPR Camera Integration", "Terminal Box (Ethernet, Wireless, LAN)", "Existing CCTV, Barrier Gate & API Sync", "Secure Local Plate & Image Archive"],
      },
      hardwareIntegrations: ["Fixed ANPR Cameras", "Mobile ANPR Processors", "Barrier Gates & Access Control", "Terminal Box (LAN/Wireless)"],
    },
    profile: {
      seo: {
        title: "Vehicle Management System (ANPR VMS) | AI Number Plate Recognition — Suffix IT",
        description:
          "Suffix IT's Automatic Number Plate Recognition (ANPR) & Vehicle Management System automates vehicle entry/exit, security surveillance, parking management, unauthorized vehicle alerts, and multi-zone reporting.",
        keywords: [
          "ANPR vehicle management system",
          "automatic number plate recognition software",
          "AI license plate OCR gate control",
          "vehicle entry exit tracking system",
          "parking and gate pass management software",
          "unauthorized vehicle alert system",
          "Suffix IT ANPR VMS",
        ],
      },
      aboutText:
        "The Automatic Number Plate Recognition (ANPR) & Vehicle Management System (VMS) by Suffix IT Limited uses advanced Optical Character Recognition (OCR) and AI-powered algorithms to identify and capture vehicle license plate information automatically—enabling enhanced security, automated gate entry/exit, traffic and parking management, and operational efficiency across standalone and multi-zone deployments.",
      previewSummary:
        "Automate vehicle entry and exit with real-time AI number plate detection, live gate camera tracking, unauthorized vehicle alerts, and searchable audit reports.",
      pillarsSubtitle:
        "Built for Traffic Management, Parking Management, Security Surveillance, Smart Cities, and Industrial & Commercial Premises.",
      pillars: [
        {
          title: "Reduces Manual Intervention & Saves Labor Costs",
          desc: "Automates vehicle entry/exit logging, gate pass verification, and traffic monitoring so security teams never rely on slow manual paper registers.",
          highlight: "Automated Gate Ops",
        },
        {
          title: "Enhances Safety & High-Security Surveillance",
          desc: "Monitors and records every vehicle movement in restricted premises with instant alerts for unauthorized vehicles, stolen plates, or custom rules.",
          highlight: "24/7 Security Control",
        },
        {
          title: "Actionable Analytics & Future-Ready Scalability",
          desc: "Scales seamlessly from a single gate to multi-zone industrial parks with fixed/mobile ANPR cameras, searchable image archives, and downloadable reports.",
          highlight: "Multi-Zone Scalable",
        },
      ],
      moduleVisualOverrides: {
        0: {
          badge: "AI OCR Recognition",
          card1Image: "/assets/products/vehicle-management/real-03-live-anpr-tracking.jpg",
          card1Caption: "High-Accuracy AI License Plate OCR in Low Light, Blur & Bad Weather",
          card2Role: "Security Operations Lead",
          card3Stat: "Real-Time OCR",
        },
        1: {
          badge: "Live Gate Tracking",
          card1Image: "/assets/products/vehicle-management/real-02-anpr-dashboard.jpg",
          card1Caption: "Live Entry/Exit Counts, Stickered & Staying-in-Zone Vehicle Dashboard",
          card2Role: "Zone Security Controller",
          card3Stat: "Live Entry / Exit",
        },
        2: {
          badge: "Smart Filtering & API",
          card1Image: "/assets/products/vehicle-management/anpr-gate-barrier-integration.jpg",
          card1Caption: "Seamless Surveillance Camera, Barrier Gate & Access Control Integration",
          card2Role: "Systems Architect",
          card3Stat: "Camera & API Ready",
        },
        3: {
          badge: "Logs & Gate Pass",
          card1Image: "/assets/products/vehicle-management/real-04-vehicles-logs-gatepass.jpg",
          card1Caption: "Searchable Vehicle Logs, Cropped Plate Images & Digital Gate Pass",
          card2Role: "Gate Operations Manager",
          card3Stat: "Full Image Archive",
        },
        4: {
          badge: "Alerts & Notifications",
          card1Image: "/assets/products/vehicle-management/anpr-security-alerts-console.jpg",
          card1Caption: "Instant Unauthorized, Stolen Vehicle & Custom Security Rule Alerts",
          card2Role: "Chief Security Officer",
          card3Stat: "Instant Alerts",
        },
        5: {
          badge: "Multi-Zone Scale",
          card1Image: "/assets/products/vehicle-management/real-01-multi-zone-selector.jpg",
          card1Caption: "Centralized Multi-Zone & Back-Office ANPR Management Portal",
          card2Role: "Infrastructure Director",
          card3Stat: "Multi-Zone Ready",
        },
        6: {
          badge: "Reports & Analytics",
          card1Image: "/assets/products/vehicle-management/real-05-anpr-reports.jpg",
          card1Caption: "Exportable Vehicle, Entry/Exit & Gate Pass Summary Reports (XLS/PDF)",
          card2Role: "Operations Director",
          card3Stat: "1-Click Reports",
        },
      },
      ecosystem: {
        eyebrow: "ANPR Security & Gate Control Ecosystem",
        heading: "Built for Both",
        highlight: "Gate Security & Operations",
        subtitle:
          "Automate real-time Entry/Exit license plate recognition for gate officers while giving zone directors searchable logs, Gate Pass tracking, and multi-zone analytics.",
        tab1Label: "Gate Security & Control Teams",
        tab1Items: [
          { title: "Live Entry & Exit ANPR Camera Feeds", desc: "Monitor real-time gate cameras with instant Bangla/English license plate OCR, cropped plate photos, and vehicle snapshots." },
          { title: "Instant Unauthorized & Stolen Alerts", desc: "Receive immediate alerts whenever an unauthorized vehicle, blacklisted plate, or custom security rule is triggered." },
          { title: "Authorized & Stickered Vehicle Tracking", desc: "Automatically distinguish authorized, stickered, and visitor vehicles staying inside the zone in real time." },
          { title: "Smart Filtering in Any Condition", desc: "AI algorithms focus strictly on vehicles and license plates—working accurately in low light, motion blur, or bad weather." },
          { title: "Seamless Barrier Gate & Camera Integration", desc: "Connects with existing surveillance cameras, access control systems, terminal boxes, and automated barrier gates." },
        ],
        tab2Label: "Zone Admins & Management",
        tab2Items: [
          { title: "Multi-Zone Back-Office Portal", desc: "Manage standalone gates or multiple industrial/economic zones from one centralized Back Office System Software." },
          { title: "Searchable Vehicle Logs & Plate Archive", desc: "Query historical IN/OUT logs by date, gate, or registration number with full cropped number plate and vehicle images." },
          { title: "Digital Gate Pass Management", desc: "Issue, track, and audit Gate Passes directly from live Vehicle Logs with comments and action trails." },
          { title: "1-Click XLS / PDF Audit Reports", desc: "Export Vehicles Report (with or without images), Entry/Exit Report, Gate Pass Vehicles Report, and Gate Pass Summary Report." },
          { title: "Scalable Without Major Rework", desc: "Expand to new gates, fixed ANPR poles, or mobile ANPR units with Ethernet, Wireless, or LAN connectivity." },
        ],
        image: "/assets/products/vehicle-management/real-04-vehicles-logs-gatepass.jpg",
      },
      whyChoose: [
        { title: "High-Accuracy AI OCR", desc: "Identifies number plates accurately even in low light, motion blur, or bad weather.", tag: "AI Recognition", backTag: "ANPR Engine", backTitle: "All-Weather OCR", backSub: "Advanced AI & OCR capture Bangla and English license plates automatically.", statusTag: "High Accuracy" },
        { title: "Real-Time Gate Processing", desc: "Captures and processes Entry & Exit vehicle data instantaneously for immediate response.", tag: "Live Processing", backTag: "Gate Control", backTitle: "Zero Gate Bottlenecks", backSub: "Eliminates manual paper registers and speeds up vehicle throughput.", statusTag: "Real-Time" },
        { title: "Instant Security Alerts", desc: "Sends immediate alerts for unauthorized vehicles, stolen plates, or custom security rules.", tag: "24/7 Alerts", backTag: "Security", backTitle: "Proactive Defense", backSub: "Protects restricted zones, industrial parks, and high-security premises.", statusTag: "Instant Alerts" },
        { title: "Smart Object Filtering", desc: "Automatically filters out non-relevant objects to focus strictly on vehicles and license plates.", tag: "Smart Filter", backTag: "Precision AI", backTitle: "Clean Detection", backSub: "Reduces false triggers across busy industrial and city gates.", statusTag: "AI Filtered" },
        { title: "Seamless Camera & Gate Sync", desc: "Compatible with existing surveillance cameras, barrier gates, access control, and third-party APIs.", tag: "Open Integration", backTag: "Hardware Ready", backTitle: "Plug & Scale", backSub: "Connects fixed & mobile ANPR cameras via Terminal Box (LAN/Wireless).", statusTag: "API & CCTV Ready" },
        { title: "Multi-Zone Reports & Archive", desc: "Stores plate data & images securely with advanced search and downloadable XLS/PDF reports.", tag: "Audit Archive", backTag: "Back Office", backTitle: "Actionable Insights", backSub: "Track Entry/Exit, Stickered Vehicles, Staying-in-Zone, and Gate Passes.", statusTag: "Multi-Zone" },
      ],
      steps: [
        { step: "01", title: "Site Survey & Camera Placement", desc: "Assess Entry/Exit gates, lighting, existing surveillance cameras, and Terminal Box power/LAN links." },
        { step: "02", title: "Fixed / Mobile ANPR Setup", desc: "Install or connect ANPR cameras, Terminal Boxes, barrier gates, and Back Office System Software." },
        { step: "03", title: "Authorized Lists & Alert Rules", desc: "Configure Authorized/Stickered Vehicle Lists, Gate Pass workflows, and unauthorized vehicle alert rules." },
        { step: "04", title: "Live Tracking & Reporting Go-Live", desc: "Activate real-time Entry/Exit dashboards, searchable plate archives, and downloadable XLS/PDF reports." },
      ],
      faqs: [
        { q: "How does Suffix IT's ANPR Vehicle Management System work?", a: "It uses advanced Optical Character Recognition (OCR) and AI-powered algorithms to automatically detect and read vehicle license plates from Entry/Exit cameras in real time—logging vehicle photos, cropped plates, timestamps, and authorization status automatically." },
        { q: "Does the ANPR recognition work at night, in bad weather, or with moving vehicles?", a: "Yes. Our AI recognition engine is engineered for high accuracy even in challenging conditions such as low light, motion blur, and bad weather, while Smart Filtering ignores non-relevant objects." },
        { q: "Can it integrate with our existing CCTV cameras, barrier gates, and databases?", a: "Yes. The system is compatible with existing surveillance cameras, automated barrier gates, access control systems, third-party APIs, and enterprise databases via LAN, Ethernet, or Wireless Terminal Boxes." },
        { q: "What alerts and security controls are included?", a: "The platform tracks Authorized, Stickered, and Unauthorized vehicles staying inside the zone in real time and sends instant alerts for unauthorized vehicles, stolen vehicles, or custom security rules." },
        { q: "Where can Suffix IT's ANPR Vehicle Management System be deployed?", a: "It is built for Industrial & Commercial Premises (such as Export Processing Zones and factories), Parking Management, Security Surveillance in restricted areas, Traffic Management, and Smart Cities." },
        { q: "What reports can administrators download from the Back Office software?", a: "Admins can search historical Vehicle Logs by date or plate and export Vehicles Reports (with or without images), Entry/Exit Reports, Gate Pass Vehicles Reports, and Gate Pass Summary Reports in XLS/PDF format." },
      ],
      teamTags: ["ANPR · AI License Plate OCR", "Multi-Zone Gate Control"],
      showVideoTeaser: false,
      showPortfolio: false,
    },
  },
};

export function getAiSolution(slug: string): DedicatedSolutionEntry | undefined {
  return aiSolutionsCatalog[slug];
}

export function getIotSolution(slug: string): DedicatedSolutionEntry | undefined {
  return iotSolutionsCatalog[slug];
}
