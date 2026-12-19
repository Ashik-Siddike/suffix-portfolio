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
    title: "Rupantar ERP Software in Bangladesh | statutory compliance, Accounting & Multi-Warehouse ERP — Suffix IT",
    description:
      "Rupantar ERP by Suffix IT Limited is an ISO-certified cloud and on-premise ERP software built for Bangladesh and global enterprises—unifying double-entry accounting, statutory compliance, procurement, manufacturing BOM, and multi-warehouse inventory.",
    keywords: [
      "ERP software in Bangladesh",
      "best ERP software company in Bangladesh",
      "cloud ERP software Bangladesh",
      "Rupantar ERP",
      "Suffix IT ERP",
      "statutory compliant ERP software",
      "statutory audit ERP software Bangladesh",
      "manufacturing ERP software Dhaka",
      "RMG garments ERP Bangladesh",
      "accounting and inventory ERP software",
      "multi-warehouse ERP Bangladesh",
      "enterprise resource planning Dhaka",
    ],
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Cloud SaaS, On-Premise Linux/Windows Server",
  },
  aboutText:
    "Rupantar ERP is an ISO-certified enterprise resource planning platform developed by Suffix IT Limited since 2017. Built for manufacturing plants, RMG groups, distributors, and multi-branch enterprises, it unifies double-entry General Ledger accounting, statutory compliance, procurement approvals, and multi-warehouse inventory into one auditable cloud or on-premise system.",
  previewSummary:
    "See how Rupantar ERP connects purchase requisitions, multi-warehouse stock movements, statutory compliance invoicing, and automated double-entry ledger posting across every branch in real time.",
  pillarsSubtitle:
    "Replace disconnected spreadsheets and delayed month-end closings with an enterprise ERP engineered for multi-company accounting, real-time stock control, and statutory compliance.",
  pillars: [
    {
      title: "Real-Time Double-Entry Accounting & Group Consolidation",
      desc: "Every GRN, warehouse transfer, sales invoice, and supplier payment auto-posts balanced double-entry journals—giving CFOs live P&L, cash flow, and multi-company balance sheets without spreadsheet reconciliation.",
      highlight: "Zero Month-End Lag",
    },
    {
      title: "Statutory Compliance & Tax Built Into Every Transaction",
      desc: "Generate compliant tax invoices, purchase/sales registers, statutory return summaries, and automated TDS/VDS withholding ledgers directly from daily purchase and sales entries.",
      highlight: "Statutory Compliance Ready",
    },
    {
      title: "Multi-Warehouse Stock, Procurement & Manufacturing Control",
      desc: "Enforce 3-way PO-GRN-Invoice matching, FIFO or weighted-average stock valuation, Bill of Materials (BOM) costing, and dealer credit caps across all factories and regional depots.",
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
      "Unify multi-warehouse inventory, procurement approvals, commercial LC tracking, statutory compliance invoicing, and double-entry accounting into a single auditable platform.",
    tab1Label: "Operations, Inventory & Production",
    tab1Items: [
      { title: "Multi-Warehouse Stock & Valuation", desc: "Monitor real-time stock quantities, bin locations, FIFO or weighted-average costing, batch expiry, and inter-branch warehouse transfers." },
      { title: "Procurement, RFQ & 3-Way Matching", desc: "Automate purchase requisitions, comparative vendor quotations, PO approvals, GRN inspection, and 3-way supplier invoice matching." },
      { title: "Sales Orders, Credit Caps & Challans", desc: "Enforce customer credit limits, tiered dealer pricing, delivery challans, and audit-compliant invoicing linked directly to receivables." },
      { title: "Manufacturing BOM & WIP Costing", desc: "Manage multi-level Bill of Materials, raw material issuance, floor consumption variance, and accurate finished-goods unit costing." },
      { title: "Commercial & Back-to-Back LC Tracking", desc: "Track import/export LCs, landed cost allocation (freight, customs duty, port charges), and shipment milestones for industrial and RMG units." },
    ],
    tab2Label: "Finance, statutory compliance & Governance",
    tab2Items: [
      { title: "Multi-Company Double-Entry GL", desc: "Auto-post balanced journals across unlimited sister concerns, branches, divisions, and cost centers with instant group consolidation." },
      { title: "Statutory Compliance & TDS/VDS Automation", desc: "Generate compliant tax invoices, purchase/sales registers, statutory summaries, and automated tax withholdings without manual spreadsheets." },
      { title: "Accounts Payable, Receivable & Treasury", desc: "Control vendor/customer aging schedules, post-dated cheque registers, payment approvals, and automated commercial bank reconciliation." },
      { title: "Fixed Assets & Scheduled Depreciation", desc: "Track asset capitalization, factory/branch custody transfers, maintenance history, and automated straight-line or reducing-balance depreciation." },
      { title: "Drill-Down Financial Statements & Audit Logs", desc: "Generate IFRS-aligned Trial Balance, P&L, Balance Sheet, and Cash Flow statements with immutable user-level audit trails for external auditors." },
    ],
    image: "/assets/products/rupantar-erp/ecosystem.jpg",
  },
  whyChoose: [
    { title: "Real-Time Double-Entry GL", desc: "Every stock receipt, dispatch, invoice, and bank payment posts balanced double-entry journals immediately—cutting month-end closing from weeks to hours.", tag: "Zero Reconciliation Lag", backTag: "Core Accounting", backTitle: "Automated Ledger Posting", backSub: "Eliminates manual spreadsheet consolidation across branches, factories, and sister concerns.", statusTag: "" },
    { title: "Built for Statutory Compliance & Local Realities", desc: "Engineered in Dhaka with native statutory tax workflows, TDS/VDS rules, and commercial LC landed costing out of the box.", tag: "Statutory Compliant", backTag: "Bangladesh & Global Tax", backTitle: "Statutory Compliance Built-In", backSub: "Configurable tax and compliance rules adapt cleanly to Bangladesh statutory updates and international GST.", statusTag: "" },
    { title: "Leakage-Free 3-Way PO Matching", desc: "System-enforced matching between Purchase Order, Goods Receipt Note (GRN), and Vendor Invoice blocks over-billing and unauthorized spend.", tag: "3-Way PO Matching", backTag: "Spend Control", backTitle: "Zero Duplicate Vendor Bills", backSub: "Multi-tier requisition approvals and budget caps stop procurement leakage before payment.", statusTag: "" },
    { title: "Multi-Company & Multi-Branch Scale", desc: "Run unlimited legal entities, manufacturing plants, depots, and retail outlets from one centralized ERP with role-based data isolation.", tag: "Consolidated Group View", backTag: "Enterprise Architecture", backTitle: "Cross-Entity Governance", backSub: "Automated inter-company transactions and instant group-level financial statements.", statusTag: "" },
    { title: "Native Rupantar Suite & REST APIs", desc: "Connect seamlessly with Rupantar HCM & Payroll, Field Force (FFMS), Smart POS, ODMS, e-commerce storefronts, and commercial banking portals.", tag: "Open REST APIs", backTag: "Connected Stack", backTitle: "Zero Data Silos", backSub: "Real-time API and webhook pipelines keep sales, HR, warehouse, and finance aligned.", statusTag: "" },
    { title: "Cloud SaaS or Private On-Premise", desc: "Host on Suffix IT's ISO 27001-certified cloud or deploy inside your own corporate data center with full database ownership and AES-256 encryption.", tag: "ISO 27001 Certified", backTag: "Deployment Sovereignty", backTitle: "Cloud or On-Premise Server", backSub: "Automated encrypted backups, granular RBAC, and on-site Dhaka/Chattogram engineering support.", statusTag: "" },
  ],
  steps: [
    { step: "01", title: "Discovery, Chart of Accounts & Process Blueprint", desc: "Our Dhaka-based ERP consultants map your group structure, Chart of Accounts, Compliance rules, warehouse workflows, and approval matrix in Week 1–2." },
    { step: "02", title: "Clean Master Data & Opening Balance Migration", desc: "We validate and import your opening trial balances, customer/vendor ledgers, multi-warehouse SKU catalog, and active BOMs from Excel or legacy systems." },
    { step: "03", title: "Parallel UAT & Role-Based Department Training", desc: "Finance, procurement, store, and commercial operators verify live workflows in a parallel run with hands-on training and Bangla/English SOP guides." },
    { step: "04", title: "Zero-Downtime Go-Live & 24/7 Local SLA Support", desc: "Cutover smoothly with on-ground implementation engineers and ISO 20000-1 backed ongoing support, tax-rule updates, and feature scaling." },
  ],
  faqs: [
    { q: "What is Rupantar ERP and which industries in Bangladesh use it?", a: "Rupantar ERP is an enterprise resource planning platform built by Suffix IT Limited for manufacturing plants, RMG and textile groups, FMCG distributors, trading conglomerates, and multi-branch service enterprises. It unifies double-entry finance, statutory compliance, procurement, inventory, sales, and production costing in one system." },
    { q: "Does Rupantar ERP support Bangladesh statutory compliance and TDS/VDS compliance?", a: "Yes. Rupantar ERP includes built-in statutory compliance automation supporting compliant tax invoices, purchase/sales registers, statutory return summaries, and configurable TDS/VDS withholding ledgers—keeping your accounts continuously audit-ready." },
    { q: "Can we migrate our opening balances, customer ledgers, and stock from Tally, Excel, or legacy ERP?", a: "Yes. Our implementation team cleans, maps, and imports your Chart of Accounts, opening trial balances, vendor and customer sub-ledgers, SKU lists, and warehouse stock quantities from Tally, Excel, or legacy databases with full reconciliation sign-off." },
    { q: "How long does Rupantar ERP implementation typically take?", a: "Core finance, procurement, sales, and multi-warehouse inventory modules typically go live within 4 to 8 weeks depending on branch count and data readiness. Multi-factory groups with custom BOM, LC, and HCM/FFMS integrations generally roll out in structured 8 to 14 week phases." },
    { q: "Is Rupantar ERP available on both Cloud and On-Premise servers?", a: "Yes. You can deploy Rupantar ERP as a managed Cloud SaaS subscription with zero server overhead, or as an On-Premise enterprise installation inside your own corporate data center with full data sovereignty and AES-256 encryption." },
    { q: "Does Rupantar ERP integrate with HR & Payroll, Field Force (FFMS), and Smart POS?", a: "Yes. Rupantar ERP natively connects with Rupantar HCM & Payroll for automated salary journal posting, Field Force Management (FFMS) and ODMS for secondary/distributor orders, and Smart POS for live retail counter stock and revenue sync—plus open REST APIs for third-party systems." },
    { q: "How is Rupantar ERP priced and supported after go-live?", a: "Pricing is tailored transparently based on your selected modules, number of legal entities/branches, and cloud vs. on-premise licensing—with zero hidden per-transaction fees. Every rollout is backed by Suffix IT's ISO 9001, ISO 27001, and ISO 20000-1 certified Dhaka support and engineering team." },
  ],
  teamTags: ["ISO 9001 & 27001", "Dhaka On-Site + Global SLA"],
  showVideoTeaser: false,
  showPortfolio: true,
};

const hcmProfile: ProductProfile = {
  seo: {
    title: "Rupantar HCM & Payroll Software in Bangladesh | Biometric, Statutory Tax & HR — Suffix IT",
    description:
      "Rupantar HCM & Payroll by Suffix IT Limited automates employee records, biometric attendance, leave & shift rosters, statutory tax, Provident Fund, and 1-click bank/MFS salary disbursement for corporate and RMG teams.",
    keywords: [
      "HR and payroll software in Bangladesh",
      "best HR software in Bangladesh",
      "HCM software Bangladesh",
      "Rupantar HCM",
      "payroll management system Dhaka",
      "biometric attendance software",
      "RMG compliance payroll software Bangladesh",
      "statutory payroll tax payroll software BD",
      "bank advice salary disbursement software",
      "provident fund and payroll software",
      "cloud and on-premise HR software Bangladesh",
      "Employee Self-Service ESS app Bangladesh",
    ],
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, iOS, Android, Cloud SaaS & On-Premise Server",
  },
  aboutText:
    "Rupantar HCM & Payroll is an integrated Human Capital Management and payroll platform engineered by Suffix IT Limited. Designed for corporate offices, multi-branch enterprises, and RMG/manufacturing factories, it centralizes employee profiles, biometric attendance, leave and holiday calendars, Bangladesh Labour Law overtime, statutory payroll tax, Provident Fund, and 1-click commercial bank or MFS disbursement.",
  previewSummary:
    "See how Rupantar HCM syncs live biometric punches, processes rotating shift rosters and statutory tax slabs, and generates commercial bank advice and digital payslips in seconds.",
  pillarsSubtitle:
    "Eliminate manual Excel payroll sheets, proxy attendance disputes, and month-end disbursement delays with an ISO-certified HR and payroll system built for real operational scale.",
  pillars: [
    {
      title: "Real-Time Biometric, Shift Roster & Leave Automation",
      desc: "Direct TCP/IP sync with enterprise biometric, face-recognition, and RFID devices—plus GPS geo-fenced mobile check-ins—automatically feeds rotating factory shifts, grace rules, leave balances, and holiday calendars straight into payroll.",
      highlight: "Zero Manual Log Uploads",
    },
    {
      title: "Zero-Error Payroll, statutory tax & Statutory Compliance",
      desc: "Compute salaries for 10,000+ employees in seconds with configurable grade structures, Bangladesh Labour Law overtime, dynamic Statutory fiscal tax slabs, Section 108 annual statements, and integrated Provident Fund & Gratuity.",
      highlight: "Statutory & BLL Audit Ready",
    },
    {
      title: "1-Click Multi-Bank Advice, MFS Export & ERP GL Sync",
      desc: "Generate encrypted disbursement files for commercial banks and bKash/Nagad/Rocket MFS payrolls while posting balanced salary expense and liability journals directly into Rupantar ERP.",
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
      card1Caption: "Rotating Shifts, Night Allowances & Labour-Law Overtime",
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
      badge: "1-Click Bank & MFS Advice",
      card1Image: "/assets/products/rupantar-hcm/mod-08-bank-advice.jpg",
      card1Caption: "Ready-to-Upload Commercial Bank, EFT & MFS Salary Files",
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
      "Give HR effortless control over employee records, biometric shifts, leave, and holidays while delivering audit-proof payroll, Statutory tax statements, and bank advice to Finance.",
    tab1Label: "HR, Attendance & People Ops",
    tab1Items: [
      { title: "Real-Time Biometric Attendance Sync", desc: "Real-time TCP/IP attendance ingestion across head offices, branches, and factory gates alongside GPS mobile check-ins for field staff." },
      { title: "Rotating Shift Rosters & Overtime Rules", desc: "Configure multi-shift schedules, night-shift allowances, weekend swaps, and Bangladesh Labour Law compliant overtime multipliers." },
      { title: "Leave, Holidays & Approval Routing", desc: "Automate earned/casual/sick/maternity leave accruals, branch holiday calendars, and multi-tier manager approval chains." },
      { title: "Employee Self-Service (ESS) Web & Mobile", desc: "Let employees view daily punches, apply for leave or short-leave, check PF balances, and download encrypted digital payslips." },
      { title: "Complete Employee Lifecycle & Service Books", desc: "Maintain audit-ready records of onboarding, confirmation, increments, promotions, transfers, disciplinary logs, and final settlements." },
    ],
    tab2Label: "Payroll, Tax & Financial Governance",
    tab2Items: [
      { title: "Flexible Grade & Salary Formula Engine", desc: "Define Basic, House Rent, Medical, Conveyance, KPI bonuses, festival allowances, loans, and automated attendance deductions per grade." },
      { title: "Statutory Fiscal Tax (TDS) & Section 108 Reports", desc: "Automatically calculate monthly TDS deductions with investment rebates and generate employee tax certificates and annual return files." },
      { title: "Integrated Provident Fund & Gratuity", desc: "Track monthly employee/employer PF matching, PF loan repayments, interest distribution, and gratuity vesting schedules in one place." },
      { title: "1-Click Bank Advice & MFS Salary Export", desc: "Export bank-ready salary advice for EBL, BRAC, Prime, City, DBBL and bulk MFS files for bKash, Nagad, and Rocket with zero re-formatting." },
      { title: "Automated Rupantar ERP General Ledger Sync", desc: "Post department-wise salary expense, tax payable, PF liability, and bank disbursement journals straight into double-entry GL." },
    ],
    image: "/assets/products/rupantar-hcm/ecosystem.jpg",
  },
  whyChoose: [
    { title: "Corporate UX + Factory Compliance", desc: "Combines modern, easy-to-use Employee Self-Service portals for corporate teams with rigorous shift, overtime, and BLL compliance for RMG factories.", tag: "Corporate & RMG Ready", backTag: "Dual-Strength HCM", backTitle: "One Platform, Every Workforce", backSub: "Handles white-collar offices, field teams, and 5,000+ shift workers on one instance.", statusTag: "BLL Audit Ready" },
    { title: "Direct Biometric & Hardware Ingestion", desc: "Real-time TCP/IP sync eliminates delayed USB pulls and broken Excel uploads across head office and remote factory gates.", tag: "Live Timeclock Sync", backTag: "Hardware Hub", backTitle: "Zero-Proxy Attendance", backSub: "Native support for standard TCP/IP biometric, RFID, Face ID, and GPS check-ins.", statusTag: "< 50ms Sync" },
    { title: "Zero-Error Batch Payroll Engine", desc: "Computes gross-to-net salaries, pro-rata joinings, overtime, loans, and attendance deductions for 10,000+ staff in seconds.", tag: "Zero Formula Errors", backTag: "Payroll Engine", backTitle: "Sub-Second Computation", backSub: "Supports dry-run previews, variance checks, pay-run locking, and one-click recalculations.", statusTag: "99.99% Accuracy" },
    { title: "Dynamic Statutory Tax & PF Integration", desc: "Stay aligned with annual Bangladesh Statutory tax slabs, investment rebates, Section 108 statements, Provident Fund, and gratuity rules.", tag: "Statutory TDS Automated", backTag: "Statutory Engine", backTitle: "Audit-Proof Tax & PF", backSub: "Generates individual employee tax certificates and statutory audit registers automatically.", statusTag: "100% Compliant" },
    { title: "1-Click Bank & MFS Disbursement", desc: "Export pre-validated electronic advice letters for major commercial banks alongside bKash, Nagad, and Rocket bulk disbursement files.", tag: "Bank & MFS Ready", backTag: "Treasury Export", backTitle: "80% Faster Disbursement", backSub: "Cuts manual banking spreadsheet preparation from days down to a single verified export.", statusTag: "1-Click Export" },
    { title: "ISO 27001 Security & ERP Native Sync", desc: "Salary structures, NIDs, and bank accounts stay protected by AES-256 encryption, granular RBAC, and native Rupantar ERP GL posting.", tag: "ISO 27001 Certified", backTag: "Data Governance", backTitle: "Cloud or On-Premise Control", backSub: "Deploy on managed cloud or private corporate servers with immutable payroll audit trails.", statusTag: "AES-256 Encrypted" },
  ],
  steps: [
    { step: "01", title: "HR Policy, Grade & Compliance Blueprint", desc: "Our Dhaka HR tech consultants configure your pay grades, shift schedules, leave/holiday rules, Statutory tax slabs, and approval hierarchy." },
    { step: "02", title: "Employee Migration & Biometric Sync", desc: "Clean import of employee profiles, opening leave & PF balances from Excel, and live TCP/IP linking of biometric attendance devices." },
    { step: "03", title: "Parallel Payroll Reconciliation", desc: "Run a shadow pay cycle alongside your current payroll sheet to verify 100% taka-for-taka mathematical parity across every employee." },
    { step: "04", title: "Go-Live, ESS Launch & 24/7 Local SLA", desc: "Roll out Employee Self-Service web/mobile access, 1-click bank advice exports, and ongoing ISO 20000-1 certified Dhaka support." },
  ],
  faqs: [
    { q: "What makes Rupantar HCM & Payroll different from other HR software?", a: "Unlike tools built only for small offices or rigid legacy factory tools, Rupantar HCM & Payroll by Suffix IT combines an intuitive Employee Self-Service (ESS) experience with enterprise RMG/manufacturing shift compliance, native biometric attendance sync, statutory tax automation, integrated Provident Fund, and direct double-entry Rupantar ERP General Ledger posting." },
    { q: "Does Rupantar HCM work with our existing biometric attendance machines?", a: "Yes. Rupantar HCM connects directly via TCP/IP push/API with standard enterprise biometric, RFID, and face-recognition terminals across multiple branches and factory gates—plus offers GPS geo-fenced mobile attendance for field staff." },
    { q: "Does it support Bangladesh Labour Law (BLL) overtime, rotating shifts, and RMG buyer audits?", a: "Yes. You can configure unlimited rotating shifts, grace periods, night allowances, maternity leave tracking, service books, and BLL-compliant overtime formulas with immutable, audit-ready attendance and wage registers for social and buyer compliance audits." },
    { q: "How does Rupantar HCM handle Bangladesh Statutory income tax (TDS) and Provident Fund?", a: "The tax engine updates cleanly with each fiscal year's Statutory slabs, minimum tax thresholds, and investment rebates to auto-deduct monthly TDS and generate annual Section 108 return statements and tax certificates. Provident Fund matching, PF loans, and gratuity schedules run natively in the same database." },
    { q: "Can we export salary bank advice for Bangladeshi banks and MFS like bKash or Nagad?", a: "Yes. With one click, Finance can generate standardized electronic bank advice files for major commercial banks (EBL, BRAC Bank, Prime Bank, City Bank, Dutch-Bangla Bank, and more) as well as bulk disbursement sheets for bKash, Nagad, and Rocket." },
    { q: "How long does implementation take and can we migrate our Excel employee data?", a: "Most organizations go live within 2 to 4 weeks. Our onboarding engineers clean and import your existing Excel employee master lists, salary structures, opening leave balances, and PF ledgers, then verify a parallel payroll run before final cutover." },
    { q: "Is Rupantar HCM available as both Cloud SaaS and On-Premise deployment?", a: "Yes. Choose managed ISO 27001-certified Cloud SaaS for zero server maintenance, or deploy On-Premise inside your corporate data center for complete data sovereignty and local network biometric connectivity." },
  ],
  teamTags: ["ISO 9001 & 27001", "Biometric & Statutory Compliant"],
  showVideoTeaser: false,
  showPortfolio: true,
};

const fieldForceProfile: ProductProfile = {
  seo: {
    title: "Field Force Management Software (FFMS) in Bangladesh | GPS Tracking & Offline SFA — Suffix IT",
    description:
      "Suffix IT Field Force Management (FFMS) & SFA app helps FMCG, pharma, and enterprise teams in Bangladesh track field employees with anti-spoofing GPS, geofenced attendance, offline order booking, beat planning, and live ERP sync.",
    keywords: [
      "field force management software Bangladesh",
      "FFMS software Dhaka",
      "sales force automation SFA software Bangladesh",
      "SR GPS tracking app Bangladesh",
      "FMCG secondary sales order app BD",
      "pharma MPO field force DCR software Bangladesh",
      "offline mobile order booking app Bangladesh",
      "geofenced field employee attendance app",
      "Suffix IT FFMS",
      "distribution sales tracking software Dhaka",
    ],
    applicationCategory: "BusinessApplication",
    operatingSystem: "Android, iOS, Web Dashboard (Cloud SaaS & On-Premise)",
  },
  aboutText:
    "Field Force Management (FFMS) by Suffix IT Limited is a centralized mobile and web platform built to manage, monitor, and coordinate field employees—including FMCG Sales Representatives (SRs), Pharma Medical Promotion Officers (MPOs), merchandisers, and field technicians. It combines anti-spoofing GPS tracking, geo-fenced attendance, task scheduling, offline SQLite order booking, TA/DA claims, and real-time ERP/ODMS reporting.",
  previewSummary:
    "See how Suffix IT FFMS verifies geo-fenced outlet check-ins, books secondary sales orders completely offline in low-signal areas, and streams live territory KPIs straight to sales directors.",
  pillarsSubtitle:
    "Eliminate fake check-ins, WhatsApp order delays, and blind field territories with an offline-first FFMS and Sales Force Automation app engineered for Bangladesh's real network conditions.",
  pillars: [
    {
      title: "Anti-Spoofing Geo-Fenced Attendance & Live GPS Routes",
      desc: "Block fake-GPS apps automatically, enforce strict 20–50m outlet check-in radiuses, and monitor real-time routes and beat coverage across all 64 districts with minimal battery drain.",
      highlight: "Zero Fake Check-Ins",
    },
    {
      title: "Offline-First SQLite Order Booking, DCR & Trade Schemes",
      desc: "Equip SRs and MPOs to capture secondary orders, trade bonuses, credit-checked invoices, or pharma doctor/chemist call reports in zero-signal rural upazilas and indoor wholesale markets—auto-syncing once online.",
      highlight: "100% Offline Ready",
    },
    {
      title: "Real-Time Performance Analytics & Direct ERP / ODMS Bridge",
      desc: "Track strike rates, productive calls, SKU targets, collections, and TA/DA claims on live executive dashboards while pushing approved field orders directly into Rupantar ERP, ODMS, SAP, or Odoo.",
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
      card1Caption: "Real-Time Order Push to Rupantar ERP, ODMS & SAP",
      card2Role: "Supply Chain & IT Architect",
      card3Stat: "Real-Time ERP Push",
    },
  },
  ecosystem: {
    eyebrow: "Connected Field Operations & SFA",
    heading: "Synchronizing",
    highlight: "Field Teams & Sales Leaders",
    subtitle:
      "Equip field representatives, MPOs, and service teams with an offline-first mobile app while giving managers live GPS route visibility, beat compliance, and real-time order-to-dispatch analytics.",
    tab1Label: "Field Representatives & MPOs",
    tab1Items: [
      { title: "Anti-Spoofing Geo-Fenced Check-Ins", desc: "Verify outlet or client visits with strict GPS radius validation, mock-location detection, and timestamped live camera proof." },
      { title: "Offline SQLite Order Booking & DCR", desc: "Book SKU-wise FMCG secondary orders, pharma doctor/chemist call reports, and sample logs in zero-signal zones with automatic background sync." },
      { title: "Live Stock, Trade Schemes & Credit Caps", desc: "View real-time depot stock, auto-applied trade offers (e.g., slab bonuses), and customer credit balances right before placing an order." },
      { title: "Field Collections & TA/DA Expense Claims", desc: "Record cash or cheque invoice collections and submit GPS-verified mileage, travel allowance, and receipt photos for fast approval." },
      { title: "Daily Tasks, Targets & Leaderboards", desc: "Follow structured daily beat lists, assigned field service tasks, and live SKU-wise target vs. achievement progress." },
    ],
    tab2Label: "Sales, Pharma & Ops Directors",
    tab2Items: [
      { title: "Live 64-District GPS Map & Route Replay", desc: "Monitor active field employees across urban hubs and rural upazilas, inspect route timelines, and catch tour deviations immediately." },
      { title: "Beat Coverage & Strike-Rate KPIs", desc: "Measure planned vs. actual visits, productive call ratios, average order value, and unvisited outlet alerts per territory." },
      { title: "Instant Order-to-ERP & ODMS Dispatch", desc: "Push verified field orders directly into Rupantar ERP, ODMS loadsheets, SAP, or Odoo with zero manual WhatsApp or Excel re-typing." },
      { title: "Merchandising & Competitor Audits", desc: "Review live shelf-display photos, stock-out reports, and regional market intelligence collected during routine outlet visits." },
      { title: "Automated Performance & Incentive Reports", desc: "Generate transparent monthly attendance, distance traveled, collection recovery, and target-achievement reports for payroll and commissions." },
    ],
    image: "/assets/products/field-force/ecosystem.jpg",
  },
  whyChoose: [
    { title: "Offline-First SQLite Mobile Engine", desc: "Built for rural upazilas and congested wholesale hubs—orders, DCR logs, and photos never drop when mobile data fails.", tag: "Zero Signal Loss", backTag: "Offline Sync", backTitle: "Resilient Local Queue", backSub: "Stores encrypted transactions locally and syncs sequentially without duplicate orders.", statusTag: "100% Offline Ready" },
    { title: "Anti-Spoofing Geo-Fenced Proof", desc: "Eliminate proxy attendance and remote check-ins with mock-GPS detection, outlet radius locking, and live camera-only photo proof.", tag: "Anti-Spoof GPS", backTag: "Field Integrity", backTitle: "Verified Outlet Visits", backSub: "Captures exact coordinates, outlet distance, timestamp, and device battery telemetry.", statusTag: "99.2% Accuracy" },
    { title: "Built for FMCG, Pharma & Service", desc: "Adapts cleanly to FMCG secondary sales & schemes, Pharma MPO doctor/sample calls, and technical field service job cards.", tag: "Multi-Industry SFA", backTag: "Domain Fit", backTitle: "One Core, Any Field Team", backSub: "Configurable forms, visit checklists, and role workflows without custom rebuilds.", statusTag: "FMCG & Pharma Ready" },
    { title: "Zero-Re-Entry ERP & ODMS Bridge", desc: "Replaces chaotic WhatsApp order messages with real-time order-to-warehouse dispatch, challans, and dealer credit checks.", tag: "ERP & ODMS Sync", backTag: "Supply Chain", backTitle: "Instant Order Dispatch", backSub: "Connects natively to Rupantar ERP & ODMS or via REST APIs to SAP, Oracle, and Odoo.", statusTag: "Real-Time Sync" },
    { title: "Smart Beat & Territory Coverage", desc: "Plan weekly beat schedules, spot skipped outlets immediately, and lift productive call rates across hundreds of field reps.", tag: "Beat Optimization", backTag: "Territory Control", backTitle: "+35% Higher Coverage", backSub: "Clear planned-vs-actual heatmaps reveal underserved markets and coaching needs.", statusTag: "+35% Coverage" },
    { title: "All-Day Low-Battery Telemetry", desc: "Motion-aware GPS polling keeps location logs accurate while preserving smartphone battery across full 10-hour shifts.", tag: "Low Battery Drain", backTag: "Mobile Engineering", backTitle: "All-Day Shift Ready", backSub: "Runs smoothly even on budget Android phones used across nationwide field teams.", statusTag: "< 5% Battery/Hr" },
  ],
  steps: [
    { step: "01", title: "Territory, Beat & Outlet Geo-Mapping", desc: "Import your distributors, retail outlets or doctor lists, territory hierarchy, and weekly beat plans with GPS coordinates." },
    { step: "02", title: "Catalog, Trade Schemes & ERP Bridge", desc: "Configure SKU pricing, slab promotions, dealer credit limits, TA/DA rules, and native Rupantar ERP / ODMS or third-party API sync." },
    { step: "03", title: "Field Team Mobile Onboarding", desc: "Roll out the lightweight Android/iOS app to SRs, MPOs, or field technicians with quick Bangla/English training guides." },
    { step: "04", title: "Go-Live, Live Map & 24/7 Dhaka SLA", desc: "Monitor real-time field attendance, offline-synced orders, collections, and KPI leaderboards backed by ISO 20000-1 support." },
  ],
  faqs: [
    { q: "What is Suffix IT Field Force Management (FFMS) and who uses it in Bangladesh?", a: "Suffix IT Field Force Management (FFMS) is a centralized mobile and web SFA platform used by FMCG brands, pharmaceutical companies, telecom distributors, building-material manufacturers, and field service teams across Bangladesh to track GPS attendance, beat visits, offline sales orders, collections, and staff productivity." },
    { q: "Does the FFMS mobile app work offline in rural upazilas or low-network markets?", a: "Yes. Our offline-first SQLite architecture lets field reps capture secondary orders, outlet check-ins, survey forms, and merchandising photos with zero internet signal. Everything queues safely on the phone and syncs automatically without duplicates once connectivity returns." },
    { q: "How does Suffix IT FFMS prevent fake GPS or remote check-ins?", a: "The mobile app detects and blocks mock-location/fake-GPS apps, enforces a configurable 20 to 50 meter geo-fence radius around each outlet, and requires live in-app camera capture (disabling gallery uploads) for visit verification." },
    { q: "Can it handle both FMCG secondary sales (SRs) and Pharmaceutical field reporting (MPOs)?", a: "Yes. For FMCG teams it supports beat plans, SKU-wise secondary orders, trade schemes, dealer credit caps, and loadsheet sync; for Pharma teams it supports Doctor/Chemist Call Reporting (DCR), sample & gift tracking, and tour-plan deviation alerts." },
    { q: "Does FFMS integrate with Rupantar ERP, ODMS, SAP, Oracle, or Odoo?", a: "Yes. It connects natively with Rupantar ERP, Rupantor Inventory, ODMS, and Rupantar HCM & Payroll—and provides clean REST APIs and webhooks to sync orders, stock, and credit limits with SAP, Oracle, Odoo, or legacy ERPs without extra per-user ERP licenses." },
    { q: "Will continuous GPS tracking drain field representatives' Android phone batteries?", a: "No. Motion-aware adaptive polling slows down when an employee is stationary at an outlet and optimizes background pings, keeping battery usage under 5% per hour even on budget Android smartphones." },
    { q: "How fast can we deploy FFMS across our sales force and track TA/DA expenses?", a: "Most teams map their territories, import outlet/SKU lists, and launch nationwide within 2 to 4 weeks. Reps can also submit GPS-verified mileage and TA/DA claims with receipt photos directly inside the app for manager approval." },
  ],
  teamTags: ["Offline SQLite + GPS", "ISO 9001 & 27001"],
  showVideoTeaser: false,
  showPortfolio: false,
};

const ecommerceProfile: ProductProfile = {
  seo: {
    title: "Enterprise E-Commerce Platform in Bangladesh | Next.js, bKash, Courier & ERP Sync — Suffix IT",
    description:
      "Suffix E-Commerce Suite by Suffix IT Limited is an omnichannel online store platform in Bangladesh and globally—featuring a sub-0.8s Next.js storefront, SSLCommerz/bKash/Nagad/Stripe payments, COD fraud screening, Pathao/Steadfast/RedX delivery automation, and live POS & ERP inventory sync.",
    keywords: [
      "enterprise ecommerce platform Bangladesh",
      "best ecommerce software in Bangladesh",
      "custom ecommerce website development Dhaka",
      "omnichannel ecommerce POS ERP integration BD",
      "SSLCommerz bKash Nagad ecommerce website",
      "Pathao Steadfast RedX courier integrated ecommerce",
      "COD fraud check ecommerce software Bangladesh",
      "Next.js headless ecommerce solution Bangladesh",
      "multi-vendor and B2B ecommerce platform BD",
      "Suffix E-Commerce Suffix IT",
    ],
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Mobile PWA (iOS & Android), Cloud SaaS & On-Premise",
  },
  aboutText:
    "Suffix E-Commerce Suite by Suffix IT Limited is an enterprise online shopping and omnichannel commerce platform engineered in Dhaka, Bangladesh for D2C brands, multi-branch retail chains, B2B wholesalers, and digital marketplaces. Built on a sub-second Next.js architecture, it unifies mobile-first product browsing, SSLCommerz/bKash/Nagad/Stripe digital payments, COD fake-order screening, 1-click Pathao/Steadfast/RedX courier dispatch, and real-time inventory synchronization with Smart POS and Rupantar ERP.",
  previewSummary:
    "See how Suffix E-Commerce loads mobile catalogs in under 0.8s, screens COD fraud risk, accepts bKash/SSLCommerz/card payments, books couriers in one click, and syncs live stock with Smart POS and Rupantar ERP.",
  pillarsSubtitle:
    "Replace slow plugin-heavy stores, fake COD return losses, and manual Excel courier booking with a high-speed omnichannel platform engineered for conversion and full source-code ownership.",
  pillars: [
    {
      title: "Sub-0.8s Next.js Storefront & Mobile 1-Page Checkout",
      desc: "Edge-cached SSR/ISR architecture delivers 95+ Core Web Vitals, clean SEO URLs, Product JSON-LD, Bangla/English UI, and frictionless mobile checkout built to maximize Meta and Google Ads ROAS.",
      highlight: "< 0.8s Speed Index",
    },
    {
      title: "Local & Global Payments + COD Fraud Protection",
      desc: "Accept SSLCommerz, bKash, Nagad, Rocket, Visa/Mastercard, Stripe, and Cash on Delivery while screening phone numbers via OTP and historical courier delivery ratios before dispatching parcels.",
      highlight: "Lower COD Returns",
    },
    {
      title: "Real-Time POS / ERP Stock Lock & 1-Click Courier Sync",
      desc: "Prevent online-vs-showroom overselling with millisecond inventory reservation across Smart POS and Rupantor Inventory, while automating Pathao, Steadfast, and RedX booking and COD reconciliation.",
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
      badge: "MFS, Cards & COD Guard",
      card1Image: "/assets/products/ecommerce/mod-04-payments-cod-guard.jpg",
      card1Caption: "SSLCommerz, MFS Wallets, Stripe & Fake-Order Risk Check",
      card2Role: "Checkout & Risk Manager",
      card3Stat: "-45% Fake COD Loss",
    },
    4: {
      badge: "Web + Social OMS",
      card1Image: "/assets/products/ecommerce/mod-05-unified-oms.jpg",
      card1Caption: "Unified Web, Messenger, WhatsApp & Phone Order Queue",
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
      badge: "Meta CAPI, GA4 & ERP GL",
      card1Image: "/assets/products/ecommerce/mod-09-capi-erp-gl.jpg",
      card1Caption: "Server-Side Ad Attribution & Automated ERP GL Sync",
      card2Role: "Growth & Finance Controller",
      card3Stat: "9.4/10 Event Match",
    },
  },
  ecosystem: {
    eyebrow: "Omnichannel E-Commerce & Fulfillment OS",
    heading: "Built for Both",
    highlight: "Shoppers & Operations Teams",
    subtitle:
      "Give online shoppers a sub-second mobile buying journey while equipping your fulfillment, courier, and finance teams with live POS/ERP stock sync and automated COD reconciliation.",
    tab1Label: "Storefront, Marketing & Conversion",
    tab1Items: [
      { title: "SEO-First Next.js Storefront (< 0.8s Load)", desc: "Edge-cached pages, clean category/product URLs, rich Product JSON-LD, and Bangla/English localization that rank high on Google and AI search." },
      { title: "Mobile 1-Page Checkout & Guest Ordering", desc: "Streamlined phone-first checkout with saved addresses, instant delivery charge calculation by district/thana, and zero forced sign-up friction." },
      { title: "Dynamic Variants, Bundles & Flash Campaigns", desc: "Manage apparel sizes/colors, combo bundles, Eid/seasonal flash sales, countdown timers, coupon codes, and gift vouchers cleanly." },
      { title: "Server-Side Meta CAPI & GA4 Ad Tracking", desc: "Capture accurate purchase and add-to-cart events despite browser ad-blockers to lower Facebook and Google acquisition costs." },
      { title: "Customer Loyalty, Wishlists & Live Order Tracking", desc: "Reward repeat buyers with points, member tiers, one-click reordering, and real-time SMS/WhatsApp parcel status updates." },
    ],
    tab2Label: "Orders, Couriers, Inventory & ERP",
    tab2Items: [
      { title: "Real-Time Smart POS & Warehouse Stock Lock", desc: "Reserve SKU inventory across your website, physical retail showrooms, and central godowns the millisecond an order is confirmed." },
      { title: "SSLCommerz, bKash, Nagad, Stripe & COD Guard", desc: "Offer full local and global payment flexibility alongside automated phone OTP and courier success-ratio checks on COD orders." },
      { title: "1-Click Pathao, Steadfast, RedX & Paperfly API", desc: "Book consignments in bulk, print thermal barcode labels, pull live tracking statuses via webhooks, and reconcile COD cash deposits." },
      { title: "Unified Web + Social Commerce OMS", desc: "Log Facebook Messenger, WhatsApp, and phone-in orders inside the same order queue as website checkouts with full audit history." },
      { title: "Automated Returns (RMA) & Rupantar ERP Accounting", desc: "Process exchanges, refunds, and restocking cleanly while posting daily revenue, shipping fees, and Compliance journals into Rupantar ERP." },
    ],
    image: "/assets/products/ecommerce/macbook-on-studio-table-fa39c110.jpg",
  },
  whyChoose: [
    { title: "Sub-0.8s Next.js Speed & SEO", desc: "Outpaces sluggish WooCommerce plugin builds with instant mobile browsing, 95+ Core Web Vitals, and built-in Google Product Schema.", tag: "95+ Core Web Vitals", backTag: "Storefront Speed", backTitle: "Built to Convert Ads", backSub: "Server-side rendering and edge caching keep ad-click bounce rates low even on 4G mobile networks.", statusTag: "< 0.8s Load Time" },
    { title: "Built-In COD Fraud & Return Control", desc: "Protect shipping margins in Bangladesh's COD-heavy market with phone OTP confirmation and courier delivery-history risk scoring.", tag: "COD Fraud Guard", backTag: "Margin Protection", backTitle: "Stop Fake Orders", backSub: "Flags high-return phone numbers before your warehouse prints a label or pays return courier charges.", statusTag: "-45% Fake Returns" },
    { title: "Zero Overselling Across Store & Web", desc: "Native millisecond stock sync with Smart POS and Rupantor Inventory keeps physical showrooms and online catalogs 100% aligned.", tag: "Omnichannel Sync", backTag: "Unified Stock", backTitle: "Store + Web + ERP", backSub: "Eliminates cancelled orders caused by selling the last item simultaneously online and in-store.", statusTag: "Real-Time Stock" },
    { title: "Native BD Payments & Courier APIs", desc: "Ready out of the box for SSLCommerz, bKash, Nagad, Rocket, Stripe, Pathao, Steadfast, RedX, and Paperfly—without USD plugin penalties.", tag: "Local + Global Rails", backTag: "Zero Middleware", backTitle: "1-Click Dispatch", backSub: "Automates airway bills, live tracking webhooks, and courier COD cash settlement reports.", statusTag: "All BD Couriers" },
    { title: "Eid & Flash-Sale Elastic Scaling", desc: "Auto-scaling cloud architecture and queue-buffered checkout handle thousands of concurrent buyers during peak campaigns without crashing.", tag: "Flash-Sale Ready", backTag: "High Availability", backTitle: "Zero Campaign Crashes", backSub: "Maintains sub-second response times during live TV, influencer, or seasonal discount surges.", statusTag: "99.99% Uptime" },
    { title: "100% Ownership & Zero Revenue Tax", desc: "Own your custom brand experience, database, and customer list outright—with full support for B2C, B2B wholesale, and multi-vendor models.", tag: "Full Ownership", backTag: "Enterprise Scale", backTitle: "No Per-Sale Fees", backSub: "Backed by ISO 27001 security, TLS 1.3 encryption, PCI-DSS gateway tokenization, and Dhaka SLA support.", statusTag: "ISO 27001 Secured" },
  ],
  steps: [
    { step: "01", title: "Brand UX, Catalog & SEO Migration", desc: "Design your conversion-focused Next.js storefront, import SKU variants from Excel/WooCommerce/Shopify, and map 301 SEO redirects." },
    { step: "02", title: "Payments, Couriers & POS/ERP Bridge", desc: "Configure SSLCommerz, bKash, Nagad, Stripe, Pathao/Steadfast/RedX APIs, COD fraud rules, and live Rupantar ERP / Smart POS stock sync." },
    { step: "03", title: "Checkout, Load & Tracking QA", desc: "Verify mobile 1-page checkout, thermal courier labels, SMS/WhatsApp order alerts, Meta CAPI/GA4 events, and peak-traffic stress loads." },
    { step: "04", title: "Go-Live & Omnichannel Growth SLA", desc: "Launch your store with live sales, courier COD reconciliation, and margin dashboards backed by Suffix IT's Dhaka engineering team." },
  ],
  faqs: [
    { q: "What makes Suffix E-Commerce better than Shopify or WooCommerce for businesses in Bangladesh?", a: "Unlike Shopify (which charges USD fees plus third-party gateway penalties and lacks native local couriers) or plugin-heavy WooCommerce builds (which slow down and break during traffic spikes), Suffix E-Commerce runs on a sub-0.8s Next.js engine with native SSLCommerz, bKash, Nagad, Pathao/Steadfast/RedX APIs, COD fraud screening, and real-time Smart POS & Rupantar ERP inventory sync—with 100% ownership and zero per-order commission." },
    { q: "Which local and international payment gateways are supported?", a: "Suffix E-Commerce natively integrates SSLCommerz, direct bKash and Nagad merchant APIs, Rocket, Visa/Mastercard/Amex, and Cash on Delivery (COD) for Bangladesh—plus Stripe and PayPal for international multi-currency buyers." },
    { q: "Does it integrate directly with Pathao, Steadfast, RedX, and other couriers?", a: "Yes. Your fulfillment team can push single or bulk orders to Pathao, Steadfast, RedX, Paperfly, or custom fleet riders in one click, print barcode airway bills, receive automatic delivery-status webhooks, and reconcile courier COD payouts." },
    { q: "How does Suffix E-Commerce reduce fake Cash on Delivery (COD) orders and return losses?", a: "The platform checks incoming phone numbers against historical courier delivery-success ratios, flags repeat cancellers automatically, supports SMS OTP checkout confirmation, and lets you require partial advance delivery fees on high-risk orders." },
    { q: "Can online inventory sync in real time with our physical showrooms, warehouses, and ERP?", a: "Yes. Every online order reserves stock immediately across your Smart POS retail counters, Rupantor Inventory multi-warehouses, and Rupantar ERP General Ledger—or via REST APIs with existing ERPs—eliminating online-vs-offline overselling." },
    { q: "Can we also manage Facebook Messenger, WhatsApp, and phone orders in the same dashboard?", a: "Yes. Our unified Order Management System (OMS) lets your sales and call-center team create and track social commerce and phone orders right alongside website checkouts, sharing the exact same live stock pool and courier dispatch queue." },
    { q: "Can you migrate our existing store from WooCommerce or Shopify without losing Google SEO rankings?", a: "Yes. We migrate all products, variants, customer accounts, and order history cleanly while preserving URL structures and implementing full 301 redirects, Product JSON-LD schema, and faster Core Web Vitals—usually completing full rollout in 2 to 5 weeks." },
  ],
  teamTags: ["Next.js + ERP Commerce", "ISO 9001 & 27001"],
  showVideoTeaser: false,
  showPortfolio: false,
};

const callCenterProfile: ProductProfile = {
  seo: {
    title: "Call Center Software in Bangladesh (EzyComm) | Cloud & On-Premise IVR, ACD & Dialer — Suffix IT",
    description:
      "EzyComm Call Center & Voice by Suffix IT Limited is an enterprise contact center platform in Bangladesh and globally—supporting 096 IPTSP SIP trunks, Bangla/English IVR, smart ACD, predictive dialers, voice blast, WebRTC browser softphones, CRM screen-pop, and 100% call recording.",
    keywords: [
      "call center software in Bangladesh",
      "cloud contact center solution Dhaka",
      "EzyComm call center Suffix IT",
      "096 IPTSP SIP trunk call center software BD",
      "Bangla IVR and ACD routing software Bangladesh",
      "outbound predictive dialer and voice blast software BD",
      "WebRTC browser softphone call center",
      "BPO contact center software Bangladesh BACCO",
      "CRM screen pop and call recording software",
      "on-premise Asterisk FreeSWITCH alternative Bangladesh",
    ],
    applicationCategory: "CommunicationApplication",
    operatingSystem: "Web Browser (WebRTC), Cloud SaaS & On-Premise Linux Server",
  },
  aboutText:
    "EzyComm Call Center & Voice Solutions by Suffix IT Limited is an enterprise inbound and outbound contact center platform engineered in Dhaka, Bangladesh for banks, e-commerce brands, hospitals, telecom desks, and BPO floors. Built for BTRC-licensed 096XX IPTSP and global SIP trunks, EzyComm unifies Bangla/English multi-level IVR, skills-based ACD routing, predictive outbound dialers, high-volume voice blasts, zero-install WebRTC browser softphones, instant CRM/ERP screen-pops, live supervisor wallboards, and 100% AES-256 call recording.",
  previewSummary:
    "See how EzyComm routes inbound callers via Bangla/English IVR and ACD, pops live customer orders in the agent's browser softphone, runs outbound dialers and voice blasts, and tracks real-time floor SLAs.",
  pillarsSubtitle:
    "Replace clunky legacy dialers, missed customer calls, and expensive USD per-seat licenses with a modern, locally supported contact center engineered for inbound care and outbound scale.",
  pillars: [
    {
      title: "Bangla/English IVR, Smart ACD & 096XX SIP Trunking",
      desc: "Bind seamlessly with local BTRC-approved 096XX IPTSP SIP trunks and international carriers—delivering low-latency BDIX HD voice, multi-level IVR menus, VIP queues, and sub-2-second skills routing.",
      highlight: "< 2s Smart Routing",
    },
    {
      title: "Predictive Dialer, Voice Blast & WebRTC Agent Workspace",
      desc: "Accelerate telesales, COD order verification, and automated voice blast campaigns (10k+ calls/hr) with an intuitive browser softphone that cuts new-agent onboarding from weeks to hours.",
      highlight: "10k+ Calls / Hr",
    },
    {
      title: "200ms CRM Screen-Pop, Live Wallboards & 100% QA Logging",
      desc: "Connect EzyComm to Rupantar ERP, Suffix E-Commerce, or any CRM via REST webhooks while monitoring live SLAs, Listen/Whisper/Barge coaching, and encrypted AES-256 call archives.",
      highlight: "AES-256 Archived",
    },
  ],
  moduleVisualOverrides: {
    0: {
      badge: "Bilingual IVR & ACD",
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
      card1Caption: "10k+ Calls/Hr Payment Reminders & COD Confirmations",
      card2Role: "Collections & Broadcast Lead",
      card3Stat: "10k+ Calls / Hour",
    },
    4: {
      badge: "200ms CRM Screen-Pop",
      card1Image: "/assets/products/call-center-software/monitor-displaying-agent-workspace-16f81463.jpg",
      card1Caption: "Live Order, COD Address & ERP Account Pop-Up on Ring",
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
      "Deliver effortless inbound support and high-conversion outbound calling through one browser-based WebRTC workspace—complete with CRM screen-pops, live SLA wallboards, and 100% encrypted recording.",
    tab1Label: "Agents, CRM & Support Desk",
    tab1Items: [
      { title: "Zero-Install WebRTC Browser Softphone", desc: "Agents handle inbound and outbound HD voice calls from office or home with just a browser and USB headset—or hardware IP phones." },
      { title: "200ms CRM, ERP & E-Commerce Screen-Pop", desc: "Auto-open customer profiles, COD order details, loan status, or past tickets the moment the phone rings to cut Average Handle Time." },
      { title: "Guided Call Scripts & 1-Click Dispositions", desc: "Standardize call quality across rotating BPO teams with on-screen dynamic scripts, callback reminders, and structured ticket wrap-up." },
      { title: "Warm/Cold Transfers & 3-Way Conferencing", desc: "Escalate complex cases seamlessly to Tier-2 specialists or managers without forcing customers to repeat their issue." },
      { title: "Automated Post-Call SMS & CSAT Surveys", desc: "Trigger instant confirmation SMS, payment links, or IVR/SMS satisfaction ratings automatically right after call wrap-up." },
    ],
    tab2Label: "Supervisors, Dialers & QA Analytics",
    tab2Items: [
      { title: "Skills-Based ACD & Bangla/English IVR Studio", desc: "Configure multi-level bilingual IVR menus, holiday greetings, callback queues, and language/department skill routing easily." },
      { title: "Predictive, Progressive & Preview Outbound Dialers", desc: "Eliminate manual dialing delays and dead tones for sales, collections, and COD verification campaigns—plus 10k/hr Voice Blast." },
      { title: "Real-Time TV Wallboard & SLA Breach Alerts", desc: "Track live waiting calls, abandon rates, active agent states, AHT, and service-level targets across every queue." },
      { title: "Live Listen, Whisper Coaching & Barge-In", desc: "Supervisors monitor active calls silently, whisper guidance only the agent hears, or join escalated calls immediately." },
      { title: "100% AES-256 Call Recording & QA Scorecards", desc: "Search encrypted call recordings by caller ID, agent, campaign, date, or disposition for ISO-compliant audits and training." },
    ],
    image: "/assets/products/call-center-software/supervisor-observation-desk-over-d6790c9c.jpg",
  },
  whyChoose: [
    { title: "Native 096XX IPTSP & SIP Ready", desc: "Connects cleanly to BTRC-licensed local IPTSP SIP trunks (Amber IT, BTCL, Summit, Brilliant) and international carriers with low BDIX latency.", tag: "096 SIP Ready", backTag: "Local Telephony", backTitle: "Crystal-Clear HD Voice", backSub: "Hosted on local BDIX cloud or your own on-premise server to eliminate voice jitter and drops.", statusTag: "BDIX Optimized" },
    { title: "Modern UI vs. Legacy VICIdial", desc: "Combines carrier-grade call concurrency with a clean, modern browser interface so new BPO and support agents train in hours, not weeks.", tag: "Fast Onboarding", backTag: "Agent UX", backTitle: "Zero Asterisk Headaches", backSub: "Fully managed telephony engineering backed by Suffix IT's Dhaka voice specialists.", statusTag: "Browser WebRTC" },
    { title: "Inbound ACD + Outbound Voice Blast", desc: "Run 24/7 inbound customer care, predictive telesales dialers, COD confirmation calls, and 10k/hr voice blasts on one unified platform.", tag: "All-in-One Voice", backTag: "Dual Engine", backTitle: "Inbound + Outbound", backSub: "Dynamic agent blending shifts staff automatically between inbound queues and outbound lists.", statusTag: "10k+ Calls/Hr" },
    { title: "Instant CRM, ERP & Ticketing Sync", desc: "200ms REST webhooks sync EzyComm natively with Rupantar ERP, Suffix E-Commerce, Zoho, Salesforce, and custom core banking CRMs.", tag: "Open Webhooks", backTag: "Screen-Pop", backTitle: "Lower Handle Time", backSub: "Pushes call logs, dispositions, and recording playback links back into your CRM automatically.", statusTag: "-35% AHT" },
    { title: "Live Wallboards & Whisper Coaching", desc: "Catch SLA dips before callers abandon with real-time floor dashboards, Listen/Whisper/Barge-in controls, and automated break tracking.", tag: "Live SLA Control", backTag: "Floor Supervision", backTitle: "Real-Time QA", backSub: "Export hourly agent productivity, wrap-up time, and first-call resolution reports in one click.", statusTag: "Live Wallboard" },
    { title: "ISO 27001 Security & BDT Predictability", desc: "Deploy on private cloud or on-premise with AES-256 encrypted recordings, full data control, and zero punitive USD per-seat SaaS lock-in.", tag: "ISO 27001 & BACCO", backTag: "Enterprise Trust", backTitle: "100% Data Ownership", backSub: "Backed by Suffix IT (ISO 9001, 27001, 20000-1 certified & BACCO member).", statusTag: "99.99% Uptime" },
  ],
  steps: [
    { step: "01", title: "096XX SIP Trunk & Bilingual IVR Design", desc: "Connect your IPTSP/SIP trunks, record crisp Bangla & English IVR prompts, and map department/VIP ACD routing trees." },
    { step: "02", title: "Agent Queues, Scripts & CRM Webhooks", desc: "Configure skill groups, call scripts, disposition codes, and 200ms screen-pop integration with your ERP, CRM, or e-commerce store." },
    { step: "03", title: "Dialer, Voice Blast & QA Calibration", desc: "Stress-test HD audio quality, predictive dialer pacing, AES-256 recording archives, and supervisor Listen/Whisper/Barge permissions." },
    { step: "04", title: "Floor Go-Live & 24/7 Telephony SLA", desc: "Launch live TV wallboards, onboard agents in hours, and scale seats effortlessly with Dhaka telephony support." },
  ],
  faqs: [
    { q: "What is EzyComm Call Center & Voice by Suffix IT and who uses it?", a: "EzyComm is a complete inbound and outbound contact center software developed by Suffix IT Limited in Dhaka, Bangladesh. It is used by banks, FinTechs, e-commerce COD verification desks, hospitals, telecom support centers, and BACCO-member BPOs to manage customer voice interactions, IVR/ACD queues, outbound dialing, and QA." },
    { q: "Does EzyComm work with Bangladesh 096XX IPTSP SIP trunks and international carriers?", a: "Yes. EzyComm integrates natively with BTRC-licensed 096XX IPTSP SIP trunks (such as Amber IT, BTCL, Summit, NovoCom, and Brilliant) as well as international VoIP SIP providers over low-latency BDIX or private WAN links." },
    { q: "Can EzyComm run on-premise inside our data center as well as on the cloud?", a: "Yes. You can deploy EzyComm on our BDIX-connected managed cloud for rapid launch or host it 100% on-premise inside your bank or enterprise data center with full control over AES-256 encrypted call recordings." },
    { q: "Does it support both inbound Bangla/English IVR care and outbound dialers / voice blast?", a: "Yes. EzyComm combines multi-level Bangla/English IVR and skills-based ACD inbound queues with preview, progressive, and predictive outbound dialers plus automated 10k+/hr voice blast campaigns." },
    { q: "Do agents need expensive physical IP phones, or can they work from a browser?", a: "Both work seamlessly. Agents can handle HD calls right inside their browser using EzyComm's built-in WebRTC softphone and a standard headset (ideal for office or remote teams), or connect hardware SIP/IP desk phones." },
    { q: "Can EzyComm trigger CRM screen-pops and sync with Rupantar ERP or our e-commerce store?", a: "Yes. Using 200ms REST APIs and webhooks, EzyComm pops customer profiles, COD order details, or account balances on the agent's screen when a call connects and logs call recordings and dispositions straight back to Rupantar ERP, Suffix E-Commerce, Zoho, Salesforce, or custom CRMs." },
    { q: "How do supervisors monitor live call quality and how quickly can we launch?", a: "Supervisors get real-time SLA wallboards, live Listen/Whisper/Barge-in coaching, and 100% searchable AES-256 call recordings with QA scorecards. Most call centers configure SIP trunks, IVR flows, and go live within 1 to 2 weeks." },
  ],
  teamTags: ["096 SIP + WebRTC Voice", "ISO 27001 & BACCO"],
  showVideoTeaser: false,
  showPortfolio: false,
};

const iotProfile: ProductProfile = {
  seo: {
    title: "Transformer Monitoring System (IoT DTMS) in Bangladesh | Modbus, SCADA & Thermal Alerts — Suffix IT",
    description:
      "Transformer Monitoring (DTMS) by Suffix IT Limited is an industrial IoT telemetry platform in Bangladesh and globally—monitoring oil & winding temperature (OTI/WTI), oil level, 3-phase load imbalance, power factor, last-gasp outage alerts, and Modbus/MQTT/SCADA integration.",
    keywords: [
      "transformer monitoring system Bangladesh",
      "IoT distribution transformer monitoring DTMS",
      "transformer oil and winding temperature monitoring IoT",
      "substation Modbus RTU SCADA IoT gateway Bangladesh",
      "industrial transformer load and power factor monitoring",
      "33/11kV and 11/0.4kV substation telemetry Bangladesh",
      "transformer oil level leak and theft alert IoT",
      "preventive transformer maintenance software Dhaka",
      "factory substation power quality monitoring BD",
      "Suffix IT Transformer Monitoring",
    ],
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Industrial Edge Gateway (Modbus/MQTT/4G), Web & Mobile App",
  },
  aboutText:
    "Transformer Monitoring by Suffix IT Limited is an industrial IoT Distribution Transformer Monitoring System (DTMS) engineered in Dhaka, Bangladesh for power utilities, captive-power plants, and manufacturing substations (textiles, steel, cement, pharmaceuticals, commercial towers). It streams 24/7 telemetry of oil temperature (OTI), winding temperature (WTI), oil level, 3-phase voltage/current, phase imbalance, and power factor over Modbus RTU/TCP, MQTT, and 4G/LoRaWAN—delivering debounced thermal and outage SMS alerts and SCADA/mobile visibility.",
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
      { title: "Multi-Site GIS Map & Fleet Health Overview", desc: "Monitor dozens or hundreds of factory substations and rural feeders on one color-coded live health map from Dhaka or anywhere." },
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
    { title: "Built for Bangladesh Monsoons & Grid", desc: "Weather-sealed IP65 industrial enclosures, galvanic RS-485 isolation, and 4G/LoRaWAN resilience endure extreme heat and storms.", tag: "IP65 Rugged Edge", backTag: "Field Durability", backTitle: "Zero Weather Churn", backSub: "Store-and-forward edge memory backfills every reading after cellular dead zones.", statusTag: "100% Data Integrity" },
    { title: "Universal Modbus & SCADA Fit", desc: "Works non-intrusively with existing Multi-Function Meters, PLCs, Modbus RTU/TCP, MQTT, DNP3, and OPC-UA SCADA control rooms.", tag: "SCADA & Modbus", backTag: "Open Protocols", backTitle: "No Meter Replacement", backSub: "Overlays smart IoT analytics cleanly onto legacy substations without halting production.", statusTag: "Protocol Ready" },
    { title: "Cut Power Factor & Imbalance Losses", desc: "Real-time 3-phase current asymmetry and PF dashboards let factory engineers rebalance LT panels and eliminate utility surcharges.", tag: "Power Quality", backTag: "Energy Savings", backTitle: "Balanced Phase Loads", backSub: "Historical peak-demand curves support accurate substation capacity planning.", statusTag: "Lower Losses" },
    { title: "Mobile, Desktop & ISO 27001 Security", desc: "Inspect live substation gauges on mobile or control-room TVs over TLS 1.3 encrypted tunnels backed by Dhaka IoT engineers.", tag: "TLS 1.3 OT Security", backTag: "Anywhere Access", backTitle: "Unified Telemetry UI", backSub: "Available on private cloud or on-premise plant servers with full data ownership.", statusTag: "ISO 27001 Secured" },
  ],
  steps: [
    { step: "01", title: "Substation, CT/PT & Sensor Site Audit", desc: "Inspect transformer kVA ratings, existing Multi-Function Meters (Modbus), OTI/WTI/oil-level ports, and 4G/LAN coverage." },
    { step: "02", title: "IP65 Edge Gateway & Non-Intrusive Mounting", desc: "Install ruggedized telemetry gateways with galvanically isolated RS-485/sensor links and backup outage batteries." },
    { step: "03", title: "Threshold, Debounce & SCADA Calibration", desc: "Configure warning/critical temperature, oil-level, imbalance, and PF thresholds alongside SMS/app escalation trees and SCADA feeds." },
    { step: "04", title: "Control Room Go-Live & 24/7 Local SLA", desc: "Monitor multi-site transformer health dashboards, fault histories, and preventive maintenance alerts backed by Dhaka IoT support." },
  ],
  faqs: [
    { q: "What electrical and thermal parameters does Suffix IT Transformer Monitoring track?", a: "It monitors Top-Oil Temperature (OTI), Winding Temperature (WTI via PT100 RTD), oil level, ambient temperature/humidity, 3-phase voltages and currents (R/Y/B + neutral), phase imbalance, active/apparent/reactive power (kW, kVA, kVAR), Power Factor (PF), THD, and breaker/outage status in real time." },
    { q: "Can it integrate with existing substation Multi-Function Meters (MFMs), PLCs, and SCADA systems?", a: "Yes. Our industrial edge gateways connect non-intrusively via RS-485 Modbus RTU, Modbus TCP/IP, MQTT, DNP3, and OPC-UA—allowing you to keep existing meters and feed both your local SCADA HMI and cloud/mobile dashboards." },
    { q: "How does it avoid false alarms from brief motor-starting spikes while catching real faults?", a: "Our multi-stage alerting engine uses configurable debounce hold timers to filter harmless transient spikes while immediately dispatching SMS, email, and push escalations for sustained thermal overloads, oil leaks, phase imbalance, or critical voltage dips." },
    { q: "What happens if transformer power trips or cellular 4G signal drops at a remote site?", a: "An internal backup battery/supercapacitor powers a 'last-gasp' outage SMS alert the instant grid power fails, while local store-and-forward edge memory buffers telemetry during cellular outages and automatically backfills the database once reconnected." },
    { q: "Can it detect sudden transformer oil leaks or oil theft in unattended locations?", a: "Yes. Magnetic or float-type oil-level sensors continuously track dielectric fluid levels and trigger immediate critical alarms whenever oil drops abnormally fast—protecting against tank leaks, bushing failures, or rural oil theft." },
    { q: "Is this suitable for both industrial factory substations (RMG, steel, cement) and utility grids?", a: "Yes. It scales seamlessly from a single 500kVA–5MVA factory substation in Gazipur, Savar, or Chattogram up to hundreds of distributed 33/11kV and 11/0.4kV utility transformers grouped on one GIS health map." },
    { q: "Can we host the telemetry dashboard on-premise inside our factory or utility data center?", a: "Yes. Choose managed ISO 27001 Cloud SaaS or 100% private On-Premise deployment over TLS 1.3 encrypted OT/IT tunnels. Typical pilot substation deployments go live within 1 to 2 weeks." },
  ],
  teamTags: ["Modbus / SCADA + IoT", "ISO 9001 & 27001"],
  showVideoTeaser: false,
  showPortfolio: false,
};

const smartPosProfile: ProductProfile = {
  seo: {
    title: "Smart POS & Retail Billing Software in Bangladesh | Offline, statutory compliance & Barcode — Suffix IT",
    description:
      "Smart POS & Retail Billing by Suffix IT Limited powers supershops, fashion boutiques, pharmacies, and multi-branch stores in Bangladesh with sub-50ms offline barcode checkout, statutory compliance receipts, bKash/Nagad/card split payments, and ERP sync.",
    keywords: [
      "POS software in Bangladesh",
      "best retail billing software Dhaka",
      "supershop POS software Bangladesh",
      "fashion boutique POS software BD",
      "pharmacy POS software Bangladesh expiry",
      "statutory compliant POS software Bangladesh",
      "offline POS software Bangladesh",
      "multi-branch retail POS system",
      "bKash Nagad card split payment POS",
      "Smart POS Suffix IT",
    ],
    applicationCategory: "BusinessApplication",
    operatingSystem: "Windows, Linux, Web & Tablet POS Terminals",
  },
  aboutText:
    "Smart POS & Retail Billing by Suffix IT Limited is a high-speed Point of Sale and store management platform engineered in Dhaka, Bangladesh for supershops, fashion boutiques, pharmacy chains, electronics showrooms, and multi-branch retailers. It delivers sub-50ms offline-capable barcode checkout, audit-compliant thermal invoicing, Cash/Card/bKash/Nagad split-tender reconciliation, blind shift closing, and real-time multi-outlet inventory sync with Rupantar ERP and Suffix E-Commerce.",
  previewSummary:
    "See how Suffix IT Smart POS scans items in under 50ms—even offline—splits Cash, Card, and bKash/Nagad tenders, prints statutory compliance thermal receipts, and updates central warehouse stock instantly.",
  pillarsSubtitle:
    "Eliminate slow checkout lines, internet-outage downtime, and cashier cash-drawer discrepancies with a hardware-agnostic POS engineered for high-volume retail chains.",
  pillars: [
    {
      title: "Sub-50ms Offline Barcode, Touch & Weight-Scale Billing",
      desc: "Keep every checkout lane moving during peak rushes and Wi-Fi drops with instant scanner lookup, digital weighing-scale barcodes, ESC/POS thermal printing, and automatic cloud sync.",
      highlight: "Zero Lost Sales Offline",
    },
    {
      title: "Statutory Receipts & Cash / Card / bKash / Nagad Split Tender",
      desc: "Generate compliant thermal or A4 Compliance receipts while logging split payments across Cash, POS cards, bKash, Nagad, and Rocket—reconciled automatically during blind cashier Z-report shift closings.",
      highlight: "Statutory & MFS Ready",
    },
    {
      title: "Retail-Specific Inventory & Omnichannel ERP Sync",
      desc: "Support fashion size/color matrices, pharmacy batch expiry and generic search, inter-branch stock transfers, and real-time stock + General Ledger posting into Rupantar ERP and Suffix E-Commerce.",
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
      badge: "Split Tender & MFS",
      card1Image: "/assets/products/smart-pos/mod-03-split-tender.jpg",
      card1Caption: "Cash, Card, MFS Split Payments & Thermal Receipts",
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
      "Deliver sub-50ms offline barcode checkout at every counter while giving owners live multi-branch stock visibility, statutory compliance invoicing, MFS reconciliation, and margin analytics.",
    tab1Label: "Counter & Store Operations",
    tab1Items: [
      { title: "Sub-50ms Barcode, Touch & Scale Checkout", desc: "Keyboard-first and touchscreen billing built for peak-hour supershop, fashion, and pharmacy queues—including digital weight-scale barcode parsing." },
      { title: "100% Offline Counter Resilience", desc: "Keep scanning and printing thermal receipts during Wi-Fi outages; every invoice queues locally and syncs cleanly when connectivity returns." },
      { title: "Cash, Card, bKash & Nagad Split Tender", desc: "Accept split payments across cash, bank cards, and MFS wallets alongside instant receipt-linked returns and exchanges." },
      { title: "Customer Loyalty, Points & Gift Vouchers", desc: "Lookup repeat customers by phone number to redeem reward points, member tiers, BOGO promos, and gift vouchers at checkout." },
      { title: "Blind Shift Closing & Z-Report Reconciliation", desc: "Enforce cash-drawer accountability with blind tender counts, void/discount approval PINs, and automated variance reports." },
    ],
    tab2Label: "Multi-Branch Owners & Finance",
    tab2Items: [
      { title: "Live Multi-Outlet & E-Commerce Stock Sync", desc: "Monitor exact SKU quantities across every store, warehouse, and Suffix E-Commerce storefront to eliminate overselling." },
      { title: "Fashion Variants & Pharmacy Batch Expiry", desc: "Manage apparel size/color/style matrices or pharmacy generic lookups and FEFO expiry alerts from one unified catalog." },
      { title: "Centralized Price & Promotion Control", desc: "Push flash sales, happy-hour combos, and price revisions to all branches simultaneously from head office." },
      { title: "Audit-Compliant Receipts & Reports", desc: "Print compliant thermal or A4 automated invoices and export clean audit-ready daily sales and tax summaries." },
      { title: "Automated Rupantar ERP General Ledger Sync", desc: "Post daily store revenue, COGS, Compliance payable, and tender settlements automatically into double-entry accounting." },
    ],
    image: "/assets/products/smart-pos/ecosystem.jpg",
  },
  whyChoose: [
    { title: "Sub-50ms Peak-Hour Checkout", desc: "Instant barcode lookup, weight-scale support, and keyboard shortcuts clear long supershop and showroom queues fast.", tag: "< 50ms Billing", backTag: "Counter Speed", backTitle: "Rapid Retail Flow", backSub: "Works with USB/Bluetooth scanners, Epson/Rongta/Zebra thermal printers, and cash drawers.", statusTag: "Peak-Hour Ready" },
    { title: "100% Offline-Resilient Billing", desc: "Internet drops or load-shedding never halt your cash counters—local caching syncs every invoice automatically later.", tag: "Offline Mode", backTag: "Reliability", backTitle: "Zero Lost Sales", backSub: "Preserves receipt sequences, Compliance calculations, and stock deductions seamlessly offline.", statusTag: "100% Uptime" },
    { title: "Supershop, Fashion & Pharmacy Fit", desc: "Handles weighing-scale barcodes for groceries, size/color matrices for boutiques, and batch expiry + generic search for pharmacies.", tag: "Multi-Vertical POS", backTag: "Retail Depth", backTitle: "Built for Your Format", backSub: "No clunky workarounds—purpose-built retail workflows from Day 1.", statusTag: "All Retail Types" },
    { title: "Statutory Compliance & MFS Split Tender", desc: "Generate statutory-compliant receipts and reconcile Cash, Card, bKash, Nagad, and Rocket tenders cleanly at every shift close.", tag: "Compliance & MFS Ready", backTag: "Local Compliance", backTitle: "Clean Tender Books", backSub: "Eliminates end-of-day spreadsheet reconciliation across payment channels.", statusTag: "Audit Compliant" },
    { title: "Unified Store + Online + ERP Sync", desc: "Every counter sale updates central warehouse stock, Suffix E-Commerce inventory, and Rupantar ERP journals in real time.", tag: "Omnichannel Sync", backTag: "Unified Commerce", backTitle: "Zero Overselling", backSub: "Trigger inter-branch stock transfers and low-stock reorders before shelves empty.", statusTag: "ERP Connected" },
    { title: "Cashier Anti-Fraud & Blind Z-Reports", desc: "Manager PIN locks for voids, manual discounts, and cash-drawer pops protect retail margins across every branch.", tag: "Loss Prevention", backTag: "Audit Control", backTitle: "Full Shift Transparency", backSub: "Hardware-agnostic deployment on Windows/Linux POS terminals, PCs, or tablets.", statusTag: "ESC/POS Ready" },
  ],
  steps: [
    { step: "01", title: "Catalog, Variants, Barcodes & Compliance Setup", desc: "Import your SKU list, fashion size/color variants or pharmacy batches, barcode labels, and statutory compliance rates cleanly from Excel." },
    { step: "02", title: "POS Hardware Pairing & Store Config", desc: "Plug-and-play pairing of barcode scanners, ESC/POS thermal printers, cash drawers, and digital weight scales across outlets." },
    { step: "03", title: "Rapid 1-Hour Cashier & Manager Training", desc: "Hands-on counter practice for fast scanning, split MFS/card billing, returns/exchanges, and blind shift closing." },
    { step: "04", title: "Multi-Branch Go-Live & 24/7 Local SLA", desc: "Monitor live outlet sales, stock alerts, and automated ERP ledger postings backed by our Dhaka support engineers." },
  ],
  faqs: [
    { q: "What types of retail businesses in Bangladesh use Suffix IT Smart POS?", a: "Smart POS & Retail Billing by Suffix IT Limited is built for supershops and departmental stores, fashion and footwear boutiques, multi-branch pharmacies, electronics showrooms, and specialty retail chains across Bangladesh and globally." },
    { q: "Can Smart POS keep billing if our store Wi-Fi or internet goes down?", a: "Yes. Each counter terminal caches your product catalog, prices, and tax rules locally so cashiers keep scanning barcodes and printing receipts 100% offline. All invoices and stock deductions sync automatically once connectivity returns." },
    { q: "Does Smart POS generate audit-compliant invoices and handle bKash/Nagad split payments?", a: "Yes. It prints audit-compliant thermal or A4 receipts, produces audit-ready daily compliance summaries, and supports split-tender checkout across Cash, Debit/Credit Cards, bKash, Nagad, and Rocket with itemized Z-report shift reconciliation." },
    { q: "Does it support fashion size/color variants, pharmacy expiry dates, and supershop weighing scales?", a: "Yes. Fashion stores get Size/Color/Style matrix SKUs, pharmacies get batch/expiry FEFO warnings and generic medicine lookup, and supershops get digital weighing-scale barcode parsing out of the box." },
    { q: "What POS hardware (scanners, thermal printers, cash drawers) is compatible?", a: "Smart POS is hardware-agnostic and works on Windows/Linux POS terminals, standard PCs, or tablets with any standard USB/Bluetooth barcode scanner, cash drawer, and ESC/POS thermal receipt printer (such as Epson, Rongta, or Zebra)." },
    { q: "Can we manage multiple branches and sync Smart POS with Rupantar ERP and our online store?", a: "Yes. Head office can push prices, promotions, and inter-branch transfers to unlimited outlets while syncing real-time stock and daily sales/COGS journals natively with Rupantar ERP, Rupantor Inventory, and Suffix E-Commerce." },
    { q: "How quickly can a retail store or chain go live on Smart POS?", a: "Single stores typically import their SKU catalog, pair barcode/thermal hardware, train cashiers, and go live within 3 to 5 days; multi-branch chains with ERP sync usually roll out within 1 to 3 weeks." },
  ],
  teamTags: ["Offline + statutory compliance POS", "ISO 9001 & 27001"],
  showVideoTeaser: false,
  showPortfolio: false,
};

const telecomIcxProfile: ProductProfile = {
  seo: {
    title: "Interconnection Billing (ICX) Software in Bangladesh | CDR Mediation & BTRC Settlement — Suffix IT",
    description:
      "Interconnection Billing (ICX) software by Suffix IT Limited automates voice traffic rating, Huawei/ZTE CDR mediation (50M+/day), incoming/outgoing payable & receivable settlements, partner CDR reconciliation, and BTRC revenue-sharing compliance for ICX, IGW, ANS, and wholesale telecom carriers.",
    keywords: [
      "interconnection billing software Bangladesh",
      "ICX billing software BTRC Bangladesh",
      "telecom interconnect billing and CDR mediation",
      "IGW ICX ANS revenue sharing billing system",
      "CDR reconciliation and telecom dispute management",
      "Huawei ZTE softswitch CDR rating engine",
      "wholesale voice interconnect settlement software",
      "inter-operator payable receivable telecom billing",
      "ASR ACD trunk QoS telecom billing analytics",
      "Suffix IT ICX interconnection billing",
    ],
    applicationCategory: "BusinessApplication",
    operatingSystem: "On-Premise Linux Cluster, Private Cloud & Web",
  },
  aboutText:
    "Interconnection Billing (ICX) by Suffix IT Limited is a carrier-grade telecommunications billing and settlement platform engineered in Dhaka, Bangladesh for ICX, IGW, ANS/MNO, PSTN, IPTSP, and international wholesale voice operators. It mediates 50M+ daily Call Data Records (CDRs) from Huawei, ZTE, and SIP softswitches, calculates incoming and outgoing voice charges accurately across prefix and pulse tariffs, reconciles partner CDR discrepancies, automates BTRC multi-party revenue sharing, and streamlines inter-operator payable and receivable settlements.",
  previewSummary:
    "See how Suffix IT's ICX Interconnection Billing mediates millions of switch CDRs, calculates incoming/outgoing operator charges, flags partner invoice variances, and exports BTRC-ready revenue splits.",
  pillarsSubtitle:
    "Eliminate revenue leakage, slow month-end CDR backlogs, and black-box partner invoice disputes with carrier-grade mediation and transparent inter-operator settlement.",
  pillars: [
    {
      title: "50M+ Daily Multi-Switch CDR Mediation & Prefix Rating",
      desc: "Ingest, clean, deduplicate, and archive binary, ASN.1, or CSV CDR feeds from Huawei, ZTE, Dialogic, and SIP switches—applying prefix, trunk, time-of-day, and pulse rounding rules with zero lag.",
      highlight: "50M+ CDRs / Day",
    },
    {
      title: "Automated CDR Reconciliation & Dispute Resolution",
      desc: "Upload partner operator statements or CDR files to pinpoint prefix, duration, pulse, or tariff variances side-by-side—backed by click-through traceability from invoice line to raw switch CDR.",
      highlight: "Zero Revenue Leakage",
    },
    {
      title: "Inter-Operator Settlements & BTRC Revenue Sharing",
      desc: "Track incoming/outgoing payable and receivable balances, automate bilateral netting-off and multi-party BTRC ICX/IGW/ANS revenue splits, and sync audited journals directly into ERP accounting.",
      highlight: "BTRC Audit Ready",
    },
  ],
  moduleVisualOverrides: {
    0: {
      badge: "50M+ Daily CDRs",
      card1Image: "/assets/products/interconnect-billing/mod-01-cdr-mediation.jpg",
      card1Caption: "Huawei, ZTE, Dialogic & SIP Binary/ASN.1/CSV Mediation",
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
      card1Caption: "ICX / IGW / ANS Multi-Party Splits & Regulator Exports",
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
      "Mediate tens of millions of daily Call Data Records (CDRs) with sub-second prefix rating, automated partner reconciliation, BTRC revenue sharing, and transparent inter-operator settlement.",
    tab1Label: "Network, Mediation & QoS Ops",
    tab1Items: [
      { title: "50M+ Daily Parallel CDR Mediation", desc: "Ingest, validate, deduplicate, and normalize raw switch CDRs via real-time SFTP/FTP collectors with immutable raw-file archiving." },
      { title: "Huawei, ZTE, Dialogic & SIP Switch Parsers", desc: "Parse binary, ASN.1, and CSV switch formats cleanly without brittle custom scripts or vendor lock-in." },
      { title: "Dynamic Prefix, Trunk & Pulse Rating Engine", desc: "Rate domestic and international incoming/outgoing voice traffic across time-of-day bands, 1/1 or 60/60 rounding pulses, and tiered slabs." },
      { title: "Real-Time ASR, ACD & MoU Trunk Analytics", desc: "Monitor Answer-Seizure Ratio (ASR), Average Call Duration (ACD), Minutes of Use (MoU), and concurrent trunk load live." },
      { title: "Missing CDR, Route-Drop & Anomaly Alerts", desc: "Trigger instant NOC alarms when switch feeds stall, ASR plunges, or anomalous routing spikes threaten carrier margins." },
    ],
    tab2Label: "Carrier Settlement, Disputes & Compliance",
    tab2Items: [
      { title: "Incoming/Outgoing Payable & Receivable Billing", desc: "Compute exact inter-operator receivables, payables, bilateral netting-off balances, and debit/credit notes per billing cycle." },
      { title: "Automated Partner CDR Reconciliation Engine", desc: "Drop partner Excel/CSV invoices or CDRs to flag exact prefix, duration, rounding, and tariff variances automatically." },
      { title: "BTRC Multi-Party Revenue Sharing & Reporting", desc: "Automate ICX, IGW, ANS, and regulator revenue-sharing formulas and generate audited compliance usage summaries in one click." },
      { title: "Multi-Currency Rate Decks & Effective Dates", desc: "Version domestic BDT and international USD partner rate sheets with scheduled activation dates and automatic FX conversion." },
      { title: "Single-CDR Audit Trail & ERP GL Sync", desc: "Trace any billed invoice total back to its raw switch CDR file and post carrier receivables/payables straight into Rupantar ERP." },
    ],
    image: "/assets/products/interconnect-billing/server-hall-and-data-racks-3ab3be48.jpg",
  },
  whyChoose: [
    { title: "50M+ Daily CDR Throughput", desc: "Distributed parallel mediation pipelines rate massive carrier traffic without month-end backlogs or server freezes.", tag: "Carrier Scale", backTag: "High Throughput", backTitle: "Zero Mediation Lag", backSub: "Ingests, deduplicates, and rates millions of switch CDRs per hour on-premise or private cloud.", statusTag: "50M+ CDRs/Day" },
    { title: "Single-Call Audit Precision", desc: "Prefix-tree rating eliminates revenue leaks from outdated rate sheets, pulse rounding errors, or duplicate switch files.", tag: "99.999% Precision", backTag: "Rating Engine", backTitle: "Full CDR Traceability", backSub: "Trace every billed amount back to the exact raw switch record and applied tariff slab.", statusTag: "Zero Rating Leaks" },
    { title: "Minutes-Fast CDR Reconciliation", desc: "Automated side-by-side comparison isolates partner billing discrepancies by prefix, trunk, and duration in minutes.", tag: "Dispute Control", backTag: "Revenue Assurance", backTitle: "End Black-Box Variances", backSub: "Generates itemized counter-dispute packs that protect wholesale carrier margins every cycle.", statusTag: "Zero Revenue Loss" },
    { title: "BTRC ICX / IGW / ANS Ready", desc: "Purpose-built for Bangladesh's multi-tier interconnection framework alongside global wholesale bilateral agreements.", tag: "BTRC Compliant", backTag: "Regulatory Splits", backTitle: "Multi-Party Revenue Share", backSub: "Automates complex operator-to-operator and regulator share calculations without Excel macros.", statusTag: "100% Audit Ready" },
    { title: "Multi-Switch Agnostic Parsers", desc: "Connects seamlessly to Huawei, ZTE, Dialogic, Ribbon/Sonus, and Asterisk/FreeSWITCH softswitches via SFTP or streaming APIs.", tag: "Huawei & ZTE Ready", backTag: "Universal Mediation", backTitle: "No Vendor Lock-In", backSub: "Add new switches or trunk groups cleanly without rebuilding your core billing stack.", statusTag: "Plug & Mediate" },
    { title: "High-Availability & Carrier SLA", desc: "Active-passive failover, ISO 27001 security controls, and immutable raw CDR archiving guarantee zero dropped call records.", tag: "99.99% Uptime", backTag: "Infrastructure", backTitle: "Replayable Raw Archive", backSub: "Re-rate historical traffic safely whenever retroactive tariff revisions or dispute adjustments occur.", statusTag: "Zero Dropped CDRs" },
  ],
  steps: [
    { step: "01", title: "Softswitch, Trunk & Partner Mapping", desc: "Configure Huawei/ZTE/SIP SFTP collectors, raw CDR parsers, incoming/outgoing trunk groups, and interconnected operator profiles." },
    { step: "02", title: "Tariff Decks, Pulse & Revenue-Share Setup", desc: "Import domestic/international prefix rate sheets, pulse rounding rules, BTRC revenue-sharing formulas, and FX tables." },
    { step: "03", title: "Parallel Live CDR Shadow Verification", desc: "Run parallel rating against live switch traffic to verify 100% agreement on minutes, rated totals, and partner reconciliations." },
    { step: "04", title: "Production Cutover & 24/7 Telecom SLA", desc: "Go live with automated daily mediation, live ASR/ACD trunk alerts, monthly carrier invoicing, and Dhaka engineering support." },
  ],
  faqs: [
    { q: "What is Suffix IT Interconnection Billing (ICX) and which telecom operators use it?", a: "Interconnection Billing (ICX) by Suffix IT Limited is a carrier-grade billing and settlement system built for ICX, IGW, ANS/MNO, PSTN, IPTSP, and international wholesale voice operators. It calculates incoming and outgoing voice traffic charges, reconciles partner CDRs, executes multi-party revenue sharing, and automates inter-operator payable and receivable settlements." },
    { q: "What daily Call Data Record (CDR) volume can the mediation engine process?", a: "Our distributed parallel mediation and rating engine is architected to ingest, deduplicate, rate, and archive 50M+ CDRs per day with zero month-end bottlenecks—and scales horizontally on private cloud or on-premise Linux clusters." },
    { q: "Which telecom softswitches and raw CDR formats are supported?", a: "We natively support Huawei, ZTE, Dialogic, Ribbon/Sonus, Metaswitch, and Asterisk/FreeSWITCH switches across binary, ASN.1, and CSV feeds delivered via SFTP/FTP collectors or real-time streaming interfaces." },
    { q: "How does automated partner CDR reconciliation and dispute management work?", a: "Finance teams upload partner operator invoice summaries or CDR files, and the engine automatically compares them against internal rated switch records—pinpointing exact discrepancies by destination prefix, call count, duration pulse, or tariff rate to resolve disputes fast." },
    { q: "Does it automate BTRC multi-party revenue sharing and regulatory reporting in Bangladesh?", a: "Yes. It supports configurable multi-party revenue-sharing rules across ICX, IGW, ANS, and BTRC slabs, producing immutable, audit-ready traffic and financial summaries required for regulatory compliance." },
    { q: "Can it manage bidirectional payable/receivable netting and sync with our accounting ERP?", a: "Yes. It tracks both incoming receivables and outgoing payables per interconnected operator, generates bilateral netting statements and debit/credit notes in BDT or USD, and posts audited financial ledgers natively into Rupantar ERP or external accounting systems." },
    { q: "Does the platform monitor real-time trunk quality like ASR and ACD?", a: "Yes. Built-in NOC analytics track live Answer-Seizure Ratio (ASR), Average Call Duration (ACD), Minutes of Use (MoU), and missing CDR file feeds—sending immediate threshold alerts when trunk performance drops." },
  ],
  teamTags: ["ICX / IGW / ANS Ready", "ISO 9001 & 27001"],
  showVideoTeaser: false,
  showPortfolio: false,
};

const hotelBookingProfile: ProductProfile = {
  seo: {
    title: "Hotel & Resort Booking Software (PMS) in Bangladesh | Direct Engine, OTA & Compliance — Suffix IT",
    description:
      "Hotel & Resort Booking System by Suffix IT Limited is a centralized hospitality PMS and 0% commission direct booking engine for Dhaka hotels, Cox's Bazar and Sylhet resorts, and global properties—with OTA sync, bKash/SSLCommerz payments, restaurant folios, housekeeping, and statutory compliance night audit.",
    keywords: [
      "hotel management software in Bangladesh",
      "resort booking software Cox's Bazar Sylhet",
      "hotel PMS software Dhaka",
      "direct hotel booking engine bKash SSLCommerz",
      "hotel reservation and front desk software BD",
      "OTA channel manager Booking.com Agoda Bangladesh",
      "restaurant folio and night audit hotel software",
      "cloud and on-premise hotel ERP Bangladesh",
      "statutory compliance service charge hotel billing software",
      "Suffix IT hotel booking system",
    ],
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Mobile Staff App, Cloud SaaS & On-Premise",
  },
  aboutText:
    "Hotel & Resort Booking System by Suffix IT Limited is a centralized hospitality Property Management System (PMS) and direct reservation engine built in Dhaka, Bangladesh for city hotels, beach and eco-resorts (Cox's Bazar, Sylhet, Sreemangal, Gazipur), serviced apartments, and multi-property groups. It unifies 0% commission website bookings, two-way OTA availability sync, front-desk check-in/out, guest profiles, bKash/Nagad/SSLCommerz/card payments, restaurant/spa folio posting, live housekeeping, and automated statutory compliance night audits.",
  previewSummary:
    "See how Suffix IT's Hotel & Resort PMS accepts direct bKash/card bookings, prevents peak-season OTA double-bookings, posts restaurant bills to room folios, and completes night audits in minutes.",
  pillarsSubtitle:
    "Stop losing 20–28% to OTA commissions, winter-season overbookings, and disconnected restaurant bills with one unified hospitality platform built for owners and front-desk teams.",
  pillars: [
    {
      title: "0% Commission Direct Engine & Overbooking-Free OTA Sync",
      desc: "Embed a fast multi-room booking engine on your hotel website accepting bKash, Nagad, SSLCommerz, and cards—while keeping room inventory synced with Booking.com, Agoda, GoZayaan, and ShareTrip.",
      highlight: "Save 20–28% OTA Fees",
    },
    {
      title: "Unified Front Desk, Housekeeping & Restaurant Master Folios",
      desc: "Connect visual drag-and-drop room calendars, NID/passport guest check-in, live housekeeping readiness alerts, and restaurant/KOT/spa/banquet charges directly onto one checkout invoice.",
      highlight: "Zero Folio Leakage",
    },
    {
      title: "Statutory Tax & Service Charge Billing + 1-Click Night Audit",
      desc: "Split Compliance and Service Charges cleanly for corporate and foreign guests, track daily Occupancy, ADR, and RevPAR from Dhaka or anywhere, and post daily revenue directly to Rupantar ERP.",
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
      card1Caption: "Booking.com, Agoda & Expedia Live Inventory Sync",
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
      card1Caption: "Cards, Mobile Wallets, Stripe & Corporate Credit Accounts",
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
      "Give travelers effortless multi-room online reservations with instant bKash/card confirmation while equipping reception, housekeeping, F&B, and accounts with live property control.",
    tab1Label: "Front Desk, Guests & Housekeeping",
    tab1Items: [
      { title: "Visual Drag-and-Drop Room Tape Chart", desc: "View real-time availability across suites, cottages, floors, and check-in/out dates—handling walk-ins, phone, and WhatsApp bookings cleanly." },
      { title: "0% Commission Multi-Room Website Engine", desc: "Let guests book multiple rooms, meal plans, and resort add-on packages directly on your site with instant SMS/email voucher confirmation." },
      { title: "Fast Check-In, NID/Passport Capture & Split Folios", desc: "Speed up lobby arrivals with digital guest registration cards, room swaps, extra-bed charges, and corporate-vs-personal folio splitting." },
      { title: "Live Housekeeping & Maintenance Status Sync", desc: "Housekeeping staff mark rooms Clean, Dirty, Inspecting, or Out-of-Order from mobile so reception assigns ready rooms immediately." },
      { title: "Instant Restaurant, Minibar & Spa Folio Posting", desc: "Sync dining, room-service KOTs, poolside café, laundry, and airport-transfer bills straight to the active guest folio without paper slips." },
    ],
    tab2Label: "Owners, Revenue & Night Audit Finance",
    tab2Items: [
      { title: "Two-Way OTA Sync (Booking.com, Agoda & Local OTAs)", desc: "Block room inventory automatically across global and local aggregators (GoZayaan, ShareTrip) to eliminate peak-season overbookings." },
      { title: "Dynamic Seasonal, Weekend & Holiday Rate Plans", desc: "Automate winter peak tariffs, Eid/weekend surcharges, early-bird promo codes, and B2B travel-agency net rate contracts." },
      { title: "bKash, Nagad, SSLCommerz & International Gateways", desc: "Collect verified advance booking deposits in BDT or USD with automatic payment reconciliation against each reservation." },
      { title: "Automated Night Audit, statutory compliance & Service Charge", desc: "Close daily room revenue, 15% Compliance, 10% Service Charge, and cashier shifts in minutes instead of hours of spreadsheet reconciliation." },
      { title: "Multi-Property Occupancy, ADR, RevPAR & ERP Sync", desc: "Monitor resorts in Cox's Bazar, Sylhet, or Dhaka remotely from one cloud dashboard with native Rupantar ERP General Ledger posting." },
    ],
    image: "/assets/products/hotel-booking/executive-lounge-displaying-hote-b618c5e0.jpg",
  },
  whyChoose: [
    { title: "Save 20–28% on OTA Commissions", desc: "Convert website and social-media visitors into confirmed direct bookings with instant bKash, Nagad, and card deposits.", tag: "0% Direct Fee", backTag: "Direct Revenue", backTitle: "Own Your Guests", backSub: "Automated booking confirmations and repeat-guest promo codes drive higher direct share.", statusTag: "0% Commission" },
    { title: "Zero Peak-Season Double-Bookings", desc: "Real-time room inventory sync across direct web, front desk, corporate blocks, and OTAs eliminates costly winter/Eid overbookings.", tag: "Live Availability", backTag: "Channel Control", backTitle: "1 Unified Calendar", backSub: "Syncs cleanly with Booking.com, Agoda, Expedia, GoZayaan, and ShareTrip workflows.", statusTag: "Zero Overbooking" },
    { title: "Zero Restaurant & Minibar Leakage", desc: "Connects dining POS, room-service KOTs, banquet halls, and spa services straight into the guest's master checkout folio.", tag: "Unified Guest Folio", backTag: "F&B Integration", backTitle: "No Missed Charges", backSub: "Eliminates disputed checkouts and paper-slip errors between café and reception.", statusTag: "1-Click Folio" },
    { title: "Minutes-Fast Night Audit & Statutory Billing", desc: "Generates legally accepted itemized tax and Service Charge invoices for corporate and foreign guests with automated daily closing.", tag: "Statutory Billing Ready", backTag: "Hospitality Finance", backTitle: "Clean Daily Books", backSub: "Posts room, dining, tax, and agency receivables directly into Rupantar ERP.", statusTag: "Audit Compliant" },
    { title: "Live Housekeeping & Faster Check-In", desc: "Real-time mobile room-status alerts cut lobby wait times and keep maintenance issues visible before guests arrive.", tag: "Live Room Status", backTag: "Guest Experience", backTitle: "Rapid Room Turnaround", backSub: "Reception sees verified clean rooms the second housekeeping approves them.", statusTag: "Real-Time Sync" },
    { title: "Cloud Remote Access or Hybrid Local", desc: "Owners monitor live occupancy and cash collections from Dhaka while remote hill/beach resorts stay resilient with hybrid options.", tag: "Cloud & Hybrid", backTag: "Multi-Property", backTitle: "Anywhere Control", backSub: "Supports multi-hotel chains, resort cottages, and corporate guest houses under ISO 27001 security.", statusTag: "99.9% Uptime" },
  ],
  steps: [
    { step: "01", title: "Room Categories, Cottages & Tariff Setup", desc: "Configure room types, bed capacities, seasonal/weekend rate plans, meal packages, and Bangladesh Compliance + Service Charge rules." },
    { step: "02", title: "Direct Website Engine, Payments & OTA Sync", desc: "Embed the live booking widget on your site, activate bKash/Nagad/SSLCommerz/Stripe deposits, and map OTA room calendars." },
    { step: "03", title: "Front Desk, Housekeeping & F&B Onboarding", desc: "Train reception, housekeeping, restaurant cashiers, and accounts teams on check-ins, room-folio posting, and 1-click night audit." },
    { step: "04", title: "Go-Live & Peak-Season Local Support", desc: "Start capturing commission-free direct reservations with live ADR/RevPAR dashboards backed by our Dhaka engineering SLA." },
  ],
  faqs: [
    { q: "What types of hospitality properties use Suffix IT's Hotel & Resort Booking System?", a: "It is built for city business hotels, luxury and boutique beach/eco-resorts (such as Cox's Bazar, Sylhet, Sreemangal, Gazipur, and Sajek), serviced apartments, corporate guest houses, and multi-property hotel groups across Bangladesh and internationally." },
    { q: "Can guests book multiple rooms online and pay advance deposits with bKash, Nagad, or cards?", a: "Yes. Our 0% commission direct booking engine lets guests select multiple rooms, guest counts, and add-on packages in one checkout and pay instant deposits via bKash, Nagad, SSLCommerz, Visa/Mastercard, or Stripe with automatic room locking." },
    { q: "How does it prevent double-bookings across Booking.com, Agoda, GoZayaan, ShareTrip, and walk-ins?", a: "Every direct website reservation, walk-in, phone booking, or synced OTA booking updates the central visual room availability calendar in real time, preventing accidental room over-allocations during peak winter and holiday rushes." },
    { q: "Can restaurant, room-service, spa, and banquet bills be posted directly to a guest's room folio?", a: "Yes. F&B POS orders, Kitchen Order Tickets (KOTs), minibar items, laundry, airport transfers, and conference charges post straight onto the guest's master room folio—with support for split corporate/personal invoices at checkout." },
    { q: "Does the system automate Bangladesh Compliance, Service Charge, and daily Night Audit reports?", a: "Yes. You can configure exact Compliance and Service Charge percentages per revenue center (Rooms, F&B, Banquet), print compliant itemized guest bills, run a 1-click daily Night Audit, and sync accounting entries natively with Rupantar ERP." },
    { q: "Can owners in Dhaka monitor resorts located in Cox's Bazar or Sylhet remotely?", a: "Yes. Our secure Cloud PMS lets owners and general managers inspect real-time occupancy, ADR, RevPAR, cash/MFS collections, and housekeeping status across one or multiple properties from any laptop or smartphone—with hybrid/on-premise options also available." },
    { q: "How long does it take to launch our hotel or resort on the platform?", a: "Most boutique hotels and resorts configure room inventories, connect payment gateways, train front-desk staff, and go live within 1 to 3 weeks." },
  ],
  teamTags: ["0% Fee Direct + PMS", "ISO 9001 & 27001"],
  showVideoTeaser: false,
  showPortfolio: false,
};

const bulkSmsProfile: ProductProfile = {
  seo: {
    title: "Bulk SMS API Gateway & WebRTC Video Meeting Software in Bangladesh | Masking, OTP & Private Cloud — Suffix IT",
    description:
      "Bulk SMS & WebRTC Meeting by Suffix IT Limited combines a BTRC-compliant Masking, Non-Masking, Bangla Unicode, and sub-second OTP SMS API (REST & SMPP) with self-hosted, encrypted browser-based WebRTC HD video conferencing for Bangladesh and global enterprises.",
    keywords: [
      "bulk SMS API gateway Bangladesh",
      "BTRC compliant masking SMS provider Dhaka",
      "OTP SMS API REST SMPP Bangladesh",
      "Bangla Unicode bulk SMS software BD",
      "WebRTC video conferencing software Bangladesh",
      "self-hosted Zoom alternative private cloud BD",
      "browser-based encrypted online meeting platform",
      "enterprise SMS and video meeting integration",
      "telehealth and corporate WebRTC SDK Bangladesh",
      "Suffix IT Bulk SMS WebRTC Meeting",
    ],
    applicationCategory: "CommunicationApplication",
    operatingSystem: "Web Browser (WebRTC), REST/SMPP API, Private Cloud & On-Premise",
  },
  aboutText:
    "Bulk SMS & WebRTC Meeting by Suffix IT Limited is a unified enterprise communication platform engineered in Dhaka, Bangladesh that combines a BTRC-compliant A2P Bulk SMS & OTP gateway with self-hosted, encrypted WebRTC browser video conferencing. It enables banks, e-commerce platforms, hospitals, universities, and corporations to dispatch sub-second Masking/Non-Masking and Bangla Unicode SMS via REST/SMPP APIs while hosting zero-download 1080p HD virtual meetings with full data sovereignty.",
  previewSummary:
    "See how Suffix IT delivers sub-second transactional OTPs and Bangla Masking SMS campaigns alongside branded, zero-download WebRTC HD video rooms hosted securely on private cloud.",
  pillarsSubtitle:
    "Stop losing customers to delayed OTPs and stop paying recurring USD Zoom licenses—unify carrier-grade SMS messaging and private-cloud browser video meetings in one platform.",
  pillars: [
    {
      title: "Sub-Second OTP & BTRC-Compliant Masking / Bangla SMS",
      desc: "Separate priority transactional OTP queues from promotional blasts over direct operator routes—supporting branded Masking Sender IDs, Bangla Unicode, REST/SMPP v3.4 APIs, and live DLR webhooks.",
      highlight: "500k SMS / Min",
    },
    {
      title: "Zero-Download Encrypted WebRTC HD Video Meetings",
      desc: "Launch branded 1080p browser-based video rooms with HD screen sharing, waiting-room lobbies, breakout collaboration, and chat—requiring zero desktop installs for internal teams or external guests.",
      highlight: "100% Browser WebRTC",
    },
    {
      title: "Sovereign Private Cloud & Embedded SMS-to-Meeting Flows",
      desc: "Deploy SFU media servers and local TURN/STUN relays inside your own data center or BDIX private cloud—and trigger one-click SMS meeting links natively from ERP, CRM, or telehealth portals.",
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
      "Deliver priority transactional OTPs and high-volume Bangla SMS campaigns alongside private-cloud, browser-based WebRTC HD video meetings under your own brand.",
    tab1Label: "Developers, APIs & Security",
    tab1Items: [
      { title: "Priority REST & SMPP v3.4 SMS APIs", desc: "Trigger 2FA OTPs, banking alerts, and order confirmations in milliseconds on isolated transactional queues with JSON/SMPP endpoints." },
      { title: "Real-Time Carrier Delivery Receipts (DLR)", desc: "Receive live webhook callbacks for delivered, pending, or failed handsets with full latency and operator diagnostics." },
      { title: "BTRC-Compliant Masking & Bangla Unicode", desc: "Route approved branded Sender IDs and Non-Masking numbers across all mobile operators with crisp multi-part Bangla Unicode." },
      { title: "Embeddable WebRTC Video Room SDK & APIs", desc: "Embed branded browser video rooms inside banking, telehealth, EdTech, or ERP web portals with zero client downloads." },
      { title: "Private SFU, Local TURN/STUN & API Governance", desc: "Keep audio/video traffic inside local BDIX or private-cloud networks with IP allowlists, token rotation, and ISO 27001 controls." },
    ],
    tab2Label: "Marketing, Teams & Collaboration",
    tab2Items: [
      { title: "Segmented Bulk SMS Campaign Builder", desc: "Upload audience lists, personalize messages with dynamic customer fields, and schedule festive or billing reminders cleanly." },
      { title: "Branded Board, Client & Support Meetings", desc: "Host 1080p HD meetings on your own subdomain (meet.yourcompany.com) with screen sharing, lobby approvals, chat, and host locks." },
      { title: "Automated SMS Meeting Invites & Reminders", desc: "Boost attendance for client demos, doctor consultations, and interviews with instant SMS reminders carrying 1-click join URLs." },
      { title: "Encrypted Cloud/Local Meeting Recordings", desc: "Archive board reviews, training workshops, and compliance calls securely inside your own storage without third-party retention." },
      { title: "Department Credit Caps & DND Compliance", desc: "Monitor real-time delivery rates, department SMS spend, low-balance alerts, and automated subscriber opt-out lists." },
    ],
    image: "/assets/products/bulk-sms-meeting/acoustic-glass-huddle-pod-in-e712e0eb.jpg",
  },
  whyChoose: [
    { title: "Isolated < 1s Priority OTP Queue", desc: "Keeps critical 2FA login codes and transaction alerts strictly separate from promotional bulk blasts so OTPs never time out.", tag: "Sub-Second OTP", backTag: "Telco Routes", backTitle: "Zero OTP Congestion", backSub: "High-throughput 500k/min capacity backed by direct operator routing and live DLR webhooks.", statusTag: "< 1s Dispatch" },
    { title: "BTRC Masking & Lossless Bangla", desc: "Full guidance for BTRC-compliant Masking Sender ID registration plus automatic English and Bangla Unicode multi-part optimization.", tag: "BTRC Compliant", backTag: "Local Readiness", backTitle: "Branded Sender Trust", backSub: "Supports GP, Robi, Banglalink, and Teletalk masking alongside cost-effective non-masking.", statusTag: "100% Unicode" },
    { title: "Zero-Download Browser WebRTC", desc: "Clients, doctors, students, and executives join 1080p HD meetings via one link on Chrome, Safari, Edge, or mobile—zero app friction.", tag: "Zero Downloads", backTag: "WebRTC SFU", backTitle: "Instant 1080p HD", backSub: "Adaptive bitrate and SFU routing deliver smooth audio/video even on 4G mobile networks.", statusTag: "1080p HD Video" },
    { title: "Private-Cloud Data Sovereignty", desc: "Replace recurring USD Zoom/Teams licenses with a self-hosted meeting platform where recordings and calls never leave your perimeter.", tag: "Private Cloud", backTag: "Sovereign Comms", backTitle: "Zero Data Harvesting", backSub: "Local BDIX/coturn STUN/TURN setup eliminates cross-border latency and corporate firewall drops.", statusTag: "E2E Encrypted" },
    { title: "10-Minute REST & SMPP Setup", desc: "Clean JSON endpoints, sandbox credentials, and ERP/e-commerce connectors let developers launch SMS and video rooms fast.", tag: "Developer First", backTag: "Open APIs", backTitle: "Plug & Communicate", backSub: "Native hooks for Rupantar ERP, Suffix E-Commerce, EzyComm Call Center, and custom apps.", statusTag: "REST & SMPP" },
    { title: "Transparent DLR & Spend Governance", desc: "Real-time delivery logs, per-department credit limits, and exportable audit statements eliminate hidden SMS billing leakage.", tag: "Live Analytics", backTag: "Governance", backTitle: "Full Audit Visibility", backSub: "Backed by ISO 9001, ISO 27001, and ISO 20000-1 Dhaka engineering support.", statusTag: "Live DLR Logs" },
  ],
  steps: [
    { step: "01", title: "Masking Sender ID & Meeting Domain Setup", desc: "Submit BTRC Masking Sender ID documents (or activate Non-Masking instantly) and brand your custom WebRTC subdomain." },
    { step: "02", title: "REST/SMPP API & Private SFU Configuration", desc: "Connect SMS API keys to your apps or ERP, upload contact segments, and configure private-cloud WebRTC lobby and recording rules." },
    { step: "03", title: "OTP Latency, DLR & HD Video QA", desc: "Verify sub-second OTP delivery across local operators, Bangla Unicode rendering, DLR callbacks, and multi-user HD screen sharing." },
    { step: "04", title: "Go-Live & 24/7 Local Engineering SLA", desc: "Scale transactional alerts, bulk campaigns, and unlimited encrypted online meetings with transparent live usage analytics." },
  ],
  faqs: [
    { q: "What is Suffix IT Bulk SMS & WebRTC Meeting and who uses it?", a: "It is a unified enterprise communication platform built by Suffix IT Limited in Dhaka that combines a BTRC-compliant Bulk SMS & OTP gateway with encrypted, browser-based WebRTC video conferencing—used by banks, FinTechs, e-commerce brands, hospitals, universities, and corporate enterprises." },
    { q: "How fast are transactional OTPs delivered, and do you support both REST API and SMPP?", a: "Our isolated priority transactional queue dispatches OTPs in under 1 second with typical handset delivery in 2 to 5 seconds. Both developer-friendly JSON REST APIs and high-volume carrier SMPP v3.4 binds are supported with real-time DLR webhooks." },
    { q: "Does the SMS gateway support BTRC-compliant Masking Sender IDs and Bangla Unicode?", a: "Yes. We assist with BTRC-compliant branded Masking registration across GP, Robi, Banglalink, and Teletalk, offer instant Non-Masking routes, and fully support multi-part Bangla Unicode messaging." },
    { q: "Do participants need to install an app or plugin to join WebRTC video meetings?", a: "No. Meetings run 100% inside modern desktop and mobile browsers (Chrome, Safari, Edge, Firefox) via a single branded link—with 1080p HD audio/video, screen sharing, chat, and lobby controls." },
    { q: "Can we self-host the WebRTC video conferencing on our own private cloud or Bangladesh data center?", a: "Yes. Unlike public third-party meeting apps, our SFU WebRTC server and local TURN/STUN relays can be deployed on your private cloud, on-premise infrastructure, or BDIX data center so confidential board calls and recordings stay inside your perimeter." },
    { q: "Can Bulk SMS and WebRTC rooms integrate with Rupantar ERP, e-commerce, or telehealth apps?", a: "Yes. You can trigger order/OTP alerts automatically from Rupantar ERP or Suffix E-Commerce, and embed WebRTC video consultations with automated SMS join links directly into your hospital, LMS, or CRM portal." },
    { q: "How quickly can our organization activate SMS APIs and launch branded WebRTC meetings?", a: "Non-Masking SMS APIs and cloud WebRTC rooms can go live within 24–48 hours; BTRC Masking approval follows operator timelines, and full private-cloud WebRTC deployments typically complete in 1 to 2 weeks." },
  ],
  teamTags: ["BTRC SMS + Private WebRTC", "ISO 9001 & 27001"],
  showVideoTeaser: false,
  showPortfolio: false,
};

const providentFundProfile: ProductProfile = {
  seo: {
    title: "Provident Fund Management Software in Bangladesh (SuffixPF) | Statutory Trust & Profit — Suffix IT",
    description:
      "Provident Fund Management software by Suffix IT Limited automates employee & employer PF contributions, Audit-Recognized Trust accounting, FDR profit distribution, PF loans, vesting rules, and member exit settlements.",
    keywords: [
      "provident fund management software Bangladesh",
      "PF management software Dhaka",
      "Audit-Recognized provident fund trust accounting software",
      "SuffixPF Suffix IT",
      "PF profit distribution and interest calculation software",
      "provident fund loan management software Bangladesh",
      "employee provident fund settlement and forfeiture software",
      "PF and gratuity management software BD",
      "standalone provident fund software Bangladesh",
      "cloud and on-premise PF trust software",
    ],
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web, Cloud SaaS & On-Premise Server",
  },
  aboutText:
    "Provident Fund Management (SuffixPF) by Suffix IT Limited is a centralized trust accounting and employee savings platform built in Dhaka, Bangladesh for corporate HR teams, accounts departments, and PF Trustee Boards. It automates monthly employee and employer contributions, audit-recognized double-entry trust ledgers, FDR and bond investment tracking, weighted-average annual profit distribution, PF loans, tenure-based vesting, and transparent member exit settlements.",
  previewSummary:
    "See how Suffix IT's Provident Fund System posts monthly payroll contributions, tracks FDR and bond yields, allocates annual profit proportionally, and generates member PF certificates in seconds.",
  pillarsSubtitle:
    "Eliminate error-prone Excel member sheets and stressful annual trust audits with a dedicated double-entry Provident Fund platform engineered for complete financial transparency.",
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
      { title: "Transparent Final Settlement Breakdown", desc: "Produce clear, itemized exit settlement statements showing every taka of contribution, profit, vesting, and loan recovery." },
    ],
    image: "/assets/products/provident-fund/ecosystem.jpg",
  },
  whyChoose: [
    { title: "Audit-Recognized Trust Accounting", desc: "Purpose-built double-entry trust ledger delivers clean Trial Balances, Income & Expenditure statements, and Balance Sheets for annual CA audits.", tag: "Trust Ledger", backTag: "Statutory Governance", backTitle: "Audit-Ready Trust Books", backSub: "Ring-fenced from company operating accounts to meet Bangladesh Statutory RPF compliance.", statusTag: "100% Auditable" },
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
    { step: "04", title: "Go-Live, Member Portal & Ongoing Support", desc: "Launch automated monthly postings, 24/7 employee PF statement access, and ISO 20000-1 backed Dhaka engineering support." },
  ],
  faqs: [
    { q: "What is Suffix IT's Provident Fund Management System (SuffixPF) built for?", a: "Provident Fund Management (SuffixPF) by Suffix IT Limited is a dedicated platform for HR teams, accounts departments, and PF Trustee Boards to automate employee and employer PF contributions, Audit-Recognized Trust accounting, investment profit distribution, PF loans, and employee exit settlements." },
    { q: "Does it support Bangladesh Audit-Recognized Provident Fund (RPF) trust accounting and CA audits?", a: "Yes. It maintains a separate double-entry accounting ledger exclusively for the Provident Fund Trust, generating Trial Balances, Income & Expenditure accounts, Balance Sheets, forfeiture ledgers, and immutable audit trails required by external Chartered Accountants and Statutory regulations." },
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
    title: "Inventory & Requisition Management Software in Bangladesh | Multi-Warehouse & Barcode — Suffix IT",
    description:
      "Rupantor Inventory & Requisition Management by Suffix IT Limited streamlines multi-warehouse stock monitoring, digital store requisitions, approval workflows, barcode GRN, FIFO valuation, and branch stock transfers.",
    keywords: [
      "inventory management software in Bangladesh",
      "inventory and requisition management software",
      "multi-warehouse inventory software Dhaka",
      "store requisition and approval software Bangladesh",
      "barcode inventory tracking software BD",
      "FIFO stock valuation software Bangladesh",
      "factory store and GRN software",
      "inter-warehouse stock transfer software",
      "Rupantor Inventory Suffix IT",
      "cloud and on-premise warehouse software Bangladesh",
    ],
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Mobile, Cloud SaaS & On-Premise Server",
  },
  aboutText:
    "Inventory & Requisition Management (Rupantor Inventory) by Suffix IT Limited is a centralized warehouse and material-control system built in Dhaka, Bangladesh for factories, distributors, retail chains, and corporate offices. It streamlines real-time multi-warehouse stock monitoring, paperless department requisitions, multi-tier approval workflows, barcode GRN receiving, FIFO/FEFO batch tracking, inter-branch transfers, and automated financial valuation.",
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
      { title: "Multi-Warehouse, Rack & Bin Tracking", desc: "Locate exact available, reserved, and in-transit stock across central hubs, factory godowns, and regional depots." },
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
    { title: "FIFO, FEFO, Batch & Serial Tracking", desc: "Purpose-built traceability for FMCG, pharmaceuticals, garments/textiles, electronics, and industrial spare-part stores.", tag: "Batch & Serial", backTag: "Traceability", backTitle: "Zero Expiry Loss", backSub: "Automated expiry alerts and batch recall logs protect margins and compliance.", statusTag: "FIFO / FEFO Ready" },
    { title: "Smart Min/Max Reorder Automation", desc: "Configurable warehouse reorder thresholds warn procurement early so factory lines and retail shelves never run dry.", tag: "Smart Reorder", backTag: "Supply Planning", backTitle: "Zero Stockouts", backSub: "Converts approved low-stock triggers straight into purchase requisitions.", statusTag: "Proactive Alerts" },
    { title: "Multi-UOM & Complex Conversions", desc: "Seamlessly handle bulk receiving and granular store issuance across cartons, boxes, dozens, kilograms, liters, and pieces.", tag: "Multi-UOM", backTag: "Operational Fit", backTitle: "Zero Manual Math", backSub: "Eliminates unit-conversion mistakes during factory floor and branch transfers.", statusTag: "Any UOM Rule" },
    { title: "Real-Time Valuation & ERP Integration", desc: "Run standalone or natively synced with Rupantar ERP, Smart POS, and ODMS for instant FIFO/Weighted-Average GL valuation.", tag: "ERP Connected", backTag: "Financial Accuracy", backTitle: "Live Stock Value", backSub: "Available as managed ISO 27001 Cloud SaaS or private On-Premise server.", statusTag: "Audit Ready" },
  ],
  steps: [
    { step: "01", title: "Warehouse, Bin & Requisition Mapping", desc: "We configure your warehouses, godowns, racks/bins, item categories, multi-UOM rules, and department approval matrices." },
    { step: "02", title: "Opening Stock & Barcode Setup", desc: "Clean import of SKU masters, opening stock quantities, batch/expiry dates, and thermal barcode label mapping." },
    { step: "03", title: "Store & Procurement Team Training", desc: "Hands-on training for storekeepers, department requesters, and approvers using live GRN, issue, and transfer workflows." },
    { step: "04", title: "Go-Live, Cycle Counts & Local SLA", desc: "Launch real-time multi-warehouse tracking with physical audit templates and 24/7 Dhaka engineering support." },
  ],
  faqs: [
    { q: "What is Rupantor Inventory & Requisition Management designed for?", a: "Rupantor Inventory & Requisition Management by Suffix IT Limited is a centralized stock and material-control system built for manufacturing plants, distributors, retail chains, and corporate offices to manage multi-warehouse inventory, internal store requisitions, approval workflows, barcode GRNs, and stock distribution." },
    { q: "How does the internal store requisition and approval workflow operate?", a: "Department staff submit item requisitions online specifying cost center and purpose. Department heads or procurement managers approve within configured budget limits, and storekeepers issue stock against the approved digital indent with an automated gate pass and audit trail." },
    { q: "Does it support multi-warehouse stock transfers and in-transit tracking?", a: "Yes. You can manage unlimited central hubs, factory godowns, and regional branches (e.g., Dhaka, Gazipur, Chattogram, Sylhet) with numbered transfer challans, in-transit visibility, receiver verification, and shortage/variance logging." },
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
    title: "Order & Distributor Management Software (ODMS / DMS) in Bangladesh | Primary, Secondary & Credit — Suffix IT",
    description:
      "Order & Distributor Management (ODMS / DMS) software by Suffix IT Limited streamlines FMCG, agro, pharma, and manufacturing distribution in Bangladesh—featuring a 24/7 dealer order portal, automated credit-limit holds, trade schemes & claim settlements, statutory delivery challans, and live FFMS & ERP sync.",
    keywords: [
      "distributor management software Bangladesh",
      "DMS software FMCG Bangladesh",
      "order and distributor management system ODMS",
      "dealer portal software Dhaka Bangladesh",
      "primary and secondary sales tracking software BD",
      "distributor credit limit and aging software",
      "trade scheme bonus and claim settlement DMS",
      "statutory delivery challan distribution software",
      "FMCG van sales and depot dispatch software BD",
      "Suffix IT ODMS distributor management",
    ],
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Mobile Dealer Portal (Android/iOS), Cloud SaaS & On-Premise",
  },
  aboutText:
    "Order & Distributor Management (ODMS) by Suffix IT Limited is a centralized Distributor Management System (DMS) engineered in Dhaka, Bangladesh for FMCG manufacturers, agro and building-material brands, pharmaceutical companies, and regional distribution networks. It streamlines distributor profiling, 24/7 self-service primary order processing, automated credit-limit and overdue-aging blocks, trade scheme and free-goods calculations, digital claim settlements, statutory delivery challans, and real-time secondary stock sync with Field Force (FFMS) and Rupantar ERP.",
  previewSummary:
    "See how Suffix IT ODMS lets dealers place primary orders online, enforces credit limits automatically, calculates trade schemes and claims, prints statutory delivery challans, and syncs live distributor stock with FFMS and Rupantar ERP.",
  pillarsSubtitle:
    "End WhatsApp order errors, overdue dealer credit leakage, and months-long trade claim disputes with one distributor-friendly platform connecting factories, depots, and dealers.",
  pillars: [
    {
      title: "24/7 Dealer Order Portal & Automated Credit Guardrails",
      desc: "Replace error-prone phone/WhatsApp ordering with a mobile-friendly dealer portal that displays live ledgers and automatically blocks dispatches exceeding credit caps or overdue aging thresholds.",
      highlight: "3x Faster Dispatch",
    },
    {
      title: "Trade Scheme Engine & Automated Claim Settlements",
      desc: "Execute volume slabs, buy-X-get-Y bonus items, and territory promos cleanly at invoicing—then auto-generate verified scheme, damage, and expiry claim notes to unlock distributor working capital.",
      highlight: "Zero Claim Disputes",
    },
    {
      title: "Statutory Challans, Depot Transit & FFMS/ERP Sync",
      desc: "Allocate orders to regional depots by FEFO/FIFO stock, issue statutory delivery challans with ePOD tracking, and connect primary shipments directly to Field Force (FFMS) secondary retail sell-through.",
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
      badge: "Distributor Godown Stock",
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
      "Give dealers an effortless 24/7 ordering and ledger experience while giving supply-chain, depot, and finance teams airtight credit control, trade-scheme accuracy, and live channel visibility.",
    tab1Label: "Distributors, Dealers & Sales",
    tab1Items: [
      { title: "24/7 Web & Mobile Dealer Self-Service Portal", desc: "Distributors place primary replenishment orders, check SKU availability, and monitor approval and truck dispatch status anytime." },
      { title: "Automated Trade Schemes, Slabs & Bonus Goods", desc: "Volume rebates, combo packs, and buy-X-get-Y free items apply automatically at billing with zero manual calculation errors." },
      { title: "Live Dealer Ledger, Invoices & Credit Balance", desc: "Dealers view available credit, pending due aging, payment receipts, and credit notes transparently—eliminating ledger phone calls." },
      { title: "Digital Delivery Challan & Electronic POD", desc: "Track dispatched trucks, partial deliveries, shortage claims, and signed electronic proof of delivery from loading bay to godown." },
      { title: "Distributor Godown Stock & FFMS Sell-Through", desc: "Sync distributor inventory with Field Force (FFMS) secondary orders and van-sales routes to prevent dealer stockouts or overstocking." },
    ],
    tab2Label: "Brand Supply Chain, Depots & Finance",
    tab2Items: [
      { title: "Automated Credit Limit & Overdue Aging Holds", desc: "Block risky dispatches automatically when a distributor breaches credit limits or overdue invoice days, with auditable exception approvals." },
      { title: "Smart Multi-Depot Allocation & Delivery Challans", desc: "Route dealer orders to the nearest regional warehouse by FEFO/FIFO batch stock and print statutory delivery challans in one click." },
      { title: "Fast Scheme, Damage & Expiry Claim Settlement", desc: "Auto-generate verifiable distributor claim notes from actual secondary sales and damaged returns—replacing months-long manual audits." },
      { title: "64-District Territory & Dealer Scorecards", desc: "Benchmark distributors by target vs. achievement, SKU mix, collection turnaround, and inactive-account risk in real time." },
      { title: "Bi-Directional Rupantar ERP, SAP & Odoo Sync", desc: "Push price updates cleanly and auto-post primary invoices, trade discounts, statutory tax entries, and dealer collections straight to accounting." },
    ],
    image: "/assets/products/odms/ecosystem.jpg",
  },
  whyChoose: [
    { title: "Distributor-First Self-Service UX", desc: "Eliminates double-entry friction—dealers adopt ODMS willingly because ordering, invoice printing, and ledger checks take seconds.", tag: "High Adoption", backTag: "Dealer Portal", backTitle: "3x Faster Order-to-Cash", backSub: "Replaces chaotic WhatsApp/phone orders with clean web & mobile order entry.", statusTag: "Zero Order Errors" },
    { title: "Airtight Credit & Aging Guardrails", desc: "Stop bad debt before trucks leave the depot using automated per-dealer credit ceilings, overdue day locks, and cheque-bounce alerts.", tag: "Credit Control", backTag: "Risk Governance", backTitle: "Protected Receivables", backSub: "Complete audit logs for every approved credit override across regional territories.", statusTag: "Auto Credit Block" },
    { title: "Zero-Dispute Schemes & Claims", desc: "Handles complex FMCG trade slabs, free goods, and automated scheme/expiry claim settlements without tying up dealer cash flow.", tag: "Automated Claims", backTag: "Trade Promos", backTitle: "100% Scheme Precision", backSub: "Links distributor claims directly to verified secondary sales so pilferage drops to zero.", statusTag: "Fast Settlement" },
    { title: "Statutory Delivery Challans & Depot Logistics", desc: "Generates legally compliant delivery challans, picking load sheets, and verified ePOD logs across unlimited regional depots.", tag: "Statutory Ready", backTag: "Dispatch Control", backTitle: "Live Transit Proof", backSub: "Resolves short-delivery and transit-damage disputes with timestamped digital POD.", statusTag: "Audit Compliant" },
    { title: "Unified Primary + Secondary Stack", desc: "Connects natively with Suffix IT Field Force (FFMS) and Rupantor Inventory for unbroken factory-to-distributor-to-retailer visibility.", tag: "FFMS Connected", backTag: "360° Channel", backTitle: "End Blind Spots", backSub: "See real retail sell-through and distributor godown expiry dates in one dashboard.", statusTag: "Primary + Secondary" },
    { title: "Resilient ERP & Accounting Sync", desc: "Integrates natively with Rupantar ERP or via fault-tolerant REST APIs with SAP, Oracle, Odoo, and Tally—preventing sync drops.", tag: "Bi-Directional ERP", backTag: "Enterprise Scale", backTitle: "Live Price & GL Sync", backSub: "Backed by ISO 9001, ISO 27001, and ISO 20000-1 Dhaka engineering support.", statusTag: "99.9% Uptime" },
  ],
  steps: [
    { step: "01", title: "Distributor Master, Territories & Credit Setup", desc: "Import dealer profiles, 64-district territory hierarchies, credit ceilings, overdue aging rules, and opening ledger balances." },
    { step: "02", title: "SKU Pricing, Trade Schemes & Statutory Rules", desc: "Configure regional trade price tiers, quantity slabs, bonus goods, claim approval matrices, and statutory challan templates." },
    { step: "03", title: "Depot, FFMS & ERP Bi-Directional Bridge", desc: "Link regional warehouses, FEFO/FIFO batch stock, Field Force (FFMS) secondary sales, and Rupantar ERP / SAP / Odoo accounting." },
    { step: "04", title: "Dealer Onboarding & National Go-Live", desc: "Roll out web/mobile dealer portals with Bangla/English quick guides and live 64-district dispatch scorecards." },
  ],
  faqs: [
    { q: "What is Suffix IT Order & Distributor Management (ODMS) and who uses it in Bangladesh?", a: "Suffix IT ODMS is a centralized Distributor Management System (DMS) built in Dhaka for FMCG, food & beverage, agro, building-material, consumer electronics, and pharmaceutical brands to manage dealer profiles, primary orders, credit limits, trade schemes, depot dispatch, and secondary stock visibility." },
    { q: "Can distributors place orders and check their credit balance themselves 24/7?", a: "Yes. Every authorized distributor gets a secure web and mobile self-service portal to submit primary orders, view active trade schemes, download invoices/challans, check live credit balances, and track truck dispatch status without calling head office." },
    { q: "How does ODMS prevent dispatching stock to overdue or high-risk distributors?", a: "At order submission and invoicing, ODMS checks each dealer's configured credit cap, 30/60/90-day overdue invoice aging, and pending bounced cheques—automatically placing risky orders on credit hold until finance or authorized management approves." },
    { q: "How are complex FMCG trade schemes, free goods, and distributor claim settlements handled?", a: "The trade scheme engine automatically computes quantity slabs, percentage discounts, combo offers, and free bonus items on invoices. Distributor claims for trade promos, transit damage, or expired batches are verified digitally against actual sales and settled cleanly via credit notes." },
    { q: "Does ODMS generate statutory delivery challans and track depot dispatch?", a: "Yes. Warehouse teams allocate orders by FIFO/FEFO batch stock, generate load sheets and statutory-compliant delivery challans in one click, and log partial shipments and electronic Proof of Delivery (ePOD) upon dealer arrival." },
    { q: "Does ODMS connect with Field Force (FFMS), Rupantor Inventory, and external ERPs like SAP or Odoo?", a: "Yes. ODMS connects natively with Suffix IT Field Force (FFMS) for secondary retailer sales, Rupantor Inventory for multi-depot stock, and Rupantar ERP for General Ledger posting—and offers resilient REST APIs for SAP, Oracle, Odoo, and Tally." },
    { q: "How fast can we roll out ODMS across our distributor network?", a: "Most national and regional brands import dealer masters, configure credit and scheme rules, connect depots, and launch their distributor portal within 3 to 5 weeks." },
  ],
  teamTags: ["Primary + Secondary DMS", "ISO 9001 & 27001"],
  showVideoTeaser: false,
  showPortfolio: false,
};

const consumerSurveyProfile: ProductProfile = {
  seo: {
    title: "Consumer Contact & Survey Software in Bangladesh | Offline CAPI, SMS/IVR & NPS — Suffix IT",
    description:
      "Consumer Contact & Survey Management software by Suffix IT Limited unifies consumer contact CRM, offline mobile CAPI field surveys with anti-fraud GPS audits, Bangla SMS & IVR voice polls, and real-time NPS/CSAT analytics for FMCG brands, market research agencies, enterprises, and NGOs.",
    keywords: [
      "consumer survey software Bangladesh",
      "mobile CAPI field data collection software BD",
      "customer feedback NPS CSAT software Bangladesh",
      "consumer contact management and survey CRM",
      "offline mobile survey app Bangladesh KoboToolbox alternative",
      "Bangla SMS and IVR voice survey platform",
      "FMCG retail audit and market research software Dhaka",
      "NGO M&E field survey data collection software BD",
      "anti-fraud GPS verified survey software",
      "Suffix IT Consumer Contact and Survey",
    ],
    applicationCategory: "BusinessApplication",
    operatingSystem: "Android, iOS, Web, Cloud SaaS & Private On-Premise",
  },
  aboutText:
    "Consumer Contact & Survey Management by Suffix IT Limited is a centralized consumer engagement, contact database, and omnichannel survey platform engineered in Dhaka, Bangladesh for FMCG brands, market research agencies, banks, telecoms, and NGOs. It unifies deduplicated consumer contact records with offline-first mobile CAPI field data collection, anti-curbstoning GPS and speed-check audits, automated Bangla SMS and IVR voice polls, real-time 64-district NPS/CSAT dashboards, and instant detractor follow-up alerts.",
  previewSummary:
    "See how Suffix IT manages unified consumer contact records, captures offline GPS-verified CAPI surveys and Bangla SMS/IVR polls, flags rushed/fake entries, and streams live NPS and CSAT dashboards.",
  pillarsSubtitle:
    "Eliminate fake field interviews, disconnected customer spreadsheets, and weeks-long Excel cleanup with one secure platform for consumer records, field CAPI, and omnichannel feedback.",
  pillars: [
    {
      title: "Unified Consumer Contact CRM & Longitudinal History",
      desc: "Store deduplicated consumer profiles, demographic tags, consent preferences, and multi-wave survey responses in one ISO 27001 database—never losing customer context across campaigns.",
      highlight: "1 Unified Contact Hub",
    },
    {
      title: "Offline Mobile CAPI + Anti-Curbstoning GPS & Speed Audits",
      desc: "Run Bangla/English branching surveys offline on budget Android devices across remote upazilas and chars—with GPS verification, live camera proof, and automated interview-speed fraud flags.",
      highlight: "Zero Fake Interviews",
    },
    {
      title: "Bangla SMS & IVR Voice Polls + Real-Time NPS/CSAT",
      desc: "Reach smartphone and feature-phone consumers alike via branded SMS links and EzyComm IVR polls while watching 64-district NPS/CSAT dashboards and detractor escalation tickets update live.",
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
      card3Stat: "Zero XLSForm Errors",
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
      card1Caption: "1-Click Coded Datasets & Live Power BI / ERP API Sync",
      card2Role: "Data & BI Analyst",
      card3Stat: "Zero Manual Cleanup",
    },
  },
  ecosystem: {
    eyebrow: "Consumer CRM, Offline CAPI & CX Feedback",
    heading: "Built for Both",
    highlight: "Field Teams & Brand Analysts",
    subtitle:
      "Unify consumer contact management with offline mobile field interviews, Bangla SMS and IVR voice surveys, anti-fraud data audits, and real-time NPS/CSAT analytics.",
    tab1Label: "Field Enumerators & Omnichannel Outreach",
    tab1Items: [
      { title: "Centralized Consumer Contact Directory", desc: "Search, segment, and update consumer records, household/outlet attributes, and opt-in consent history from web or mobile." },
      { title: "No-Code Bangla & English Skip-Logic Forms", desc: "Build complex conditional questionnaires with ratings, numeric ranges, local units, and media prompts without writing XLSForm code." },
      { title: "Offline-First SQLite Mobile CAPI Capture", desc: "Collect thousands of field responses and compressed photos in zero-signal rural upazilas and chars with zero data corruption." },
      { title: "Anti-Curbstoning GPS, Speed & Photo Verification", desc: "Attach exact GPS pins, interview duration timers, live camera-only photos, and optional audio checks to every field record." },
      { title: "Automated Bangla SMS & IVR Voice Surveys", desc: "Trigger post-delivery SMS survey links or 15-second Bangla keypad IVR voice polls via Suffix Bulk SMS and EzyComm." },
    ],
    tab2Label: "Research, CX & M&E Leaders",
    tab2Items: [
      { title: "Real-Time NPS, CSAT & Quota Dashboards", desc: "Track live response progress by district, demographic quota, interviewer, and satisfaction score without waiting for manual spreadsheets." },
      { title: "Automated Data Quality & Anomaly Flagging", desc: "Spot rushed interviews, duplicate phone numbers, GPS cluster anomalies, and straight-lined answers immediately for supervisor review." },
      { title: "Close-the-Loop Detractor Recovery Tickets", desc: "Auto-alert customer care supervisors whenever a low CSAT/NPS score arrives so unhappy consumers are called back within minutes." },
      { title: "Regional & SKU Sentiment Cross-Tabulation", desc: "Compare brand perception, retail display compliance, and customer satisfaction across divisions, outlets, and campaign waves." },
      { title: "1-Click Excel, CSV, SPSS-Ready & BI API Exports", desc: "Download clean, coded datasets or stream live responses directly into Power BI, Tableau, or Rupantar ERP." },
    ],
    image: "/assets/products/consumer-survey/ecosystem.jpg",
  },
  whyChoose: [
    { title: "Contact CRM + Surveys in One Hub", desc: "Stops scattering consumer numbers across Excel sheets—every survey enriches a central, consent-tracked consumer profile.", tag: "Unified CRM", backTag: "Consumer Records", backTitle: "Longitudinal Insights", backSub: "Track how the same consumer cohort responds across product launches and seasons.", statusTag: "360° Contact Hub" },
    { title: "Anti-Curbstoning Field Integrity", desc: "Rivals high-cost global CAPI tools with GPS pins, interview speed-checks, live camera photos, and supervisor review queues.", tag: "Verified Data", backTag: "Anti-Fraud QA", backTitle: "Zero Fake Entries", backSub: "Flags enumerators rushing surveys or submitting from off-route locations automatically.", statusTag: "99% Data Integrity" },
    { title: "100% Offline on Budget Android", desc: "Lightweight SQLite mobile engine handles weak rural 4G, remote chars, and compressed photo sync without crashing budget tablets.", tag: "Offline CAPI", backTag: "Field Resilience", backTitle: "Zero Lost Responses", backSub: "Resumes interrupted media uploads cleanly so zero interviews are dropped.", statusTag: "100% Offline Ready" },
    { title: "Field + Bangla SMS + IVR Voice", desc: "Reaches smartphone users via SMS/web AND rural feature-phone consumers via automated Bangla keypad IVR voice polls.", tag: "Omnichannel Reach", backTag: "Higher Response", backTitle: "Every Consumer Reached", backSub: "Natively connects to Suffix Bulk SMS and EzyComm Call Center with zero glue code.", statusTag: "Field + SMS + IVR" },
    { title: "No-Code Builder & Live Dashboards", desc: "Launch bilingual surveys in minutes without brittle XLSForm coding, and monitor live 64-district NPS/CSAT charts instantly.", tag: "Real-Time BI", backTag: "Fast Turnaround", backTitle: "Skip Weeks of Cleanup", backSub: "Instant cross-tabs, demographic quotas, and automated detractor recovery alerts.", statusTag: "Live NPS / CSAT" },
    { title: "Unlimited Scale & Data Sovereignty", desc: "No shared-server submission caps or USD per-response surcharges—host on ISO 27001 private cloud or your own on-premise server.", tag: "Private Hosting", backTag: "Enterprise Control", backTitle: "100% Data Ownership", backSub: "Backed by Suffix IT's ISO 9001, 27001 & 20000-1 Dhaka engineering support.", statusTag: "No Response Caps" },
  ],
  steps: [
    { step: "01", title: "Consumer Contact Import & Questionnaire Design", desc: "Import existing contact directories cleanly and build Bangla/English skip-logic forms, validation rules, and regional quotas." },
    { step: "02", title: "Field CAPI, SMS & IVR Channel Setup", desc: "Assign enumerator territories on the offline Android/iOS app and connect branded Bangla SMS or EzyComm IVR voice outreach." },
    { step: "03", title: "Pilot Field Test & QA Threshold Calibration", desc: "Run a quick pilot wave to verify offline photo sync, GPS geofencing, speed-check flags, and detractor alert routing." },
    { step: "04", title: "Live Collection, Monitoring & BI Export", desc: "Track real-time 64-district quotas, audit field quality daily, and export clean executive NPS/CSAT reports in one click." },
  ],
  faqs: [
    { q: "What is Suffix IT Consumer Contact & Survey Management designed for?", a: "It is a centralized platform built by Suffix IT Limited in Dhaka to manage consumer contact records, run offline mobile CAPI field interviews, launch Bangla SMS and IVR voice polls, monitor field data quality, and analyze real-time NPS, CSAT, and market research insights." },
    { q: "How does it compare to KoboToolbox, ODK, or SurveyCTO for Bangladesh organizations?", a: "Unlike shared free servers with submission caps or XLSForm-only tools that require coding, Suffix IT combines an easy no-code Bangla/English builder, enterprise anti-fraud checks (GPS, speed checks, live camera proof), unified consumer contact CRM, native Bangla SMS/IVR outreach, and local private-cloud hosting with Dhaka engineering support." },
    { q: "Can field surveyors collect interviews and photos completely offline in rural upazilas?", a: "Yes. Our lightweight SQLite mobile app runs smoothly even on budget Android phones with zero internet signal—queueing responses, GPS coordinates, and compressed photos locally and syncing automatically without data loss once back online." },
    { q: "How does the platform prevent fake field interviews ('curbstoning')?", a: "Every field submission logs hidden GPS coordinates, exact start/end interview timestamps (flagging abnormally fast entries), live camera-only photo proof (blocking gallery uploads), and supervisor review queues so anomalies are caught the same day." },
    { q: "Can we reach consumers via automated Bangla SMS links and IVR voice surveys too?", a: "Yes. Beyond mobile field CAPI, you can automatically trigger branded Bangla SMS survey links or keypad IVR voice polls (great for feature-phone users and post-call CSAT) natively via Suffix Bulk SMS and EzyComm." },
    { q: "What happens when a customer submits a low CSAT or NPS detractor score?", a: "Our Close-the-Loop workflow immediately triggers an alert or follow-up ticket for your customer care or retention team with the consumer's contact history so they can resolve the issue quickly." },
    { q: "Can we export survey datasets for SPSS, Excel, or Power BI—and host data privately?", a: "Yes. Validated datasets export cleanly to Excel, CSV, SPSS-compatible coded files, or live REST APIs for Power BI/Tableau, and the entire platform can be hosted on our ISO 27001 cloud or your own on-premise server with full data ownership." },
  ],
  teamTags: ["Offline CAPI + NPS/CSAT", "ISO 9001 & 27001"],
  showVideoTeaser: false,
  showPortfolio: false,
};

const payrollProfile: ProductProfile = {
  seo: {
    title: "Payroll Software in Bangladesh | Statutory Income Tax Act 2023 TDS, BEFTN & ERP GL — Suffix IT",
    description:
      "Suffix Payroll System by Suffix IT Limited is a standalone enterprise payroll processing software in Bangladesh—automating salary formulas, Income Tax Act 2023 monthly TDS, retroactive arrear recalculations, festival bonuses, BEFTN/bank/MFS advice, split cost-center allocation, and ERP GL sync.",
    keywords: [
      "payroll software in Bangladesh",
      "best salary calculation software Dhaka",
      "Statutory Income Tax Act 2023 TDS payroll software",
      "BEFTN bank advice payroll software Bangladesh",
      "arrear salary recalculation and festival bonus software",
      "multi-branch cost center payroll GL integration BD",
      "standalone enterprise payroll management system",
      "bKash Nagad MFS salary disbursement software",
      "digital payslip and tax certificate software Bangladesh",
      "Suffix IT Payroll System",
    ],
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web, Cloud SaaS & On-Premise Server",
  },
  aboutText:
    "Suffix Payroll System by Suffix IT Limited is a dedicated, finance-grade payroll processing platform built in Dhaka, Bangladesh for CFOs, accounts controllers, and payroll teams managing corporate offices, sister concerns, and multi-shift factories. It automates configurable gross-to-net salary formulas, Bangladesh Income Tax Act 2023 monthly TDS projections, retroactive arrear recalculations, prorated festival bonuses, maker-checker pay-run locking, validated BEFTN/commercial bank/MFS disbursement files, split cost-center General Ledger posting, and immutable audit trails.",
  previewSummary:
    "See how Suffix Payroll calculates gross-to-net salaries and Income Tax Act 2023 TDS, processes backdated arrears and festival bonuses, splits cost centers, and exports validated BEFTN bank advice in one click.",
  pillarsSubtitle:
    "Replace brittle Excel payroll sheets, manual arrear math, and rejected bank upload files with an audit-ready payroll engine built strictly for Bangladesh tax and financial controls.",
  pillars: [
    {
      title: "Income Tax Act 2023 TDS & Dynamic Fiscal Projection",
      desc: "Automates monthly TDS withholdings across Bangladesh's July–June fiscal year—accounting for statutory exemptions, gender/age slabs, investment rebates, and one-click annual Statutory tax certificates.",
      highlight: "100% Statutory Compliant",
    },
    {
      title: "Retroactive Arrear Engine & Prorated Festival Bonuses",
      desc: "Process backdated promotions or increments without leaving the system—recomputing past Basic, Provident Fund, overtime, and proportional TDS deltas alongside prorated Eid/festival bonus runs.",
      highlight: "Zero Excel Arrears",
    },
    {
      title: "BEFTN / Bank Advice, Split Cost Centers & ERP GL Sync",
      desc: "Export format-validated BEFTN, EBL/BRAC/City/DBBL/Prime bank advice, and bKash/Nagad files while posting split-department payroll journals directly into Rupantar ERP, Tally, SAP, or Odoo.",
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
      badge: "Income Tax Act 2023",
      card1Image: "/assets/products/payroll-system/mod-02-monthly-tds.jpg",
      card1Caption: "Dynamic Fiscal-Year TDS Projection & Statutory Certificates",
      card2Role: "Tax & Statutory Compliance Lead",
      card3Stat: "100% Statutory Tax Ready",
    },
    2: {
      badge: "Retro Arrears & Bonus",
      card1Image: "/assets/products/payroll-system/mod-03-arrear-bonus.jpg",
      card1Caption: "Backdated Increment Deltas & Prorated Eid/Festival Runs",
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
      badge: "BEFTN, Banks & MFS",
      card1Image: "/assets/products/payroll-system/mod-05-beftn-disbursement.jpg",
      card1Caption: "Validated Commercial Bank Advice & MFS Payout Files",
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
      card1Caption: "Direct Balanced Journal Vouchers to Rupantar ERP & SAP",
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
      "Give payroll and accounts teams airtight tax accuracy, retroactive arrear automation, split cost-center GL posting, and 1-click bank disbursement—paired with self-service digital payslips.",
    tab1Label: "Payroll, Tax & Disbursement Ops",
    tab1Items: [
      { title: "Flexible Multi-Company & Multi-Cycle Formulas", desc: "Configure Basic, House Rent, Medical, Conveyance, commissions, overtime, loans, and deductions across monthly, bi-weekly, or project cycles." },
      { title: "Income Tax Act 2023 Monthly TDS Engine", desc: "Project annual taxable salary dynamically, spread remaining tax liability evenly across fiscal months, and issue Statutory tax certificates." },
      { title: "Automated Retroactive Arrear Recalculation", desc: "Enter any backdated increment or promotion effective date—the engine recalculates past deltas, PF differences, and TDS adjustments automatically." },
      { title: "Prorated Festival & Off-Cycle Bonus Runs", desc: "Configure Eid-ul-Fitr, Eid-ul-Adha, Durga Puja, and performance bonuses with joining-date proration rules in minutes." },
      { title: "Pre-Validated Bank Advice, BEFTN & MFS Files", desc: "Export clean corporate bank transfer sheets (EBL, BRAC, City, DBBL, Prime), BEFTN batches, and bKash/Nagad payout files without upload errors." },
    ],
    tab2Label: "CFO Controls, Audit & Employee Access",
    tab2Items: [
      { title: "Month-Over-Month Variance & Maker-Checker Lock", desc: "Spot abnormal salary jumps before payout, cancel/recalculate draft pay runs safely, and enforce multi-tier CFO sign-off before locking." },
      { title: "Split Cost-Center & Project Salary Allocation", desc: "Split shared employees dynamically across factories, branches, or project codes (e.g., 60/40) for accurate management accounting." },
      { title: "Direct Rupantar ERP, Tally, SAP & Odoo GL Sync", desc: "Auto-generate balanced General Ledger journal vouchers debiting salary/PF/bonus expense heads and crediting bank/tax payables." },
      { title: "Immutable DIFE & Financial Audit Trails", desc: "Timestamp every salary revision, attendance override, tax tweak, and pay-run approval with user IDs for external audits." },
      { title: "Encrypted Digital Payslip & Tax Card Portal", desc: "Let employees download password-protected monthly PDF payslips, PF summaries, and annual tax certificates without flooding HR." },
    ],
    image: "/assets/products/payroll-system/ecosystem.jpg",
  },
  whyChoose: [
    { title: "Income Tax Act 2023 Native Engine", desc: "Handles Bangladesh's current statutory tax slabs, exemptions, and mid-year fiscal revisions without brittle manual Excel formulas.", tag: "Statutory Tax Ready", backTag: "Statutory Compliance", backTitle: "Zero Tax Mismatches", backSub: "Auto-generates monthly TDS challan summaries, Section 108 filings, and employee tax cards.", statusTag: "100% Compliant" },
    { title: "True Retroactive Arrear Calculation", desc: "Recalculates backdated promotions and increments cleanly across past pay periods—updating PF, overtime, and TDS projections accurately.", tag: "Auto Arrears", backTag: "Complex Payroll", backTitle: "No Excel Side-Sheets", backSub: "Produces itemized arrear breakdown sheets ready for employee payslips and audits.", statusTag: "Zero Manual Math" },
    { title: "Zero-Rejection BEFTN & Bank Files", desc: "Validates bank account lengths and branch routing numbers before exporting EBL, BRAC, City, DBBL, Prime, BEFTN, or bKash/Nagad files.", tag: "1-Click Bank Advice", backTag: "Disbursement", backTitle: "Faster Payday Close", backSub: "Supports split cash/bank/MFS disbursements and multi-bank sister-concern payroll.", statusTag: "BEFTN & MFS Ready" },
    { title: "Split Cost-Center & Automated GL", desc: "Eliminates manual journal voucher entry by mapping cost-center salary splits straight into Rupantar ERP, Tally, SAP, or Odoo.", tag: "ERP GL Sync", backTag: "Financial Control", backTitle: "Clean Books on Payday", backSub: "Separates Gross Salary, Employer PF, Bonus, Gratuity, and TDS liabilities cleanly.", statusTag: "Auto Journal Sync" },
    { title: "Maker-Checker & Immutable Audits", desc: "Compare current vs. previous month variances automatically, allow safe draft recalculation, and log every override with full user history.", tag: "Audit Proof", backTag: "Governance", backTitle: "DIFE & Big-4 Ready", backSub: "Role-based confidentiality ensures payroll officers only view authorized salary grades.", statusTag: "ISO 27001 Secured" },
    { title: "Runs Standalone or With Full HCM", desc: "Import attendance from Excel or any biometric device today—and expand effortlessly to full Rupantar HCM or SuffixPF whenever ready.", tag: "Modular Fit", backTag: "Flexible Rollout", backTitle: "Zero Forced Bloat", backSub: "Available as managed ISO 27001 Cloud SaaS or private On-Premise server in 2–3 weeks.", statusTag: "2–3 Week Go-Live" },
  ],
  steps: [
    { step: "01", title: "Salary Structure, Tax Slabs & Bank Mapping", desc: "Configure pay grades, earnings/deductions, Income Tax Act 2023 rules, festival bonus templates, and corporate bank/BEFTN formats." },
    { step: "02", title: "Attendance Feed, PF & GL Account Linking", desc: "Connect Excel/CSV or biometric attendance imports, Provident Fund deductions, split cost centers, and ERP General Ledger codes." },
    { step: "03", title: "Parallel Shadow Payroll Verification", desc: "Run a side-by-side shadow pay cycle (including arrears and TDS checks) against your prior payroll to verify 100% penny accuracy." },
    { step: "04", title: "Payday Go-Live & Fiscal-Year Local SLA", desc: "Launch 1-click bank disbursement, encrypted PDF payslips, and annual Statutory tax updates backed by our Dhaka support engineers." },
  ],
  faqs: [
    { q: "How is Suffix Payroll System different from Rupantar HCM & Payroll?", a: "Suffix Payroll System is a dedicated, finance-focused payroll engine built for organizations that want fast, audit-ready salary calculation, Statutory Income Tax Act 2023 TDS, arrears, festival bonuses, BEFTN bank advice, and ERP GL posting—working standalone via Excel/biometric attendance import without forcing a full HR suite rollout (while staying 100% upgradable to Rupantar HCM anytime)." },
    { q: "Does it automatically calculate monthly TDS under the Bangladesh Income Tax Act 2023?", a: "Yes. It projects each employee's annual taxable income across the July–June fiscal year, applies statutory exemptions and investment rebates, spreads tax evenly across remaining months, and generates annual Statutory tax certificates and Section 108 summaries." },
    { q: "How does the software handle retroactive arrear salary recalculations for backdated increments?", a: "Simply enter the new salary structure and effective backdate. The engine automatically recalculates past months, computes Basic, Provident Fund, and overtime deltas, adjusts monthly TDS proportionally, and attaches a clear arrear breakdown to the payslip." },
    { q: "Can it process prorated Eid and festival bonuses separately or with monthly salary?", a: "Yes. Configurable festival bonus templates (Eid-ul-Fitr, Eid-ul-Adha, Durga Puja, performance bonus) apply your company's joining-date and confirmation eligibility rules automatically—either inside the monthly run or as an isolated off-cycle payout." },
    { q: "Which Bangladeshi commercial banks, BEFTN formats, and MFS channels are supported?", a: "It generates pre-validated bulk salary advice files for major commercial banks (EBL, BRAC, City, DBBL, Prime, Standard Chartered, Islami Bank), Bangladesh Bank BEFTN batch sheets, and bKash/Nagad MFS disbursement lists." },
    { q: "Can we split an employee's salary across multiple cost centers and sync with our accounting ERP?", a: "Yes. You can allocate an employee's salary percentage across branches, factories, or project cost centers and automatically generate balanced General Ledger journal vouchers for Rupantar ERP, Tally, SAP, Oracle, or Odoo." },
    { q: "Can we recalculate a draft pay run before finalizing, and are overrides audited?", a: "Yes. Payroll officers can review month-over-month variance alerts and cancel/recalculate draft pay runs as needed before maker-checker lock. Once locked, every historical change and approval is preserved in an immutable audit log for DIFE and financial auditors." },
  ],
  teamTags: ["Statutory Tax 2023 & BEFTN", "ISO 9001 & 27001"],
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
  return productProfiles[product.slug] ?? erpProfile;
}
