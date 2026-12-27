import type { Product } from "@/lib/products";

export interface EcosystemItem {
  title: string;
  desc: string;
}

export interface ProductEcosystemConfig {
  eyebrow: string;
  heading: string;
  highlight: string;
  subtitle: string;
  tab1Label: string;
  tab1Items: EcosystemItem[];
  tab2Label: string;
  tab2Items: EcosystemItem[];
  image: string;
}

export interface ProductWhyCardConfig {
  title: string;
  desc: string;
  tag: string;
  backTag: string;
  backTitle: string;
  backSub: string;
  statusTag: string;
}

export interface ProductStepConfig {
  step: string;
  title: string;
  desc: string;
}

export interface ProductFAQItem {
  q: string;
  a: string;
}

export interface ProductPillarItem {
  title: string;
  desc: string;
  highlight: string;
}

export interface ProductSEOConfig {
  title: string;
  description: string;
  keywords: string[];
  applicationCategory?: string;
  operatingSystem?: string;
}

export interface ProductModuleVisualOverride {
  badge: string;
  card1Caption: string;
  card2Role: string;
  card3Stat: string;
  card1Image?: string;
}

export interface ProductProfile {
  seo?: ProductSEOConfig;
  aboutText?: string;
  previewSummary?: string;
  pillarsSubtitle?: string;
  moduleVisualOverrides?: Record<number, ProductModuleVisualOverride>;
  ecosystem: ProductEcosystemConfig;
  whyChoose: ProductWhyCardConfig[];
  steps: ProductStepConfig[];
  faqs: ProductFAQItem[];
  pillars?: ProductPillarItem[];
  teamTags?: [string, string];
  showVideoTeaser?: boolean;
  showPortfolio?: boolean;
}

const erpProfile: ProductProfile = {
  seo: {
    title: "Rupantar ERP Software — Multi-Company Accounting, Inventory & Supply Chain | Suffix IT",
    description:
      "Rupantar ERP by Suffix IT Limited connects multi-company double-entry accounting, tax compliance, procurement, manufacturing BOM, and multi-warehouse inventory on cloud or on-premise servers.",
    keywords: [
      "enterprise ERP software",
      "cloud ERP platform",
      "on-premise ERP software",
      "Rupantar ERP",
      "Suffix IT ERP",
      "multi-company accounting ERP",
      "manufacturing BOM ERP software",
      "apparel and textile ERP",
      "accounting and inventory ERP",
      "multi-warehouse ERP",
      "enterprise resource planning",
    ],
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Cloud SaaS, On-Premise Linux/Windows Server",
  },
  aboutText:
    "Rupantar ERP is an ISO-certified enterprise resource planning platform developed by Suffix IT Limited since 2017. Built for manufacturing plants, apparel groups, distributors, and multi-branch organizations, it brings double-entry General Ledger accounting, tax compliance, purchasing approvals, and multi-warehouse inventory together in one cloud or on-premise system.",
  previewSummary:
    "See how Rupantar ERP connects purchase requests, multi-warehouse stock movements, tax-compliant invoicing, and automated double-entry ledger postings across every branch in real time.",
  pillarsSubtitle:
    "Replace disconnected spreadsheets and slow month-end closings with one ERP built for multi-company accounting, live stock control, and audit-ready financial reporting.",
  pillars: [
    {
      title: "Real-Time Double-Entry Accounting & Group Consolidation",
      desc: "Every goods receipt, warehouse transfer, sales invoice, and supplier payment posts balanced double-entry journals automatically. CFOs see live P&L, cash flow, and multi-company balance sheets without manual spreadsheet consolidation.",
      highlight: "Zero Month-End Lag",
    },
    {
      title: "Statutory Compliance & Tax Built Into Every Transaction",
      desc: "Produce tax-compliant invoices, purchase and sales registers, return summaries, and automated withholding ledgers straight from daily commercial entries.",
      highlight: "Audit-Ready Tax Ledgers",
    },
    {
      title: "Multi-Warehouse Stock, Procurement & Manufacturing Control",
      desc: "Enforce 3-way PO, GRN, and supplier invoice matching alongside FIFO or weighted-average stock costing, Bill of Materials (BOM) tracking, and distributor credit limits across every plant and depot.",
      highlight: "End-to-End Traceability",
    },
  ],
  moduleVisualOverrides: {
    0: {
      badge: "Multi-Company Double-Entry GL",
      card1Image: "/assets/products/rupantar-erp/mod-01-general-ledger.jpg",
      card1Caption: "Live Trial Balance, P&L & Group Consolidation",
      card2Role: "Chief Financial Officer & Controller",
      card3Stat: "Instant Journal Auto-Post",
    },
    1: {
      badge: "AP & GRN Accrual",
      card1Image: "/assets/products/rupantar-erp/mod-02-accounts-payable.jpg",
      card1Caption: "Multi-Currency Vendor Invoices & Payment Scheduling",
      card2Role: "Accounts Payable Controller",
      card3Stat: "Zero Duplicate Bills",
    },
    2: {
      badge: "AR, Credit & Treasury",
      card1Image: "/assets/products/rupantar-erp/mod-03-accounts-receivable.jpg",
      card1Caption: "Customer Aging, PDC Registers & Bank Reconciliation",
      card2Role: "Treasury & Credit Manager",
      card3Stat: "Live Cashflow Visibility",
    },
    3: {
      badge: "Statutory Compliance",
      card1Image: "/assets/products/rupantar-erp/mod-04-statutory-compliance.jpg",
      card1Caption: "Automated TDS/VDS Withholdings & Audit Schedules",
      card2Role: "Compliance & Tax Lead",
      card3Stat: "100% Audit-Ready",
    },
    4: {
      badge: "3-Way PO · GRN · LC Match",
      card1Image: "/assets/products/rupantar-erp/mod-05-procurement-lc.jpg",
      card1Caption: "Procurement Approvals & Back-to-Back LC Landed Cost",
      card2Role: "Head of Procurement & Commercial",
      card3Stat: "Zero Spend Leakage",
    },
    5: {
      badge: "FIFO & Weighted-Avg Stock",
      card1Image: "/assets/products/rupantar-erp/mod-06-multi-warehouse.jpg",
      card1Caption: "Multi-Warehouse Bin, Batch & Reorder Sync",
      card2Role: "Supply Chain & Warehouse Manager",
      card3Stat: "Live Cross-Depot Sync",
    },
    6: {
      badge: "Sales Orders & Invoicing",
      card1Image: "/assets/products/rupantar-erp/mod-07-sales-invoicing.jpg",
      card1Caption: "Dealer Credit Limits, Price Slabs & Delivery Challans",
      card2Role: "Commercial & Sales Operations Lead",
      card3Stat: "Real-Time Credit Control",
    },
    7: {
      badge: "BOM & WIP Costing",
      card1Image: "/assets/products/rupantar-erp/mod-08-manufacturing-bom.jpg",
      card1Caption: "Multi-Level BOM, Floor Variance & Batch Costing",
      card2Role: "Factory Operations & Plant Director",
      card3Stat: "Exact Unit Costing",
    },
    8: {
      badge: "Fixed Assets & Depreciation",
      card1Image: "/assets/products/rupantar-erp/mod-09-fixed-assets.jpg",
      card1Caption: "Asset Capitalization, Custody & Scheduled Depreciation",
      card2Role: "Finance & Asset Controller",
      card3Stat: "Automated Depreciation",
    },
    9: {
      badge: "Budgeting & Cost Centers",
      card1Image: "/assets/products/rupantar-erp/mod-10-budgeting-cost-centers.jpg",
      card1Caption: "Department Budgets, Commitment Checks & Variance Alerts",
      card2Role: "FP&A & Budget Controller",
      card3Stat: "Live Spend Guardrails",
    },
    10: {
      badge: "Connected HR & Payroll",
      card1Image: "/assets/products/rupantar-erp/mod-11-hr-payroll-sync.jpg",
      card1Caption: "Auto-Posted Monthly Salary, PF & Bonus GL Vouchers",
      card2Role: "HR & Finance Leadership",
      card3Stat: "Unified ERP + HCM Core",
    },
    11: {
      badge: "Executive BI & Audit",
      card1Image: "/assets/products/rupantar-erp/mod-12-executive-bi.jpg",
      card1Caption: "Live P&L, Balance Sheet Drill-Down & Role Governance",
      card2Role: "Managing Director & Auditors",
      card3Stat: "Immutable Audit Trail",
    },
  },
  ecosystem: {
    eyebrow: "Unified ERP Architecture",
    heading: "One Core Ledger for",
    highlight: "Finance, Compliance & Supply Chain",
    subtitle:
      "Connect multi-warehouse inventory, purchasing approvals, Letter of Credit costing, tax-compliant invoicing, and double-entry accounting in a single auditable platform.",
    tab1Label: "Operations, Inventory & Production",
    tab1Items: [
      { title: "Multi-Warehouse Stock & Valuation", desc: "Track live stock quantities, bin locations, FIFO or weighted-average costing, batch expiry dates, and inter-branch warehouse transfers." },
      { title: "Procurement, RFQ & 3-Way Matching", desc: "Manage purchase requests, vendor quote comparisons, PO approvals, incoming quality checks, and 3-way supplier invoice verification." },
      { title: "Sales Orders, Credit Caps & Challans", desc: "Enforce customer credit limits, tiered distributor pricing, dispatch notes, and compliant invoicing linked directly to receivables." },
      { title: "Manufacturing BOM & WIP Costing", desc: "Control multi-level Bills of Materials, raw material issues, shop-floor usage variances, and exact finished-goods unit costing." },
      { title: "Commercial & Back-to-Back LC Tracking", desc: "Track import and export Letters of Credit, landed cost allocation across freight and customs duties, and shipment milestones for industrial plants." },
    ],
    tab2Label: "Finance, Tax Compliance & Governance",
    tab2Items: [
      { title: "Multi-Company Double-Entry GL", desc: "Post balanced journals across sister companies, branches, divisions, and cost centers with instant group consolidation." },
      { title: "Statutory Compliance & TDS/VDS Automation", desc: "Produce compliant tax invoices, purchase and sales registers, return summaries, and automated withholding entries without manual spreadsheets." },
      { title: "Accounts Payable, Receivable & Treasury", desc: "Manage vendor and customer aging schedules, post-dated check registers, payment approvals, and automated bank reconciliation." },
      { title: "Fixed Assets & Scheduled Depreciation", desc: "Record asset capitalization, plant and branch custody transfers, maintenance history, and monthly straight-line or reducing-balance depreciation." },
      { title: "Drill-Down Financial Statements & Audit Logs", desc: "Generate IFRS-aligned Trial Balance, P&L, Balance Sheet, and Cash Flow reports backed by user-stamped audit trails for external auditors." },
    ],
    image: "/assets/products/rupantar-erp/ecosystem.jpg",
  },
  whyChoose: [
    { title: "Real-Time Double-Entry GL", desc: "Every stock receipt, dispatch, invoice, and bank payment posts balanced double-entry journals right away, cutting month-end closing from weeks to hours.", tag: "Zero Reconciliation Lag", backTag: "Core Accounting", backTitle: "Automated Ledger Posting", backSub: "Removes manual spreadsheet consolidation across branches, plants, and sister companies.", statusTag: "Real-Time GL" },
    { title: "Built for Statutory Compliance & Local Realities", desc: "Configured out of the box for multi-jurisdiction tax rules, withholding calculations, and Letter of Credit landed costing.", tag: "Tax & Audit Ready", backTag: "Enterprise & Global Tax", backTitle: "Configurable Tax Rules", backSub: "Flexible tax engines adapt cleanly to VAT, GST, and withholding updates across operating regions.", statusTag: "Audit Ready" },
    { title: "Leakage-Free 3-Way PO Matching", desc: "Automatic checks across the Purchase Order, Goods Receipt Note (GRN), and supplier bill block over-invoicing and unapproved spending.", tag: "3-Way PO Matching", backTag: "Spend Control", backTitle: "Zero Duplicate Vendor Bills", backSub: "Multi-level purchase approvals and department budget caps stop cost leaks before payment.", statusTag: "Spend Control" },
    { title: "Multi-Company & Multi-Branch Scale", desc: "Operate multiple legal entities, manufacturing plants, depots, and retail stores from one central ERP with strict role-based data separation.", tag: "Consolidated Group View", backTag: "Enterprise Architecture", backTitle: "Cross-Entity Governance", backSub: "Automated inter-company postings and instant group-wide financial statements.", statusTag: "Multi-Entity" },
    { title: "Native Rupantar Suite & REST APIs", desc: "Works natively with Rupantar HCM & Payroll, Field Force (FFMS), Smart POS, ODMS, online stores, and corporate banking channels.", tag: "Open REST APIs", backTag: "Connected Stack", backTitle: "Zero Data Silos", backSub: "Live API and webhook pipelines keep sales, HR, warehouse, and finance numbers aligned.", statusTag: "API Connected" },
    { title: "Cloud SaaS or Private On-Premise", desc: "Run on Suffix IT's ISO 27001-certified managed cloud or deploy inside your own corporate data center with full database control and AES-256 encryption.", tag: "ISO 27001 Certified", backTag: "Deployment Sovereignty", backTitle: "Cloud or On-Premise Server", backSub: "Automated encrypted backups, role-based access controls, and dedicated engineering SLA support.", statusTag: "Cloud / On-Prem" },
  ],
  steps: [
    { step: "01", title: "Discovery, Chart of Accounts & Process Blueprint", desc: "Our ERP consultants map your company structure, Chart of Accounts, tax rules, warehouse workflows, and approval matrix during Weeks 1 and 2." },
    { step: "02", title: "Clean Master Data & Opening Balance Migration", desc: "We verify and import your opening trial balances, customer and supplier ledgers, multi-warehouse SKU catalog, and active Bills of Materials." },
    { step: "03", title: "Parallel UAT & Role-Based Department Training", desc: "Finance, purchasing, warehouse, and sales teams test live workflows in a parallel run supported by hands-on workshops and clear step-by-step SOP guides." },
    { step: "04", title: "Zero-Downtime Go-Live & 24/7 Local SLA Support", desc: "Transition smoothly into production with dedicated implementation engineers and ISO 20000-1 backed ongoing support and upgrades." },
  ],
  faqs: [
    { q: "What is Rupantar ERP and which industries use it?", a: "Rupantar ERP is an enterprise resource planning platform built by Suffix IT Limited for manufacturing plants, apparel and textile groups, FMCG distributors, trading conglomerates, and multi-branch service organizations. It connects double-entry finance, tax compliance, purchasing, inventory, sales, and production costing in one system." },
    { q: "Does Rupantar ERP automate tax registers and withholding compliance?", a: "Yes. Rupantar ERP includes configurable tax rules that generate compliant tax invoices, purchase and sales registers, period-end tax summaries, and automated withholding ledgers straight from daily transactions." },
    { q: "Can we migrate opening balances, customer ledgers, and stock from spreadsheets or older accounting tools?", a: "Yes. Our implementation engineers clean, map, and import your Chart of Accounts, opening trial balances, supplier and customer sub-ledgers, SKU catalogs, and warehouse stock quantities from spreadsheets or legacy accounting databases with full reconciliation sign-off." },
    { q: "How long does a typical Rupantar ERP rollout take?", a: "Core finance, purchasing, sales, and multi-warehouse inventory modules typically go live within 4 to 8 weeks depending on branch count and data readiness. Multi-plant groups adding custom manufacturing BOM, Letter of Credit costing, and HR or field-sales sync usually roll out in structured 8 to 14 week phases." },
    { q: "Can we deploy Rupantar ERP on either Cloud or On-Premise servers?", a: "Yes. You can run Rupantar ERP as a managed Cloud SaaS subscription with zero server administration, or install it On-Premise inside your corporate data center for complete infrastructure control and AES-256 data encryption." },
    { q: "Does Rupantar ERP connect with HR & Payroll, Field Force (FFMS), and Smart POS?", a: "Yes. Rupantar ERP connects natively with Rupantar HCM & Payroll for monthly salary journals, Field Force Management (FFMS) and ODMS for distributor orders, and Smart POS for live retail stock and revenue sync, alongside open REST APIs for external integrations." },
    { q: "How is Rupantar ERP licensed and supported after go-live?", a: "Licensing is scoped transparently around your selected modules, number of legal entities or branches, and cloud versus on-premise deployment, with no per-transaction fees. Every deployment includes ongoing support from Suffix IT's ISO 9001, ISO 27001, and ISO 20000-1 certified engineering team." },
  ],
  teamTags: ["ISO 9001 & 27001", "Cloud & On-Premise SLA"],
  showVideoTeaser: false,
  showPortfolio: true,
};

const hcmProfile: ProductProfile = {
  seo: {
    title: "Rupantar HCM & Payroll Software — Biometric Attendance, HR & Tax | Suffix IT",
    description:
      "Rupantar HCM & Payroll by Suffix IT Limited manages employee records, biometric attendance, shift schedules, leave approvals, payroll taxes, provident fund, and bank salary payouts.",
    keywords: [
      "HCM and payroll software",
      "enterprise HR management system",
      "Rupantar HCM",
      "payroll automation software",
      "biometric attendance HR software",
      "manufacturing shift roster payroll",
      "employee payroll tax software",
      "bank salary disbursement software",
      "provident fund and payroll software",
      "cloud and on-premise HR software",
      "Employee Self-Service ESS app",
    ],
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, iOS, Android, Cloud SaaS & On-Premise Server",
  },
  aboutText:
    "Rupantar HCM & Payroll is an integrated Human Capital Management and payroll platform built by Suffix IT Limited. Designed for corporate headquarters, multi-branch enterprises, and manufacturing plants, it brings employee directories, live biometric attendance, shift rosters, leave calendars, overtime rules, payroll tax calculations, provident fund tracking, and electronic bank salary files into one unified platform.",
  previewSummary:
    "See how Rupantar HCM pulls live biometric check-ins, calculates rotating shift overtime and payroll taxes, and prepares ready-to-upload bank payout sheets and digital payslips in minutes.",
  pillarsSubtitle:
    "Replace fragile payroll spreadsheets, attendance disputes, and payday bottlenecks with an ISO-certified HR and payroll system built for multi-site teams.",
  pillars: [
    {
      title: "Real-Time Biometric, Shift Roster & Leave Automation",
      desc: "Direct TCP/IP sync with biometric, face-recognition, and RFID attendance terminals—paired with GPS geo-fenced mobile check-ins for field staff—feeds shift logs, grace rules, leave balances, and holiday calendars straight into monthly payroll.",
      highlight: "Zero Manual Log Uploads",
    },
    {
      title: "Accurate Payroll, Overtime & Tax Compliance",
      desc: "Process monthly salaries for 10,000+ employees in seconds using configurable pay grades, labor-compliant overtime formulas, fiscal-year income tax projections, annual tax statements, and integrated Provident Fund and Gratuity rules.",
      highlight: "Audit-Ready Payroll & Tax",
    },
    {
      title: "1-Click Multi-Bank Advice, Digital Wallet Export & ERP GL Sync",
      desc: "Export encrypted salary transfer files for corporate banks and digital wallet payouts while posting balanced salary expense and liability journals directly into Rupantar ERP.",
      highlight: "80% Faster Pay Runs",
    },
  ],
  moduleVisualOverrides: {
    0: {
      badge: "Digital Employee Records",
      card1Image: "/assets/products/rupantar-hcm/mod-01-employee-directory.jpg",
      card1Caption: "Centralized Profiles, Service Books & Lifecycle History",
      card2Role: "HR Operations & People Manager",
      card3Stat: "100% Paperless Records",
    },
    1: {
      badge: "Biometric Hardware Sync",
      card1Image: "/assets/products/rupantar-hcm/mod-02-biometric-attendance.jpg",
      card1Caption: "Live TCP/IP Biometric, RFID & GPS Geo-Fenced Check-Ins",
      card2Role: "Factory Compliance & Shift Supervisor",
      card3Stat: "< 50ms Punch Ingestion",
    },
    2: {
      badge: "Shift & Overtime Engine",
      card1Image: "/assets/products/rupantar-hcm/mod-03-shift-rostering.jpg",
      card1Caption: "Rotating Shifts, Night Allowances & Compliant Overtime",
      card2Role: "Operations & Floor Planner",
      card3Stat: "100% Roster Accuracy",
    },
    3: {
      badge: "Leave & Holiday Workflows",
      card1Image: "/assets/products/rupantar-hcm/mod-04-leave-approvals.jpg",
      card1Caption: "Leave Balances, Holiday Calendars & Multi-Tier Approvals",
      card2Role: "Department Head & HR Lead",
      card3Stat: "2-Step Approval Flow",
    },
    4: {
      badge: "Sub-Second Payroll Engine",
      card1Image: "/assets/products/rupantar-hcm/mod-05-gross-to-net-payroll.jpg",
      card1Caption: "Automated Gross-to-Net Payroll, Bonuses & Dry-Run Previews",
      card2Role: "Compensation & Payroll Controller",
      card3Stat: "10,000+ Staff / Run",
    },
    5: {
      badge: "Statutory Tax & Returns",
      card1Image: "/assets/products/rupantar-hcm/mod-06-statutory-tax.jpg",
      card1Caption: "Automated Monthly TDS Withholdings & Annual Statements",
      card2Role: "Tax & Statutory Audit Officer",
      card3Stat: "100% Fiscal Compliant",
    },
    6: {
      badge: "Provident Fund & Gratuity",
      card1Image: "/assets/products/rupantar-hcm/mod-07-pf-gratuity.jpg",
      card1Caption: "Employee/Employer PF Matching, Loans & Gratuity Accruals",
      card2Role: "Trust & Benefits Administrator",
      card3Stat: "Live Corpus Sync",
    },
    7: {
      badge: "1-Click Bank & Wallet Advice",
      card1Image: "/assets/products/rupantar-hcm/mod-08-bank-advice.jpg",
      card1Caption: "Ready-to-Upload Commercial Bank, EFT & Digital Wallet Files",
      card2Role: "Finance & Treasury Manager",
      card3Stat: "60+ Bank Formats Ready",
    },
    8: {
      badge: "Web & Mobile ESS Portal",
      card1Image: "/assets/products/rupantar-hcm/mod-09-ess-web-mobile.jpg",
      card1Caption: "Daily Punches, Leave Requests, PF Balance & Digital Payslips",
      card2Role: "Employees & Line Managers",
      card3Stat: "24/7 Self-Service",
    },
    9: {
      badge: "Appraisal, KPI & ERP GL",
      card1Image: "/assets/products/rupantar-hcm/mod-10-appraisal-gl-sync.jpg",
      card1Caption: "360-Degree KPI Scorecards & Auto-Posted ERP GL Vouchers",
      card2Role: "Executive Leadership & CFO",
      card3Stat: "Auto-Posted to ERP",
    },
  },
  ecosystem: {
    eyebrow: "Two Teams, One Connected HR Core",
    heading: "Built for Both",
    highlight: "HR & Finance Teams",
    subtitle:
      "Give HR clear control over employee records, biometric shifts, leave, and holidays while delivering accurate payroll, tax statements, and bank payout files to Finance.",
    tab1Label: "HR, Attendance & People Ops",
    tab1Items: [
      { title: "Real-Time Biometric Attendance Sync", desc: "Live TCP/IP attendance capture across headquarters, regional offices, and plant gates alongside GPS mobile check-ins for field employees." },
      { title: "Rotating Shift Rosters & Overtime Rules", desc: "Set up multi-shift schedules, night-shift allowances, weekend swaps, and labor-law compliant overtime rates." },
      { title: "Leave, Holidays & Approval Routing", desc: "Automate earned, casual, sick, and parental leave accruals, regional holiday calendars, and multi-level manager approval chains." },
      { title: "Employee Self-Service (ESS) Web & Mobile", desc: "Let employees view daily attendance punches, apply for leave, check provident fund balances, and download encrypted digital payslips." },
      { title: "Complete Employee Lifecycle & Service Books", desc: "Keep organized records of onboarding, probation reviews, salary revisions, promotions, transfers, and exit settlements." },
    ],
    tab2Label: "Payroll, Tax & Financial Governance",
    tab2Items: [
      { title: "Flexible Grade & Salary Formula Engine", desc: "Configure base pay, housing, medical, transport, performance bonuses, loans, and automated attendance deductions per grade." },
      { title: "Payroll Income Tax & Annual Reports", desc: "Calculate monthly income tax withholdings with exemptions and investment rebates, and generate annual employee tax certificates." },
      { title: "Integrated Provident Fund & Gratuity", desc: "Track monthly employee and employer provident fund matching, member loan repayments, profit sharing, and gratuity vesting in one place." },
      { title: "1-Click Bank Advice & Digital Wallet Export", desc: "Export standardized electronic salary advice files for corporate banks and bulk payout sheets for mobile digital wallets without manual re-formatting." },
      { title: "Automated Rupantar ERP General Ledger Sync", desc: "Post department-level salary expenses, tax payables, provident fund liabilities, and bank disbursement vouchers straight into the General Ledger." },
    ],
    image: "/assets/products/rupantar-hcm/ecosystem.jpg",
  },
  whyChoose: [
    { title: "Corporate UX + Factory Compliance", desc: "Pairs clean Employee Self-Service portals for corporate offices with rotating shift, overtime, and audit rules for large manufacturing plants.", tag: "Office & Plant Ready", backTag: "Dual-Strength HCM", backTitle: "One Platform, Every Workforce", backSub: "Supports corporate offices, distributed field teams, and 5,000+ shift workers on one system.", statusTag: "Audit Ready" },
    { title: "Direct Biometric & Hardware Ingestion", desc: "Live TCP/IP terminal sync removes manual USB downloads and broken spreadsheet uploads across offices and plant gates.", tag: "Live Timeclock Sync", backTag: "Hardware Hub", backTitle: "Verified Attendance", backSub: "Works with standard TCP/IP biometric, RFID, facial-recognition, and mobile GPS check-ins.", statusTag: "< 50ms Sync" },
    { title: "Zero-Error Batch Payroll Engine", desc: "Calculates gross-to-net salaries, pro-rata joinings, overtime, loans, and attendance deductions for 10,000+ employees in seconds.", tag: "Zero Formula Errors", backTag: "Payroll Engine", backTitle: "Sub-Second Computation", backSub: "Includes draft previews, month-over-month variance checks, pay-run locking, and safe recalculation.", statusTag: "99.99% Accuracy" },
    { title: "Dynamic Statutory Tax & PF Integration", desc: "Keeps monthly payroll aligned with fiscal tax brackets, investment rebates, annual tax statements, Provident Fund, and gratuity policies.", tag: "Payroll Tax Automated", backTag: "Compliance Engine", backTitle: "Audit-Ready Tax & PF", backSub: "Produces individual employee tax certificates and benefit audit registers automatically.", statusTag: "100% Compliant" },
    { title: "1-Click Bank & Wallet Disbursement", desc: "Exports pre-checked electronic salary transfer files for corporate banks alongside bulk mobile wallet payout lists.", tag: "Bank & Wallet Ready", backTag: "Treasury Export", backTitle: "80% Faster Disbursement", backSub: "Reduces manual banking spreadsheet work from days to a single verified export.", statusTag: "1-Click Export" },
    { title: "ISO 27001 Security & ERP Native Sync", desc: "Salary records, personal IDs, and bank account details stay protected by AES-256 encryption, role-based access controls, and direct Rupantar ERP GL posting.", tag: "ISO 27001 Certified", backTag: "Data Governance", backTitle: "Cloud or On-Premise Control", backSub: "Deploy on managed cloud or private corporate servers with tamper-evident payroll logs.", statusTag: "AES-256 Encrypted" },
  ],
  steps: [
    { step: "01", title: "HR Policy, Grade & Compliance Blueprint", desc: "Our HR technology consultants configure your pay grades, shift schedules, leave and holiday policies, tax brackets, and approval hierarchy." },
    { step: "02", title: "Employee Migration & Biometric Sync", desc: "We clean and import employee profiles, opening leave and provident fund balances, and connect your biometric attendance terminals over TCP/IP." },
    { step: "03", title: "Parallel Payroll Reconciliation", desc: "We run a shadow pay cycle alongside your current payroll sheet to confirm exact cent-for-cent calculation accuracy across every employee." },
    { step: "04", title: "Go-Live, ESS Launch & 24/7 Local SLA", desc: "Launch Employee Self-Service web and mobile access, 1-click bank payout files, and ongoing ISO 20000-1 certified engineering support." },
  ],
  faqs: [
    { q: "What makes Rupantar HCM & Payroll different from basic HR tools?", a: "Rupantar HCM & Payroll by Suffix IT combines an easy Employee Self-Service (ESS) portal for corporate staff with multi-shift manufacturing overtime rules, live TCP/IP biometric attendance sync, automated payroll tax projections, integrated Provident Fund accounting, and direct double-entry Rupantar ERP General Ledger posting." },
    { q: "Does Rupantar HCM connect directly with existing biometric attendance terminals?", a: "Yes. Rupantar HCM connects over TCP/IP push or API with standard enterprise fingerprint, RFID card, and face-recognition attendance terminals across multiple offices and plant gates, and also supports GPS geo-fenced mobile check-ins for remote or field teams." },
    { q: "Does it support rotating plant shifts, overtime rules, and compliance audits?", a: "Yes. You can configure rotating shifts, grace windows, night-shift allowances, parental leave tracking, and labor-compliant overtime multipliers while maintaining complete attendance and wage registers for external compliance audits." },
    { q: "How does Rupantar HCM manage payroll income tax and Provident Fund?", a: "The payroll tax engine projects annual taxable earnings across the fiscal year, applies configurable tax brackets and investment rebates, deducts monthly withholdings automatically, and issues annual employee tax statements. Provident Fund matching, member loans, and gratuity accruals run in the same system." },
    { q: "Can Finance export ready-to-upload salary files for corporate banks and digital wallets?", a: "Yes. With one click, Finance teams can export pre-formatted electronic bank transfer advice files for major corporate banks as well as bulk payout sheets for mobile digital wallets." },
    { q: "How quickly can we migrate from spreadsheets and go live?", a: "Most organizations go live within 2 to 4 weeks. Our onboarding team cleans and imports your employee master records, salary structures, opening leave balances, and provident fund ledgers, then verifies a parallel payroll run before final cutover." },
    { q: "Can we deploy Rupantar HCM on Cloud SaaS or On-Premise servers?", a: "Yes. Choose ISO 27001-certified Cloud SaaS for zero server maintenance, or install On-Premise inside your corporate data center for full local control and internal network biometric connectivity." },
  ],
  teamTags: ["ISO 9001 & 27001", "Biometric & Tax Compliant"],
  showVideoTeaser: false,
  showPortfolio: true,
};

const fieldForceProfile: ProductProfile = {
  seo: {
    title: "Field Force Management Software (FFMS) — GPS Tracking & Offline SFA | Suffix IT",
    description:
      "Suffix IT Field Force Management (FFMS) helps sales, pharma, and service teams verify GPS visits, book orders offline on mobile, plan daily routes, and sync live ERP data.",
    keywords: [
      "field force management software",
      "FFMS software",
      "sales force automation SFA software",
      "GPS tracking app for sales reps",
      "FMCG secondary sales order app",
      "pharma field force DCR software",
      "offline mobile order booking app",
      "geo-fenced field attendance app",
      "Suffix IT FFMS",
      "distribution sales tracking software",
    ],
    applicationCategory: "BusinessApplication",
    operatingSystem: "Android, iOS, Web Dashboard (Cloud SaaS & On-Premise)",
  },
  aboutText:
    "Field Force Management (FFMS) by Suffix IT Limited is a mobile and web platform built for field sales reps, pharmaceutical representatives, merchandisers, and service technicians. Teams check in with anti-spoofing GPS, follow daily route plans, capture orders offline when signal drops, submit verified expense claims, and send approved orders straight to HQ.",
  previewSummary:
    "See how Suffix IT FFMS verifies geo-fenced store check-ins, books secondary sales orders offline in low-signal areas, and updates live territory dashboards for sales managers.",
  pillarsSubtitle:
    "Stop fake check-ins, slow chat-based order reporting, and missed store visits with an offline-ready mobile app built for real field conditions.",
  pillars: [
    {
      title: "Anti-Spoofing Geo-Fenced Attendance & Live GPS Routes",
      desc: "Block fake-GPS apps automatically, require check-ins within 20 to 50 meters of each outlet, and track live routes across every territory without draining phone batteries.",
      highlight: "Zero Fake Check-Ins",
    },
    {
      title: "Offline-First SQLite Order Booking, DCR & Trade Schemes",
      desc: "Sales reps and pharma teams record secondary orders, volume promotions, credit-checked invoices, and doctor call notes even in low-signal rural zones or indoor markets. Everything syncs safely once signal returns.",
      highlight: "100% Offline Ready",
    },
    {
      title: "Real-Time Performance Analytics & Direct ERP / ODMS Bridge",
      desc: "Review strike rates, productive calls, product targets, collections, and expense claims on live dashboards while pushing approved orders directly into Rupantar ERP, ODMS, or existing enterprise systems.",
      highlight: "+35% Beat Coverage",
    },
  ],
  moduleVisualOverrides: {
    0: {
      badge: "Geo-Fenced Attendance",
      card1Image: "/assets/products/field-force/mod-01-geofence-attendance.jpg",
      card1Caption: "20–50m Radius Check-Ins, Beat Plans & Task Dispatch",
      card2Role: "Area Sales & Territory Manager",
      card3Stat: "Anti-Spoof GPS Lock",
    },
    1: {
      badge: "Live GPS Route Replay",
      card1Image: "/assets/products/field-force/mod-02-route-playback.jpg",
      card1Caption: "Real-Time Rep Tracking & Historical Route Replay",
      card2Role: "National Operations Director",
      card3Stat: "< 5% Battery / Hr",
    },
    2: {
      badge: "Smart Beat Planning",
      card1Image: "/assets/products/field-force/mod-03-beat-planning.jpg",
      card1Caption: "Weekly Outlet Routing & Planned vs. Actual Coverage",
      card2Role: "Territory & Beat Planner",
      card3Stat: "+35% Beat Coverage",
    },
    3: {
      badge: "Offline SQLite Engine",
      card1Image: "/assets/products/field-force/mod-04-offline-order-dcr.jpg",
      card1Caption: "Zero-Signal SR Order Booking & Pharma MPO DCR",
      card2Role: "Field Sales Rep & MPO Team",
      card3Stat: "100% Offline Sync",
    },
    4: {
      badge: "Schemes & Credit Caps",
      card1Image: "/assets/products/field-force/mod-05-schemes-credit.jpg",
      card1Caption: "Trade Offers, Live Dealer Credit & Collections",
      card2Role: "Distribution & Credit Controller",
      card3Stat: "Zero Bad-Debt Orders",
    },
    5: {
      badge: "Merchandising Audits",
      card1Image: "/assets/products/field-force/mod-06-merchandising-audit.jpg",
      card1Caption: "Live Camera Shelf Proof & Competitor Audits",
      card2Role: "Trade Marketing & Audit Lead",
      card3Stat: "Tamper-Proof Photos",
    },
    6: {
      badge: "TA/DA Expense Claims",
      card1Image: "/assets/products/field-force/mod-07-tada-expense.jpg",
      card1Caption: "GPS Mileage Verification & Receipt Approvals",
      card2Role: "Finance & Field Ops Controller",
      card3Stat: "Zero Fake Mileage",
    },
    7: {
      badge: "Field Team Chat & Tasks",
      card1Image: "/assets/products/field-force/mod-08-team-chat.jpg",
      card1Caption: "In-App Broadcasts, Task Dispatch & Supervisor Alerts",
      card2Role: "Regional Sales Supervisor",
      card3Stat: "Instant Field Broadcast",
    },
    8: {
      badge: "KPI Leaderboards",
      card1Image: "/assets/products/field-force/mod-09-kpi-leaderboard.jpg",
      card1Caption: "Strike-Rate Leaderboards & Target vs. Achievement",
      card2Role: "Head of Sales & Commercial",
      card3Stat: "Live Rep Benchmarks",
    },
    9: {
      badge: "Direct ERP / ODMS Sync",
      card1Image: "/assets/products/field-force/mod-10-erp-api-sync.jpg",
      card1Caption: "Real-Time Order Push to Rupantar ERP & ODMS",
      card2Role: "Supply Chain & IT Architect",
      card3Stat: "Real-Time ERP Push",
    },
  },
  ecosystem: {
    eyebrow: "Connected Field Operations & SFA",
    heading: "Synchronizing",
    highlight: "Field Teams & Sales Leaders",
    subtitle:
      "Give field reps, pharma teams, and service staff an offline-ready mobile app while managers monitor live GPS routes, visit compliance, and daily sales trends.",
    tab1Label: "Field Representatives & Pharma Teams",
    tab1Items: [
      { title: "Anti-Spoofing Geo-Fenced Check-Ins", desc: "Confirm store or client visits with strict GPS radius checks, fake-location blocking, and live camera photos." },
      { title: "Offline SQLite Order Booking & DCR", desc: "Record retail orders, doctor or pharmacy call reports, and sample logs in zero-signal zones with automatic background sync." },
      { title: "Live Stock, Trade Schemes & Credit Caps", desc: "See current depot stock, automatic slab promotions, and customer credit limits right before confirming an order." },
      { title: "Field Collections & TA/DA Expense Claims", desc: "Log cash or check invoice collections and send GPS-verified mileage, travel expenses, and receipt photos for quick approval." },
      { title: "Daily Tasks, Targets & Leaderboards", desc: "Follow daily route lists, assigned field visits, and live product target progress from the mobile screen." },
    ],
    tab2Label: "Sales, Pharma & Ops Directors",
    tab2Items: [
      { title: "Live Territory GPS Map & Route Replay", desc: "Track active field teams across cities and remote regions, review route histories, and catch missed visits early." },
      { title: "Beat Coverage & Strike-Rate KPIs", desc: "Compare planned versus actual visits, productive call ratios, average order value, and unvisited outlets by territory." },
      { title: "Instant Order-to-ERP & ODMS Dispatch", desc: "Send verified field orders straight into Rupantar ERP, ODMS load sheets, or existing enterprise systems with no manual re-typing." },
      { title: "Merchandising & Competitor Audits", desc: "Review live shelf-display photos, stock-out alerts, and local market observations captured during daily store visits." },
      { title: "Automated Performance & Incentive Reports", desc: "Create clear monthly reports covering attendance, distance traveled, collections, and targets for payroll and incentives." },
    ],
    image: "/assets/products/field-force/ecosystem.jpg",
  },
  whyChoose: [
    { title: "Offline-First SQLite Mobile Engine", desc: "Built for low-signal regions and busy wholesale markets. Orders, visit logs, and photos queue safely when mobile data drops.", tag: "Zero Signal Loss", backTag: "Offline Sync", backTitle: "Resilient Local Queue", backSub: "Stores encrypted transactions locally and syncs sequentially without duplicate orders.", statusTag: "100% Offline Ready" },
    { title: "Anti-Spoofing Geo-Fenced Proof", desc: "Stop proxy check-ins and fake locations using mock-GPS detection, outlet radius limits, and live camera-only photo proof.", tag: "Anti-Spoof GPS", backTag: "Field Integrity", backTitle: "Verified Outlet Visits", backSub: "Logs exact coordinates, outlet distance, timestamp, and device battery health.", statusTag: "99.2% Accuracy" },
    { title: "Built for FMCG, Pharma & Service", desc: "Fits retail secondary sales and promotions, pharmaceutical doctor visits and samples, and technical field service jobs.", tag: "Multi-Industry SFA", backTag: "Domain Fit", backTitle: "One Core, Any Field Team", backSub: "Adjust forms, checklists, and approval steps without custom rebuilds.", statusTag: "FMCG & Pharma Ready" },
    { title: "Zero-Re-Entry ERP & ODMS Bridge", desc: "Replace messy chat-based orders with direct order-to-warehouse dispatch, delivery notes, and credit checks.", tag: "ERP & ODMS Sync", backTag: "Supply Chain", backTitle: "Instant Order Dispatch", backSub: "Works natively with Rupantar ERP and ODMS, plus REST APIs for existing ERPs.", statusTag: "Real-Time Sync" },
    { title: "Smart Beat & Territory Coverage", desc: "Plan weekly routes, spot missed outlets early, and raise productive call rates across large field teams.", tag: "Beat Optimization", backTag: "Territory Control", backTitle: "+35% Higher Coverage", backSub: "Clear planned-versus-actual views highlight underserved areas and coaching needs.", statusTag: "+35% Coverage" },
    { title: "All-Day Low-Battery Telemetry", desc: "Motion-aware GPS updates keep location tracking accurate while protecting smartphone battery life across full 10-hour shifts.", tag: "Low Battery Drain", backTag: "Mobile Engineering", backTitle: "All-Day Shift Ready", backSub: "Runs smoothly even on budget Android phones used across large field teams.", statusTag: "< 5% Battery/Hr" },
  ],
  steps: [
    { step: "01", title: "Territory, Beat & Outlet Geo-Mapping", desc: "Import your distributors, retail outlets or doctor lists, territory structure, and weekly route plans with GPS coordinates." },
    { step: "02", title: "Catalog, Trade Schemes & ERP Bridge", desc: "Set up product pricing, volume promotions, customer credit limits, travel expense rules, and Rupantar ERP or API sync." },
    { step: "03", title: "Field Team Mobile Onboarding", desc: "Roll out the lightweight Android and iOS app to sales, pharma, or service teams with clear multilingual quick-start guides." },
    { step: "04", title: "Go-Live, Live Map & 24/7 SLA", desc: "Monitor live field attendance, offline-synced orders, collections, and KPI leaderboards backed by ISO 20000-1 support." },
  ],
  faqs: [
    { q: "What is Suffix IT Field Force Management (FFMS) and who uses it?", a: "Suffix IT Field Force Management (FFMS) is a mobile and web sales automation platform used by FMCG brands, pharmaceutical teams, distributors, and field service organizations. It tracks GPS-verified visits, offline orders, collections, and daily productivity." },
    { q: "Does the FFMS mobile app work offline in low-network areas?", a: "Yes. Local SQLite storage lets reps book orders, log store visits, fill surveys, and take shelf photos with zero mobile signal. All records queue safely on the device and sync automatically without duplicates once connectivity returns." },
    { q: "How does Suffix IT FFMS prevent fake GPS or remote check-ins?", a: "The app blocks mock-location apps, enforces a 20 to 50 meter check-in radius around each outlet, and requires live in-app camera photos rather than gallery uploads." },
    { q: "Can it handle both FMCG secondary sales and pharmaceutical field reporting?", a: "Yes. Sales teams get route plans, product orders, trade promotions, credit caps, and load sheet sync. Pharmaceutical teams get doctor and pharmacy call reporting, sample tracking, and tour deviation alerts." },
    { q: "Does FFMS integrate with Rupantar ERP, ODMS, or other enterprise ERPs?", a: "Yes. It connects directly with Rupantar ERP, Rupantor Inventory, ODMS, and Rupantar HCM & Payroll. Open REST APIs and webhooks also sync orders, stock, and credit limits with existing third-party ERPs." },
    { q: "Will continuous GPS tracking drain field reps' phone batteries?", a: "No. Adaptive polling slows down when a rep stops at a store, keeping battery use under 5% per hour even on budget Android phones." },
    { q: "How fast can we deploy FFMS across our field team and track expenses?", a: "Most organizations map territories, import outlets and products, and go live within 2 to 4 weeks. Reps can also submit GPS-verified mileage and travel expense claims with receipt photos right inside the app." },
  ],
  teamTags: ["Offline SQLite + GPS", "ISO 9001 & 27001"],
  showVideoTeaser: false,
  showPortfolio: false,
};

const ecommerceProfile: ProductProfile = {
  seo: {
    title: "Enterprise E-Commerce Platform — Fast Storefront, Payments & ERP Sync | Suffix IT",
    description:
      "Suffix E-Commerce Suite by Suffix IT Limited pairs a sub-0.8s Next.js storefront with online payment gateways, COD fraud checks, courier APIs, and live POS and ERP stock sync.",
    keywords: [
      "enterprise ecommerce platform",
      "custom ecommerce website development",
      "omnichannel ecommerce POS ERP integration",
      "online payment gateway ecommerce",
      "courier API integrated ecommerce",
      "COD fraud check ecommerce software",
      "Next.js headless ecommerce solution",
      "multi-vendor and B2B ecommerce platform",
      "Suffix E-Commerce Suffix IT",
    ],
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Mobile PWA (iOS & Android), Cloud SaaS & On-Premise",
  },
  aboutText:
    "Suffix E-Commerce Suite by Suffix IT Limited is an omnichannel online store platform built for D2C brands, multi-branch retail chains, wholesalers, and marketplaces. Running on a sub-second Next.js storefront, it connects online payment gateways, cash-on-delivery fraud screening, one-click courier booking, and live stock sync with Smart POS and Rupantar ERP.",
  previewSummary:
    "See how Suffix E-Commerce loads mobile catalogs in under 0.8s, screens risky cash-on-delivery orders, accepts cards and digital wallets, books couriers in one click, and updates Smart POS and ERP stock live.",
  pillarsSubtitle:
    "Replace slow plugin-heavy websites, costly fake returns, and manual courier spreadsheets with a fast online store you own completely.",
  pillars: [
    {
      title: "Sub-0.8s Next.js Storefront & Mobile 1-Page Checkout",
      desc: "Server-rendered, edge-cached pages deliver strong Core Web Vitals, clean SEO URLs, product schema markup, multilingual menus, and quick mobile checkout that converts paid traffic better.",
      highlight: "< 0.8s Speed Index",
    },
    {
      title: "Local & Global Payments + COD Fraud Protection",
      desc: "Accept regional and international cards, digital wallets, bank transfers, and cash on delivery. Built-in OTP verification and courier delivery-history checks flag risky orders before dispatch.",
      highlight: "Lower COD Returns",
    },
    {
      title: "Real-Time POS / ERP Stock Lock & 1-Click Courier Sync",
      desc: "Lock inventory immediately across Smart POS counters and Rupantor Inventory warehouses so items never oversell, while automating courier bookings, labels, and cash-on-delivery reconciliation.",
      highlight: "Zero Overselling",
    },
  ],
  moduleVisualOverrides: {
    0: {
      badge: "< 0.8s Next.js SEO",
      card1Image: "/assets/products/ecommerce/mod-01-nextjs-storefront.jpg",
      card1Caption: "Mobile-First Catalog, Variants & 95+ Core Web Vitals",
      card2Role: "E-Commerce Growth & SEO Lead",
      card3Stat: "95+ Speed Score",
    },
    1: {
      badge: "Rich Catalog & Search",
      card1Image: "/assets/products/ecommerce/mod-02-catalog-search.jpg",
      card1Caption: "Size/Color Variants, Bundles & Faceted Search Filters",
      card2Role: "Merchandising & Catalog Lead",
      card3Stat: "Instant Faceted Search",
    },
    2: {
      badge: "1-Page Mobile Checkout",
      card1Image: "/assets/products/ecommerce/mod-03-mobile-checkout.jpg",
      card1Caption: "Phone-First Guest Checkout & Live Shipping Calculator",
      card2Role: "Conversion Optimization Lead",
      card3Stat: "+38% Checkout Lift",
    },
    3: {
      badge: "Cards, Wallets & COD Guard",
      card1Image: "/assets/products/ecommerce/mod-04-payments-cod-guard.jpg",
      card1Caption: "Online Gateways, Digital Wallets & Fake-Order Risk Check",
      card2Role: "Checkout & Risk Manager",
      card3Stat: "-45% Fake COD Loss",
    },
    4: {
      badge: "Web + Social OMS",
      card1Image: "/assets/products/ecommerce/mod-05-unified-oms.jpg",
      card1Caption: "Unified Web, Social Chat & Phone Order Queue",
      card2Role: "Order Fulfillment Supervisor",
      card3Stat: "1 Unified OMS Queue",
    },
    5: {
      badge: "Live POS & ERP Lock",
      card1Image: "/assets/products/ecommerce/storefront-warehouse-sync-equipment-c6c8e541.jpg",
      card1Caption: "Real-Time Warehouse, Showroom POS & GL Sync",
      card2Role: "Omnichannel Inventory Lead",
      card3Stat: "Zero Overselling",
    },
    6: {
      badge: "1-Click Multi-Courier",
      card1Image: "/assets/products/ecommerce/thermal-printer-printing-shippin-7a4473b9.jpg",
      card1Caption: "1-Click Airway Bills, Live Webhooks & COD Reconciliation",
      card2Role: "Logistics & Dispatch Coordinator",
      card3Stat: "1-Click Courier Push",
    },
    7: {
      badge: "Flash Sales & B2B Tiers",
      card1Image: "/assets/products/ecommerce/mod-08-flash-loyalty-b2b.jpg",
      card1Caption: "Flash Sales, Loyalty Points, Vouchers & Wholesale Tiers",
      card2Role: "Brand Founder & Digital Marketer",
      card3Stat: "Higher Repeat Orders",
    },
    8: {
      badge: "Analytics & ERP GL",
      card1Image: "/assets/products/ecommerce/mod-09-capi-erp-gl.jpg",
      card1Caption: "Server-Side Ad Attribution & Automated ERP GL Sync",
      card2Role: "Growth & Finance Controller",
      card3Stat: "Accurate Attribution",
    },
  },
  ecosystem: {
    eyebrow: "Omnichannel E-Commerce & Fulfillment OS",
    heading: "Built for Both",
    highlight: "Shoppers & Operations Teams",
    subtitle:
      "Give mobile shoppers a fast, clear buying experience while fulfillment, logistics, and finance teams share live stock counts and automated courier reconciliation.",
    tab1Label: "Storefront, Marketing & Conversion",
    tab1Items: [
      { title: "SEO-First Next.js Storefront (< 0.8s Load)", desc: "Edge-cached pages, clean category URLs, structured product schema, and multilingual support built to rank well on search and AI engines." },
      { title: "Mobile 1-Page Checkout & Guest Ordering", desc: "Simple phone-first checkout with saved addresses, instant zone-based shipping quotes, and guest ordering without forced account creation." },
      { title: "Dynamic Variants, Bundles & Flash Campaigns", desc: "Run size and color options, combo packs, seasonal flash sales, countdown timers, coupon codes, and gift vouchers from one panel." },
      { title: "Server-Side Conversion & Analytics Tracking", desc: "Measure ad clicks, cart additions, and completed orders accurately despite browser privacy blockers." },
      { title: "Customer Loyalty, Wishlists & Live Order Tracking", desc: "Bring buyers back with reward points, member tiers, quick reordering, and automated parcel status alerts." },
    ],
    tab2Label: "Orders, Couriers, Inventory & ERP",
    tab2Items: [
      { title: "Real-Time Smart POS & Warehouse Stock Lock", desc: "Reserve stock across your website, physical stores, and central warehouses the moment an order is placed." },
      { title: "Multi-Gateway Payments & COD Fraud Guard", desc: "Offer regional and international payment options alongside phone OTP checks and courier success-history screening for cash on delivery." },
      { title: "1-Click Multi-Courier API & Live Tracking", desc: "Book single or bulk shipments, print thermal barcode labels, pull live delivery updates via webhooks, and reconcile courier cash deposits." },
      { title: "Unified Web + Social Commerce OMS", desc: "Handle social-media chat and phone orders inside the same fulfillment queue as website checkouts with full audit history." },
      { title: "Automated Returns (RMA) & Rupantar ERP Accounting", desc: "Manage exchanges, refunds, and restocking cleanly while posting daily revenue, shipping fees, and tax journals to Rupantar ERP." },
    ],
    image: "/assets/products/ecommerce/macbook-on-studio-table-fa39c110.jpg",
  },
  whyChoose: [
    { title: "Sub-0.8s Next.js Speed & SEO", desc: "Loads far faster than heavy plugin-based stores, lifting mobile conversion rates with clean Core Web Vitals and structured product schema.", tag: "95+ Core Web Vitals", backTag: "Storefront Speed", backTitle: "Built to Convert Ads", backSub: "Server-side rendering and edge caching keep bounce rates low even on slower mobile networks.", statusTag: "< 0.8s Load Time" },
    { title: "Built-In COD Fraud & Return Control", desc: "Protect shipping margins with phone OTP confirmation and courier delivery-history risk scoring before sending out parcels.", tag: "COD Fraud Guard", backTag: "Margin Protection", backTitle: "Stop Fake Orders", backSub: "Flags high-return numbers before your warehouse prints a label or pays return freight.", statusTag: "-45% Fake Returns" },
    { title: "Zero Overselling Across Store & Web", desc: "Live stock sync with Smart POS and Rupantor Inventory keeps physical showrooms and online catalogs perfectly matched.", tag: "Omnichannel Sync", backTag: "Unified Stock", backTitle: "Store + Web + ERP", backSub: "Stops cancelled orders caused by selling the last item online and in-store at the same time.", statusTag: "Real-Time Stock" },
    { title: "Flexible Payment & Courier APIs", desc: "Connect regional and global payment gateways, digital wallets, and third-party courier APIs cleanly without extra plugin fees.", tag: "Local + Global Rails", backTag: "Zero Middleware", backTitle: "1-Click Dispatch", backSub: "Automates shipping labels, live tracking webhooks, and courier cash settlement reports.", statusTag: "Multi-Courier Ready" },
    { title: "Peak-Campaign Elastic Scaling", desc: "Auto-scaling cloud hosting and queue-backed checkout keep your store fast during major sales and holiday traffic spikes.", tag: "Flash-Sale Ready", backTag: "High Availability", backTitle: "Zero Campaign Crashes", backSub: "Holds sub-second response times during heavy ad bursts and seasonal discount surges.", statusTag: "99.99% Uptime" },
    { title: "100% Ownership & Zero Revenue Tax", desc: "Own your storefront code, database, and customer list outright, with support for B2C retail, B2B wholesale, and multi-vendor marketplaces.", tag: "Full Ownership", backTag: "Enterprise Scale", backTitle: "No Per-Sale Fees", backSub: "Backed by ISO 27001 security, TLS 1.3 encryption, gateway tokenization, and SLA support.", statusTag: "ISO 27001 Secured" },
  ],
  steps: [
    { step: "01", title: "Brand UX, Catalog & SEO Migration", desc: "Design a fast Next.js storefront, import product variants from spreadsheets or legacy stores, and map full 301 SEO redirects." },
    { step: "02", title: "Payments, Couriers & POS/ERP Bridge", desc: "Connect payment gateways, digital wallets, courier APIs, COD fraud rules, and live Rupantar ERP and Smart POS stock sync." },
    { step: "03", title: "Checkout, Load & Tracking QA", desc: "Test mobile one-page checkout, thermal shipping labels, order alerts, server-side analytics events, and peak-traffic load." },
    { step: "04", title: "Go-Live & Omnichannel Growth SLA", desc: "Launch with live revenue, courier cash reconciliation, and margin dashboards backed by Suffix IT's engineering team." },
  ],
  faqs: [
    { q: "Why choose Suffix E-Commerce over hosted template platforms or plugin-heavy builders?", a: "Template platforms often add recurring foreign-currency transaction penalties and rigid checkout limits, while plugin-heavy stores slow down during traffic spikes. Suffix E-Commerce delivers a sub-0.8s custom Next.js storefront with integrated payment gateways, courier APIs, COD fraud checks, and live Smart POS and Rupantar ERP sync—plus 100% code and data ownership." },
    { q: "Which payment methods can customers use at checkout?", a: "The platform supports debit and credit cards, mobile digital wallets, online payment gateways, bank transfers, and cash on delivery across multiple currencies." },
    { q: "Can we connect third-party courier services and print shipping labels automatically?", a: "Yes. Fulfillment teams can dispatch single or bulk orders via courier APIs in one click, print barcode airway bills, receive live delivery updates, and reconcile collected cash." },
    { q: "How does Suffix E-Commerce reduce fake Cash on Delivery orders and return losses?", a: "Incoming phone numbers are checked against historical courier delivery success rates. The system flags repeat cancellers, supports SMS OTP confirmation, and allows partial advance delivery deposits on high-risk orders." },
    { q: "Can online stock sync in real time with physical stores and our ERP?", a: "Yes. Every online order reserves stock immediately across Smart POS counters, Rupantor Inventory warehouses, and Rupantar ERP ledgers—or external ERPs via REST APIs—preventing overselling." },
    { q: "Can we handle social-media and phone orders in the same dashboard?", a: "Yes. The unified Order Management System lets sales and support teams log chat and phone orders alongside website checkouts using the same live stock pool and courier queue." },
    { q: "Can you migrate an existing online store without losing Google search rankings?", a: "Yes. We transfer products, variants, customer accounts, and order history while keeping clean URLs, 301 redirect maps, and product schema markup. Typical rollouts complete in 2 to 5 weeks." },
  ],
  teamTags: ["Next.js + ERP Commerce", "ISO 9001 & 27001"],
  showVideoTeaser: false,
  showPortfolio: false,
};

const callCenterProfile: ProductProfile = {
  seo: {
    title: "EzyComm Call Center & Voice Software — Cloud & On-Premise IVR, ACD & Dialer | Suffix IT",
    description:
      "EzyComm Call Center & Voice by Suffix IT Limited supports SIP trunks, multilingual IVR, smart call routing, outbound dialers, voice blast, browser softphones, CRM screen-pops, and encrypted recording.",
    keywords: [
      "enterprise call center software",
      "cloud contact center solution",
      "EzyComm call center Suffix IT",
      "SIP trunk call center software",
      "multilingual IVR and ACD routing software",
      "outbound predictive dialer and voice blast",
      "WebRTC browser softphone call center",
      "BPO contact center platform",
      "CRM screen pop and call recording software",
      "on-premise contact center software",
    ],
    applicationCategory: "CommunicationApplication",
    operatingSystem: "Web Browser (WebRTC), Cloud SaaS & On-Premise Linux Server",
  },
  aboutText:
    "EzyComm Call Center & Voice Solutions by Suffix IT Limited is an inbound and outbound contact center platform built for banks, online retailers, hospitals, telecom desks, and BPO floors. It connects regional and international SIP trunks, multilingual IVR menus, skills-based call routing, predictive outbound dialers, high-volume voice blasts, browser softphones, instant CRM screen-pops, live supervisor wallboards, and encrypted AES-256 call recording.",
  previewSummary:
    "See how EzyComm routes inbound callers through multilingual IVR, pops live customer orders inside the agent's browser softphone, runs outbound dialers and voice blasts, and monitors floor SLAs live.",
  pillarsSubtitle:
    "Replace aging dialers, missed customer calls, and costly foreign per-seat licenses with a clean contact center platform built for inbound care and outbound growth.",
  pillars: [
    {
      title: "Multilingual IVR, Smart ACD & SIP Trunking",
      desc: "Connect directly with licensed local and global SIP trunk carriers for clear low-latency HD voice, multi-level IVR menus, VIP queues, and sub-2-second skills routing.",
      highlight: "< 2s Smart Routing",
    },
    {
      title: "Predictive Dialer, Voice Blast & WebRTC Agent Workspace",
      desc: "Power sales, order confirmation, and automated voice blast campaigns (10k+ calls/hr) from one browser softphone that trains new agents in hours instead of weeks.",
      highlight: "10k+ Calls / Hr",
    },
    {
      title: "200ms CRM Screen-Pop, Live Wallboards & 100% QA Logging",
      desc: "Link EzyComm to Rupantar ERP, Suffix E-Commerce, or any CRM via REST webhooks while tracking live SLAs, Listen/Whisper/Barge coaching, and encrypted AES-256 call archives.",
      highlight: "AES-256 Archived",
    },
  ],
  moduleVisualOverrides: {
    0: {
      badge: "Multilingual IVR & ACD",
      card1Image: "/assets/products/call-center-software/mod-01-ivr-acd.jpg",
      card1Caption: "Multi-Level IVR Trees, Skill Queues & VIP Priority",
      card2Role: "Customer Care & Queue Lead",
      card3Stat: "< 2s Call Routing",
    },
    1: {
      badge: "SIP & WebRTC Softphone",
      card1Image: "/assets/products/call-center-software/desk-phone-showing-active-call-4f598fb7.jpg",
      card1Caption: "SIP Trunks & Zero-Install Browser WebRTC Softphone",
      card2Role: "Support & Remote Agent",
      card3Stat: "HD Browser Voice",
    },
    2: {
      badge: "Predictive Outbound",
      card1Image: "/assets/products/call-center-software/mod-03-outbound-dialer.jpg",
      card1Caption: "Predictive, Progressive & Preview Outbound Dialers",
      card2Role: "Telesales & Campaign Manager",
      card3Stat: "3x Agent Talk Time",
    },
    3: {
      badge: "Automated Voice Blast",
      card1Image: "/assets/products/call-center-software/mod-04-voice-blast.jpg",
      card1Caption: "10k+ Calls/Hr Payment Reminders & Order Confirmations",
      card2Role: "Collections & Broadcast Lead",
      card3Stat: "10k+ Calls / Hour",
    },
    4: {
      badge: "200ms CRM Screen-Pop",
      card1Image: "/assets/products/call-center-software/monitor-displaying-agent-workspace-16f81463.jpg",
      card1Caption: "Live Order, Address & ERP Account Pop-Up on Ring",
      card2Role: "E-Commerce & Banking Agent",
      card3Stat: "-35% Handle Time",
    },
    5: {
      badge: "Agent Scripts & Wrap-Up",
      card1Image: "/assets/products/call-center-software/mod-06-agent-scripts.jpg",
      card1Caption: "Guided Dynamic Call Scripts & 1-Click Dispositions",
      card2Role: "Contact Center QA Lead",
      card3Stat: "Standardized Calls",
    },
    6: {
      badge: "Live Floor Wallboard",
      card1Image: "/assets/products/call-center-software/mod-07-tv-wallboard.jpg",
      card1Caption: "Real-Time Queue Depth, Abandoned Calls & SLA Alerts",
      card2Role: "BPO Floor Supervisor",
      card3Stat: "Live SLA Visibility",
    },
    7: {
      badge: "Listen, Whisper & Barge",
      card1Image: "/assets/products/call-center-software/hardware-setup-on-supervisor-con-75d462af.jpg",
      card1Caption: "Silent Monitoring, Whisper Coaching & Escalation Barge-In",
      card2Role: "Operations Floor Manager",
      card3Stat: "Instant Coaching",
    },
    8: {
      badge: "100% Call Recording",
      card1Image: "/assets/products/call-center-software/mod-09-recording-qa.jpg",
      card1Caption: "AES-256 Searchable Audio, QA Scorecards & SMS Follow-Up",
      card2Role: "QA Auditor & Compliance Head",
      card3Stat: "100% Audit Logged",
    },
  },
  ecosystem: {
    eyebrow: "EzyComm Enterprise Contact Center & Voice",
    heading: "Built for Both",
    highlight: "Agents & Floor Supervisors",
    subtitle:
      "Handle inbound support and outbound calling from one browser-based workspace with CRM screen-pops, live SLA wallboards, and encrypted call recording.",
    tab1Label: "Agents, CRM & Support Desk",
    tab1Items: [
      { title: "Zero-Install WebRTC Browser Softphone", desc: "Agents take inbound and outbound HD voice calls in the office or remotely using just a browser and headset—or standard IP desk phones." },
      { title: "200ms CRM, ERP & E-Commerce Screen-Pop", desc: "Open customer histories, order details, account balances, or past tickets the moment a call rings to lower Average Handle Time." },
      { title: "Guided Call Scripts & 1-Click Dispositions", desc: "Keep responses consistent across rotating support teams using on-screen scripts, callback reminders, and quick ticket wrap-up." },
      { title: "Warm/Cold Transfers & 3-Way Conferencing", desc: "Pass complex calls smoothly to Tier-2 specialists or supervisors without making customers repeat themselves." },
      { title: "Automated Post-Call SMS & CSAT Surveys", desc: "Send confirmation texts, payment links, or satisfaction polls automatically right after each call ends." },
    ],
    tab2Label: "Supervisors, Dialers & QA Analytics",
    tab2Items: [
      { title: "Skills-Based ACD & Multilingual IVR Studio", desc: "Build multi-level IVR menus, holiday greetings, callback queues, and language or department routing rules visually." },
      { title: "Predictive, Progressive & Preview Outbound Dialers", desc: "Cut manual dialing delays for sales, collections, and order verification teams—plus run 10k+/hr automated voice blasts." },
      { title: "Real-Time TV Wallboard & SLA Breach Alerts", desc: "Monitor waiting callers, abandon rates, agent statuses, handle times, and SLA targets live across every queue." },
      { title: "Live Listen, Whisper Coaching & Barge-In", desc: "Listen silently to active calls, coach agents privately via whisper, or join urgent escalations immediately." },
      { title: "100% AES-256 Call Recording & QA Scorecards", desc: "Search encrypted call audio by caller ID, agent, campaign, date, or outcome for quality reviews and compliance audits." },
    ],
    image: "/assets/products/call-center-software/supervisor-observation-desk-over-d6790c9c.jpg",
  },
  whyChoose: [
    { title: "Carrier SIP Trunking & HD Voice", desc: "Connects cleanly with regional and international SIP trunk providers over low-latency private cloud or WAN links.", tag: "SIP Ready", backTag: "Enterprise Telephony", backTitle: "Crystal-Clear HD Voice", backSub: "Run on low-latency managed cloud or your own on-premise server to prevent jitter and drops.", statusTag: "Low Latency" },
    { title: "Modern UI vs. Legacy Dialers", desc: "Pairs high call concurrency with a clean browser workspace so new support and BPO agents get productive in hours, not weeks.", tag: "Fast Onboarding", backTag: "Agent UX", backTitle: "Zero Telephony Headaches", backSub: "Fully managed voice engineering backed by Suffix IT's dedicated support team.", statusTag: "Browser WebRTC" },
    { title: "Inbound ACD + Outbound Voice Blast", desc: "Run 24/7 inbound care, predictive sales dialers, order confirmation calls, and 10k+/hr voice blasts from one platform.", tag: "All-in-One Voice", backTag: "Dual Engine", backTitle: "Inbound + Outbound", backSub: "Automatic agent blending shifts staff smoothly between inbound queues and outbound lists.", statusTag: "10k+ Calls/Hr" },
    { title: "Instant CRM, ERP & Ticketing Sync", desc: "200ms REST webhooks link EzyComm with Rupantar ERP, Suffix E-Commerce, and existing third-party CRM or banking tools.", tag: "Open Webhooks", backTag: "Screen-Pop", backTitle: "Lower Handle Time", backSub: "Saves call logs, outcomes, and recording playback links back into your CRM automatically.", statusTag: "-35% AHT" },
    { title: "Live Wallboards & Whisper Coaching", desc: "Spot SLA dips before callers hang up using live floor dashboards, Listen/Whisper/Barge controls, and break tracking.", tag: "Live SLA Control", backTag: "Floor Supervision", backTitle: "Real-Time QA", backSub: "Export hourly agent productivity, wrap-up times, and first-call resolution reports in one click.", statusTag: "Live Wallboard" },
    { title: "ISO 27001 Security & Predictable Cost", desc: "Host on private cloud or on-premise with AES-256 encrypted recordings, full data ownership, and predictable licensing without punitive per-seat fees.", tag: "ISO 27001 Certified", backTag: "Enterprise Trust", backTitle: "100% Data Ownership", backSub: "ISO 9001, ISO 27001, and ISO 20000-1 certified engineering and voice operations.", statusTag: "99.99% Uptime" },
  ],
  steps: [
    { step: "01", title: "SIP Trunk & Multilingual IVR Design", desc: "Connect your SIP trunks, upload clear multilingual IVR prompts, and map department and VIP call-routing trees." },
    { step: "02", title: "Agent Queues, Scripts & CRM Webhooks", desc: "Set up skill groups, guided call scripts, wrap-up codes, and 200ms screen-pop links with your ERP, CRM, or online store." },
    { step: "03", title: "Dialer, Voice Blast & QA Calibration", desc: "Test HD audio clarity, predictive dialer pacing, AES-256 recording storage, and supervisor coaching permissions." },
    { step: "04", title: "Floor Go-Live & 24/7 Telephony SLA", desc: "Turn on live SLA wallboards, train agents quickly, and add seats smoothly backed by 24/7 telephony support." },
  ],
  faqs: [
    { q: "What is EzyComm Call Center & Voice by Suffix IT and who uses it?", a: "EzyComm is an inbound and outbound contact center platform built by Suffix IT Limited. Banks, FinTechs, e-commerce order-verification desks, hospitals, telecom teams, and BPO floors use it for IVR/ACD queues, outbound dialing, voice blasts, and call QA." },
    { q: "Does EzyComm connect with regional and international SIP trunks?", a: "Yes. EzyComm integrates natively with licensed regional IPTSP SIP trunks and international VoIP carriers over low-latency private WAN or cloud links." },
    { q: "Can EzyComm run on-premise inside our data center as well as on the cloud?", a: "Yes. Deploy EzyComm on our managed cloud for fast setup, or host it 100% on-premise inside your data center with complete control over AES-256 encrypted call recordings." },
    { q: "Does it support both inbound multilingual IVR and outbound dialers or voice blasts?", a: "Yes. EzyComm pairs multi-level multilingual IVR and skills-based inbound routing with preview, progressive, and predictive outbound dialers plus 10k+/hr automated voice blasts." },
    { q: "Do agents need physical IP phones, or can they work straight from a browser?", a: "Both options work out of the box. Agents can take HD calls inside any modern browser using EzyComm's built-in WebRTC softphone and headset, or use standard hardware SIP desk phones." },
    { q: "Can EzyComm show CRM screen-pops and connect with Rupantar ERP or an online store?", a: "Yes. Using 200ms REST APIs and webhooks, EzyComm pops customer histories, active orders, or account balances as calls connect and saves recordings and outcomes back to Rupantar ERP, Suffix E-Commerce, or existing CRMs." },
    { q: "How do supervisors track live call quality and how fast is launch?", a: "Supervisors get live SLA wallboards, silent Listen/Whisper/Barge-in coaching, and searchable AES-256 call recordings with QA scorecards. Most teams go live within 1 to 2 weeks." },
  ],
  teamTags: ["SIP + WebRTC Voice", "ISO 27001 Certified"],
  showVideoTeaser: false,
  showPortfolio: false,
};

const iotProfile: ProductProfile = {
  seo: {
    title: "Transformer Monitoring System (IoT DTMS) | Modbus, SCADA & Thermal Alerts — Suffix IT",
    description:
      "Transformer Monitoring (DTMS) by Suffix IT Limited is an industrial IoT telemetry platform worldwide—monitoring oil & winding temperature (OTI/WTI), oil level, 3-phase load imbalance, power factor, last-gasp outage alerts, and Modbus/MQTT/SCADA integration.",
    keywords: [
      "transformer monitoring system",
      "IoT distribution transformer monitoring DTMS",
      "transformer oil and winding temperature monitoring IoT",
      "substation Modbus RTU SCADA IoT gateway",
      "industrial transformer load and power factor monitoring",
      "33/11kV and 11/0.4kV substation telemetry",
      "transformer oil level leak and theft alert IoT",
      "preventive transformer maintenance software",
      "factory substation power quality monitoring",
      "Suffix IT Transformer Monitoring",
    ],
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Industrial Edge Gateway (Modbus/MQTT/4G), Web & Mobile App",
  },
  aboutText:
    "Transformer Monitoring by Suffix IT Limited is an industrial IoT Distribution Transformer Monitoring System (DTMS) engineered for power utilities, captive-power plants, and manufacturing substations (textiles, steel, cement, pharmaceuticals, commercial towers). It streams 24/7 telemetry of oil temperature (OTI), winding temperature (WTI), oil level, 3-phase voltage/current, phase imbalance, and power factor over Modbus RTU/TCP, MQTT, and 4G/LoRaWAN—delivering debounced thermal and outage SMS alerts and SCADA/mobile visibility.",
  previewSummary:
    "See how Suffix IT Transformer Monitoring tracks oil/winding temperatures, oil levels, 3-phase imbalance, and power factor across distributed substations with instant SMS fault alarms and Modbus/SCADA sync.",
  pillarsSubtitle:
    "Stop learning about overloaded or leaking transformers only after a factory blackout—switch to 24/7 condition-based substation telemetry engineered for harsh outdoor grids.",
  pillars: [
    {
      title: "24/7 Oil (OTI), Winding (WTI) & Oil-Level Protection",
      desc: "Track top-oil and winding temperatures alongside magnetic/float oil-level sensors continuously—catching cooling failures, dielectric tank leaks, or rural oil theft before catastrophic burnouts.",
      highlight: "Prevent Burnouts",
    },
    {
      title: "3-Phase Load Balance, Power Factor & Debounced Alarms",
      desc: "Monitor R/Y/B currents, neutral overload, kW/kVA/kVAR, and Power Factor while intelligent threshold debouncing filters motor-start spikes so engineers get real SMS/app warnings without alert fatigue.",
      highlight: "Zero False Alarms",
    },
    {
      title: "Modbus/SCADA Bridge, Last-Gasp Power & Offline Buffer",
      desc: "Connects non-intrusively to existing substation meters and SCADA via Modbus RTU/TCP, MQTT, and OPC-UA inside IP65 enclosures with backup power for outage alerts and zero-gap local edge buffering.",
      highlight: "SCADA & IP65 Ready",
    },
  ],
  moduleVisualOverrides: {
    0: {
      badge: "OTI, WTI & Oil Level",
      card1Image: "/assets/products/transformer-monitoring/mod-01-oil-winding-temp.jpg",
      card1Caption: "PT100 Oil/Winding Thermal Probes & Oil-Level Leak Alerts",
      card2Role: "Substation Maintenance Engineer",
      card3Stat: "Zero Thermal Failures",
    },
    1: {
      badge: "3-Phase, Hz & PF",
      card1Image: "/assets/products/transformer-monitoring/mod-02-3phase-load-pf.jpg",
      card1Caption: "Voltage, Current, Frequency (Hz), Active/Reactive & PF",
      card2Role: "Plant Electrical Manager",
      card3Stat: "Lower PF Penalties",
    },
    2: {
      badge: "Reactive Power & THD",
      card1Image: "/assets/products/transformer-monitoring/mod-03-harmonics-thd.jpg",
      card1Caption: "Reactive Power Analysis, THD & Energy-Saving Trends",
      card2Role: "Energy & Power Quality Lead",
      card3Stat: "Future Capacity Plan",
    },
    3: {
      badge: "Phase-Loss & Overload",
      card1Image: "/assets/products/transformer-monitoring/real-alarm-notifications.png",
      card1Caption: "Live Remote Notifications for Phase-Loss, PF & Overloads",
      card2Role: "24/7 O&M Response Crew",
      card3Stat: "< 1s Fault Escalation",
    },
    4: {
      badge: "Grid, Gen & Outage",
      card1Image: "/assets/products/transformer-monitoring/mod-05-last-gasp-outage.jpg",
      card1Caption: "Power Grid vs Generator Running Hours & Last-Gasp Alerts",
      card2Role: "Captive Power & Utility Lead",
      card3Stat: "Battery-Backed Alerts",
    },
    5: {
      badge: "Modbus, MQTT & SCADA",
      card1Image: "/assets/products/transformer-monitoring/mod-06-modbus-scada.jpg",
      card1Caption: "RS-485 Modbus RTU/TCP, OPC-UA & Local Control-Room Sync",
      card2Role: "SCADA & Automation Architect",
      card3Stat: "Zero Vendor Lock-In",
    },
    6: {
      badge: "IP65 & Offline Buffer",
      card1Image: "/assets/products/transformer-monitoring/mod-07-ip65-edge-buffer.jpg",
      card1Caption: "Weatherproof Suffix IT IoT Box & Store-and-Forward Buffer",
      card2Role: "Field Instrumentation Lead",
      card3Stat: "100% Data Integrity",
    },
    7: {
      badge: "Multi-Site & History",
      card1Image: "/assets/products/transformer-monitoring/real-history-charts.png",
      card1Caption: "Multi-Transformer Status & Real-Time Historical Trend Charts",
      card2Role: "Facility & Grid Director",
      card3Stat: "Mobile & PC Access",
    },
  },
  ecosystem: {
    eyebrow: "Industrial IoT & Substation Telemetry (DTMS)",
    heading: "Built for Both",
    highlight: "Plant Engineers & Grid Directors",
    subtitle:
      "Stream real-time oil/winding temperature, oil level, 3-phase load imbalance, and power quality from distributed industrial and utility transformers into one unified mobile, cloud, and SCADA view.",
    tab1Label: "Substation & Maintenance Engineers",
    tab1Items: [
      { title: "Live OTI, WTI, Oil Level & Ambient Telemetry", desc: "Monitor top-oil temperature, winding hotspots, magnetic/float oil levels, and enclosure humidity across 33/11kV and 11/0.4kV units." },
      { title: "3-Phase Voltage, Imbalance, Power Factor & THD", desc: "Inspect per-phase current asymmetry, neutral overheating, kVA utilization, and Power Factor to balance loads and prevent utility penalties." },
      { title: "Debounced Multi-Stage SMS, Email & Push Alarms", desc: "Filter momentary motor-starting surges while escalating genuine warning/critical thermal or oil-drop faults immediately." },
      { title: "Battery-Backed 'Last-Gasp' Outage Notifications", desc: "Internal backup battery/supercapacitor dispatches instant grid-outage alerts even when transformer secondary power fails." },
      { title: "Non-Intrusive Modbus RTU/TCP, MQTT & SCADA Sync", desc: "Poll existing Multi-Function Meters (MFMs) and protection relays over RS-485 without modifying high-voltage primary windings." },
    ],
    tab2Label: "Operations, Utilities & Facility Directors",
    tab2Items: [
      { title: "Multi-Site GIS Map & Fleet Health Overview", desc: "Monitor dozens or hundreds of factory substations and remote feeders on one color-coded live health map from anywhere." },
      { title: "Condition-Based Preventive Maintenance", desc: "Shift from reactive blackout repairs to thermal-aging schedules that extend transformer insulation lifespan by years." },
      { title: "Energy Efficiency & Technical Loss Analytics", desc: "Spot overloaded transformers, chronic phase imbalances, and reactive-power capacitor-bank needs across plants." },
      { title: "Role-Based Escalation & Audit-Ready History", desc: "Escalate unacknowledged critical alarms automatically to chief engineers and export clean CSV/PDF fault logs for safety audits." },
      { title: "Hardened TLS 1.3 OT/IT Cybersecurity", desc: "Isolate substation telemetry on encrypted device tunnels with signed gateway authentication and ISO 27001 controls." },
    ],
    image: "/assets/products/transformer-monitoring/ecosystem.jpg",
  },
  whyChoose: [
    { title: "Stop Catastrophic Burnouts Early", desc: "Continuous OTI/WTI thermal and oil-level monitoring detects cooling failures, tank leaks, or oil theft hours before rupture.", tag: "Thermal & Oil Guard", backTag: "Asset Protection", backTitle: "Extend Asset Life", backSub: "Protects high-value industrial and utility transformers from unplanned replacement costs.", statusTag: "24/7 Live Sync" },
    { title: "Debounced Alerts—Zero Fatigue", desc: "Smart duration-based alarm filtering ignores transient starting spikes while guaranteeing instant SMS escalation for real faults.", tag: "Zero False Alarms", backTag: "Smart Alerting", backTitle: "Last-Gasp Outage Alert", backSub: "Internal backup battery notifies crews the exact second feeder power drops.", statusTag: "< 1s Escalation" },
    { title: "Built for Harsh Outdoor Grids", desc: "Weather-sealed IP65 industrial enclosures, galvanic RS-485 isolation, and 4G/LoRaWAN resilience stand up to heat, humidity, and storms.", tag: "IP65 Rugged Edge", backTag: "Field Durability", backTitle: "Zero Weather Churn", backSub: "Store-and-forward edge memory backfills every reading after cellular dead zones.", statusTag: "100% Data Integrity" },
    { title: "Universal Modbus & SCADA Fit", desc: "Works non-intrusively with existing Multi-Function Meters, PLCs, Modbus RTU/TCP, MQTT, DNP3, and OPC-UA SCADA control rooms.", tag: "SCADA & Modbus", backTag: "Open Protocols", backTitle: "No Meter Replacement", backSub: "Overlays smart IoT analytics cleanly onto legacy substations without halting production.", statusTag: "Protocol Ready" },
    { title: "Cut Power Factor & Imbalance Losses", desc: "Real-time 3-phase current asymmetry and PF dashboards let factory engineers rebalance LT panels and eliminate utility surcharges.", tag: "Power Quality", backTag: "Energy Savings", backTitle: "Balanced Phase Loads", backSub: "Historical peak-demand curves support accurate substation capacity planning.", statusTag: "Lower Losses" },
    { title: "Mobile, Desktop & ISO 27001 Security", desc: "Inspect live substation gauges on mobile or control-room TVs over TLS 1.3 encrypted tunnels backed by IoT engineers.", tag: "TLS 1.3 OT Security", backTag: "Anywhere Access", backTitle: "Unified Telemetry UI", backSub: "Available on private cloud or on-premise plant servers with full data ownership.", statusTag: "ISO 27001 Secured" },
  ],
  steps: [
    { step: "01", title: "Substation, CT/PT & Sensor Site Audit", desc: "Inspect transformer kVA ratings, existing Multi-Function Meters (Modbus), OTI/WTI/oil-level ports, and 4G/LAN coverage." },
    { step: "02", title: "IP65 Edge Gateway & Non-Intrusive Mounting", desc: "Install ruggedized telemetry gateways with galvanically isolated RS-485/sensor links and backup outage batteries." },
    { step: "03", title: "Threshold, Debounce & SCADA Calibration", desc: "Configure warning/critical temperature, oil-level, imbalance, and PF thresholds alongside SMS/app escalation trees and SCADA feeds." },
    { step: "04", title: "Control Room Go-Live & 24/7 Local SLA", desc: "Monitor multi-site transformer health dashboards, fault histories, and preventive maintenance alerts backed by IoT support." },
  ],
  faqs: [
    { q: "What electrical and thermal parameters does Suffix IT Transformer Monitoring track?", a: "It monitors Top-Oil Temperature (OTI), Winding Temperature (WTI via PT100 RTD), oil level, ambient temperature/humidity, 3-phase voltages and currents (R/Y/B + neutral), phase imbalance, active/apparent/reactive power (kW, kVA, kVAR), Power Factor (PF), THD, and breaker/outage status in real time." },
    { q: "Can it integrate with existing substation Multi-Function Meters (MFMs), PLCs, and SCADA systems?", a: "Yes. Our industrial edge gateways connect non-intrusively via RS-485 Modbus RTU, Modbus TCP/IP, MQTT, DNP3, and OPC-UA—allowing you to keep existing meters and feed both your local SCADA HMI and cloud/mobile dashboards." },
    { q: "How does it avoid false alarms from brief motor-starting spikes while catching real faults?", a: "Our multi-stage alerting engine uses configurable debounce hold timers to filter harmless transient spikes while immediately dispatching SMS, email, and push escalations for sustained thermal overloads, oil leaks, phase imbalance, or critical voltage dips." },
    { q: "What happens if transformer power trips or cellular 4G signal drops at a remote site?", a: "An internal backup battery/supercapacitor powers a 'last-gasp' outage SMS alert the instant grid power fails, while local store-and-forward edge memory buffers telemetry during cellular outages and automatically backfills the database once reconnected." },
    { q: "Can it detect sudden transformer oil leaks or oil theft in unattended locations?", a: "Yes. Magnetic or float-type oil-level sensors continuously track dielectric fluid levels and trigger immediate critical alarms whenever oil drops abnormally fast—protecting against tank leaks, bushing failures, or rural oil theft." },
    { q: "Is this suitable for both industrial factory substations and utility grids?", a: "Yes. It scales cleanly from a single 500kVA–5MVA plant substation up to hundreds of distributed 33/11kV and 11/0.4kV utility transformers grouped on one GIS health map." },
    { q: "Can we host the telemetry dashboard on-premise inside our factory or utility data center?", a: "Yes. Choose managed ISO 27001 Cloud SaaS or 100% private On-Premise deployment over TLS 1.3 encrypted OT/IT tunnels. Typical pilot substation deployments go live within 1 to 2 weeks." },
  ],
  teamTags: ["Modbus / SCADA + IoT", "ISO 9001 & 27001"],
  showVideoTeaser: false,
  showPortfolio: false,
};

const smartPosProfile: ProductProfile = {
  seo: {
    title: "Smart POS & Retail Billing Software — Offline Barcode & Split Payments | Suffix IT",
    description:
      "Smart POS & Retail Billing by Suffix IT Limited powers supermarkets, fashion stores, pharmacies, and multi-branch chains with sub-50ms offline checkout, compliant receipts, and live ERP sync.",
    keywords: [
      "smart POS software",
      "retail billing software",
      "supermarket POS software",
      "fashion boutique POS software",
      "pharmacy POS software expiry",
      "tax compliant POS software",
      "offline POS billing software",
      "multi-branch retail POS system",
      "split payment POS terminal",
      "Smart POS Suffix IT",
    ],
    applicationCategory: "BusinessApplication",
    operatingSystem: "Windows, Linux, Web & Tablet POS Terminals",
  },
  aboutText:
    "Smart POS & Retail Billing by Suffix IT Limited is a fast point-of-sale platform built for supermarkets, fashion boutiques, pharmacy chains, electronics showrooms, and multi-branch retailers. Cashiers scan barcodes in under 50ms even offline, accept split cash, card, and wallet payments, close shifts with blind Z-reports, and keep store stock synced live with Rupantar ERP.",
  previewSummary:
    "See how Suffix IT Smart POS scans items in under 50ms—even without internet—handles split cash, card, and digital wallet payments, prints compliant thermal receipts, and updates warehouse stock right away.",
  pillarsSubtitle:
    "Cut long checkout queues, eliminate outage downtime, and prevent cash-drawer errors with a fast, hardware-flexible retail POS system.",
  pillars: [
    {
      title: "Sub-50ms Offline Barcode, Touch & Weight-Scale Billing",
      desc: "Keep every checkout counter moving during rush hours and Wi-Fi drops with instant scanner lookup, digital weighing-scale labels, thermal receipt printing, and automatic cloud sync.",
      highlight: "Zero Lost Sales Offline",
    },
    {
      title: "Compliant Receipts & Split Tender Payments",
      desc: "Print tax-compliant thermal or A4 invoices while tracking split payments across cash, bank cards, and digital wallets. Blind Z-reports reconcile every shift automatically.",
      highlight: "Tax & Wallet Ready",
    },
    {
      title: "Retail-Specific Inventory & Omnichannel ERP Sync",
      desc: "Manage clothing size and color matrices, pharmacy batch expiry warnings, inter-branch stock transfers, and live sales and inventory postings into Rupantar ERP and Suffix E-Commerce.",
      highlight: "Zero Overselling",
    },
  ],
  moduleVisualOverrides: {
    0: {
      badge: "< 50ms Barcode & Scale",
      card1Image: "/assets/products/smart-pos/mod-01-barcode-billing.jpg",
      card1Caption: "Touchscreen, Keyboard Shortcuts & Weight-Scale Slips",
      card2Role: "Frontline Cashier & Counter Lead",
      card3Stat: "Peak-Hour Queue Speed",
    },
    1: {
      badge: "100% Offline Terminal",
      card1Image: "/assets/products/smart-pos/mod-02-offline-checkout.jpg",
      card1Caption: "Local Cache Billing with Automatic Cloud Sync",
      card2Role: "Store Operations Manager",
      card3Stat: "Zero Internet Downtime",
    },
    2: {
      badge: "Split Tender & Wallets",
      card1Image: "/assets/products/smart-pos/mod-03-split-tender.jpg",
      card1Caption: "Cash, Card, Wallet Split Payments & Thermal Receipts",
      card2Role: "Retail Finance & Compliance Officer",
      card3Stat: "100% Tender Match",
    },
    3: {
      badge: "Fashion & Pharmacy Stock",
      card1Image: "/assets/products/smart-pos/mod-04-fashion-pharmacy.jpg",
      card1Caption: "Size/Color Matrix, Expiry Alerts & Generic Search",
      card2Role: "Merchandiser & Store Inventory Lead",
      card3Stat: "Multi-Vertical Catalog",
    },
    4: {
      badge: "Multi-Branch Stock Sync",
      card1Image: "/assets/products/smart-pos/mod-05-multi-branch-sync.jpg",
      card1Caption: "Live Store, Warehouse & E-Commerce Stock Sync",
      card2Role: "Retail Operations Director",
      card3Stat: "Zero Overselling",
    },
    5: {
      badge: "Loyalty & Promos",
      card1Image: "/assets/products/smart-pos/mod-06-loyalty-promos.jpg",
      card1Caption: "BOGO Campaigns, Reward Points & Gift Vouchers",
      card2Role: "Retail Marketing & CRM Lead",
      card3Stat: "1-Click Chain Promos",
    },
    6: {
      badge: "Returns & Exchanges",
      card1Image: "/assets/products/smart-pos/mod-07-returns-exchanges.jpg",
      card1Caption: "Receipt-Linked Refunds, Exchanges & Credit Notes",
      card2Role: "Store Supervisor & Support Desk",
      card3Stat: "Instant Exchange Flow",
    },
    7: {
      badge: "Blind Shift Z-Report",
      card1Image: "/assets/products/smart-pos/mod-08-blind-shift-zreport.jpg",
      card1Caption: "Blind Cash-Drawer Counts & Void/Discount Audit Trail",
      card2Role: "Retail Chain Owner & Auditor",
      card3Stat: "Tamper-Proof Shifts",
    },
    8: {
      badge: "Automated ERP GL Sync",
      card1Image: "/assets/products/smart-pos/mod-09-erp-gl-sync.jpg",
      card1Caption: "Daily Store Revenue, COGS & Tender GL Auto-Posting",
      card2Role: "Finance & Accounting Controller",
      card3Stat: "Zero Manual Journals",
    },
  },
  ecosystem: {
    eyebrow: "High-Speed Retail & Omnichannel POS",
    heading: "Built for Both",
    highlight: "Cashiers & Retail Chain Owners",
    subtitle:
      "Give cashiers fast offline barcode checkout at every counter while owners track live multi-branch stock, compliant receipts, payment totals, and daily margins.",
    tab1Label: "Counter & Store Operations",
    tab1Items: [
      { title: "Sub-50ms Barcode, Touch & Scale Checkout", desc: "Keyboard-first and touchscreen billing built for busy supermarket, fashion, and pharmacy counters—including digital scale labels." },
      { title: "100% Offline Counter Resilience", desc: "Keep scanning and printing receipts when Wi-Fi drops. Sales save locally and sync automatically once online." },
      { title: "Cash, Card & Digital Wallet Split Tender", desc: "Take split payments across cash, bank cards, and mobile wallets alongside quick receipt-linked returns and exchanges." },
      { title: "Customer Loyalty, Points & Gift Vouchers", desc: "Look up repeat shoppers by phone number to apply reward points, member tiers, bundle deals, and gift vouchers at checkout." },
      { title: "Blind Shift Closing & Z-Report Reconciliation", desc: "Require blind cash counts, manager PINs for voids or manual discounts, and automated variance logs at every shift close." },
    ],
    tab2Label: "Multi-Branch Owners & Finance",
    tab2Items: [
      { title: "Live Multi-Outlet & E-Commerce Stock Sync", desc: "See real-time SKU counts across every branch, central warehouse, and Suffix E-Commerce store to stop overselling." },
      { title: "Fashion Variants & Pharmacy Batch Expiry", desc: "Handle clothing size and color matrices, pharmacy generic search, and FEFO expiry warnings from one catalog." },
      { title: "Centralized Price & Promotion Control", desc: "Update seasonal discounts, combo offers, and retail prices across all branches together from head office." },
      { title: "Audit-Compliant Receipts & Reports", desc: "Print compliant thermal or A4 invoices and export clean daily sales and tax summaries." },
      { title: "Automated Rupantar ERP General Ledger Sync", desc: "Post daily sales revenue, cost of goods sold, tax payables, and payment settlements straight into double-entry accounting." },
    ],
    image: "/assets/products/smart-pos/ecosystem.jpg",
  },
  whyChoose: [
    { title: "Sub-50ms Peak-Hour Checkout", desc: "Fast barcode scanning, scale label reading, and keyboard shortcuts keep busy store lines moving quickly.", tag: "< 50ms Billing", backTag: "Counter Speed", backTitle: "Rapid Retail Flow", backSub: "Works with standard USB or Bluetooth barcode scanners, thermal receipt printers, and cash drawers.", statusTag: "Peak-Hour Ready" },
    { title: "100% Offline-Resilient Billing", desc: "Internet drops or power blips never stop your checkout counters. Local storage syncs every receipt automatically later.", tag: "Offline Mode", backTag: "Reliability", backTitle: "Zero Lost Sales", backSub: "Keeps invoice numbering, tax calculations, and stock deductions safe while offline.", statusTag: "100% Uptime" },
    { title: "Supershop, Fashion & Pharmacy Fit", desc: "Reads weighing-scale labels for groceries, size/color matrices for boutiques, and batch expiry plus generic lookup for pharmacies.", tag: "Multi-Vertical POS", backTag: "Retail Depth", backTitle: "Built for Your Format", backSub: "Purpose-built retail workflows from day one without clumsy add-ons.", statusTag: "All Retail Types" },
    { title: "Tax Compliance & Split Payments", desc: "Print compliant receipts and match cash, card, and digital wallet totals cleanly at the end of every shift.", tag: "Tax & Wallet Ready", backTag: "Compliance", backTitle: "Clean Tender Books", backSub: "Removes manual end-of-day spreadsheet reconciliation across payment types.", statusTag: "Audit Compliant" },
    { title: "Unified Store + Online + ERP Sync", desc: "Every counter sale updates central warehouse counts, Suffix E-Commerce stock, and Rupantar ERP ledgers right away.", tag: "Omnichannel Sync", backTag: "Unified Commerce", backTitle: "Zero Overselling", backSub: "Trigger branch transfers and reorder alerts before shelves run empty.", statusTag: "ERP Connected" },
    { title: "Cashier Anti-Fraud & Blind Z-Reports", desc: "Manager PIN locks for voids, manual discounts, and cash-drawer pops protect margins across every branch.", tag: "Loss Prevention", backTag: "Audit Control", backTitle: "Full Shift Transparency", backSub: "Runs on Windows or Linux POS terminals, desktop PCs, and tablets.", statusTag: "ESC/POS Ready" },
  ],
  steps: [
    { step: "01", title: "Catalog, Variants, Barcodes & Tax Setup", desc: "Import your product list, size/color options or pharmacy batches, barcode labels, and tax rates cleanly from spreadsheets." },
    { step: "02", title: "POS Hardware Pairing & Store Config", desc: "Quick setup for barcode scanners, thermal receipt printers, cash drawers, and digital weight scales at each counter." },
    { step: "03", title: "Rapid 1-Hour Cashier & Manager Training", desc: "Hands-on practice for fast scanning, split payments, returns and exchanges, and blind shift closing." },
    { step: "04", title: "Multi-Branch Go-Live & 24/7 Local SLA", desc: "Track live branch sales, stock alerts, and automated ERP ledger postings backed by our support team." },
  ],
  faqs: [
    { q: "What types of retail businesses use Suffix IT Smart POS?", a: "Smart POS & Retail Billing by Suffix IT Limited serves supermarkets, department stores, fashion and footwear boutiques, pharmacy chains, electronics showrooms, and specialty retailers." },
    { q: "Can Smart POS keep billing if store Wi-Fi or internet goes down?", a: "Yes. Each terminal keeps a local cache of products, prices, and tax rules so cashiers scan and print receipts completely offline. Everything syncs automatically once internet returns." },
    { q: "Does Smart POS print compliant receipts and support split card and wallet payments?", a: "Yes. It prints compliant thermal or A4 receipts, creates daily tax summaries, and splits checkout totals across cash, bank cards, and digital wallets with itemized shift reports." },
    { q: "Does it support fashion variants, pharmacy expiry dates, and supermarket weighing scales?", a: "Yes. Boutiques get size and color matrices, pharmacies get batch expiry alerts and generic search, and supermarkets get digital scale barcode reading out of the box." },
    { q: "Which POS hardware works with Smart POS?", a: "Smart POS works on Windows or Linux POS terminals, standard PCs, and tablets with any standard USB or Bluetooth barcode scanner, cash drawer, and ESC/POS thermal receipt printer." },
    { q: "Can we manage multiple branches and sync Smart POS with Rupantar ERP and our online store?", a: "Yes. Head office controls pricing, promos, and inter-branch transfers centrally while syncing live stock and daily sales journals with Rupantar ERP, Rupantor Inventory, and Suffix E-Commerce." },
    { q: "How quickly can a store or retail chain go live?", a: "Single stores usually import products, pair hardware, train cashiers, and launch within 3 to 5 days. Multi-branch chains with ERP sync typically go live in 1 to 3 weeks." },
  ],
  teamTags: ["Offline + Compliant POS", "ISO 9001 & 27001"],
  showVideoTeaser: false,
  showPortfolio: false,
};

const telecomIcxProfile: ProductProfile = {
  seo: {
    title: "Interconnection Billing (ICX) Software — CDR Mediation & Settlement | Suffix IT",
    description:
      "Interconnection Billing (ICX) by Suffix IT Limited mediates 50M+ daily call records, rates voice traffic, reconciles partner disputes, and automates inter-operator settlements.",
    keywords: [
      "interconnection billing software",
      "ICX billing software",
      "telecom interconnect billing and CDR mediation",
      "carrier revenue sharing billing system",
      "CDR reconciliation and telecom dispute management",
      "softswitch CDR rating engine",
      "wholesale voice interconnect settlement software",
      "inter-operator payable receivable telecom billing",
      "ASR ACD trunk QoS telecom billing analytics",
      "Suffix IT ICX interconnection billing",
    ],
    applicationCategory: "BusinessApplication",
    operatingSystem: "On-Premise Linux Cluster, Private Cloud & Web",
  },
  aboutText:
    "Interconnection Billing (ICX) by Suffix IT Limited is a carrier-grade billing and settlement platform for interconnect, gateway, mobile, fixed-line, and wholesale voice operators. It processes 50M+ daily Call Data Records (CDRs) from carrier softswitches, rates incoming and outgoing calls accurately, flags partner invoice discrepancies, automates multi-party revenue sharing, and streamlines inter-operator settlements.",
  previewSummary:
    "See how Suffix IT's ICX Interconnection Billing mediates millions of switch CDRs, calculates operator charges, isolates partner invoice variances, and exports audit-ready revenue splits.",
  pillarsSubtitle:
    "Stop revenue leaks, slow month-end mediation backlogs, and unclear partner disputes with fast call-record rating and transparent settlements.",
  pillars: [
    {
      title: "50M+ Daily Multi-Switch CDR Mediation & Prefix Rating",
      desc: "Collect, clean, deduplicate, and archive binary, ASN.1, or CSV call-record feeds from carrier softswitches—applying prefix, trunk, time-of-day, and pulse rounding rules with zero lag.",
      highlight: "50M+ CDRs / Day",
    },
    {
      title: "Automated CDR Reconciliation & Dispute Resolution",
      desc: "Upload partner invoices or call files to pinpoint prefix, duration, pulse, or tariff variances side-by-side with click-through traceability straight to the original switch record.",
      highlight: "Zero Revenue Leakage",
    },
    {
      title: "Inter-Operator Settlements & Regulatory Revenue Sharing",
      desc: "Track payable and receivable balances, automate bilateral netting and multi-party revenue splits, and post audited journals directly into ERP accounting.",
      highlight: "Audit Ready",
    },
  ],
  moduleVisualOverrides: {
    0: {
      badge: "50M+ Daily CDRs",
      card1Image: "/assets/products/interconnect-billing/mod-01-cdr-mediation.jpg",
      card1Caption: "Multi-Switch Binary, ASN.1 & CSV CDR Mediation",
      card2Role: "Core Network & Mediation Engineer",
      card3Stat: "Zero Dropped CDRs",
    },
    1: {
      badge: "Prefix & Pulse Rating",
      card1Image: "/assets/products/interconnect-billing/mod-02-voice-rating.jpg",
      card1Caption: "Incoming/Outgoing Voice Tariffs, Trunks & Effective Dates",
      card2Role: "Interconnect Pricing Manager",
      card3Stat: "99.999% Rate Precision",
    },
    2: {
      badge: "IP & Content Billing",
      card1Image: "/assets/products/interconnect-billing/mod-03-ip-content-billing.jpg",
      card1Caption: "VAS & Content-Partner Revenue Sharing Models",
      card2Role: "Commercial & VAS Partner Lead",
      card3Stat: "Multi-Tier Splits",
    },
    3: {
      badge: "Automated CDR Reconcile",
      card1Image: "/assets/products/interconnect-billing/mod-04-cdr-reconciliation.jpg",
      card1Caption: "Side-by-Side Partner CDR Matching & Variance Drill-Down",
      card2Role: "Revenue Assurance & Audit Lead",
      card3Stat: "Minutes-Fast Disputes",
    },
    4: {
      badge: "Bilateral Netting",
      card1Image: "/assets/products/interconnect-billing/mod-05-bilateral-netting.jpg",
      card1Caption: "Inter-Operator Invoices, Credit/Debit Notes & Netting",
      card2Role: "Telecom Settlement Finance Lead",
      card3Stat: "Clean Carrier Ledgers",
    },
    5: {
      badge: "Regulator Revenue Share",
      card1Image: "/assets/products/interconnect-billing/mod-06-revenue-sharing.jpg",
      card1Caption: "Multi-Party Operator Splits & Regulator Exports",
      card2Role: "Regulatory Compliance Officer",
      card3Stat: "100% Audit Compliant",
    },
    6: {
      badge: "Multi-Currency Rate Decks",
      card1Image: "/assets/products/interconnect-billing/mod-07-rate-decks-fx.jpg",
      card1Caption: "Versioned Carrier Rate Sheets & Automated FX Conversion",
      card2Role: "Wholesale Voice Pricing Lead",
      card3Stat: "Scheduled Rate Decks",
    },
    7: {
      badge: "Live ASR / ACD QoS",
      card1Image: "/assets/products/interconnect-billing/mod-08-trunk-qos-alerts.jpg",
      card1Caption: "Real-Time Trunk Health, MoU & Missing-File Alerts",
      card2Role: "NOC & Wholesale Routing Lead",
      card3Stat: "Real-Time QoS Alerts",
    },
    8: {
      badge: "Single-CDR Audit & GL",
      card1Image: "/assets/products/interconnect-billing/mod-09-audit-erp-gl.jpg",
      card1Caption: "Raw Switch CDR Traceability & Auto-Posted ERP GL",
      card2Role: "Chief Financial Officer & Auditors",
      card3Stat: "100% Traceable GL",
    },
  },
  ecosystem: {
    eyebrow: "Carrier-Grade Telecom Mediation & ICX Settlement",
    heading: "Engineered for",
    highlight: "Network Ops & Interconnect Finance",
    subtitle:
      "Mediate tens of millions of daily call records with fast prefix rating, automated partner reconciliation, multi-party revenue sharing, and clear carrier settlements.",
    tab1Label: "Network, Mediation & QoS Ops",
    tab1Items: [
      { title: "50M+ Daily Parallel CDR Mediation", desc: "Collect, validate, deduplicate, and normalize raw switch call records using SFTP/FTP collectors with immutable raw-file archiving." },
      { title: "Multi-Vendor Softswitch CDR Parsers", desc: "Parse binary, ASN.1, and CSV switch formats cleanly without fragile custom scripts or hardware vendor lock-in." },
      { title: "Dynamic Prefix, Trunk & Pulse Rating Engine", desc: "Rate domestic and international incoming and outgoing traffic across time bands, rounding pulses, and tiered slabs." },
      { title: "Real-Time ASR, ACD & MoU Trunk Analytics", desc: "Monitor Answer-Seizure Ratio, Average Call Duration, Minutes of Use, and live trunk load continuously." },
      { title: "Missing CDR, Route-Drop & Anomaly Alerts", desc: "Send instant NOC alerts whenever switch feeds stall, call completion drops, or unusual routing threatens carrier margins." },
    ],
    tab2Label: "Carrier Settlement, Disputes & Compliance",
    tab2Items: [
      { title: "Incoming/Outgoing Payable & Receivable Billing", desc: "Calculate exact inter-operator receivables, payables, bilateral netting balances, and credit or debit notes per cycle." },
      { title: "Automated Partner CDR Reconciliation Engine", desc: "Upload partner spreadsheets or call files to isolate exact prefix, duration, rounding, and tariff differences automatically." },
      { title: "Multi-Party Revenue Sharing & Regulator Reports", desc: "Run configurable operator and regulatory revenue-sharing rules and export audit-ready compliance summaries in one click." },
      { title: "Multi-Currency Rate Decks & Effective Dates", desc: "Version domestic and international partner rate sheets with scheduled activation dates and automatic FX conversion." },
      { title: "Single-CDR Audit Trail & ERP GL Sync", desc: "Trace any billed invoice total back to its original switch record and post carrier balances straight into Rupantar ERP." },
    ],
    image: "/assets/products/interconnect-billing/server-hall-and-data-racks-3ab3be48.jpg",
  },
  whyChoose: [
    { title: "50M+ Daily CDR Throughput", desc: "Parallel mediation pipelines rate heavy carrier traffic cleanly without month-end backlogs or database slowdowns.", tag: "Carrier Scale", backTag: "High Throughput", backTitle: "Zero Mediation Lag", backSub: "Ingests, deduplicates, and rates millions of switch CDRs per hour on-premise or private cloud.", statusTag: "50M+ CDRs/Day" },
    { title: "Single-Call Audit Precision", desc: "Prefix-tree rating stops revenue leakage from outdated rate decks, rounding mistakes, or duplicate switch files.", tag: "99.999% Precision", backTag: "Rating Engine", backTitle: "Full CDR Traceability", backSub: "Trace every billed line back to the exact raw switch record and applied tariff slab.", statusTag: "Zero Rating Leaks" },
    { title: "Minutes-Fast CDR Reconciliation", desc: "Automated side-by-side matching isolates partner billing differences by prefix, trunk, and duration in minutes.", tag: "Dispute Control", backTag: "Revenue Assurance", backTitle: "End Black-Box Variances", backSub: "Produces itemized dispute packs that protect wholesale carrier margins every billing cycle.", statusTag: "Zero Revenue Loss" },
    { title: "Multi-Tier Regulatory Revenue Splits", desc: "Built for complex interconnect frameworks as well as global bilateral wholesale voice agreements.", tag: "Compliance Ready", backTag: "Regulatory Splits", backTitle: "Multi-Party Revenue Share", backSub: "Automates complex operator and regulator share calculations without spreadsheet macros.", statusTag: "100% Audit Ready" },
    { title: "Multi-Switch Agnostic Parsers", desc: "Connects cleanly to major carrier softswitches and SIP platforms via SFTP or streaming APIs without lock-in.", tag: "Multi-Switch Ready", backTag: "Universal Mediation", backTitle: "No Vendor Lock-In", backSub: "Add new switches or trunk groups smoothly without rebuilding your billing stack.", statusTag: "Plug & Mediate" },
    { title: "High-Availability & Carrier SLA", desc: "Active-passive failover, ISO 27001 security controls, and immutable raw CDR archiving protect every call record.", tag: "99.99% Uptime", backTag: "Infrastructure", backTitle: "Replayable Raw Archive", backSub: "Re-rate historical traffic safely whenever retroactive tariff revisions or dispute adjustments occur.", statusTag: "Zero Dropped CDRs" },
  ],
  steps: [
    { step: "01", title: "Softswitch, Trunk & Partner Mapping", desc: "Set up SFTP collectors, raw CDR parsers, incoming and outgoing trunk groups, and partner carrier profiles." },
    { step: "02", title: "Tariff Decks, Pulse & Revenue-Share Setup", desc: "Import domestic and international prefix rate sheets, rounding pulses, revenue-sharing formulas, and FX tables." },
    { step: "03", title: "Parallel Live CDR Shadow Verification", desc: "Run parallel rating against live switch traffic to confirm exact agreement on minutes, totals, and partner reconciliations." },
    { step: "04", title: "Production Cutover & 24/7 Telecom SLA", desc: "Launch automated daily mediation, live trunk quality alerts, monthly invoicing, and ongoing telecom engineering support." },
  ],
  faqs: [
    { q: "What is Suffix IT Interconnection Billing (ICX) and which telecom operators use it?", a: "Interconnection Billing (ICX) by Suffix IT Limited is a carrier-grade billing and settlement system for interconnect, gateway, mobile, fixed-line, VoIP, and wholesale voice operators. It rates voice traffic, reconciles partner CDRs, runs multi-party revenue sharing, and automates settlements." },
    { q: "What daily Call Data Record (CDR) volume can the mediation engine process?", a: "The parallel mediation and rating engine processes 50M+ CDRs per day without month-end bottlenecks, and scales horizontally on private cloud or on-premise Linux clusters." },
    { q: "Which telecom softswitches and raw CDR formats are supported?", a: "The platform parses binary, ASN.1, and CSV feeds from major enterprise and SIP softswitches delivered via SFTP/FTP collectors or streaming interfaces." },
    { q: "How does automated partner CDR reconciliation and dispute management work?", a: "Finance teams upload partner invoice summaries or call files. The engine matches them against internal rated switch records and flags exact discrepancies by prefix, call count, duration pulse, or tariff rate." },
    { q: "Does it automate multi-party revenue sharing and regulatory reporting?", a: "Yes. Configurable revenue-sharing formulas handle multi-tier carrier and regulatory splits while generating audit-ready traffic and financial summaries." },
    { q: "Can it manage bidirectional payable and receivable netting and sync with our ERP?", a: "Yes. It tracks receivables and payables per partner, prepares bilateral netting statements and credit or debit notes in multiple currencies, and posts audited journals to Rupantar ERP or external accounting tools." },
    { q: "Does the platform monitor real-time trunk quality like ASR and ACD?", a: "Yes. Built-in dashboards track Answer-Seizure Ratio, Average Call Duration, Minutes of Use, and missing CDR feeds with immediate threshold alerts." },
  ],
  teamTags: ["ICX / IGW / ANS Ready", "ISO 9001 & 27001"],
  showVideoTeaser: false,
  showPortfolio: false,
};

const hotelBookingProfile: ProductProfile = {
  seo: {
    title: "Hotel & Resort Booking Software (PMS) — Direct Reservations & Night Audit | Suffix IT",
    description:
      "Hotel & Resort Booking System by Suffix IT Limited unifies 0% commission direct bookings, OTA channel sync, front-desk calendars, restaurant folios, housekeeping, and daily night audits.",
    keywords: [
      "hotel management software",
      "resort booking software",
      "hotel PMS software",
      "direct hotel booking engine",
      "hotel reservation and front desk software",
      "OTA channel manager sync",
      "restaurant folio and night audit hotel software",
      "cloud and on-premise hotel ERP",
      "hotel tax and service charge billing software",
      "Suffix IT hotel booking system",
    ],
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Mobile Staff App, Cloud SaaS & On-Premise",
  },
  aboutText:
    "Hotel & Resort Booking System by Suffix IT Limited is a hospitality property management system (PMS) and commission-free booking engine. Built for city hotels, beach and eco-resorts, serviced apartments, and hotel groups, it brings direct website reservations, OTA availability sync, front-desk check-in, guest folios, restaurant charges, housekeeping status, and automated daily night audits together.",
  previewSummary:
    "See how Suffix IT's Hotel & Resort PMS accepts direct card and wallet bookings, stops peak-season OTA double-bookings, posts dining bills to room folios, and finishes night audits in minutes.",
  pillarsSubtitle:
    "Cut steep third-party booking commissions, peak-season overbookings, and missed dining charges with one system for reception, housekeeping, and management.",
  pillars: [
    {
      title: "0% Commission Direct Engine & Overbooking-Free OTA Sync",
      desc: "Add a fast multi-room booking widget to your own website accepting cards and digital wallets, while syncing live room availability across third-party online travel channels automatically.",
      highlight: "Save 20–28% OTA Fees",
    },
    {
      title: "Unified Front Desk, Housekeeping & Restaurant Master Folios",
      desc: "Link drag-and-drop room calendars, ID or passport check-in, live housekeeping updates, and dining, spa, and banquet bills straight onto one clear checkout invoice.",
      highlight: "Zero Folio Leakage",
    },
    {
      title: "Statutory Tax & Service Charge Billing + 1-Click Night Audit",
      desc: "Separate room tax and service charges cleanly for corporate and international guests, check live occupancy, ADR, and RevPAR from anywhere, and post daily revenue directly to Rupantar ERP.",
      highlight: "Minutes-Fast Audit",
    },
  ],
  moduleVisualOverrides: {
    0: {
      badge: "0% Commission Direct",
      card1Image: "/assets/products/hotel-booking/ultrabook-displaying-hotel-booki-7d89df3f.jpg",
      card1Caption: "Direct Website Booking Engine & Instant Vouchers",
      card2Role: "Hotel Owner & Revenue Manager",
      card3Stat: "0% Direct Fee",
    },
    1: {
      badge: "Two-Way OTA Sync",
      card1Image: "/assets/products/hotel-booking/mod-02-ota-sync.jpg",
      card1Caption: "Live Third-Party Travel Channel Inventory Sync",
      card2Role: "Distribution & Channel Manager",
      card3Stat: "Zero Double-Bookings",
    },
    2: {
      badge: "Visual Tape Chart",
      card1Image: "/assets/products/hotel-booking/sleek-monitor-displaying-hotel-c-c2559001.jpg",
      card1Caption: "Drag-and-Drop Room Calendar, Walk-Ins & Upgrades",
      card2Role: "Front Desk & Reservation Lead",
      card3Stat: "Live Room Map",
    },
    3: {
      badge: "Fast Check-In & Folios",
      card1Image: "/assets/products/hotel-booking/mod-04-checkin-folios.jpg",
      card1Caption: "ID/Passport Check-In, VIP Profiles & Group Master Folios",
      card2Role: "Guest Relations Officer",
      card3Stat: "1-Click Group Folio",
    },
    4: {
      badge: "Payments & Deposits",
      card1Image: "/assets/products/hotel-booking/mod-05-payments-credit.jpg",
      card1Caption: "Cards, Digital Wallets & Corporate Credit Accounts",
      card2Role: "Reservations & Cashier Desk",
      card3Stat: "Instant Deposit Sync",
    },
    5: {
      badge: "Restaurant & Spa POS",
      card1Image: "/assets/products/hotel-booking/mod-06-restaurant-folio.jpg",
      card1Caption: "Room-Service KOT, Dining & Spa Direct Folio Posting",
      card2Role: "F&B & Hospitality Manager",
      card3Stat: "Unified Guest Bill",
    },
    6: {
      badge: "Live Housekeeping Sync",
      card1Image: "/assets/products/hotel-booking/tablet-displaying-hotel-status-o-8a551a6f.jpg",
      card1Caption: "Real-Time Clean, Dirty & Inspecting Room Status Mobile Sync",
      card2Role: "Housekeeping Supervisor",
      card3Stat: "Live Room Readiness",
    },
    7: {
      badge: "Dynamic Tariff Engine",
      card1Image: "/assets/products/hotel-booking/mod-08-dynamic-tariff.jpg",
      card1Caption: "Seasonal Pricing, Weekend Rates & B2B Agent Commissions",
      card2Role: "Revenue & Pricing Director",
      card3Stat: "+22% RevPAR Lift",
    },
    8: {
      badge: "Night Audit & ERP GL",
      card1Image: "/assets/products/hotel-booking/mod-09-night-audit-gl.jpg",
      card1Caption: "1-Click Daily Night Audit, ADR/RevPAR & ERP GL Sync",
      card2Role: "General Manager & Accounts",
      card3Stat: "Minutes-Fast Audit",
    },
  },
  ecosystem: {
    eyebrow: "Hospitality PMS & Direct Booking Engine",
    heading: "Built for Both",
    highlight: "Front Desk Teams & Guests",
    subtitle:
      "Offer guests smooth multi-room online reservations with instant confirmation while reception, housekeeping, dining, and finance teams work from live room data.",
    tab1Label: "Front Desk, Guests & Housekeeping",
    tab1Items: [
      { title: "Visual Drag-and-Drop Room Tape Chart", desc: "See live availability across suites, cottages, and floors while handling walk-ins, phone reservations, and chat bookings cleanly." },
      { title: "0% Commission Multi-Room Website Engine", desc: "Let guests book multiple rooms, meal plans, and resort packages directly on your site with instant SMS and email vouchers." },
      { title: "Fast Check-In, ID Capture & Split Folios", desc: "Speed up lobby arrivals with digital registration cards, room moves, extra-bed charges, and split corporate-versus-personal bills." },
      { title: "Live Housekeeping & Maintenance Status Sync", desc: "Housekeeping staff mark rooms clean, dirty, inspecting, or out of order on mobile so reception assigns ready rooms fast." },
      { title: "Instant Restaurant, Minibar & Spa Folio Posting", desc: "Post dining, room-service, cafe, laundry, and airport-transfer charges directly to the guest's active room bill without paper slips." },
    ],
    tab2Label: "Owners, Revenue & Night Audit Finance",
    tab2Items: [
      { title: "Two-Way OTA Sync Across Booking Channels", desc: "Update room availability automatically across global and regional travel agencies to stop peak-season double-bookings." },
      { title: "Dynamic Seasonal, Weekend & Holiday Rate Plans", desc: "Automate high-season tariffs, weekend surcharges, early-bird promo codes, and B2B travel-agent net rate contracts." },
      { title: "Cards, Wallets & Online Payment Gateways", desc: "Collect verified advance booking deposits in local or international currencies matched directly to each reservation." },
      { title: "Automated Night Audit, Tax & Service Charge", desc: "Close daily room revenue, configurable tax and service charges, and cashier shifts in minutes instead of manual spreadsheets." },
      { title: "Multi-Property Occupancy, ADR, RevPAR & ERP Sync", desc: "Monitor multiple city hotels and destination resorts from one cloud dashboard linked straight to Rupantar ERP." },
    ],
    image: "/assets/products/hotel-booking/executive-lounge-displaying-hote-b618c5e0.jpg",
  },
  whyChoose: [
    { title: "Save 20–28% on OTA Commissions", desc: "Turn website and social visitors into direct bookings with instant online card and digital wallet deposits.", tag: "0% Direct Fee", backTag: "Direct Revenue", backTitle: "Own Your Guests", backSub: "Automated booking vouchers and repeat-guest promo codes grow your direct share.", statusTag: "0% Commission" },
    { title: "Zero Peak-Season Double-Bookings", desc: "Real-time availability updates across your website, front desk, corporate blocks, and OTA channels stop costly holiday overbookings.", tag: "Live Availability", backTag: "Channel Control", backTitle: "1 Unified Calendar", backSub: "Syncs cleanly with major global and regional online travel agency feeds.", statusTag: "Zero Overbooking" },
    { title: "Zero Restaurant & Minibar Leakage", desc: "Posts dining POS, room-service orders, banquet halls, and spa charges directly onto the guest's master checkout bill.", tag: "Unified Guest Folio", backTag: "F&B Integration", backTitle: "No Missed Charges", backSub: "Eliminates disputed checkouts and lost paper slips between restaurant and reception.", statusTag: "1-Click Folio" },
    { title: "Minutes-Fast Night Audit & Statutory Billing", desc: "Prints clear, itemized tax and service-charge invoices for corporate and international guests with fast daily closing.", tag: "Tax Billing Ready", backTag: "Hospitality Finance", backTitle: "Clean Daily Books", backSub: "Posts room, dining, tax, and travel-agent receivables directly to Rupantar ERP.", statusTag: "Audit Compliant" },
    { title: "Live Housekeeping & Faster Check-In", desc: "Real-time mobile room updates shorten lobby waits and keep maintenance tickets visible before guests arrive.", tag: "Live Room Status", backTag: "Guest Experience", backTitle: "Rapid Room Turnaround", backSub: "Reception sees clean rooms the moment housekeeping approves them.", statusTag: "Real-Time Sync" },
    { title: "Cloud Remote Access or Hybrid Local", desc: "Owners check occupancy and cash collections from anywhere while remote resorts stay running with hybrid local backups.", tag: "Cloud & Hybrid", backTag: "Multi-Property", backTitle: "Anywhere Control", backSub: "Supports multi-hotel chains, resort cottages, and corporate guest houses under ISO 27001 security.", statusTag: "99.9% Uptime" },
  ],
  steps: [
    { step: "01", title: "Room Categories, Cottages & Tariff Setup", desc: "Set up room types, guest capacities, seasonal and weekend rate plans, meal packages, and tax plus service-charge rules." },
    { step: "02", title: "Direct Website Engine, Payments & OTA Sync", desc: "Embed the live booking widget on your website, connect online payment gateways, and sync travel-channel room calendars." },
    { step: "03", title: "Front Desk, Housekeeping & F&B Onboarding", desc: "Train reception, housekeeping, restaurant cashiers, and accounts teams on check-ins, room-folio posting, and daily night audits." },
    { step: "04", title: "Go-Live & Peak-Season Support", desc: "Start taking commission-free direct reservations with live ADR and RevPAR dashboards backed by our engineering SLA." },
  ],
  faqs: [
    { q: "What types of hospitality properties use Suffix IT's Hotel & Resort Booking System?", a: "It fits city business hotels, beach and eco-resorts, serviced apartments, corporate guest houses, and multi-property hotel groups." },
    { q: "Can guests book multiple rooms online and pay advance deposits?", a: "Yes. The 0% commission direct booking engine lets guests choose multiple rooms, guest counts, and packages in one checkout and pay deposits via cards, digital wallets, or online payment gateways." },
    { q: "How does it prevent double-bookings across OTA channels and walk-ins?", a: "Every website reservation, walk-in, phone booking, or synced travel-channel order updates one central room calendar immediately so peak-season overbookings are avoided." },
    { q: "Can restaurant, room-service, spa, and banquet bills go straight to a guest's room folio?", a: "Yes. Dining orders, kitchen tickets, minibar items, laundry, transfers, and event charges post straight onto the guest's master bill, with split corporate and personal invoices available at checkout." },
    { q: "Does the system automate tax, service charge, and daily night audit reports?", a: "Yes. You configure exact tax and service-charge rates per revenue center, print itemized guest invoices, finish daily night audits in one click, and sync accounts directly to Rupantar ERP." },
    { q: "Can owners monitor multiple resorts remotely from one dashboard?", a: "Yes. The secure Cloud PMS gives owners and general managers live occupancy, ADR, RevPAR, payment collections, and housekeeping views across every property from any phone or laptop." },
    { q: "How long does it take to launch a hotel or resort on the platform?", a: "Most boutique hotels and resorts set up rooms, connect payment gateways, train reception teams, and go live within 1 to 3 weeks." },
  ],
  teamTags: ["0% Fee Direct + PMS", "ISO 9001 & 27001"],
  showVideoTeaser: false,
  showPortfolio: false,
};

const bulkSmsProfile: ProductProfile = {
  seo: {
    title: "Bulk SMS API Gateway & WebRTC Video Meeting Software | Suffix IT",
    description:
      "Bulk SMS & WebRTC Meeting by Suffix IT Limited combines branded sender ID, Unicode, and sub-second OTP SMS APIs (REST & SMPP) with encrypted browser-based HD video conferencing.",
    keywords: [
      "bulk SMS API gateway",
      "branded masking SMS provider",
      "OTP SMS API REST SMPP",
      "Unicode bulk SMS platform",
      "WebRTC video conferencing software",
      "self-hosted private cloud video meeting",
      "browser-based encrypted online meeting platform",
      "enterprise SMS and video meeting integration",
      "telehealth and corporate WebRTC SDK",
      "Suffix IT Bulk SMS WebRTC Meeting",
    ],
    applicationCategory: "CommunicationApplication",
    operatingSystem: "Web Browser (WebRTC), REST/SMPP API, Private Cloud & On-Premise",
  },
  aboutText:
    "Bulk SMS & WebRTC Meeting by Suffix IT Limited pairs a high-throughput Bulk SMS and OTP gateway with self-hosted, encrypted browser video conferencing. Banks, online stores, hospitals, universities, and corporations dispatch branded transactional alerts via REST or SMPP APIs and host zero-download 1080p HD meetings with full data privacy.",
  previewSummary:
    "See how Suffix IT delivers sub-second login OTPs and branded SMS campaigns alongside encrypted, zero-download WebRTC HD video rooms hosted on private cloud.",
  pillarsSubtitle:
    "Stop losing users to slow OTP codes and stop paying recurring per-seat video fees—combine carrier-grade messaging and private browser meetings in one platform.",
  pillars: [
    {
      title: "Sub-Second OTP & Compliant Masking / Unicode SMS",
      desc: "Separate priority OTP queues from bulk promotional blasts over direct carrier routes. Supports branded sender IDs, multi-part Unicode languages, REST and SMPP v3.4 APIs, and live delivery webhooks.",
      highlight: "500k SMS / Min",
    },
    {
      title: "Zero-Download Encrypted WebRTC HD Video Meetings",
      desc: "Host branded 1080p browser video rooms with screen sharing, waiting lobbies, breakout sessions, and chat. Guests join instantly from desktop or mobile without installing apps.",
      highlight: "100% Browser WebRTC",
    },
    {
      title: "Sovereign Private Cloud & Embedded SMS-to-Meeting Flows",
      desc: "Deploy media servers and relays inside your own data center or private cloud, and send one-click SMS meeting links straight from your ERP, CRM, or telehealth portal.",
      highlight: "ISO 27001 Private Cloud",
    },
  ],
  moduleVisualOverrides: {
    0: {
      badge: "< 1s OTP REST & SMPP",
      card1Image: "/assets/products/bulk-sms-meeting/mod-01-otp-smpp-gateway.jpg",
      card1Caption: "Priority 2FA OTP Queue, SMPP v3.4 & JSON REST APIs",
      card2Role: "Backend & FinTech Developer",
      card3Stat: "< 1s OTP Dispatch",
    },
    1: {
      badge: "Masking & Unicode",
      card1Image: "/assets/products/bulk-sms-meeting/mod-02-masking-unicode.jpg",
      card1Caption: "Branded Sender IDs & Lossless Multi-Part Unicode Routing",
      card2Role: "Compliance & Brand Comms Lead",
      card3Stat: "100% Unicode Ready",
    },
    2: {
      badge: "500k/Min Bulk Studio",
      card1Image: "/assets/products/bulk-sms-meeting/mod-03-campaign-studio.jpg",
      card1Caption: "Segmented Lists, Dynamic Merge Tags & Campaign Scheduling",
      card2Role: "Marketing & CRM Operations",
      card3Stat: "500k SMS / Min",
    },
    3: {
      badge: "Carrier DLR & DND",
      card1Image: "/assets/products/bulk-sms-meeting/mod-04-dlr-dnd-filter.jpg",
      card1Caption: "Live Delivery Receipt Webhooks & Automated DND Filtering",
      card2Role: "Messaging & Deliverability Lead",
      card3Stat: "99.4% Delivery Rate",
    },
    4: {
      badge: "Zero-Install WebRTC HD",
      card1Image: "/assets/products/bulk-sms-meeting/mod-05-webrtc-rooms.jpg",
      card1Caption: "1080p Browser Audio/Video, Screen Share & Host Controls",
      card2Role: "Executive & Remote Team Host",
      card3Stat: "Zero App Downloads",
    },
    5: {
      badge: "Private SFU & TURN",
      card1Image: "/assets/products/bulk-sms-meeting/mod-06-private-sfu-turn.jpg",
      card1Caption: "Self-Hosted Media Server, Encrypted Recordings & Lobbies",
      card2Role: "CISO & Infrastructure Architect",
      card3Stat: "100% Data Sovereignty",
    },
    6: {
      badge: "SMS-to-Meeting Embed",
      card1Image: "/assets/products/bulk-sms-meeting/mod-07-sms-meeting-embed.jpg",
      card1Caption: "Auto SMS Meeting Links Inside ERP, CRM & Telehealth",
      card2Role: "Product & Operations Director",
      card3Stat: "1-Click Guest Join",
    },
    7: {
      badge: "Credit Governance",
      card1Image: "/assets/products/bulk-sms-meeting/mod-08-credit-governance.jpg",
      card1Caption: "Per-Department Credit Caps, Low-Balance Alerts & ROI Logs",
      card2Role: "IT Finance & Audit Manager",
      card3Stat: "Full Cost Visibility",
    },
  },
  ecosystem: {
    eyebrow: "Omnichannel A2P SMS & Private WebRTC",
    heading: "Built for Both",
    highlight: "Developers & Enterprise Teams",
    subtitle:
      "Send priority login OTPs and high-volume SMS campaigns alongside private-cloud, browser-based HD video meetings under your own brand.",
    tab1Label: "Developers, APIs & Security",
    tab1Items: [
      { title: "Priority REST & SMPP v3.4 SMS APIs", desc: "Send 2FA OTPs, banking alerts, and order confirmations in milliseconds on dedicated queues with JSON REST and SMPP endpoints." },
      { title: "Real-Time Carrier Delivery Receipts (DLR)", desc: "Receive live webhook callbacks showing delivered, pending, or failed status with clear operator diagnostics." },
      { title: "Compliant Masking & Multilingual Unicode", desc: "Route approved branded Sender IDs and standard numbers across mobile carriers with clean multi-part Unicode rendering." },
      { title: "Embeddable WebRTC Video Room SDK & APIs", desc: "Add branded browser video rooms inside banking, telehealth, learning, or ERP portals with no downloads." },
      { title: "Private SFU, Local TURN/STUN & API Governance", desc: "Keep audio and video traffic inside your private network with IP allowlists, token rotation, and ISO 27001 controls." },
    ],
    tab2Label: "Marketing, Teams & Collaboration",
    tab2Items: [
      { title: "Segmented Bulk SMS Campaign Builder", desc: "Upload contact lists, personalize texts with customer merge tags, and schedule seasonal or billing reminders easily." },
      { title: "Branded Board, Client & Support Meetings", desc: "Host 1080p HD meetings on your own subdomain (meet.yourcompany.com) with screen sharing, lobby approvals, chat, and host locks." },
      { title: "Automated SMS Meeting Invites & Reminders", desc: "Raise attendance for demos, consultations, and interviews using automated SMS reminders with one-click join links." },
      { title: "Encrypted Cloud/Local Meeting Recordings", desc: "Store board calls, workshops, and compliance sessions securely on your own storage with no third-party retention." },
      { title: "Department Credit Caps & DND Compliance", desc: "Track live delivery rates, team SMS budgets, low-balance alerts, and automated opt-out lists." },
    ],
    image: "/assets/products/bulk-sms-meeting/acoustic-glass-huddle-pod-in-e712e0eb.jpg",
  },
  whyChoose: [
    { title: "Isolated < 1s Priority OTP Queue", desc: "Keeps critical 2FA login codes and payment alerts separate from promotional blasts so OTPs arrive fast.", tag: "Sub-Second OTP", backTag: "Telco Routes", backTitle: "Zero OTP Congestion", backSub: "500k/min throughput backed by direct carrier routing and live delivery webhooks.", statusTag: "< 1s Dispatch" },
    { title: "Branded Masking & Lossless Unicode", desc: "Full support for registered branded Sender IDs plus clean multi-part Unicode messaging across scripts and languages.", tag: "Carrier Compliant", backTag: "Sender Trust", backTitle: "Branded Sender Trust", backSub: "Supports branded masking routes across major mobile operators alongside non-masking options.", statusTag: "100% Unicode" },
    { title: "Zero-Download Browser WebRTC", desc: "Clients, doctors, students, and executives join 1080p HD meetings via one link in any modern desktop or mobile browser.", tag: "Zero Downloads", backTag: "WebRTC SFU", backTitle: "Instant 1080p HD", backSub: "Adaptive bitrate keeps audio and video smooth even on slower mobile data links.", statusTag: "1080p HD Video" },
    { title: "Private-Cloud Data Sovereignty", desc: "Replace recurring per-seat video app subscriptions with a self-hosted platform where calls and recordings stay inside your network.", tag: "Private Cloud", backTag: "Sovereign Comms", backTitle: "Zero Data Harvesting", backSub: "Dedicated STUN/TURN relays reduce latency and bypass strict corporate firewall drops.", statusTag: "E2E Encrypted" },
    { title: "10-Minute REST & SMPP Setup", desc: "Clear JSON endpoints, sandbox keys, and ERP/e-commerce hooks let developers enable SMS and video rooms fast.", tag: "Developer First", backTag: "Open APIs", backTitle: "Plug & Communicate", backSub: "Connects cleanly with Rupantar ERP, Suffix E-Commerce, EzyComm Call Center, and custom apps.", statusTag: "REST & SMPP" },
    { title: "Transparent DLR & Spend Governance", desc: "Live delivery logs, department credit caps, and exportable audit reports stop hidden SMS billing leakage.", tag: "Live Analytics", backTag: "Governance", backTitle: "Full Audit Visibility", backSub: "Backed by ISO 9001, ISO 27001, and ISO 20000-1 certified engineering support.", statusTag: "Live DLR Logs" },
  ],
  steps: [
    { step: "01", title: "Masking Sender ID & Meeting Domain Setup", desc: "Register your branded Sender ID documents (or start with standard routes right away) and connect your custom meeting subdomain." },
    { step: "02", title: "REST/SMPP API & Private SFU Configuration", desc: "Connect SMS API keys to your apps or ERP, import contact lists, and set private-cloud lobby and recording rules." },
    { step: "03", title: "OTP Latency, DLR & HD Video QA", desc: "Verify sub-second OTP speed across carriers, Unicode rendering, delivery callbacks, and multi-user screen sharing." },
    { step: "04", title: "Go-Live & 24/7 Engineering SLA", desc: "Scale login alerts, bulk campaigns, and encrypted online meetings with live usage tracking." },
  ],
  faqs: [
    { q: "What is Suffix IT Bulk SMS & WebRTC Meeting and who uses it?", a: "It combines a high-volume Bulk SMS and OTP API gateway with encrypted, browser-based WebRTC video conferencing. Banks, FinTechs, e-commerce brands, hospitals, universities, and corporations use it for reliable messaging and private meetings." },
    { q: "How fast are login OTPs delivered, and do you support REST API and SMPP?", a: "Priority transactional queues dispatch OTPs in under 1 second, typically reaching handsets in 2 to 5 seconds. Both JSON REST APIs and high-volume SMPP v3.4 binds include live delivery webhooks." },
    { q: "Does the SMS gateway support branded Masking Sender IDs and Unicode?", a: "Yes. We help configure compliant branded Sender IDs across mobile operators, provide instant standard routes, and support multi-part Unicode text for international languages." },
    { q: "Do participants need to install an app or plugin to join WebRTC video meetings?", a: "No. Meetings run directly inside modern desktop and mobile browsers via one branded link, complete with 1080p HD audio/video, screen sharing, chat, and waiting rooms." },
    { q: "Can we self-host WebRTC video conferencing on our own private cloud or data center?", a: "Yes. The SFU media server and TURN/STUN relays run on your private cloud or on-premise data center so confidential calls and recordings remain under your control." },
    { q: "Can Bulk SMS and WebRTC rooms integrate with Rupantar ERP, e-commerce, or telehealth portals?", a: "Yes. Trigger automated OTP or order alerts from Rupantar ERP or Suffix E-Commerce, and embed video consultations with one-click SMS links straight inside healthcare, LMS, or CRM apps." },
    { q: "How fast can we activate SMS APIs and launch branded WebRTC meetings?", a: "Standard SMS APIs and cloud video rooms go live in 24 to 48 hours. Branded Sender ID approval follows carrier timelines, and full private-cloud video deployments typically complete in 1 to 2 weeks." },
  ],
  teamTags: ["SMS API + Private WebRTC", "ISO 9001 & 27001"],
  showVideoTeaser: false,
  showPortfolio: false,
};

const providentFundProfile: ProductProfile = {
  seo: {
    title: "Provident Fund Management Software (SuffixPF) — Trust Accounting & Member Portal | Suffix IT",
    description:
      "SuffixPF Provident Fund Management by Suffix IT Limited automates employee and employer contributions, separate double-entry trust ledgers, investment profit distribution, PF loans, and exit settlements.",
    keywords: [
      "provident fund management software",
      "PF management software",
      "provident fund trust accounting software",
      "SuffixPF Suffix IT",
      "PF profit distribution software",
      "provident fund loan management software",
      "employee provident fund settlement software",
      "PF and gratuity management software",
      "standalone provident fund software",
      "cloud and on-premise PF trust software",
    ],
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web, Cloud SaaS & On-Premise Server",
  },
  aboutText:
    "Provident Fund Management (SuffixPF) by Suffix IT Limited is a dedicated trust accounting and employee savings platform built for HR teams, finance departments, and PF Trustee Boards. It manages monthly employee and employer contributions, separate double-entry trust ledgers, fixed-deposit and bond investments, weighted-average annual profit distribution, member loans, service-based vesting rules, and clear exit settlements.",
  previewSummary:
    "See how Suffix IT's Provident Fund System posts monthly payroll contributions, tracks fixed-deposit and bond yields, allocates annual profit fairly across members, and issues PF certificates in seconds.",
  pillarsSubtitle:
    "Replace error-prone member spreadsheets and stressful annual trust audits with a double-entry Provident Fund platform built for complete financial clarity.",
  pillars: [
    {
      title: "Dedicated audit-recognized PF Trust Double-Entry Ledger",
      desc: "Keep trustee finances cleanly ring-fenced from company operating accounts with configurable Chart of Accounts, automated vouchers, Trial Balance, Income & Expenditure, and external audit-ready Balance Sheets.",
      highlight: "Statutory & Trustee Audit Ready",
    },
    {
      title: "Automated Investment Tracking & Weighted Profit Split",
      desc: "Monitor FDRs, Treasury Bonds, and Savings Certificates through maturity, then distribute annual investment yields fairly across hundreds or thousands of members based on weighted monthly balances.",
      highlight: "1-Click Profit Allocation",
    },
    {
      title: "Complete PF Loan, Vesting & Member Self-Service Lifecycle",
      desc: "Automate PF loan eligibility, monthly payroll recovery, service-tenure employer vesting and forfeiture rules, final exit settlements, and 24/7 online member PF balance statements.",
      highlight: "100% Member Transparency",
    },
  ],
  moduleVisualOverrides: {
    0: {
      badge: "Member & Nominee KYC",
      card1Image: "/assets/products/provident-fund/mod-01-member-kyc.jpg",
      card1Caption: "Segregated Own, Employer & Profit Opening Balances",
      card2Role: "PF Fund Administrator & HR Lead",
      card3Stat: "Verified Member Ledgers",
    },
    1: {
      badge: "Audit-Recognized Trust GL",
      card1Image: "/assets/products/provident-fund/mod-02-trust-gl.jpg",
      card1Caption: "Trustee Trial Balance, Income & Balance Sheet",
      card2Role: "PF Trust Accountant & Auditor",
      card3Stat: "Separate Trust Books",
    },
    2: {
      badge: "1-Click Payroll PF Sync",
      card1Image: "/assets/products/provident-fund/mod-03-payroll-sync.jpg",
      card1Caption: "Native Rupantar HCM or External Excel/API Posting",
      card2Role: "Payroll & Benefits Specialist",
      card3Stat: "Zero Manual Re-Entry",
    },
    3: {
      badge: "PF Loan & Auto Recovery",
      card1Image: "/assets/products/provident-fund/mod-04-pf-loans.jpg",
      card1Caption: "Eligibility Caps, Approvals & Monthly Deductions",
      card2Role: "Trustee Loan Committee",
      card3Stat: "Auto-Tracked Installments",
    },
    4: {
      badge: "FDR & Bond Yield Engine",
      card1Image: "/assets/products/provident-fund/mod-05-fdr-yields.jpg",
      card1Caption: "FDR, Treasury Bond & Maturity Portfolio Register",
      card2Role: "Trust Treasury & Investment Lead",
      card3Stat: "Live Maturity Alerts",
    },
    5: {
      badge: "Pro-Rata Profit Split",
      card1Image: "/assets/products/provident-fund/mod-06-profit-distribution.jpg",
      card1Caption: "Weighted-Average Annual Investment Profit Allocation",
      card2Role: "Trust Treasury & Finance Controller",
      card3Stat: "1-Click Annual Yield",
    },
    6: {
      badge: "Vesting, Forfeiture & Exit",
      card1Image: "/assets/products/provident-fund/mod-07-vesting-exit.jpg",
      card1Caption: "Service-Year Slabs, Final Payout & PF Certificates",
      card2Role: "HR Separation & Finance Controller",
      card3Stat: "Zero Settlement Disputes",
    },
    7: {
      badge: "24/7 Member Portal",
      card1Image: "/assets/products/provident-fund/mod-08-member-portal.jpg",
      card1Caption: "Live Own, Employer & Profit Balances on Web & Mobile",
      card2Role: "Employees & Fund Members",
      card3Stat: "100% Member Transparency",
    },
  },
  ecosystem: {
    eyebrow: "Statutory Trust & Fund Governance",
    heading: "Built for Both",
    highlight: "Trustees, Finance & Members",
    subtitle:
      "Give Trustee Boards and Accounts audit-proof double-entry trust books while empowering employees with transparent real-time visibility into their savings and benefits.",
    tab1Label: "Trustees & Accounts Team",
    tab1Items: [
      { title: "Separate Audit-Recognized Trust Accounting", desc: "Maintain a dedicated double-entry Chart of Accounts, journal vouchers, Trial Balance, and Balance Sheet independent of corporate books." },
      { title: "Automated Monthly Contribution Posting", desc: "Sync employee and employer PF matching directly from Rupantar HCM & Payroll or validated Excel/API feeds from any payroll system." },
      { title: "FDR, Bond & Investment Portfolio Register", desc: "Track bank FDRs, Treasury Bonds, and Savings Certificates with interest accrual schedules, renewal reminders, and encashment entries." },
      { title: "Weighted-Average Annual Profit Distribution", desc: "Allocate periodic or year-end net investment profit proportionally across member accounts based on exact monthly balance weightages." },
      { title: "Vesting Slabs, Forfeiture & Exit Settlements", desc: "Apply tenure-based employer contribution refund rules, deduct active PF loan balances, and post forfeiture transfers automatically." },
    ],
    tab2Label: "Employees & HR Administration",
    tab2Items: [
      { title: "24/7 Member Self-Service PF Portal", desc: "Employees view live own contribution, employer match, accumulated profit, and active loan balances without emailing HR." },
      { title: "Digital PF Loan Applications & Approvals", desc: "Submit PF loan requests online with automated balance-cap checks, service-year verification, and multi-tier trustee approvals." },
      { title: "Downloadable Annual PF Certificates", desc: "Generate branded PDF yearly fund statements and tax-ready contribution certificates for active and exiting employees." },
      { title: "Nominee & Beneficiary Management", desc: "Store verified nominee shares, national ID records, and updated beneficiary declarations securely in member profiles." },
      { title: "Transparent Final Settlement Breakdown", desc: "Produce clear, itemized exit settlement statements showing every unit of contribution, accrued profit, employer vesting, and loan recovery." },
    ],
    image: "/assets/products/provident-fund/ecosystem.jpg",
  },
  whyChoose: [
    { title: "Audit-Recognized Trust Accounting", desc: "A dedicated double-entry trust ledger produces clean Trial Balances, Income & Expenditure reports, and Balance Sheets for external financial audits.", tag: "Trust Ledger", backTag: "Statutory Governance", backTitle: "Audit-Ready Trust Books", backSub: "Kept strictly separate from company operating accounts to satisfy recognized trust audit standards.", statusTag: "100% Auditable" },
    { title: "Works Standalone or With Payroll", desc: "Syncs natively with Rupantar HCM & Payroll and also ingests monthly contribution sheets via Excel/CSV or REST API from any third-party payroll.", tag: "Flexible Integration", backTag: "Automation", backTitle: "Zero Manual Posting", backSub: "Eliminates hours of error-prone spreadsheet copy-pasting across hundreds of member ledgers.", statusTag: "Instant Sync" },
    { title: "Fair Weighted Profit Distribution", desc: "Tracks FDRs, Treasury Bonds, and savings instruments to compute exact pro-rata annual profit per member in one verified run.", tag: "Pro-Rata Yield Math", backTag: "Investments", backTitle: "Accurate Profit Allocation", backSub: "Handles mid-year joiners, withdrawals, and varying monthly contribution balances cleanly.", statusTag: "Zero Errors" },
    { title: "Configurable Vesting & Forfeiture", desc: "Define your trust deed's exact service-year slabs (e.g., 1–3, 3–5, 5+ years) so exit settlements and forfeiture accounts calculate automatically.", tag: "Trust Deed Rules", backTag: "Settlements", backTitle: "Dispute-Free Final Payouts", backSub: "Automatically nets out outstanding PF loan principal and accrued interest on separation.", statusTag: "Policy Compliant" },
    { title: "End-to-End PF Loan Lifecycle", desc: "Controls maximum borrowing percentage, service eligibility, interest schedules, early payoffs, and automated monthly payroll installment recovery.", tag: "PF Loans", backTag: "Member Lending", backTitle: "Automated Loan Recovery", backSub: "Keeps member loan ledgers 100% reconciled with monthly payroll deductions.", statusTag: "Auto-Tracked" },
    { title: "Transparent Member Self-Service", desc: "Builds employee confidence with live online balance visibility, contribution histories, loan status, and downloadable annual PF certificates.", tag: "Employee Trust", backTag: "Member Portal", backTitle: "Instant PF Statements", backSub: "Cuts routine HR balance-inquiry tickets while keeping sensitive records ISO 27001 encrypted.", statusTag: "24/7 Portal" },
  ],
  steps: [
    { step: "01", title: "Trust Deed Rules & Chart of Accounts Setup", desc: "We configure your audit-recognized PF trust deed rules, contribution percentages, loan limits, vesting slabs, and trust Chart of Accounts." },
    { step: "02", title: "Historical Balance & Investment Migration", desc: "Clean import and reconciliation of member opening balances (own, employer, profit), active PF loans, and existing FDR/bond portfolios." },
    { step: "03", title: "Payroll Link & Parallel Audit Check", desc: "Connect monthly Rupantar HCM or Excel payroll feeds and verify sample profit distribution and settlement statements with your accounts team." },
    { step: "04", title: "Go-Live, Member Portal & Ongoing Support", desc: "Launch automated monthly postings, 24/7 employee PF statement access, and ISO 20000-1 backed in-house engineering support." },
  ],
  faqs: [
    { q: "What is Suffix IT's Provident Fund Management System (SuffixPF) built for?", a: "Provident Fund Management (SuffixPF) by Suffix IT Limited is a dedicated platform for HR teams, accounts departments, and PF Trustee Boards to automate employee and employer PF contributions, Audit-Recognized Trust accounting, investment profit distribution, PF loans, and employee exit settlements." },
    { q: "Does it support separate Provident Fund Trust accounting and external financial audits?", a: "Yes. It runs a dedicated double-entry accounting ledger exclusively for the Provident Fund Trust, generating Trial Balances, Income & Expenditure accounts, Balance Sheets, forfeiture ledgers, and permanent audit logs required by external auditors and trust regulations." },
    { q: "Can the Provident Fund software run standalone or integrate with our existing payroll?", a: "Both. It connects natively with Rupantar HCM & Payroll and Rupantar ERP, and can also run completely standalone by importing monthly contribution and loan-recovery sheets via Excel/CSV or REST API from any third-party HR/payroll system." },
    { q: "How does annual investment profit or interest distribution work?", a: "You record your trust's FDRs, Treasury Bonds, and other investments along with earned returns. At fiscal year-end (or any chosen period), the system calculates each member's weighted monthly balance and distributes net profit proportionally across all member accounts in one click." },
    { q: "How are tenure-based employer vesting, forfeiture, and final exit settlements handled?", a: "You configure your organization's exact trust-deed refund policies by service years or months (for example, partial vesting after 3 years and full vesting after 5 years). When an employee resigns or retires, the system automatically computes own share, vested employer share, accrued profit, forfeiture amount, and any pending PF loan adjustment." },
    { q: "Can employees check their PF balance, apply for PF loans, and download statements themselves?", a: "Yes. Through the secure Member Self-Service Portal, employees can view their accumulated own contribution, employer match, and profit balances in real time, submit online PF loan applications, and download official annual PF certificates." },
    { q: "How long does it take to migrate from Excel PF sheets and go live?", a: "Most organizations migrate historical member balances, active loans, and FDR schedules from Excel and go live within 2 to 3 weeks, with full balance reconciliation verified alongside your accounts team before launch." },
  ],
  teamTags: ["Statutory Trust Compliant", "ISO 9001 & 27001"],
  showVideoTeaser: false,
  showPortfolio: false,
};

const inventoryProfile: ProductProfile = {
  seo: {
    title: "Inventory & Requisition Management Software — Multi-Warehouse & Barcode | Suffix IT",
    description:
      "Rupantor Inventory & Requisition Management by Suffix IT Limited connects multi-warehouse stock tracking, digital store requisitions, manager approvals, barcode receiving, and FIFO valuation.",
    keywords: [
      "inventory management software",
      "inventory and requisition management software",
      "multi-warehouse inventory software",
      "store requisition and approval software",
      "barcode inventory tracking software",
      "FIFO stock valuation software",
      "warehouse and GRN management software",
      "inter-warehouse stock transfer software",
      "Rupantor Inventory Suffix IT",
      "cloud and on-premise warehouse software",
    ],
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Mobile, Cloud SaaS & On-Premise Server",
  },
  aboutText:
    "Inventory & Requisition Management (Rupantor Inventory) by Suffix IT Limited is a centralized warehouse and material-control platform built for manufacturing plants, distributors, retail chains, and multi-branch offices. It connects live multi-warehouse stock visibility, paperless department requisitions, multi-level approvals, barcode receiving (GRN), FIFO/FEFO batch tracking, inter-branch transfers, and automated financial valuation.",
  previewSummary:
    "See how Rupantor Inventory turns paper store indents into approved digital requisitions, verifies barcode GRNs across warehouses, and updates FIFO stock valuation in real time.",
  pillarsSubtitle:
    "Stop stock shrinkage, unauthorized store withdrawals, and sudden production stockouts with an auditable inventory and requisition platform built for multi-location control.",
  pillars: [
    {
      title: "Paperless Store Requisition, Approval & Issuance Control",
      desc: "Digitize the complete Requisition → Manager Approval → Purchase Indent / PO → GRN → Store Issue & Gate Pass lifecycle so zero items leave the store without authorization.",
      highlight: "Zero Unauthorized Issue",
    },
    {
      title: "Real-Time Multi-Warehouse, Barcode & Batch Traceability",
      desc: "Track live quantities, rack/bin locations, serial numbers, and expiry dates across central hubs, factory stores, and regional depots using standard barcode scanners and mobile devices.",
      highlight: "99.8% Stock Accuracy",
    },
    {
      title: "FIFO / Weighted-Average Valuation & Automated Reorders",
      desc: "Protect working capital with automated min/max reorder alerts, dead-stock reports, multi-UOM conversions, and real-time COGS valuation posted straight into Rupantar ERP.",
      highlight: "Audit-Ready Valuation",
    },
  ],
  moduleVisualOverrides: {
    0: {
      badge: "Multi-Warehouse & Bin Map",
      card1Image: "/assets/products/rupantor-inventory/mod-01-warehouses.jpg",
      card1Caption: "Live Stock Across Central Hubs, Plants & Depots",
      card2Role: "Warehouse & Distribution Manager",
      card3Stat: "Unlimited Locations",
    },
    1: {
      badge: "Digital Requisition Flow",
      card1Image: "/assets/products/rupantor-inventory/mod-02-requisitions.jpg",
      card1Caption: "Indent Submission, Budget Cap & Tiered Approvals",
      card2Role: "Department Head & Store Controller",
      card3Stat: "3x Faster Store Issue",
    },
    2: {
      badge: "Barcode GRN & Receiving",
      card1Image: "/assets/products/rupantor-inventory/mod-03-barcode-grn.jpg",
      card1Caption: "Scanner-Verified Receiving & QC Inspection Notes",
      card2Role: "Storekeeper & Receiving Officer",
      card3Stat: "Zero Manual Shrinkage",
    },
    3: {
      badge: "Store Issue & Gate Pass",
      card1Image: "/assets/products/rupantor-inventory/mod-04-batch-expiry.jpg",
      card1Caption: "Numbered Gate Passes & Verified Material Issuance",
      card2Role: "Store Controller & Security Desk",
      card3Stat: "100% Authorized Issue",
    },
    4: {
      badge: "Inter-Branch Transfers",
      card1Image: "/assets/products/rupantor-inventory/mod-05-transfers.jpg",
      card1Caption: "In-Transit Challans & Depot Transfer Reconciliation",
      card2Role: "Distribution & Logistics Lead",
      card3Stat: "Zero Transit Leakage",
    },
    5: {
      badge: "FIFO / FEFO & Batch Control",
      card1Image: "/assets/products/rupantor-inventory/mod-06-consignment.jpg",
      card1Caption: "Batch Expiry Alerts, Serials & Recall Traceability",
      card2Role: "Quality & Inventory Analyst",
      card3Stat: "Zero Expiry Waste",
    },
    6: {
      badge: "Smart Reorder & Multi-UOM",
      card1Image: "/assets/products/rupantor-inventory/mod-07-cycle-count.jpg",
      card1Caption: "Min/Max Safety-Stock Triggers & Unit Conversions",
      card2Role: "Procurement & Supply Planner",
      card3Stat: "Zero Stockouts",
    },
    7: {
      badge: "Blind Cycle Counts",
      card1Image: "/assets/products/rupantor-inventory/mod-08-reorder-alerts.jpg",
      card1Caption: "Physical Stock Audits & Variance Adjustment Trails",
      card2Role: "Internal Audit & Operations Lead",
      card3Stat: "100% Variance Trail",
    },
    8: {
      badge: "FIFO Valuation & ERP GL",
      card1Image: "/assets/products/rupantor-inventory/mod-09-cogs-gl.jpg",
      card1Caption: "Live FIFO/Weighted-Avg Costing & Auto-Posted GL",
      card2Role: "Finance & Inventory Controller",
      card3Stat: "Live COGS & Stock GL",
    },
  },
  ecosystem: {
    eyebrow: "Multi-Warehouse & Requisition Control",
    heading: "Built for Both",
    highlight: "Store Teams & Procurement",
    subtitle:
      "Unify internal stock requisitions, multi-tier approvals, barcode-verified receiving, inter-branch transfers, and live FIFO inventory valuation on one platform.",
    tab1Label: "Warehouse & Store Operations",
    tab1Items: [
      { title: "Multi-Warehouse, Rack & Bin Tracking", desc: "Locate exact available, reserved, and in-transit stock across central distribution hubs, plant warehouses, and regional depots." },
      { title: "Barcode & QR Scanning for GRN & Issue", desc: "Verify Goods Receipt Notes, picking lists, store issuances, and physical cycle counts with handheld USB/Bluetooth scanners." },
      { title: "Inter-Warehouse Transfers & Gate Passes", desc: "Track stock moving between depots and outlets with numbered challans, gate passes, receiver sign-off, and transit variance logs." },
      { title: "Batch, Serial & Expiry (FIFO / FEFO)", desc: "Enforce first-expired-first-out picking and receive proactive alerts before perishable or warranty-tracked items expire." },
      { title: "Blind Physical Audits & Adjustments", desc: "Schedule periodic cycle counts, compare physical vs. system stock, and route write-offs through formal audit approval." },
    ],
    tab2Label: "Requisitions, Procurement & Finance",
    tab2Items: [
      { title: "Digital Department Requisitions & Approvals", desc: "Departments submit material or office-supply requisitions online with automated budget checks and multi-level approval chains." },
      { title: "Min/Max Safety Stock & Reorder Alerts", desc: "Trigger instant low-stock notifications and convert approved shortfalls straight into Purchase Indents or POs." },
      { title: "Multi-UOM Packaging Conversions", desc: "Purchase in cartons, rolls, or metric tons and issue in pieces, meters, or kilograms with automated conversion factors." },
      { title: "FIFO & Weighted-Average Stock Valuation", desc: "Calculate accurate real-time COGS and inventory asset value synced automatically with Rupantar ERP General Ledger." },
      { title: "Slow-Mover, Dead-Stock & Aging Analytics", desc: "Spot dormant inventory tying up cash flow and optimize reorder quantities across every warehouse." },
    ],
    image: "/assets/products/rupantor-inventory/ecosystem.jpg",
  },
  whyChoose: [
    { title: "Paperless Requisition Governance", desc: "Replaces lost paper indent slips with structured online requisition submissions, role-based approvals, and verified store issuance.", tag: "Paperless Indents", backTag: "Approval Control", backTitle: "3x Faster Fulfillment", backSub: "Managers review and approve store requests from web or mobile in seconds.", statusTag: "Full Audit Trail" },
    { title: "Zero Phantom Stock & Shrinkage", desc: "Barcode-verified GRNs, transfer challans, gate passes, and blind cycle counts keep physical shelves aligned with live software figures.", tag: "Live Accuracy", backTag: "Store Control", backTitle: "Every Unit Accounted", backSub: "Complete chronological bin-card history from vendor arrival to final issue.", statusTag: "99.8% Accuracy" },
    { title: "FIFO, FEFO, Batch & Serial Tracking", desc: "Built-in lot traceability for FMCG, pharmaceuticals, apparel and textiles, electronics, and industrial spare-part warehouses.", tag: "Batch & Serial", backTag: "Traceability", backTitle: "Zero Expiry Loss", backSub: "Automated expiry alerts and batch recall logs protect margins and compliance.", statusTag: "FIFO / FEFO Ready" },
    { title: "Smart Min/Max Reorder Automation", desc: "Configurable warehouse reorder thresholds warn procurement early so factory lines and retail shelves never run dry.", tag: "Smart Reorder", backTag: "Supply Planning", backTitle: "Zero Stockouts", backSub: "Converts approved low-stock triggers straight into purchase requisitions.", statusTag: "Proactive Alerts" },
    { title: "Multi-UOM & Complex Conversions", desc: "Seamlessly handle bulk receiving and granular store issuance across cartons, boxes, dozens, kilograms, liters, and pieces.", tag: "Multi-UOM", backTag: "Operational Fit", backTitle: "Zero Manual Math", backSub: "Eliminates unit-conversion mistakes during factory floor and branch transfers.", statusTag: "Any UOM Rule" },
    { title: "Real-Time Valuation & ERP Integration", desc: "Run standalone or natively synced with Rupantar ERP, Smart POS, and ODMS for instant FIFO/Weighted-Average GL valuation.", tag: "ERP Connected", backTag: "Financial Accuracy", backTitle: "Live Stock Value", backSub: "Available as managed ISO 27001 Cloud SaaS or private On-Premise server.", statusTag: "Audit Ready" },
  ],
  steps: [
    { step: "01", title: "Warehouse, Bin & Requisition Mapping", desc: "We configure your warehouses, storage zones, racks and bins, item categories, multi-UOM rules, and department approval matrices." },
    { step: "02", title: "Opening Stock & Barcode Setup", desc: "Clean import of SKU masters, opening stock quantities, batch/expiry dates, and thermal barcode label mapping." },
    { step: "03", title: "Store & Procurement Team Training", desc: "Hands-on training for storekeepers, department requesters, and approvers using live GRN, issue, and transfer workflows." },
    { step: "04", title: "Go-Live, Cycle Counts & Local SLA", desc: "Launch real-time multi-warehouse tracking with physical audit templates and 24/7 in-house engineering support." },
  ],
  faqs: [
    { q: "What is Rupantor Inventory & Requisition Management designed for?", a: "Rupantor Inventory & Requisition Management by Suffix IT Limited is a centralized stock and material-control system built for manufacturing plants, distributors, retail chains, and corporate offices to manage multi-warehouse inventory, internal store requisitions, approval workflows, barcode GRNs, and stock distribution." },
    { q: "How does the internal store requisition and approval workflow operate?", a: "Department staff submit item requisitions online specifying cost center and purpose. Department heads or procurement managers approve within configured budget limits, and storekeepers issue stock against the approved digital indent with an automated gate pass and audit trail." },
    { q: "Does it support multi-warehouse stock transfers and in-transit tracking?", a: "Yes. You can manage unlimited central hubs, plant warehouses, and regional branches with numbered transfer notes, in-transit visibility, receiver verification, and variance logging." },
    { q: "Are USB/Bluetooth barcode scanners, thermal label printers, and mobile counting supported?", a: "Yes. Standard 1D/2D USB and Bluetooth barcode scanners, thermal sticker printers, and mobile browsers work out of the box for supplier GRN receiving, warehouse picking, branch transfers, and physical stock-taking." },
    { q: "Does the software support FIFO, FEFO, batch expiry, and multi-UOM conversions?", a: "Yes. It supports both FIFO and Weighted Average stock valuation, FEFO expiry-first picking alerts, serial/warranty tracking, and automatic unit-of-measure conversions such as purchasing in cartons or tons and issuing in pieces or kilograms." },
    { q: "Can Inventory & Requisition Management run standalone or connect with Rupantar ERP and Smart POS?", a: "Both. You can deploy it standalone for store and requisition control, or connect it natively with Rupantar ERP General Ledger, Smart POS retail counters, and ODMS distributor orders for end-to-end financial and supply-chain sync." },
    { q: "Is it available on Cloud and On-Premise, and how fast is deployment?", a: "Yes—choose managed ISO 27001 Cloud SaaS or private On-Premise deployment on your own server. Most multi-warehouse setups import opening stock and go live within 2 to 4 weeks." },
  ],
  teamTags: ["FIFO & Barcode Ready", "ISO 9001 & 27001"],
  showVideoTeaser: false,
  showPortfolio: false,
};

const odmsProfile: ProductProfile = {
  seo: {
    title: "Order & Distributor Management Software (ODMS / DMS) — Dealers, Credit & Dispatch | Suffix IT",
    description:
      "Suffix IT ODMS streamlines FMCG, agro, pharma, and manufacturing distribution with a 24/7 dealer portal, credit-limit holds, trade schemes, claim notes, and live FFMS and ERP sync.",
    keywords: [
      "distributor management software",
      "DMS software FMCG",
      "order and distributor management system ODMS",
      "dealer portal software",
      "primary and secondary sales tracking software",
      "distributor credit limit and aging software",
      "trade scheme bonus and claim settlement DMS",
      "delivery dispatch and ePOD software",
      "FMCG depot dispatch software",
      "Suffix IT ODMS distributor management",
    ],
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Mobile Dealer Portal (Android/iOS), Cloud SaaS & On-Premise",
  },
  aboutText:
    "Order & Distributor Management (ODMS) by Suffix IT Limited is a Distributor Management System (DMS) built for FMCG manufacturers, agro and building-material brands, pharmaceutical companies, and regional distribution networks. Dealers place orders online anytime, credit limits block risky dispatches automatically, trade schemes apply cleanly at billing, and live channel stock syncs straight with Field Force (FFMS) and Rupantar ERP.",
  previewSummary:
    "See how Suffix IT ODMS lets dealers order online, enforces credit limits automatically, settles trade claims cleanly, prints compliant dispatch notes, and syncs live stock with FFMS and Rupantar ERP.",
  pillarsSubtitle:
    "End chat-based order mistakes, overdue credit losses, and slow promotion claim disputes with one system connecting plants, depots, and dealers.",
  pillars: [
    {
      title: "24/7 Dealer Order Portal & Automated Credit Guardrails",
      desc: "Replace error-prone phone and chat orders with a mobile dealer portal showing live ledgers while automatically holding dispatches that exceed credit caps or overdue aging rules.",
      highlight: "3x Faster Dispatch",
    },
    {
      title: "Trade Scheme Engine & Automated Claim Settlements",
      desc: "Apply volume slabs, bonus goods, and regional promotions accurately at billing. Verified claim notes for promos, transit damage, and expiry settle faster without tying up dealer cash.",
      highlight: "Zero Claim Disputes",
    },
    {
      title: "Compliant Dispatch Notes, Depot Transit & FFMS/ERP Sync",
      desc: "Route orders to the closest regional depot using live FEFO/FIFO stock, print compliant dispatch notes with signed ePOD, and link primary shipments to Field Force (FFMS) retail sell-through.",
      highlight: "Primary + Secondary",
    },
  ],
  moduleVisualOverrides: {
    0: {
      badge: "24/7 Dealer Portal",
      card1Image: "/assets/products/odms/mod-01-dealer-portal.jpg",
      card1Caption: "Mobile & Web Primary Orders, Price Lists & Live Ledgers",
      card2Role: "Regional Distributor & Dealer",
      card3Stat: "Zero Manual Entry",
    },
    1: {
      badge: "Auto Credit Guardrails",
      card1Image: "/assets/products/odms/mod-02-credit-aging.jpg",
      card1Caption: "Credit Caps, 30/60/90-Day Aging Holds & Overrides",
      card2Role: "Credit Control & Finance Lead",
      card3Stat: "Protected Receivables",
    },
    2: {
      badge: "Trade Schemes & Slabs",
      card1Image: "/assets/products/odms/mod-03-trade-schemes.jpg",
      card1Caption: "Volume Rebates, Buy-X-Get-Y Bonus & Territory Promos",
      card2Role: "Trade Marketing Manager",
      card3Stat: "100% Promo Accuracy",
    },
    3: {
      badge: "Digital Claim Notes",
      card1Image: "/assets/products/odms/mod-04-claim-settlements.jpg",
      card1Caption: "Verified Scheme, Transit Damage & Expiry Claim Notes",
      card2Role: "Commercial & Claims Auditor",
      card3Stat: "Zero Claim Disputes",
    },
    4: {
      badge: "Depot Load Sheets",
      card1Image: "/assets/products/odms/mod-05-depot-loadsheets.jpg",
      card1Caption: "Multi-Depot FEFO Allocation & Truck Load Sheets",
      card2Role: "Depot & Logistics Dispatcher",
      card3Stat: "3x Faster Dispatch",
    },
    5: {
      badge: "Delivery Challan & ePOD",
      card1Image: "/assets/products/odms/mod-06-challan-epod.jpg",
      card1Caption: "Compliant Delivery Challans & Signed Electronic POD",
      card2Role: "Distribution Fleet Lead",
      card3Stat: "Live Transit Tracking",
    },
    6: {
      badge: "Distributor Warehouse Stock",
      card1Image: "/assets/products/odms/mod-07-godown-stock.jpg",
      card1Caption: "Live Dealer Warehouse Stock & Batch Expiry Visibility",
      card2Role: "Channel Inventory Analyst",
      card3Stat: "Zero Dealer Stockouts",
    },
    7: {
      badge: "Secondary FFMS Bridge",
      card1Image: "/assets/products/odms/mod-08-secondary-ffms.jpg",
      card1Caption: "Primary Shipments + Secondary SR Sell-Through Sync",
      card2Role: "National Sales Manager",
      card3Stat: "360° Channel Stock",
    },
    8: {
      badge: "Territory KPIs & ERP GL",
      card1Image: "/assets/products/odms/mod-09-territory-erp.jpg",
      card1Caption: "Territory Velocity Scorecards & Automated GL Posting",
      card2Role: "Supply Chain & CFO Team",
      card3Stat: "Live Channel ROI",
    },
  },
  ecosystem: {
    eyebrow: "Primary & Secondary Distribution Management (DMS)",
    heading: "Built for Both",
    highlight: "Brands & Regional Distributors",
    subtitle:
      "Give dealers an easy 24/7 ordering and ledger portal while supply-chain, depot, and finance teams maintain credit control, promo accuracy, and live channel visibility.",
    tab1Label: "Distributors, Dealers & Sales",
    tab1Items: [
      { title: "24/7 Web & Mobile Dealer Self-Service Portal", desc: "Distributors submit primary replenishment orders, view live stock availability, and track dispatch status anytime." },
      { title: "Automated Trade Schemes, Slabs & Bonus Goods", desc: "Volume rebates, combo packs, and bonus items calculate automatically at billing with zero manual math." },
      { title: "Live Dealer Ledger, Invoices & Credit Balance", desc: "Dealers check available credit, overdue aging, receipts, and credit notes online without calling accounts." },
      { title: "Digital Delivery Note & Electronic POD", desc: "Track dispatched trucks, partial deliveries, shortage notes, and signed electronic Proof of Delivery from loading bay to warehouse." },
      { title: "Distributor Warehouse Stock & FFMS Sell-Through", desc: "Match dealer inventory with Field Force (FFMS) secondary orders and route sales to prevent stockouts or overstocking." },
    ],
    tab2Label: "Brand Supply Chain, Depots & Finance",
    tab2Items: [
      { title: "Automated Credit Limit & Overdue Aging Holds", desc: "Hold risky dispatches automatically when a dealer exceeds credit ceilings or overdue invoice limits, with logged exception approvals." },
      { title: "Smart Multi-Depot Allocation & Dispatch Notes", desc: "Assign orders to the closest regional depot using FEFO/FIFO batch stock and print compliant dispatch notes in one click." },
      { title: "Fast Scheme, Damage & Expiry Claim Settlement", desc: "Generate verified claim notes from real secondary sales and damaged returns instead of slow manual spreadsheet audits." },
      { title: "Regional Territory & Dealer Scorecards", desc: "Compare distributors live by target achievement, product mix, collection speed, and inactive-account risk." },
      { title: "Bi-Directional Rupantar ERP & Accounting Sync", desc: "Push price updates cleanly and post primary invoices, trade discounts, tax entries, and dealer collections straight into your accounting system." },
    ],
    image: "/assets/products/odms/ecosystem.jpg",
  },
  whyChoose: [
    { title: "Distributor-First Self-Service UX", desc: "Removes duplicate order entry so dealers adopt ODMS quickly—placing orders, downloading invoices, and checking balances takes seconds.", tag: "High Adoption", backTag: "Dealer Portal", backTitle: "3x Faster Order-to-Cash", backSub: "Replaces messy phone and chat orders with clean web and mobile ordering.", statusTag: "Zero Order Errors" },
    { title: "Airtight Credit & Aging Guardrails", desc: "Stop bad debt before trucks leave the depot using automatic credit caps, overdue day locks, and returned-check alerts.", tag: "Credit Control", backTag: "Risk Governance", backTitle: "Protected Receivables", backSub: "Full audit trail for every approved credit override across sales territories.", statusTag: "Auto Credit Block" },
    { title: "Zero-Dispute Schemes & Claims", desc: "Handles complex volume slabs, free goods, and automated promo or expiry claim settlements without tying up dealer cash.", tag: "Automated Claims", backTag: "Trade Promos", backTitle: "100% Scheme Precision", backSub: "Links every dealer claim to verified secondary sales to reduce claim leakage.", statusTag: "Fast Settlement" },
    { title: "Compliant Dispatch Notes & Depot Logistics", desc: "Prints compliant dispatch notes, truck load sheets, and verified ePOD logs across multiple regional depots.", tag: "Compliance Ready", backTag: "Dispatch Control", backTitle: "Live Transit Proof", backSub: "Settles short-delivery and transit-damage questions with timestamped digital POD.", statusTag: "Audit Compliant" },
    { title: "Unified Primary + Secondary Stack", desc: "Connects directly with Suffix IT Field Force (FFMS) and Rupantor Inventory for clear plant-to-dealer-to-retail visibility.", tag: "FFMS Connected", backTag: "360° Channel", backTitle: "End Blind Spots", backSub: "See real retail sell-through and dealer warehouse expiry dates in one dashboard.", statusTag: "Primary + Secondary" },
    { title: "Resilient ERP & Accounting Sync", desc: "Integrates natively with Rupantar ERP or via reliable REST APIs with existing enterprise accounting systems.", tag: "Bi-Directional ERP", backTag: "Enterprise Scale", backTitle: "Live Price & GL Sync", backSub: "Backed by ISO 9001, ISO 27001, and ISO 20000-1 certified engineering support.", statusTag: "99.9% Uptime" },
  ],
  steps: [
    { step: "01", title: "Distributor Master, Territories & Credit Setup", desc: "Import dealer profiles, regional territory hierarchies, credit limits, overdue aging rules, and opening account balances." },
    { step: "02", title: "SKU Pricing, Trade Schemes & Tax Rules", desc: "Set up regional trade price tiers, volume slabs, bonus goods, claim approval steps, and compliant dispatch templates." },
    { step: "03", title: "Depot, FFMS & ERP Bi-Directional Bridge", desc: "Link regional warehouses, FEFO/FIFO batch stock, Field Force (FFMS) secondary sales, and Rupantar ERP or accounting APIs." },
    { step: "04", title: "Dealer Onboarding & Regional Go-Live", desc: "Launch web and mobile dealer portals with clear multilingual quick guides and live territory dispatch scorecards." },
  ],
  faqs: [
    { q: "What is Suffix IT Order & Distributor Management (ODMS) and who uses it?", a: "Suffix IT ODMS is a Distributor Management System built for FMCG, food and beverage, agro, building-material, consumer electronics, and pharmaceutical brands. It handles dealer profiles, primary orders, credit limits, trade schemes, depot dispatch, and secondary stock." },
    { q: "Can distributors place orders and check credit balances themselves 24/7?", a: "Yes. Authorized distributors log into a secure web and mobile portal to place orders, browse active promotions, download invoices and dispatch notes, check credit limits, and track deliveries anytime." },
    { q: "How does ODMS prevent dispatching stock to overdue or high-risk distributors?", a: "Before invoicing or dispatch, ODMS checks each dealer's credit cap, overdue aging buckets (such as 30, 60, or 90 days), and returned-check flags. Risky orders stay on hold until authorized management approves." },
    { q: "How are trade schemes, bonus goods, and distributor claim settlements handled?", a: "The scheme engine applies volume slabs, percentage discounts, bundle offers, and bonus items automatically at billing. Promo, transit damage, and expiry claims are checked against real sales and settled via digital credit notes." },
    { q: "Does ODMS produce compliant dispatch notes and track depot deliveries?", a: "Yes. Depot teams assign orders using FIFO or FEFO batch stock, print load sheets and compliant dispatch notes in one click, and log partial shipments with signed electronic Proof of Delivery." },
    { q: "Does ODMS connect with Field Force (FFMS), Rupantor Inventory, and external ERPs?", a: "Yes. ODMS links directly with Suffix IT Field Force (FFMS), Rupantor Inventory, and Rupantar ERP. Open REST APIs also connect cleanly with existing third-party ERP and accounting systems." },
    { q: "How fast can we roll out ODMS across our distributor network?", a: "Most regional and national brands import dealer records, configure credit and promo rules, link depots, and launch the portal within 3 to 5 weeks." },
  ],
  teamTags: ["Primary + Secondary DMS", "ISO 9001 & 27001"],
  showVideoTeaser: false,
  showPortfolio: false,
};

const consumerSurveyProfile: ProductProfile = {
  seo: {
    title: "Consumer Contact & Survey Software — Offline CAPI, SMS/IVR & NPS | Suffix IT",
    description:
      "Consumer Contact & Survey Management by Suffix IT Limited pairs a consumer CRM with offline mobile CAPI surveys, GPS fraud checks, SMS and voice polls, and live NPS/CSAT analytics.",
    keywords: [
      "consumer survey software",
      "mobile CAPI field data collection software",
      "customer feedback NPS CSAT software",
      "consumer contact management and survey CRM",
      "offline mobile survey app",
      "SMS and IVR voice survey platform",
      "retail audit and market research software",
      "field survey data collection software",
      "anti-fraud GPS verified survey software",
      "Suffix IT Consumer Contact and Survey",
    ],
    applicationCategory: "BusinessApplication",
    operatingSystem: "Android, iOS, Web, Cloud SaaS & Private On-Premise",
  },
  aboutText:
    "Consumer Contact & Survey Management by Suffix IT Limited is a contact database and omnichannel survey platform for brands, market research agencies, banks, telecoms, and nonprofits. Keep deduplicated customer records, run offline mobile field interviews with GPS and speed audits, launch SMS or voice polls, and monitor live satisfaction dashboards.",
  previewSummary:
    "See how Suffix IT organizes consumer contacts, collects offline GPS-verified field surveys and SMS/IVR polls, flags rushed entries, and streams live NPS and CSAT dashboards.",
  pillarsSubtitle:
    "Stop fake field interviews, scattered contact spreadsheets, and slow manual data cleanup with one secure platform for outreach, field capture, and live feedback.",
  pillars: [
    {
      title: "Unified Consumer Contact CRM & Longitudinal History",
      desc: "Keep deduplicated consumer profiles, demographic tags, opt-in consent logs, and past survey answers inside one ISO 27001 database so context is never lost between campaigns.",
      highlight: "1 Unified Contact Hub",
    },
    {
      title: "Offline Mobile CAPI + Anti-Curbstoning GPS & Speed Audits",
      desc: "Run multilingual branching surveys offline on budget Android devices in low-signal regions, backed by GPS pins, live camera proof, and automatic interview-speed checks.",
      highlight: "Zero Fake Interviews",
    },
    {
      title: "SMS & IVR Voice Polls + Real-Time NPS/CSAT",
      desc: "Reach smartphone and feature-phone users alike through branded SMS links and automated voice polls while watching regional NPS/CSAT scores and recovery tickets update live.",
      highlight: "Close-the-Loop CX",
    },
  ],
  moduleVisualOverrides: {
    0: {
      badge: "Unified Contact CRM",
      card1Image: "/assets/products/consumer-survey/mod-01-contact-crm.jpg",
      card1Caption: "Deduplicated Consumer Profiles, Segments & Consent Logs",
      card2Role: "Consumer Engagement Manager",
      card3Stat: "360° Contact History",
    },
    1: {
      badge: "No-Code Survey Builder",
      card1Image: "/assets/products/consumer-survey/mod-02-survey-builder.jpg",
      card1Caption: "Drag-and-Drop Skip Logic, Ratings & Validation Rules",
      card2Role: "Market Research & M&E Lead",
      card3Stat: "Visual Form Builder",
    },
    2: {
      badge: "Offline Mobile CAPI",
      card1Image: "/assets/products/consumer-survey/mod-03-offline-capi.jpg",
      card1Caption: "SQLite Offline Capture on Budget Android & iOS Devices",
      card2Role: "Field Enumerator & QA Lead",
      card3Stat: "100% Offline Ready",
    },
    3: {
      badge: "GPS & Speed Anti-Fraud",
      card1Image: "/assets/products/consumer-survey/mod-04-gps-photo-audit.jpg",
      card1Caption: "GPS Pin Verification, Interview Speed & Live Photo Audits",
      card2Role: "Field Quality Assurance Lead",
      card3Stat: "100% Geo-Verified",
    },
    4: {
      badge: "Omnichannel SMS & IVR",
      card1Image: "/assets/products/consumer-survey/mod-05-omnichannel-polls.jpg",
      card1Caption: "Post-Purchase SMS Links & Automated Keypad Voice Polls",
      card2Role: "CX & Omnichannel Outreach",
      card3Stat: "3x Higher Reach",
    },
    5: {
      badge: "Live NPS & Sentiment",
      card1Image: "/assets/products/consumer-survey/mod-06-nps-sentiment.jpg",
      card1Caption: "Real-Time Regional Quotas, Sentiment & Cross-Tabs",
      card2Role: "Brand & Insights Director",
      card3Stat: "Instant Cross-Tabs",
    },
    6: {
      badge: "Detractor Recovery Alerts",
      card1Image: "/assets/products/consumer-survey/mod-07-detractor-alerts.jpg",
      card1Caption: "Automated Escalation Tickets for Low CSAT/NPS Scores",
      card2Role: "Customer Care Supervisor",
      card3Stat: "Instant CX Recovery",
    },
    7: {
      badge: "SPSS, Excel & BI Export",
      card1Image: "/assets/products/consumer-survey/mod-08-spss-bi-export.jpg",
      card1Caption: "1-Click Coded Datasets & Live BI / ERP API Sync",
      card2Role: "Data & BI Analyst",
      card3Stat: "Zero Manual Cleanup",
    },
  },
  ecosystem: {
    eyebrow: "Consumer CRM, Offline CAPI & CX Feedback",
    heading: "Built for Both",
    highlight: "Field Teams & Brand Analysts",
    subtitle:
      "Bring consumer contact records together with offline mobile interviews, SMS and voice surveys, anti-fraud checks, and live satisfaction dashboards.",
    tab1Label: "Field Enumerators & Omnichannel Outreach",
    tab1Items: [
      { title: "Centralized Consumer Contact Directory", desc: "Search, segment, and update consumer records, household or outlet tags, and opt-in consent logs from web or mobile." },
      { title: "No-Code Multilingual Skip-Logic Forms", desc: "Build branching questionnaires with ratings, numeric ranges, and photo prompts visually without writing spreadsheet code." },
      { title: "Offline-First SQLite Mobile CAPI Capture", desc: "Collect thousands of field responses and compressed photos in low-signal areas with reliable local device sync." },
      { title: "Anti-Curbstoning GPS, Speed & Photo Verification", desc: "Attach GPS pins, interview timers, live camera-only photos, and optional audio checks to every submission." },
      { title: "Automated SMS & IVR Voice Surveys", desc: "Send post-delivery SMS survey links or short keypad voice polls natively through Suffix Bulk SMS and EzyComm." },
    ],
    tab2Label: "Research, CX & M&E Leaders",
    tab2Items: [
      { title: "Real-Time NPS, CSAT & Quota Dashboards", desc: "Track response progress live by region, demographic quota, interviewer, and satisfaction score without manual spreadsheets." },
      { title: "Automated Data Quality & Anomaly Flagging", desc: "Catch rushed interviews, duplicate phone numbers, clustered GPS pins, and flat answers immediately for supervisor review." },
      { title: "Close-the-Loop Detractor Recovery Tickets", desc: "Alert support supervisors automatically whenever a low satisfaction score arrives so teams call back unhappy customers quickly." },
      { title: "Regional & SKU Sentiment Cross-Tabulation", desc: "Compare brand perception, store display compliance, and satisfaction trends across regions and campaign waves." },
      { title: "1-Click Excel, CSV, SPSS-Ready & BI API Exports", desc: "Download clean coded datasets or stream live responses into your BI dashboards or Rupantar ERP." },
    ],
    image: "/assets/products/consumer-survey/ecosystem.jpg",
  },
  whyChoose: [
    { title: "Contact CRM + Surveys in One Hub", desc: "Stops scattering consumer numbers across spreadsheets—every survey updates a central, consent-tracked profile.", tag: "Unified CRM", backTag: "Consumer Records", backTitle: "Longitudinal Insights", backSub: "Follow how the same audience group responds across launches and seasons.", statusTag: "360° Contact Hub" },
    { title: "Anti-Curbstoning Field Integrity", desc: "Protects research quality with GPS pins, interview speed checks, live camera photos, and supervisor review queues.", tag: "Verified Data", backTag: "Anti-Fraud QA", backTitle: "Zero Fake Entries", backSub: "Flags rushed interviews or off-route submissions automatically the same day.", statusTag: "99% Data Integrity" },
    { title: "100% Offline on Budget Android", desc: "Lightweight SQLite storage handles weak mobile coverage and compressed photo uploads smoothly on budget tablets.", tag: "Offline CAPI", backTag: "Field Resilience", backTitle: "Zero Lost Responses", backSub: "Resumes interrupted uploads cleanly so completed interviews are never lost.", statusTag: "100% Offline Ready" },
    { title: "Field + SMS + IVR Voice Reach", desc: "Connects with smartphone users via SMS or web AND feature-phone audiences via automated keypad voice polls.", tag: "Omnichannel Reach", backTag: "Higher Response", backTitle: "Every Consumer Reached", backSub: "Works natively with Suffix Bulk SMS and EzyComm Call Center.", statusTag: "Field + SMS + IVR" },
    { title: "No-Code Builder & Live Dashboards", desc: "Launch multilingual forms in minutes without spreadsheet scripting and monitor regional NPS/CSAT charts live.", tag: "Real-Time BI", backTag: "Fast Turnaround", backTitle: "Skip Weeks of Cleanup", backSub: "Instant cross-tabs, demographic quotas, and detractor recovery alerts.", statusTag: "Live NPS / CSAT" },
    { title: "Unlimited Scale & Data Sovereignty", desc: "No shared-server response caps or per-submission surcharges—host on ISO 27001 private cloud or your own server.", tag: "Private Hosting", backTag: "Enterprise Control", backTitle: "100% Data Ownership", backSub: "Backed by Suffix IT's ISO 9001, 27001, and 20000-1 certified engineering team.", statusTag: "No Response Caps" },
  ],
  steps: [
    { step: "01", title: "Consumer Contact Import & Questionnaire Design", desc: "Import existing contact directories cleanly and build multilingual skip-logic forms, validation rules, and regional quotas." },
    { step: "02", title: "Field CAPI, SMS & IVR Channel Setup", desc: "Assign field territories on the offline Android/iOS app and connect SMS or EzyComm voice survey outreach." },
    { step: "03", title: "Pilot Field Test & QA Threshold Calibration", desc: "Run a quick pilot wave to verify offline photo sync, GPS locking, speed-check flags, and detractor alerts." },
    { step: "04", title: "Live Collection, Monitoring & BI Export", desc: "Monitor regional quotas live, audit field quality daily, and export clean NPS/CSAT datasets in one click." },
  ],
  faqs: [
    { q: "What is Suffix IT Consumer Contact & Survey Management designed for?", a: "It is a centralized platform by Suffix IT Limited for organizing consumer contact records, running offline mobile field interviews, launching SMS and voice polls, checking field data quality, and analyzing live NPS and CSAT feedback." },
    { q: "How does it compare to open-source or shared survey tools for enterprises?", a: "Shared tools often limit submissions or require manual spreadsheet form coding. Suffix IT offers a visual multilingual builder, built-in GPS and speed anti-fraud checks, a unified contact CRM, native SMS/IVR outreach, and private-cloud hosting with dedicated engineering support." },
    { q: "Can field surveyors collect interviews and photos offline in remote areas?", a: "Yes. The lightweight mobile app works completely offline even on budget Android phones—saving answers, GPS pins, and compressed photos locally and syncing once connectivity returns." },
    { q: "How does the platform prevent fake field interviews?", a: "Every record logs GPS coordinates, start and end timestamps to catch rushed entries, live camera-only photos (blocking gallery uploads), and supervisor review queues so issues are flagged the same day." },
    { q: "Can we reach consumers via automated SMS links and IVR voice surveys too?", a: "Yes. Alongside mobile field capture, you can send branded SMS survey links or automated keypad voice polls through Suffix Bulk SMS and EzyComm." },
    { q: "What happens when a customer submits a low CSAT or NPS score?", a: "The Close-the-Loop workflow sends an instant alert or follow-up ticket to your support team with the customer's full history so they can resolve concerns fast." },
    { q: "Can we export survey datasets for statistical or BI tools and host data privately?", a: "Yes. Export clean datasets to Excel, CSV, statistical tools, or live REST APIs for BI dashboards, and host the entire platform on ISO 27001 private cloud or on-premise servers." },
  ],
  teamTags: ["Offline CAPI + NPS/CSAT", "ISO 9001 & 27001"],
  showVideoTeaser: false,
  showPortfolio: false,
};

const payrollProfile: ProductProfile = {
  seo: {
    title: "Enterprise Payroll Software — Tax Automation, Bank Payouts & GL Sync | Suffix IT",
    description:
      "Suffix Payroll System by Suffix IT Limited automates gross-to-net salary formulas, monthly income tax projections, backdated arrears, bonus runs, electronic bank payouts, and ERP General Ledger sync.",
    keywords: [
      "enterprise payroll software",
      "salary calculation software",
      "automated payroll tax software",
      "electronic bank advice payroll software",
      "arrear salary recalculation software",
      "multi-branch cost center payroll GL integration",
      "standalone enterprise payroll management system",
      "digital wallet salary disbursement software",
      "digital payslip and tax certificate software",
      "Suffix IT Payroll System",
    ],
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web, Cloud SaaS & On-Premise Server",
  },
  aboutText:
    "Suffix Payroll System by Suffix IT Limited is a standalone, finance-grade payroll platform built for CFOs, accounting controllers, and payroll teams managing corporate offices, sister companies, and multi-shift plants. It automates configurable gross-to-net salary formulas, fiscal-year monthly tax projections, retroactive arrear recalculations, prorated bonus runs, maker-checker pay-run locking, validated electronic bank and digital wallet payout files, split cost-center General Ledger postings, and tamper-evident audit logs.",
  previewSummary:
    "See how Suffix Payroll calculates gross-to-net salaries and monthly tax withholdings, processes backdated raises and bonus runs, splits cost centers, and exports validated bank transfer files in one click.",
  pillarsSubtitle:
    "Replace fragile payroll spreadsheets, manual arrear math, and rejected bank upload files with an audit-ready payroll engine built for strict financial governance.",
  pillars: [
    {
      title: "Automated Monthly Payroll Tax & Fiscal Projection",
      desc: "Projects each employee's annual taxable earnings across the fiscal year, applies statutory exemptions and investment rebates, adjusts monthly withholdings automatically, and issues annual employee tax certificates.",
      highlight: "100% Tax Audit Ready",
    },
    {
      title: "Retroactive Arrear Engine & Prorated Bonus Runs",
      desc: "Enter backdated promotions or salary increments once to recompute past base pay, Provident Fund contributions, overtime, and proportional tax adjustments alongside prorated holiday or performance bonus batches.",
      highlight: "Zero Spreadsheet Arrears",
    },
    {
      title: "1-Click Bank Payouts, Split Cost Centers & ERP GL Sync",
      desc: "Export format-checked corporate bank transfer advice, bulk electronic fund transfer batches, and digital wallet payout sheets while posting split-department payroll journals straight into Rupantar ERP or existing accounting systems.",
      highlight: "1-Click Bank & GL",
    },
  ],
  moduleVisualOverrides: {
    0: {
      badge: "Formula Pay Engine",
      card1Image: "/assets/products/payroll-system/mod-01-pay-structures.jpg",
      card1Caption: "Grade-Wise Earnings, Overtime, Loans & Custom Deductions",
      card2Role: "Payroll & Compensation Manager",
      card3Stat: "Zero Formula Errors",
    },
    1: {
      badge: "Automated Payroll Tax",
      card1Image: "/assets/products/payroll-system/mod-02-monthly-tds.jpg",
      card1Caption: "Dynamic Fiscal-Year Tax Projection & Annual Certificates",
      card2Role: "Tax & Statutory Compliance Lead",
      card3Stat: "100% Tax Compliant",
    },
    2: {
      badge: "Retro Arrears & Bonus",
      card1Image: "/assets/products/payroll-system/mod-03-arrear-bonus.jpg",
      card1Caption: "Backdated Increment Deltas & Prorated Bonus Runs",
      card2Role: "HR Finance Specialist",
      card3Stat: "Auto Arrear Deltas",
    },
    3: {
      badge: "Maker-Checker & Audit",
      card1Image: "/assets/products/payroll-system/mod-04-maker-checker.jpg",
      card1Caption: "Variance Review, Safe Recalculation & Immutable Logs",
      card2Role: "Internal Auditor & Controller",
      card3Stat: "Audit Ready",
    },
    4: {
      badge: "Bank & Digital Payouts",
      card1Image: "/assets/products/payroll-system/mod-05-beftn-disbursement.jpg",
      card1Caption: "Validated Corporate Bank Advice & Digital Wallet Files",
      card2Role: "Treasury & Disbursement Desk",
      card3Stat: "1-Click Bank Advice",
    },
    5: {
      badge: "Split Cost-Center GL",
      card1Image: "/assets/products/payroll-system/mod-06-cost-center-split.jpg",
      card1Caption: "Multi-Unit Expense Splits Across Branches & Projects",
      card2Role: "CFO & Chief Accountant",
      card3Stat: "Exact Cost Allocation",
    },
    6: {
      badge: "Automated ERP GL Sync",
      card1Image: "/assets/products/payroll-system/mod-07-erp-gl-posting.jpg",
      card1Caption: "Direct Balanced Journal Vouchers to Enterprise Accounting",
      card2Role: "Finance & Accounts Controller",
      card3Stat: "Instant GL Vouchers",
    },
    7: {
      badge: "Encrypted Payslips",
      card1Image: "/assets/products/payroll-system/mod-08-digital-payslips.jpg",
      card1Caption: "Password-Protected PDF Payslips & Immutable Audit Trails",
      card2Role: "Employees & Internal Audit",
      card3Stat: "100% Paperless",
    },
  },
  ecosystem: {
    eyebrow: "Finance-Grade Standalone Payroll Engine",
    heading: "Built for Both",
    highlight: "Finance Controllers & Employees",
    subtitle:
      "Give payroll and accounting teams dependable tax accuracy, automatic arrear math, split cost-center GL postings, and 1-click bank disbursement—paired with self-service digital payslips.",
    tab1Label: "Payroll, Tax & Disbursement Ops",
    tab1Items: [
      { title: "Flexible Multi-Company & Multi-Cycle Formulas", desc: "Configure base pay, housing, medical, transport, commissions, overtime, loans, and deductions across monthly, bi-weekly, or project cycles." },
      { title: "Dynamic Fiscal-Year Payroll Tax Engine", desc: "Project annual taxable income automatically, spread remaining tax liability evenly across fiscal months, and generate employee annual tax certificates." },
      { title: "Automated Retroactive Arrear Recalculation", desc: "Enter any backdated raise or promotion effective date and let the engine recalculate past pay, provident fund differences, and tax adjustments automatically." },
      { title: "Prorated Holiday & Performance Bonus Runs", desc: "Set up annual holiday, seasonal, and performance bonus batches with joining-date proration rules in minutes." },
      { title: "Pre-Validated Bank Advice, EFT & Wallet Files", desc: "Export clean corporate bank transfer sheets, electronic fund transfer batches, and digital wallet payout lists free of account-format rejections." },
    ],
    tab2Label: "CFO Controls, Audit & Employee Access",
    tab2Items: [
      { title: "Month-Over-Month Variance & Maker-Checker Lock", desc: "Flag unusual salary variances before payout, recalculate draft runs safely, and enforce multi-level CFO sign-off before locking." },
      { title: "Split Cost-Center & Project Salary Allocation", desc: "Allocate shared staff costs dynamically across plants, branches, or project codes (for example, 60/40) for accurate cost reporting." },
      { title: "Direct Enterprise ERP General Ledger Sync", desc: "Generate balanced General Ledger journal vouchers debiting salary, provident fund, and bonus expense accounts and crediting bank and tax liabilities." },
      { title: "Immutable Compliance & Financial Audit Trails", desc: "Record every salary change, attendance override, tax adjustment, and pay-run approval with timestamps and user IDs for external audits." },
      { title: "Encrypted Digital Payslip & Tax Card Portal", desc: "Allow employees to download password-protected monthly PDF payslips, provident fund summaries, and annual tax statements online." },
    ],
    image: "/assets/products/payroll-system/ecosystem.jpg",
  },
  whyChoose: [
    { title: "Dynamic Payroll Tax Engine", desc: "Handles configurable fiscal tax brackets, exemptions, rebates, and mid-year rule updates without fragile spreadsheet formulas.", tag: "Tax Audit Ready", backTag: "Statutory Compliance", backTitle: "Zero Tax Mismatches", backSub: "Produces monthly tax withholding summaries, annual return schedules, and employee tax certificates.", statusTag: "100% Compliant" },
    { title: "True Retroactive Arrear Calculation", desc: "Recalculates backdated promotions and raises cleanly across past pay periods, updating Provident Fund, overtime, and tax projections automatically.", tag: "Auto Arrears", backTag: "Complex Payroll", backTitle: "No Manual Side-Sheets", backSub: "Generates itemized arrear breakdown sheets ready for employee payslips and financial audits.", statusTag: "Zero Manual Math" },
    { title: "Zero-Rejection Bank & EFT Files", desc: "Validates account-number lengths and routing codes before exporting corporate bank advice, electronic fund transfer batches, or digital wallet payout files.", tag: "1-Click Bank Advice", backTag: "Disbursement", backTitle: "Faster Payday Close", backSub: "Supports split bank, cash, and wallet payouts as well as multi-bank group payrolls.", statusTag: "EFT & Wallet Ready" },
    { title: "Split Cost-Center & Automated GL", desc: "Eliminates manual journal entry by posting cost-center salary splits straight into Rupantar ERP or existing enterprise accounting systems.", tag: "ERP GL Sync", backTag: "Financial Control", backTitle: "Clean Books on Payday", backSub: "Separates gross salary, employer PF, bonuses, gratuity, and tax payables cleanly.", statusTag: "Auto Journal Sync" },
    { title: "Maker-Checker & Immutable Audits", desc: "Compares current versus prior month variances automatically, allows safe draft recalculation, and logs every override with user history.", tag: "Audit Proof", backTag: "Governance", backTitle: "External Audit Ready", backSub: "Role-based access ensures payroll officers only view authorized employee grades.", statusTag: "ISO 27001 Secured" },
    { title: "Runs Standalone or With Full HCM", desc: "Import attendance from CSV/Excel or biometric terminals today, and expand smoothly into full Rupantar HCM or SuffixPF whenever needed.", tag: "Modular Fit", backTag: "Flexible Rollout", backTitle: "Zero Forced Bloat", backSub: "Deploy as managed ISO 27001 Cloud SaaS or on a private On-Premise server within 2–3 weeks.", statusTag: "2–3 Week Go-Live" },
  ],
  steps: [
    { step: "01", title: "Salary Structure, Tax Slabs & Bank Mapping", desc: "We configure your pay grades, earnings and deductions, fiscal tax brackets, bonus templates, and corporate bank transfer formats." },
    { step: "02", title: "Attendance Feed, PF & GL Account Linking", desc: "We connect CSV/Excel or biometric attendance feeds, Provident Fund rules, split cost centers, and ERP General Ledger account codes." },
    { step: "03", title: "Parallel Shadow Payroll Verification", desc: "We run a side-by-side shadow pay cycle—including arrear and tax checks—against your prior payroll to confirm 100% calculation parity." },
    { step: "04", title: "Payday Go-Live & Fiscal-Year Local SLA", desc: "Launch 1-click bank disbursement, encrypted PDF payslips, and annual tax-rule updates supported by Suffix IT's engineering team." },
  ],
  faqs: [
    { q: "How is Suffix Payroll System different from Rupantar HCM & Payroll?", a: "Suffix Payroll System is a standalone, finance-focused payroll platform built for organizations that want fast, audit-ready salary processing, automated tax projections, backdated arrears, bonus runs, electronic bank payout files, and ERP General Ledger posting without rolling out a full HR suite first. You can import attendance from spreadsheets or biometric terminals and upgrade to full Rupantar HCM anytime." },
    { q: "How does the software calculate monthly payroll income tax?", a: "The tax engine projects each employee's annual taxable earnings across the fiscal year, applies configurable exemptions and investment rebates, spreads remaining tax evenly across upcoming pay periods, and generates annual employee tax certificates automatically." },
    { q: "How are backdated salary raises and retroactive arrears calculated?", a: "Enter the updated salary structure and its effective backdate once. The system recalculates past months automatically, computes base pay, Provident Fund, and overtime differences, adjusts monthly tax withholdings proportionally, and attaches an itemized arrear summary to the payslip." },
    { q: "Can we run prorated holiday and performance bonuses separately from monthly payroll?", a: "Yes. Configurable bonus templates apply joining-date and confirmation eligibility rules automatically—either combined with the regular monthly pay run or processed as a separate off-cycle payout." },
    { q: "What bank transfer and digital payout formats are supported?", a: "Finance teams can export pre-validated electronic salary advice sheets for corporate banks, bulk electronic fund transfer (EFT) batch files, and payout lists for mobile digital wallets." },
    { q: "Can an employee's salary be split across multiple cost centers and posted to our ERP?", a: "Yes. You can split any employee's salary cost by percentage across branches, plants, or project codes and automatically post balanced General Ledger journal vouchers into Rupantar ERP or your existing enterprise accounting software." },
    { q: "Can payroll officers recalculate a draft pay run before locking it?", a: "Yes. Payroll officers can review month-over-month variance alerts and cancel or recalculate draft runs freely before final maker-checker approval. Once locked, every revision and sign-off is stored in a permanent audit log for internal and external auditors." },
  ],
  teamTags: ["Tax & EFT Automated", "ISO 9001 & 27001"],
  showVideoTeaser: false,
  showPortfolio: false,
};

const productProfiles: Record<string, ProductProfile> = {
  "rupantar-erp": erpProfile,
  "rupantar-hcm": hcmProfile,
  "payroll-system": payrollProfile,
  "provident-fund": providentFundProfile,
  "rupantor-inventory": inventoryProfile,
  "field-force": fieldForceProfile,
  "smart-pos": smartPosProfile,
  "odms": odmsProfile,
  "consumer-survey": consumerSurveyProfile,
  ecommerce: ecommerceProfile,
  "hotel-booking": hotelBookingProfile,
  "interconnect-billing": telecomIcxProfile,
  "bulk-sms-meeting": bulkSmsProfile,
  "call-center-software": callCenterProfile,
  "transformer-monitoring": iotProfile,
};

export function getProductProfile(product: Product): ProductProfile {
  return productProfiles[product.slug]?? erpProfile;
}
