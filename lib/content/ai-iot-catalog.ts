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
      image: "/assets/products/ai-chatbot-real.jpg",
      badge: "Bangla / EN RAG AI",
      version: "v2.4 Enterprise",
      highlightMetric: { label: "Query Resolution", value: "75%+ Auto" },
      summary:
        "Enterprise Bangla, Banglish, and English RAG AI Chatbot & Virtual Assistant in Bangladesh—automating 24/7 WhatsApp, Facebook Messenger, and web support with zero hallucinations, live ERP/order lookups, and warm human handoffs.",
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
      heroImage: "/assets/products/ai-chatbot-real.jpg",
      architectureImage: "/assets/products/hero-ai-chatbot-portrait-v2.png",
      version: "v2.4 Enterprise AI",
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
        title: "AI Chatbot & Virtual Assistant in Bangladesh | Bangla/EN RAG, WhatsApp & ERP — Suffix IT",
        description:
          "AI Chatbot & Virtual Assistant by Suffix IT Limited automates 24/7 customer support, lead qualification, and live ERP order lookups across Web, WhatsApp, and Facebook Messenger in fluent Bangla, Banglish, and English with zero-hallucination RAG guardrails.",
        keywords: [
          "AI chatbot development company in Bangladesh",
          "Bangla and Banglish AI chatbot software Dhaka",
          "WhatsApp and Facebook Messenger AI chatbot BD",
          "enterprise RAG virtual assistant Bangladesh",
          "ecommerce AI chatbot COD order tracking BD",
          "banking and fintech private AI chatbot Bangladesh",
          "zero hallucination RAG chatbot ERP integration",
          "AI customer support automation with live handoff",
          "on-premise private LLM virtual assistant Dhaka",
          "Suffix IT AI Chatbot and Virtual Assistant",
        ],
        applicationCategory: "CommunicationApplication",
        operatingSystem: "Web Widget, WhatsApp Business API, Facebook Messenger, iOS/Android & On-Premise",
      },
      aboutText:
        "AI Chatbot & Virtual Assistant by Suffix IT Limited is an enterprise conversational AI platform engineered in Dhaka, Bangladesh for e-commerce brands, banks, telecoms, hospitals, and corporate portals. Built on citation-enforced Retrieval-Augmented Generation (RAG), it understands Bangla, English, and Banglish naturally across Web, WhatsApp, and Facebook Messenger—answering queries in under 1.2 seconds, fetching live ERP/order data via secure APIs, and handing off escalations warmly to human agents.",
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
          card1Image: "/assets/products/ai-chatbot-real.jpg",
          card1Caption: "Natural Multi-Turn Chat Across Script & Local Phrasing",
          card2Role: "Customer Experience Director",
          card3Stat: "< 1.2s Reply Speed",
        },
        1: {
          badge: "Citation-Grounded RAG",
          card1Image: "/assets/products/hero-ai-chatbot-portrait-v2.png",
          card1Caption: "Hybrid Vector + Keyword Search & Pre-Retrieval RBAC",
          card2Role: "Knowledge & Compliance Lead",
          card3Stat: "Zero Hallucinations",
        },
        2: {
          badge: "Live ERP & COD Sync",
          card1Image: "/assets/products/card-ecommerce.jpg",
          card1Caption: "Authenticated Order Tracking, Invoices & MFS Verification",
          card2Role: "E-Commerce & Operations Head",
          card3Stat: "75%+ Auto-Resolved",
        },
        3: {
          badge: "WhatsApp, FB & Web",
          card1Image: "/assets/product-service/bulk-sms-web-meeting.jpeg",
          card1Caption: "1 AI Brain Synced Across Web, WhatsApp & Messenger",
          card2Role: "Omnichannel Digital Manager",
          card3Stat: "24/7 Always-On",
        },
        4: {
          badge: "Warm EzyComm Handoff",
          card1Image: "/assets/core product/Ezycomm Call Center Dashboard.png",
          card1Caption: "Instant Transcript Summary, Sentiment & Department Routing",
          card2Role: "Support Desk Supervisor",
          card3Stat: "Zero Repeated Info",
        },
        5: {
          badge: "Private LLM & ISO 27001",
          card1Image: "/assets/products/flagship-erp.jpg",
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
        image: "/assets/products/ai-chatbot-real.jpg",
      },
      whyChoose: [
        { title: "True Bangla, Banglish & EN Fluency", desc: "Understands real Bangladeshi customer phrasing—including Romanized Banglish—far better than brittle keyword-button bots.", tag: "Native Banglish", backTag: "Language AI", backTitle: "Zero Language Friction", backSub: "Replies smoothly in the exact language and brand voice your customer uses.", statusTag: "Bilingual NLU" },
        { title: "Zero-Hallucination Citation RAG", desc: "Hybrid semantic + keyword retrieval with strict source grounding ensures the bot never invents fake prices or policies.", tag: "Grounded RAG", backTag: "Accuracy", backTitle: "Verified Answers Only", backSub: "Enforces user-level RBAC before retrieval so restricted internal docs never leak.", statusTag: "Citation Checked" },
        { title: "Actionable ERP & E-Commerce Sync", desc: "Moves beyond static FAQs by authenticating users to track orders, verify MFS payments, create tickets, or check leave.", tag: "Live API Actions", backTag: "Transactional AI", backTitle: "Real-Time Lookups", backSub: "Cleanly separates read-only RAG from token-scoped write actions in ERP/CRM.", statusTag: "ERP Connected" },
        { title: "75%+ Support Cost Deflection", desc: "Absorbs thousands of concurrent Eid-sale or billing inquiries instantly in under 1.2s without adding night-shift headcount.", tag: "Instant Scale", backTag: "Efficiency", backTitle: "24/7 Conversion Lift", backSub: "Turns midnight Facebook/WhatsApp inquiries into qualified orders automatically.", statusTag: "< 1.2s Reply" },
        { title: "Seamless EzyComm Human Handoff", desc: "Knows when to escalate—handing live agents an instant summary, sentiment indicator, and full chat history in one click.", tag: "Human-in-Loop", backTag: "Warm Transfer", backTitle: "Zero Repeated Context", backSub: "Works natively with EzyComm Contact Center, Zendesk, Freshdesk, and custom CRMs.", statusTag: "Warm Transfer" },
        { title: "ISO 27001 Private Cloud or On-Prem", desc: "Zero public LLM training retention, PII redaction, and full on-premise open-weight LLM options for banks and regulated firms.", tag: "Data Sovereign", backTag: "Enterprise Safe", backTitle: "Zero Data Leakage", backSub: "Engineered and supported by Suffix IT's ISO 27001 Dhaka AI engineering team.", statusTag: "Private LLM Ready" },
      ],
      steps: [
        { step: "01", title: "Knowledge Audit, Intents & Guardrail Design", desc: "Collect approved catalogs, PDFs, FAQs, RBAC boundaries, and select target channels (Web, WhatsApp, Messenger, internal portal)." },
        { step: "02", title: "Hybrid RAG Indexing & ERP/CRM API Wiring", desc: "Build clean chunked vector indexes, configure OTP-verified REST hooks to ERP/order systems, and connect live agent handoff." },
        { step: "03", title: "Bangla/Banglish Red-Teaming & Accuracy QA", desc: "Stress-test Banglish phrasing, hallucination edge cases, prompt-injection filters, and live escalation routing before launch." },
        { step: "04", title: "24/7 Go-Live & Continuous Deflection Tuning", desc: "Launch live across all channels with real-time intent, containment, and CSAT dashboards backed by Dhaka AI support." },
      ],
      faqs: [
        { q: "Can Suffix IT's AI Chatbot understand Bangla, English, and Romanized 'Banglish' accurately?", a: "Yes. It is specifically tuned for Bangladesh's real conversational patterns—understanding Bangla script, formal English, and mixed Banglish ('Bhai, delivery kobe pabo?') and replying naturally in the customer's chosen language." },
        { q: "How do you prevent the AI Chatbot from hallucinating wrong prices or fake policies?", a: "We use citation-enforced Hybrid RAG (semantic + keyword search) anchored strictly to your approved catalogs, PDFs, and SOPs. If a query isn't backed by verified company data, the bot triggers a safe fallback or escalates to a human agent rather than guessing." },
        { q: "Can it connect to our website, WhatsApp Business, Facebook Messenger, and ERP simultaneously?", a: "Yes. One centrally managed AI brain connects across your website widget, official WhatsApp Business API, Facebook Messenger, Instagram DMs, and mobile apps—while authenticating users to fetch live order, parcel, invoice, or HR data from Rupantar ERP or custom APIs." },
        { q: "How does live human agent handoff work when a customer needs personal assistance?", a: "When a customer asks for a human or our sentiment radar detects frustration, the chat transfers instantly to EzyComm or your live support desk with the entire transcript, customer profile, and a concise AI summary so the customer never repeats themselves." },
        { q: "Will our confidential corporate or banking data be used to train public AI models?", a: "Never. We deploy over zero-data-retention enterprise API agreements or 100% private VPC / on-premise open-weight LLM servers inside Bangladesh, complete with pre-retrieval RBAC permission checks, PII redaction, and ISO 27001 security." },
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
      name: "AI Business Intelligence (AI BI)",
      category: "AI & Automation",
      kind: "software",
      tone: "lavender",
      image: "/assets/products/ai-bi-real.jpg",
      badge: "Predictive Analytics",
      version: "v3.0 Insights",
      highlightMetric: { label: "Query Mode", value: "Natural Lang" },
      summary:
        "Turn multi-branch sales, inventory, and financial ledgers into plain-language forecasts, anomaly alerts, and automated executive digests.",
      features: ["Natural-language SQL queries", "Demand & stock forecasting", "Automated daily digests", "Anomaly & margin alerts"],
    },
    modules: [
      { title: "Conversational Data Copilot", text: "Ask plain-English questions over sales, inventory, and finance data and get instant charts." },
      { title: "Demand & Inventory Forecasting", text: "Predict SKU-level demand by branch and season to prevent stockouts and overstocking." },
      { title: "Automated Anomaly Detection", text: "Flag unusual margin drops, expense spikes, or branch collection delays automatically." },
      { title: "Executive Morning Digests", text: "Deliver concise daily KPI summaries to leadership via email, WhatsApp, or dashboard." },
      { title: "Role-Scoped Data Governance", text: "Ensure regional managers and finance leads only query datasets they are authorized to view." },
    ],
    mediaConfig: {
      heroImage: "/assets/products/ai-bi-real.jpg",
      architectureImage: "/assets/products/hero-ai-bi-portrait-v2.png",
      version: "v3.0 Insights",
      releaseBadge: "Predictive Enterprise BI",
      tagline: "Ask Any Business Question in Plain Language and Get Verified Charts & Forecasts in Seconds",
      telemetry: [
        { value: "< 3s", label: "Insight Latency", sub: "Natural language to SQL" },
        { value: "94%+", label: "Forecast Fit", sub: "Time-series SKU models" },
        { value: "100%", label: "RBAC Scoped", sub: "Row-level data security" },
        { value: "Zero", label: "Manual Pivots", sub: "Automated daily digests" },
      ],
      personas: [],
      deploymentSpecs: {
        cloud: ["Read-Replica Warehouse Sync", "Encrypted Query Sandbox", "Scheduled Digest Engine", "SSO & RBAC Access"],
        onPremise: ["Private Server Analytics", "Direct Rupantar ERP Connector", "Zero External Data Egress", "Local Model Inference"],
      },
      hardwareIntegrations: ["Rupantar ERP", "PostgreSQL / MySQL", "SQL Server / Oracle", "Smart POS & FFMS"],
    },
    profile: {
      ecosystem: {
        eyebrow: "AI-Powered Decision Intelligence",
        heading: "Built for Both",
        highlight: "Executives & Analysts",
        subtitle:
          "Eliminate waiting days for spreadsheet reports—ask business questions in plain language and receive verified answers with predictive forecasts.",
        tab1Label: "CXOs & Business Leaders",
        tab1Items: [
          { title: "Ask Questions in Plain Language", desc: "Type 'Compare Q3 revenue by branch' and get instant verified tables and visuals." },
          { title: "Daily Executive KPI Briefings", desc: "Receive automated summaries of yesterday's sales, cashflow, and top variances." },
          { title: "Early Margin & Churn Warnings", desc: "Spot shrinking product margins or slowing distributor orders before month-end." },
          { title: "Multi-Branch Performance Benchmarks", desc: "Compare outlets, territories, and product categories side by side in seconds." },
          { title: "1-Click Boardroom Exports", desc: "Download clean summary charts and executive narratives for leadership reviews." },
        ],
        tab2Label: "Finance & Data Teams",
        tab2Items: [
          { title: "Read-Only Governed SQL Generation", desc: "Translates natural language into audited, read-only queries over approved views." },
          { title: "Automated Demand & Cash Forecasting", desc: "Time-series ML models project upcoming inventory needs and receivables." },
          { title: "Row-Level Access Control", desc: "Enforces strict branch, department, and role permissions on every query." },
          { title: "Cross-System Data Blending", desc: "Unifies ERP, POS, Field Force, and CRM metrics without manual CSV merges." },
          { title: "Transparent Query Lineage", desc: "Inspect the exact underlying data definitions and filters behind every number." },
        ],
        image: "/assets/products/ai-bi-real.jpg",
      },
      whyChoose: [
        { title: "No SQL or Pivot Tables Needed", desc: "Anyone on the leadership team can explore live company metrics using plain questions.", tag: "Self-Service BI", backTag: "Natural Language", backTitle: "Instant Answers", backSub: "Converts business questions into clean charts in under 3 seconds.", statusTag: "< 3s Query" },
        { title: "Predictive Demand Forecasting", desc: "Anticipate seasonal peaks and reorder points before warehouses run dry.", tag: "ML Forecasting", backTag: "Supply Chain", backTitle: "Smarter Purchasing", backSub: "Reduces dead stock and missed sales with SKU-level demand projections.", statusTag: "94%+ Accuracy" },
        { title: "Automated Anomaly Alerts", desc: "Proactively notifies managers when expenses, returns, or discounts spike abnormally.", tag: "Risk Radar", backTag: "Monitoring", backTitle: "Zero Blind Spots", backSub: "Catches billing errors and branch variances automatically.", statusTag: "24/7 Alerts" },
        { title: "Strict Read-Only Security", desc: "Queries run exclusively against governed read replicas with row-level permissions.", tag: "Data Safe", backTag: "Governance", backTitle: "Zero Write Risk", backSub: "Production ERP ledgers remain completely isolated from analytical queries.", statusTag: "RBAC Enforced" },
        { title: "Connects ERP, POS & Field Force", desc: "Unifies finance, retail, and field sales data into one coherent executive view.", tag: "Unified Data", backTag: "Cross-System", backTitle: "Single Source of Truth", backSub: "Native connectors for Rupantar ERP, SQL Server, PostgreSQL, and Oracle.", statusTag: "Multi-Source" },
        { title: "Automated Daily Digests", desc: "Delivers crisp morning briefings straight to directors' inboxes.", tag: "Zero Effort", backTag: "Reporting", backTitle: "Scheduled Briefs", backSub: "Leaders start every morning with clear, accurate operational numbers.", statusTag: "Daily Digest" },
      ],
      steps: [
        { step: "01", title: "Data Source & KPI Mapping", desc: "Connect read replicas from your ERP, POS, or SQL warehouse and define core KPIs." },
        { step: "02", title: "Semantic Layer & RBAC Setup", desc: "Map business terms (margin, net sales, DSO) and enforce role-based data access." },
        { step: "03", title: "Forecast & Alert Calibration", desc: "Train demand/cashflow models on historical data and set anomaly thresholds." },
        { step: "04", title: "Executive Rollout", desc: "Launch conversational BI dashboards and automated daily leadership digests." },
      ],
      faqs: [
        { q: "Does AI BI modify or risk our live ERP database?", a: "Never. All queries execute strictly in read-only mode against approved analytical views or read replicas." },
        { q: "Which databases and ERPs can AI BI connect to?", a: "It connects natively to Rupantar ERP, PostgreSQL, MySQL, SQL Server, Oracle, and REST APIs." },
        { q: "Can we restrict which branches or financial figures a user can see?", a: "Yes. Row-level access control ensures each user only queries data within their authorized branch or department." },
        { q: "How accurate are the demand and inventory forecasts?", a: "Models are trained on your historical sales, seasonality, and lead times, improving continuously as new data arrives." },
      ],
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
      image: "/assets/products/ai-call-center-real.jpg",
      badge: "Voice AI · Sentiment",
      version: "v3.2 Voice",
      highlightMetric: { label: "QA Coverage", value: "100% Calls" },
      summary:
        "Intelligent voice routing, real-time call transcription, live agent assist, and automated 100% QA scoring for modern contact centers.",
      features: ["Smart intent routing", "Live call transcription", "Real-time sentiment alerts", "Automated 100% QA scoring"],
    },
    modules: [
      { title: "AI Voice Bot & Intent IVR", text: "Understand caller intent in natural speech and route or resolve routine requests automatically." },
      { title: "Real-Time Agent Assist Copilot", text: "Surface relevant knowledge-base answers and next-best actions live while agents speak." },
      { title: "Live Sentiment & Escalation Radar", text: "Detect caller frustration in real time so supervisors can step in before churn occurs." },
      { title: "Automated 100% Call QA Scoring", text: "Score every single call against script compliance, empathy, and resolution checklists." },
      { title: "Instant Call Summaries & CRM Sync", text: "Auto-generate structured post-call notes and push them straight into your CRM/ERP." },
    ],
    mediaConfig: {
      heroImage: "/assets/products/ai-call-center-real.jpg",
      architectureImage: "/assets/core product/Ezycomm Call Center Dashboard.png",
      version: "v3.2 Voice AI",
      releaseBadge: "AI-Powered Contact Center",
      tagline: "Automate 100% Call Quality Scoring, Live Agent Assist, and Intent-Based Voice Routing",
      telemetry: [
        { value: "100%", label: "Call QA Audited", sub: "Up from ~2% manual sampling" },
        { value: "-35%", label: "Handle Time", sub: "AI summaries & live assist" },
        { value: "Real-Time", label: "Sentiment Radar", sub: "Instant escalation alerts" },
        { value: "24/7", label: "Voice AI Triage", sub: "Zero hold-time routing" },
      ],
      personas: [],
      deploymentSpecs: {
        cloud: ["Cloud SIP & WebRTC Core", "Streaming Speech-to-Text", "Encrypted Call Archives", "CRM Webhook Sync"],
        onPremise: ["Private Telephony Cluster", "Local Audio Processing", "On-Premise Call Storage", "EzyComm Native Core"],
      },
      hardwareIntegrations: ["EzyComm Softphone", "SIP Trunks", "Asterisk / FreeSWITCH", "Enterprise CRM / ERP"],
    },
    profile: {
      ecosystem: {
        eyebrow: "AI-Augmented Contact Center",
        heading: "Built for Both",
        highlight: "Agents & QA Leaders",
        subtitle:
          "Eliminate manual call-note typing and 2% random QA sampling—empower every agent with live AI assist and audit 100% of calls automatically.",
        tab1Label: "Support & Sales Agents",
        tab1Items: [
          { title: "Live Knowledge Suggestions During Calls", desc: "AI listens to the customer question and displays the exact policy or troubleshooting answer." },
          { title: "Zero Manual Post-Call Typing", desc: "Automated call summaries and disposition tags populate your CRM in one click." },
          { title: "Instant Customer Context Pop-Up", desc: "See recent orders, open tickets, and past call summaries before saying hello." },
          { title: "AI Voice Bot Pre-Qualification", desc: "Routine balance checks and appointment confirmations are resolved before reaching agents." },
          { title: "Guided Compliance Prompts", desc: "Real-time checklists remind agents of mandatory disclosures on every call." },
        ],
        tab2Label: "QA Managers & Supervisors",
        tab2Items: [
          { title: "100% Automated QA Scorecards", desc: "Evaluate every call for greeting, accuracy, compliance, and resolution—not just 2%." },
          { title: "Live Frustration & Churn Alerts", desc: "Spot negative sentiment spikes in active calls and whisper/barge-in immediately." },
          { title: "Searchable Call Transcripts", desc: "Search thousands of hours of voice recordings by keyword, product, or objection." },
          { title: "Root-Cause Trend Analytics", desc: "Discover why customers are calling most frequently and fix upstream bottlenecks." },
          { title: "Coaching & Top-Performer Benchmarks", desc: "Identify winning talk tracks and targeted agent training opportunities." },
        ],
        image: "/assets/products/ai-call-center-real.jpg",
      },
      whyChoose: [
        { title: "100% Call QA Coverage", desc: "Replaces slow 2% manual call sampling with automated scoring on every single conversation.", tag: "Full QA Audit", backTag: "Quality", backTitle: "Zero Missed Issues", backSub: "Flags script misses, compliance gaps, and coaching moments automatically.", statusTag: "100% Audited" },
        { title: "35% Faster Call Wrap-Up", desc: "AI writes structured call summaries and action items the instant a call ends.", tag: "Zero Note Typing", backTag: "Productivity", backTitle: "More Calls, Less Burnout", backSub: "Agents focus on helping customers instead of typing repetitive wrap-up notes.", statusTag: "-35% AHT" },
        { title: "Live Sentiment & Escalation", desc: "Detects frustrated callers mid-conversation so supervisors can intervene before churn.", tag: "Sentiment AI", backTag: "Retention", backTitle: "Proactive Saves", backSub: "Real-time supervisor alerts protect high-value customer relationships.", statusTag: "Live Alerts" },
        { title: "Natural Speech Intent IVR", desc: "Replaces 'Press 1, Press 2' mazes with natural spoken intent routing.", tag: "Smart Voice IVR", backTag: "Caller UX", backTitle: "Instant Routing", backSub: "Connects callers to the right specialist on the first try.", statusTag: "Zero IVR Maze" },
        { title: "Searchable Voice Intelligence", desc: "Turn unstructured phone calls into searchable product and competitor insights.", tag: "Voice Analytics", backTag: "Insights", backTitle: "Customer Voice", backSub: "Spot emerging billing bugs or campaign feedback across thousands of calls.", statusTag: "Full Transcripts" },
        { title: "Works With EzyComm & SIP", desc: "Deploys natively on EzyComm or connects cleanly to your existing SIP telephony.", tag: "Flexible Core", backTag: "Integration", backTitle: "Plug & Upgrade", backSub: "Modernize existing call centers without replacing telecom trunks.", statusTag: "SIP & WebRTC" },
      ],
      steps: [
        { step: "01", title: "Telephony & Queue Mapping", desc: "Connect EzyComm or existing SIP trunks and define call queues and QA rubrics." },
        { step: "02", title: "Knowledge & CRM Sync", desc: "Link product/policy docs for live agent assist and CRM fields for auto-summaries." },
        { step: "03", title: "Speech & Scorecard Calibration", desc: "Tune transcription accuracy, sentiment triggers, and custom QA scoring weights." },
        { step: "04", title: "Go-Live & 100% QA Launch", desc: "Activate live agent copilot and automated quality dashboards across all seats." },
      ],
      faqs: [
        { q: "Do we need to replace our existing phone lines to use AI Call Center?", a: "No. It runs natively on Suffix EzyComm or integrates with your existing SIP trunks and PBX infrastructure." },
        { q: "How does automated 100% QA scoring work?", a: "After each call, AI transcribes the audio and evaluates it against your custom scorecard (greeting, verification, resolution, compliance)." },
        { q: "Can supervisors monitor live sentiment during active calls?", a: "Yes. Live wallboards highlight calls with rising frustration so supervisors can listen or assist immediately." },
        { q: "Are call recordings and transcripts stored securely?", a: "Yes. All audio and transcripts are encrypted with AES-256 and strict role-based access controls." },
      ],
      showVideoTeaser: false,
      showPortfolio: false,
    },
  },
  "ai-agents": {
    product: {
      slug: "ai-agents",
      name: "AI Agent & Workflow Automation",
      category: "AI & Automation",
      kind: "software",
      tone: "mint",
      image: "/assets/products/ai-agents-real.jpg",
      badge: "Autonomous Agents",
      version: "v2.1 Orchestrator",
      highlightMetric: { label: "Execution", value: "ERP & CRM" },
      summary:
        "Autonomous enterprise agents that read invoices and documents, validate 3-way approvals, and execute multi-step workflows across ERP and email.",
      features: ["Invoice OCR & PO matching", "Multi-step approvals", "Audit-trailed actions", "ERP & REST API execution"],
    },
    modules: [
      { title: "Intelligent Document & Invoice OCR", text: "Extract line items, tax IDs, and totals from PDF invoices, challans, and scanned receipts." },
      { title: "Automated 3-Way PO Matching", text: "Cross-check vendor bills against Purchase Orders and Goods Receipt Notes before posting." },
      { title: "Human-in-the-Loop Approval Gates", text: "Route exceptions and high-value disbursements to finance managers for 1-click sign-off." },
      { title: "Cross-System API Orchestration", text: "Trigger actions across Rupantar ERP, email inboxes, CRM, and Slack/Teams automatically." },
      { title: "Immutable Agent Audit Logs", text: "Record every document parsed, rule checked, and API call executed for full compliance." },
    ],
    mediaConfig: {
      heroImage: "/assets/products/ai-agents-real.jpg",
      architectureImage: "/assets/products/hero-ai-agents-portrait.jpg",
      version: "v2.1 Orchestrator",
      releaseBadge: "Autonomous Enterprise Agents",
      tagline: "Automate Document Parsing, 3-Way PO Matching, and Multi-Step ERP Workflows With Full Audit Control",
      telemetry: [
        { value: "90%", label: "Less Manual Entry", sub: "Automated OCR & matching" },
        { value: "100%", label: "Policy Checked", sub: "Rule-validated approvals" },
        { value: "Human-in-Loop", label: "Safe Escalation", sub: "1-click exception sign-off" },
        { value: "Full", label: "Audit Trail", sub: "Every action logged" },
      ],
      personas: [],
      deploymentSpecs: {
        cloud: ["Isolated Agent Workers", "Encrypted Document Vault", "Webhook & Cron Triggers", "RBAC Approval Gates"],
        onPremise: ["Private VPC / On-Premise", "Local OCR & ERP Bridge", "Zero External Data Training", "Deterministic Guardrails"],
      },
      hardwareIntegrations: ["Rupantar ERP", "Email / IMAP", "REST & GraphQL APIs", "Document Scanners"],
    },
    profile: {
      ecosystem: {
        eyebrow: "Autonomous Enterprise Workflows",
        heading: "Built for Both",
        highlight: "Operations & Compliance",
        subtitle:
          "Eliminate repetitive back-office data entry while keeping finance and compliance leaders in full control of approvals and audit trails.",
        tab1Label: "Finance & Back-Office Ops",
        tab1Items: [
          { title: "Zero-Touch Vendor Invoice Intake", desc: "Read PDF/scanned invoices from email and extract vendor, SKU, tax, and amount fields." },
          { title: "Automated 3-Way PO Reconciliation", desc: "Flag price or quantity mismatches against POs and GRNs before payment." },
          { title: "Automated Ticket & Email Triage", desc: "Classify incoming support or procurement emails and draft/route responses." },
          { title: "Scheduled Reconciliation & Closings", desc: "Run daily bank statement matching and flag missing vouchers automatically." },
          { title: "1-Click Exception Approvals", desc: "Managers review only flagged exceptions instead of checking 100% of routine docs." },
        ],
        tab2Label: "IT & Governance Leaders",
        tab2Items: [
          { title: "Deterministic Policy Guardrails", desc: "Agents never bypass spend caps, approval matrices, or role permissions." },
          { title: "Immutable Step-by-Step Audit Logs", desc: "Every extracted value, decision rule, and API payload is archived for auditors." },
          { title: "Native ERP & REST API Execution", desc: "Connects cleanly to Rupantar ERP, SAP, CRM, and banking/logistics APIs." },
          { title: "Zero Model Training on Client Data", desc: "Your financial documents and contracts remain strictly private." },
          { title: "Retry & Dead-Letter Resilience", desc: "Gracefully handles API timeouts with automatic retries and admin alerts." },
        ],
        image: "/assets/products/ai-agents-real.jpg",
      },
      whyChoose: [
        { title: "90% Less Manual Data Entry", desc: "Extracts structured line items from messy PDFs and emails into your ERP automatically.", tag: "OCR + AI", backTag: "Automation", backTitle: "Instant Document Intake", backSub: "Replaces hours of manual voucher typing across finance and procurement.", statusTag: "90% Time Saved" },
        { title: "Human-in-the-Loop Safety", desc: "High-value actions and policy exceptions always pause for 1-click human approval.", tag: "Safe Autonomy", backTag: "Governance", backTitle: "Controlled Execution", backSub: "You define exact spend thresholds and approval rules for every agent.", statusTag: "Zero Rogue Actions" },
        { title: "3-Way PO & Tax Verification", desc: "Catches duplicate invoices, wrong tax rates, and over-billing before disbursement.", tag: "Leakage Control", backTag: "Compliance", backTitle: "Automated Matching", backSub: "Validates PO, GRN, and vendor invoice figures in seconds.", statusTag: "100% Checked" },
        { title: "Complete Audit Trail", desc: "Every action taken by an agent is timestamped and linked to source documents.", tag: "Audit Ready", backTag: "Traceability", backTitle: "Full Transparency", backSub: "Internal and external auditors can inspect every automated decision.", statusTag: "Immutable Logs" },
        { title: "Connects Any REST API", desc: "Orchestrates tasks across Rupantar ERP, CRM, email, and third-party portals.", tag: "API Orchestrator", backTag: "Integrations", backTitle: "End-to-End Flows", backSub: "Bridges disconnected legacy tools without manual copy-pasting.", statusTag: "Open APIs" },
        { title: "Private & Enterprise Secure", desc: "Encrypted document processing with zero public model training on your data.", tag: "Data Privacy", backTag: "Security", backTitle: "Zero Data Leakage", backSub: "Available in isolated cloud or private on-premise deployments.", statusTag: "AES-256 Secured" },
      ],
      steps: [
        { step: "01", title: "Workflow & Bottleneck Mapping", desc: "Identify high-volume manual processes (invoices, approvals, ticket triage)." },
        { step: "02", title: "Guardrails & ERP API Setup", desc: "Configure approval thresholds, validation rules, and secure ERP/email connectors." },
        { step: "03", title: "Shadow Validation Run", desc: "Test agent accuracy on real historical documents with human review before auto-posting." },
        { step: "04", title: "Production Launch & Monitoring", desc: "Deploy autonomous workflows with real-time exception alerts and audit dashboards." },
      ],
      faqs: [
        { q: "Can AI agents make financial postings without human approval?", a: "You control the rules. Routine verified items can auto-post, or every transaction above a threshold can require 1-click manager approval." },
        { q: "What document formats can the OCR and agent pipeline read?", a: "It processes PDFs, scanned invoices, images, spreadsheets, and structured/unstructured emails." },
        { q: "Is our company data used to train public AI models?", a: "No. Enterprise APIs and private deployments guarantee zero training on your documents or financial records." },
        { q: "Can it integrate with Rupantar ERP or our existing accounting system?", a: "Yes. It connects natively with Rupantar ERP and any system exposing REST, GraphQL, or database interfaces." },
      ],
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
      image: "/assets/product-service/ai-iot-consulting.jpeg",
      badge: "Strategy · Architecture",
      version: "Advisory",
      highlightMetric: { label: "Delivery", value: "ROI Blueprint" },
      summary:
        "Architecture scoping, private LLM deployment, OCR pipelines, and industrial IoT sensor roadmaps tailored to your security and ROI goals.",
      features: ["Private AI & RAG roadmaps", "Industrial IoT blueprints", "Security & data governance", "PoC-to-production delivery"],
    },
    modules: [
      { title: "AI & Automation Opportunity Audit", text: "Evaluate high-ROI automation candidates across support, finance, and operations." },
      { title: "Private LLM & RAG Architecture", text: "Design secure on-premise or VPC AI systems that keep proprietary data strictly isolated." },
      { title: "Industrial IoT & Sensor Selection", text: "Specify edge gateways, Modbus/MQTT protocols, and SCADA integration blueprints." },
      { title: "Rapid 3-Week Proof of Concept", text: "Validate real business impact with a working prototype before full-scale investment." },
    ],
    mediaConfig: {
      heroImage: "/assets/product-service/ai-iot-consulting.jpeg",
      architectureImage: "/assets/products/ai-solutions-feature-v2.png",
      version: "Enterprise Advisory",
      releaseBadge: "AI & IoT Architecture",
      tagline: "Turn AI & Industrial IoT Ambitions Into Secure, Production-Ready Systems",
      telemetry: [
        { value: "3 Weeks", label: "Rapid PoC", sub: "Validated working prototype" },
        { value: "100%", label: "Data Privacy", sub: "Private VPC / on-prem options" },
        { value: "End-to-End", label: "Hardware + Cloud", sub: "Sensors to executive BI" },
        { value: "Clear ROI", label: "Scoped Roadmap", sub: "Predictable milestones" },
      ],
      personas: [],
      deploymentSpecs: {
        cloud: ["VPC Private AI Endpoints", "Managed Vector & Time-Series DB", "Zero-Trust API Gateways"],
        onPremise: ["Air-Gapped On-Premise AI", "Local Edge IoT Gateways", "SCADA/OT Network Isolation"],
      },
      hardwareIntegrations: ["Modbus / MQTT Gateways", "Enterprise ERPs", "Private LLM Clusters", "CCTV / Vision"],
    },
    profile: {
      ecosystem: {
        eyebrow: "Strategic AI & IoT Advisory",
        heading: "Bridging",
        highlight: "Strategy & Production",
        subtitle:
          "Move beyond hype with practical architecture blueprints covering data readiness, model privacy, hardware telemetry, and measurable ROI.",
        tab1Label: "Business & Operations Leaders",
        tab1Items: [
          { title: "ROI-First Use-Case Prioritization", desc: "Focus budget on AI and IoT initiatives with clear, measurable payback." },
          { title: "3-Week Validated PoC Sprints", desc: "Test feasibility on your real data before committing to full rollout." },
          { title: "Build vs Buy Guidance", desc: "Objective advice on when to use ready platforms vs custom models." },
          { title: "Change Management & Team Training", desc: "Prepare operational teams to adopt AI copilots and live telemetry." },
          { title: "Phased Budget & Timeline Planning", desc: "Clear milestone roadmaps with transparent infrastructure cost estimates." },
        ],
        tab2Label: "CTOs & Security Teams",
        tab2Items: [
          { title: "Private VPC & On-Premise AI Design", desc: "Keep sensitive corporate data inside your controlled perimeter." },
          { title: "OT/IT Network Segmentation", desc: "Connect factory sensors and transformers safely without exposing core networks." },
          { title: "Data Pipeline & Warehouse Readiness", desc: "Clean ETL, vector indexing, and time-series storage architecture." },
          { title: "Vendor-Neutral Stack Selection", desc: "Choose open, maintainable frameworks with zero lock-in." },
          { title: "Production MLOps & Monitoring", desc: "Guardrails, latency SLAs, and automated drift/cost monitoring." },
        ],
        image: "/assets/product-service/ai-iot-consulting.jpeg",
      },
      whyChoose: [
        { title: "Practical, ROI-Driven Scoping", desc: "We focus on solving real operational bottlenecks rather than buzzwords.", tag: "Measurable ROI", backTag: "Strategy", backTitle: "Clear Payback", backSub: "Every architecture proposal ties directly to cost, speed, or accuracy gains.", statusTag: "Business First" },
        { title: "Both Software & Hardware Depth", desc: "Rare combination of enterprise AI engineers and industrial IoT/SCADA specialists.", tag: "Full-Stack", backTag: "AI + IoT", backTitle: "Unified Delivery", backSub: "From factory floor sensors to cloud LLMs and ERP integration.", statusTag: "End-to-End" },
        { title: "Zero Data Privacy Compromises", desc: "Architectures designed for strict enterprise confidentiality and regulatory compliance.", tag: "Private AI", backTag: "Security", backTitle: "Controlled Data", backSub: "On-premise and isolated VPC blueprints keep data under your ownership.", statusTag: "Zero Leakage" },
        { title: "Fast 3-Week Prototypes", desc: "See working software on your own data before scaling up.", tag: "Rapid PoC", backTag: "Validation", backTitle: "De-Risked Rollout", backSub: "Early validation eliminates costly architecture missteps.", statusTag: "3-Week PoC" },
        { title: "Zero Vendor Lock-In", desc: "Open standards, documented APIs, and full source-code ownership.", tag: "Open Stack", backTag: "Ownership", backTitle: "Future-Proof", backSub: "Swap models or cloud providers anytime without rebuilding your stack.", statusTag: "100% Yours" },
        { title: "Turnkey Production Handover", desc: "We don't just write slide decks—our engineers build, deploy, and support the system.", tag: "Execution Ready", backTag: "Delivery", backTitle: "From Plan to Live", backSub: "Seamless transition from advisory blueprint to production SLA.", statusTag: "Full Delivery" },
      ],
      steps: [
        { step: "01", title: "Discovery & Data Audit", desc: "Assess your workflows, data readiness, sensors, and security requirements." },
        { step: "02", title: "Architecture & ROI Blueprint", desc: "Deliver a concrete technical design, stack recommendation, and cost/ROI plan." },
        { step: "03", title: "3-Week PoC Validation", desc: "Build and test a focused prototype on real operational data." },
        { step: "04", title: "Production Rollout & SLA", desc: "Scale into full production with team training and ongoing support." },
      ],
      faqs: [
        { q: "What do we receive at the end of an AI & IoT consultation?", a: "You receive a complete architecture blueprint, hardware/software BOM, data-privacy plan, ROI estimate, and phased implementation roadmap." },
        { q: "Can you build a private AI system that never sends data to external public models?", a: "Yes. We design private VPC and on-premise deployments so sensitive documents and telemetry remain completely within your infrastructure." },
        { q: "Do you handle both the advisory and the actual engineering?", a: "Yes. After scoping, our software, AI, and IoT engineers can build, deploy, and maintain the entire solution." },
      ],
      showVideoTeaser: false,
      showPortfolio: false,
    },
  },
};

export const iotSolutionsCatalog: Record<string, DedicatedSolutionEntry> = {
  "vehicle-management": {
    product: {
      slug: "vehicle-management",
      name: "Vehicle & Fleet Management",
      category: "Industrial IoT",
      kind: "iot",
      tone: "lavender",
      image: "/assets/colapsing-card/Smartphone_with_GPS_radar_map_20261027094412.jpg",
      badge: "GPS · Telematics",
      version: "v2.5 Fleet",
      highlightMetric: { label: "Fleet Tracking", value: "Live GPS" },
      summary:
        "Coordinate fleet GPS location, trip logs, fuel consumption, driver assignments, and preventive maintenance schedules in one connected platform.",
      features: ["Live GPS & route replay", "Trip & requisition logs", "Fuel & expense tracking", "Maintenance & renewal alerts"],
    },
    modules: [
      { title: "Live GPS Tracking & Geofencing", text: "Monitor real-time vehicle locations, speed alerts, idle times, and unauthorized route deviations." },
      { title: "Trip Requisition & Dispatch", text: "Manage employee/cargo vehicle requests, driver assignments, and digital trip logs." },
      { title: "Fuel Log & Mileage Analytics", text: "Track fuel refills, odometer readings, and cost-per-kilometer anomalies across vehicles." },
      { title: "Preventive Maintenance & Reminders", text: "Automated alerts for servicing intervals, insurance, fitness, and license renewals." },
      { title: "Driver & Incident Records", text: "Maintain driver profiles, license expiry tracking, and trip performance scorecards." },
    ],
    mediaConfig: {
      heroImage: "/assets/colapsing-card/Smartphone_with_GPS_radar_map_20261027094412.jpg",
      architectureImage: "/assets/core product/Suffix-IT-Plant-Dashboard.jpg.jpeg",
      version: "v2.5 Fleet Telematics",
      releaseBadge: "Connected Fleet Ops",
      tagline: "Real-Time GPS Visibility, Fuel Control, and Preventive Maintenance Across Every Vehicle",
      telemetry: [
        { value: "Live", label: "GPS Telemetry", sub: "10-second location updates" },
        { value: "-20%", label: "Fuel & Idle Cost", sub: "Route & mileage audits" },
        { value: "100%", label: "Renewal Alerts", sub: "Zero expired permits" },
        { value: "24/7", label: "Fleet Map", sub: "Web & mobile access" },
      ],
      personas: [],
      deploymentSpecs: {
        cloud: ["Cloud Telematics Server", "High-Frequency GPS Ingestion", "Automated SMS/Email Alerts"],
        onPremise: ["Private Fleet Server", "ERP & HR Integration", "Encrypted Telemetry Logs"],
      },
      hardwareIntegrations: ["OBD-II & Hardwired GPS", "Fuel Level Sensors", "Mobile Driver App", "Rupantar ERP"],
    },
    profile: {
      ecosystem: {
        eyebrow: "Connected Fleet & Telematics",
        heading: "Built for Both",
        highlight: "Fleet Managers & Drivers",
        subtitle:
          "Eliminate manual logbooks, curb fuel leakage, and keep every company vehicle compliant and serviced on time.",
        tab1Label: "Fleet & Transport Managers",
        tab1Items: [
          { title: "Live Interactive Fleet Map", desc: "View active, parked, and idling vehicles across all regions at a glance." },
          { title: "Geofence & Speeding Alerts", desc: "Receive instant notifications when vehicles exit assigned zones or exceed limits." },
          { title: "Fuel & Cost-Per-KM Audits", desc: "Compare odometer distance against fuel bills to spot anomalies early." },
          { title: "Document & Renewal Calendar", desc: "Never miss registration, insurance, or fitness renewal deadlines." },
          { title: "Trip Approval & Pool Scheduling", desc: "Allocate pool vehicles efficiently across departments without double-booking." },
        ],
        tab2Label: "Drivers & Finance",
        tab2Items: [
          { title: "Mobile Trip Start & End Logs", desc: "Drivers record odometer start/end readings and trip notes from mobile." },
          { title: "Digital Fuel & Toll Receipts", desc: "Snap and upload fuel station receipts directly against assigned trips." },
          { title: "Scheduled Service Reminders", desc: "Track oil changes, tire rotations, and workshop repair histories." },
          { title: "Departmental Cost Allocation", desc: "Charge vehicle usage and fuel expenses cleanly to cost centers in ERP." },
          { title: "Historical Route Playback", desc: "Replay exact routes, stops, and timestamps for delivery verification." },
        ],
        image: "/assets/colapsing-card/Smartphone_with_GPS_radar_map_20261027094412.jpg",
      },
      whyChoose: [
        { title: "Real-Time GPS & Route Replay", desc: "Know exactly where every vehicle is and review historical stops and idle duration.", tag: "Live Tracking", backTag: "Telematics", backTitle: "Full Route Visibility", backSub: "Interactive maps with speed, stop duration, and geofence logs.", statusTag: "Live GPS" },
        { title: "20% Fuel & Idle Reduction", desc: "Odometer-verified mileage audits and idle alerts eliminate unnecessary fuel spend.", tag: "Fuel Control", backTag: "Cost Savings", backTitle: "Anomaly Detection", backSub: "Spot sudden fuel drops or off-route mileage immediately.", statusTag: "-20% Fuel Waste" },
        { title: "Zero Missed Renewals", desc: "Automated reminders 30/15/7 days before insurance, tax token, or fitness expiry.", tag: "Compliance", backTag: "Fleet Admin", backTitle: "Document Alerts", backSub: "Keeps your entire fleet road-legal and audit-ready.", statusTag: "100% Compliant" },
        { title: "Preventive Maintenance Logs", desc: "Track workshop bills, spare parts, and service intervals per vehicle.", tag: "Longer Asset Life", backTag: "Maintenance", backTitle: "Reduced Breakdowns", backSub: "Service reminders based on kilometers driven or calendar days.", statusTag: "Proactive Care" },
        { title: "Digital Trip Requisitions", desc: "Employees request pool vehicles online with manager approval and driver dispatch.", tag: "Pool Dispatch", backTag: "Workflows", backTitle: "Zero Double-Booking", backSub: "Streamlined scheduling for corporate cars and delivery vans.", statusTag: "Fast Dispatch" },
        { title: "Hardware & ERP Ready", desc: "Works with standard GPS trackers and syncs vehicle expenses to Rupantar ERP.", tag: "Open Integration", backTag: "Connected", backTitle: "Unified Ledger", backSub: "Posts fuel, maintenance, and driver allowances straight to accounts.", statusTag: "ERP Synced" },
      ],
      steps: [
        { step: "01", title: "Fleet & GPS Device Audit", desc: "Register vehicles, drivers, document expiry dates, and GPS tracker IMEIs." },
        { step: "02", title: "Geofences & Policy Setup", desc: "Define office/warehouse geofences, speed limits, and trip approval rules." },
        { step: "03", title: "Driver & Dispatcher Onboarding", desc: "Train fleet coordinators and drivers on trip logs and fuel receipt uploads." },
        { step: "04", title: "Live Fleet Command Go-Live", desc: "Monitor real-time GPS maps, fuel efficiency, and maintenance alerts." },
      ],
      faqs: [
        { q: "Does it work with existing GPS trackers installed in our vehicles?", a: "Yes. Our telemetry listener supports standard OBD-II and hardwired GPS protocols (Teltonika, Concox, Coban, and more)." },
        { q: "Can we track fuel expenses and prevent fuel theft?", a: "Yes. By cross-checking GPS distance, fuel receipts, and optional fuel sensors, the system flags abnormal consumption immediately." },
        { q: "Does it send reminders for vehicle insurance and fitness renewals?", a: "Yes. Automated email/SMS alerts notify fleet admins ahead of every registration, fitness, and insurance expiry date." },
        { q: "Can departments request pool cars through the system?", a: "Yes. Staff can submit trip requisitions online, which managers approve and dispatchers assign to available vehicles and drivers." },
      ],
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
