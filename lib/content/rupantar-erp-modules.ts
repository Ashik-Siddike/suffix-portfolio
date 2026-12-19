export interface ErpSubModule {
  id: string;
  name: string;
  tagline: string;
  overview: string;
  benefits: string[];
  features: string[];
}

export interface ErpSuiteDomain {
  code: string;
  label: string;
  title: string;
  summary: string;
  subModules: ErpSubModule[];
}

export const rupantarErpSuites: ErpSuiteDomain[] = [
  {
    code: "FMS",
    label: "Finance",
    title: "Financial Management System",
    summary:
      "Unified multi-company accounting, treasury, budgeting, fixed assets, and commercial LC controls built for audit-ready financial governance.",
    subModules: [
      {
        id: "financial-accounting",
        name: "Financial Accounting & GL",
        tagline: "Real-time double-entry ledger across sister concerns and branches",
        overview:
          "Automate journal postings, multi-company consolidation, and statutory financial statements inside one audit-proof General Ledger. Eliminate manual reconciliation delays while giving CFOs live visibility into trial balances, P&L, and balance sheets.",
        benefits: [
          "Instant consolidated trial balance & P&L",
          "Eliminates duplicate manual voucher entry",
          "Maker-checker approval & immutable audit logs",
          "Faster month-end and year-end financial close",
        ],
        features: [
          "Multi-Level Chart of Accounts",
          "Automated Voucher & Journal Posting",
          "Accounts Payable & Receivable Ledgers",
          "Automated Bank Reconciliation",
          "Inter-Company Consolidation",
        ],
      },
      {
        id: "cost-center",
        name: "Cost Center Accounting",
        tagline: "Track departmental, project, and branch profitability with precision",
        overview:
          "Allocate direct and indirect expenses across divisions, factories, projects, and departments to measure true operational margin. Pinpoint cost overruns early and enforce accountability across every business unit.",
        benefits: [
          "Granular expense accountability per unit",
          "Accurate project & branch margin analysis",
          "Faster variance troubleshooting",
          "Real-time overhead allocation",
        ],
        features: [
          "Multi-Dimensional Cost Centers",
          "Cost-Center Wise P&L Statements",
          "Automated Overhead Distribution",
          "Departmental Variance Tracking",
        ],
      },
      {
        id: "treasury",
        name: "Treasury & Cash Flow",
        tagline: "Forecast liquidity, payables, receivables, and working capital",
        overview:
          "Maintain real-time control over cash positions across bank accounts, short-term obligations, and incoming collections. Plan working capital proactively to reduce liquidity risk and optimize idle funds.",
        benefits: [
          "Live visibility into available group liquidity",
          "Proactive payable & receivable scheduling",
          "Reduced borrowing and overdraft costs",
          "Data-driven working capital optimization",
        ],
        features: [
          "Cash Flow Forecasting Engine",
          "Payable & Receivable Maturity Calendars",
          "Multi-Bank Position Dashboards",
          "Fund Transfer & Liquidity Alerts",
        ],
      },
      {
        id: "enterprise-assets",
        name: "Enterprise Fixed Assets",
        tagline: "End-to-end lifecycle tracking and IAS-compliant depreciation",
        overview:
          "Track every capital asset from acquisition and custodian assignment to maintenance, revaluation, and disposal. Automate monthly depreciation schedules aligned with international accounting standards.",
        benefits: [
          "Audit-ready fixed asset register & history",
          "Automated straight-line & reducing-balance depreciation",
          "Zero ghost assets via barcode/QR verification",
          "Lower maintenance and replacement surprises",
        ],
        features: [
          "Centralized Fixed Asset Register",
          "Automated Depreciation & Amortization",
          "Asset Transfer & Custodian Tracking",
          "Maintenance & Disposal Accounting",
        ],
      },
      {
        id: "budgeting",
        name: "Master Budgeting & Control",
        tagline: "Enforce real-time budget guardrails before spend occurs",
        overview:
          "Build annual and quarterly operating budgets by department, project, or GL head, and block unbudgeted requisitions automatically. Compare planned versus actual spend in real time.",
        benefits: [
          "Prevents unapproved departmental overspending",
          "Clear planned-vs-actual variance visibility",
          "Streamlined annual budget revisions",
          "Stronger capital allocation discipline",
        ],
        features: [
          "Master & Departmental Budget Builder",
          "Real-Time PO Budget Validation",
          "Budget Variance & Utilization Reports",
          "Multi-Scenario Budget Revisions",
        ],
      },
      {
        id: "multi-currency",
        name: "Multi-Currency & Commercial LC",
        tagline: "Manage global currencies, import/export LCs, and landed costing",
        overview:
          "Transact seamlessly in USD, EUR, GBP, and local currencies with automated exchange-rate gain/loss posting. Track import/export Letters of Credit, freight, customs, and exact landed cost per SKU.",
        benefits: [
          "Accurate landed cost for every imported shipment",
          "Automated realized & unrealized FX gain/loss",
          "Complete LC document & maturity tracking",
          "Transparent multi-currency vendor ledgers",
        ],
        features: [
          "Multi-Currency General Ledger",
          "Import & Export LC Lifecycle",
          "Landed Cost Calculation Engine",
          "Automated FX Revaluation",
        ],
      },
      {
        id: "loans-investments",
        name: "Corporate Loans & Investments",
        tagline: "Track credit facilities, EMI schedules, FDRs, and maturity alerts",
        overview:
          "Centralize term loans, LTR/LIM facilities, overdrafts, and corporate FDR investments in one schedule. Automate interest accruals, installment reminders, and GL voucher generation.",
        benefits: [
          "Zero missed EMI or FDR maturity dates",
          "Accurate interest & carrying-cost accruals",
          "Unified debt-to-investment visibility",
          "Automated bank voucher reconciliation",
        ],
        features: [
          "Loan & Overdraft Facility Register",
          "Automated EMI & Interest Schedules",
          "FDR & Investment Yield Tracking",
          "Cheque Book & Receipt Control",
        ],
      },
    ],
  },
  {
    code: "SCM",
    label: "Supply Chain",
    title: "Supply Chain & Procurement",
    summary:
      "Control every requisition, supplier quotation, purchase order, quality inspection, and multi-warehouse stock movement with zero leakage.",
    subModules: [
      {
        id: "procurement",
        name: "Local & Foreign Procurement",
        tagline: "Digitize requisitions, RFQs, vendor comparison, and PO approvals",
        overview:
          "Streamline end-to-end purchasing from departmental material requisitions and comparative quotation analysis to multi-tier PO approvals for both domestic and international suppliers.",
        benefits: [
          "Eliminates maverick and duplicate purchasing",
          "Faster vendor quote comparison & selection",
          "Full audit trail from PR to PO to Bill",
          "Lower unit procurement costs",
        ],
        features: [
          "Material Requisition & Approval Matrix",
          "Comparative Statement (CS) & RFQ",
          "Local & Import Purchase Orders",
          "3-Way PO–GRN–Invoice Matching",
        ],
      },
      {
        id: "inventory-control",
        name: "Multi-Warehouse Inventory",
        tagline: "Live stock visibility across warehouses, bins, batches, and serials",
        overview:
          "Track raw materials, WIP, and finished goods across unlimited warehouses with FIFO, LIFO, or Weighted-Average valuation. Prevent stockouts and dead stock with automated reorder levels.",
        benefits: [
          "Real-time stock valuation linked to GL",
          "Eliminates shrinkage and unrecorded transfers",
          "Batch, expiry (FEFO), and serial traceability",
          "Optimized warehouse space and turnover",
        ],
        features: [
          "Multi-Warehouse & Rack/Bin Mapping",
          "FIFO & Weighted-Average Costing",
          "Batch, Lot & Serial Number Tracking",
          "Stock Transfer, Damage & Audit Logs",
        ],
      },
      {
        id: "grn-qc",
        name: "Receiving (GRN) & Quality Control",
        tagline: "Inspect every incoming consignment before it enters sellable stock",
        overview:
          "Verify partial or full deliveries against purchase orders, run structured QC checklists, and quarantine rejected lots automatically so defective material never reaches production or customers.",
        benefits: [
          "Guarantees raw material & product quality",
          "Instant vendor defect & return tracking",
          "Accurate 2-way and 3-way invoice matching",
          "Faster warehouse put-away cycles",
        ],
        features: [
          "Goods Received Note (GRN) & Partial Delivery",
          "Configurable QC Inspection Checklists",
          "Quarantine & Purchase Return (RMA)",
          "Automated Inventory & AP Sync",
        ],
      },
      {
        id: "demand-forecasting",
        name: "Demand & Supply Planning",
        tagline: "Balance safety stock and replenishment with historical demand data",
        overview:
          "Forecast upcoming material and product demand across territories and seasons to trigger timely replenishment. Avoid costly stockouts while keeping working capital lean.",
        benefits: [
          "Prevents overstocking and emergency buys",
          "Higher on-time order fulfillment rates",
          "Data-backed safety stock thresholds",
          "Aligned purchasing and production schedules",
        ],
        features: [
          "Min/Max & Reorder-Point Automation",
          "Product & Territory Demand Analytics",
          "Lead-Time & Safety Stock Modeling",
          "Automated Replenishment Proposals",
        ],
      },
      {
        id: "supplier-portal",
        name: "Supplier & e-Procurement Portal",
        tagline: "Collaborate digitally with vendors on tenders, POs, and payments",
        overview:
          "Give approved suppliers a secure self-service portal to submit bids, confirm PO delivery dates, upload shipping documents, and track invoice payment status.",
        benefits: [
          "Transparent, auditable vendor bidding",
          "Less email and phone follow-up for buyers",
          "Vendor performance & on-time scoring",
          "Faster supplier onboarding & KYC",
        ],
        features: [
          "Online Vendor Registration & KYC",
          "e-Tender & Proposal Submission",
          "Supplier Performance Scorecards",
          "Vendor Ledger & Payment Tracking",
        ],
      },
    ],
  },
  {
    code: "SDM",
    label: "Sales & Dist.",
    title: "Sales & Distribution Management",
    summary:
      "Accelerate primary and secondary sales, distributor credit control, promotions, commissions, and field-force order fulfillment.",
    subModules: [
      {
        id: "order-billing",
        name: "Order-to-Cash & Invoicing",
        tagline: "Seamless quotations, sales orders, dispatch challans, and invoicing",
        overview:
          "Convert customer quotations into confirmed sales orders with live stock reservation, automated pricing tiers, and instant invoice generation posted straight to Accounts Receivable.",
        benefits: [
          "Faster order processing and dispatch cycles",
          "Zero pricing or billing discrepancies",
          "Real-time stock lock on order confirmation",
          "Automated AR ledger and revenue posting",
        ],
        features: [
          "Quotation & Sales Order Workflows",
          "Delivery Challan & Packing Lists",
          "Partial Delivery & Sales Returns",
          "Export & Local Sales Invoicing",
        ],
      },
      {
        id: "dealer-secondary",
        name: "Dealer & Secondary Sales",
        tagline: "Full visibility into distributor stock and retail-level sell-through",
        overview:
          "Equip distributors and dealers with a unified portal for primary orders, secondary retail invoicing, and live stock tracking—eliminating channel blind spots.",
        benefits: [
          "Real-time visibility of distributor inventory",
          "Prevents channel stuffing and stockouts",
          "Faster dealer order replenishment",
          "Accurate market-level demand insights",
        ],
        features: [
          "Dealer Self-Service Order Portal",
          "Secondary Inventory & Challan Sync",
          "Territory & Route Hierarchy",
          "Dealer Ledger & Statement Access",
        ],
      },
      {
        id: "credit-promotions",
        name: "Credit Control & Trade Promotions",
        tagline: "Protect cash flow with credit limits while driving volume via schemes",
        overview:
          "Enforce automated customer credit limits and aging blocks at order entry, while configuring flexible slab discounts, bundle offers, and seasonal trade promotions.",
        benefits: [
          "Reduces overdue receivables and bad debt",
          "Consistent promo rules across all channels",
          "Automated approval for credit overrides",
          "Higher campaign ROI and margin control",
        ],
        features: [
          "Automated Credit Limit & Aging Blocks",
          "Slab, Bundle & Free-Goods Promotions",
          "Trade & Volume Discount Rules",
          "Promotional ROI Analytics",
        ],
      },
      {
        id: "targets-commissions",
        name: "Sales Targets, Incentives & EMI",
        tagline: "Track rep targets, automate commissions, and manage installment sales",
        overview:
          "Assign monthly and quarterly targets by territory or product line, compute sales incentives automatically on collection, and manage hire-purchase EMI schedules.",
        benefits: [
          "Transparent target-vs-achievement dashboards",
          "Zero spreadsheet errors in commission payouts",
          "Structured EMI scheduling & overdue alerts",
          "Stronger sales team motivation",
        ],
        features: [
          "Territory & Rep Target Tracking",
          "Automated Incentive & Commission Engine",
          "Hire-Sales & EMI Installment Schedules",
          "Field Force Mobile App Integration",
        ],
      },
    ],
  },
  {
    code: "HCM",
    label: "HR & Payroll",
    title: "Human Capital Management",
    summary:
      "Unify employee records, biometric attendance, shift rosters, automated payroll, statutory deductions, appraisals, and self-service.",
    subModules: [
      {
        id: "core-hr",
        name: "Core HR & Employee Directory",
        tagline: "Centralized digital personnel files, org charts, and lifecycle events",
        overview:
          "Maintain complete employee profiles, contracts, transfers, promotions, and document vaults in one secure HRIS repository with role-based privacy controls.",
        benefits: [
          "Instant access to verified employee records",
          "Paperless onboarding and document tracking",
          "Clear multi-company org chart visibility",
          "Complete employment history for audits",
        ],
        features: [
          "Digital Employee Profiles & Documents",
          "Department & Designation Master",
          "Onboarding, Transfers & Promotions",
          "ID Card & Letter Generation",
        ],
      },
      {
        id: "attendance-shifts",
        name: "Time, Attendance & Shift Rosters",
        tagline: "Live biometric and GPS attendance synced directly into payroll",
        overview:
          "Ingest real-time punches from enterprise biometric terminals and geo-fenced mobile apps. Automate rotating shift rosters, grace periods, overtime rules, and leave balances.",
        benefits: [
          "Eliminates manual attendance sheets and buddy-punching",
          "Accurate overtime and late-deduction rules",
          "Supports complex corporate & factory shifts",
          "Seamless leave accrual and carry-forward",
        ],
        features: [
          "Live TCP/IP Biometric & GPS Sync",
          "Rotating Shift & Roster Planner",
          "Overtime, Late & Holiday Policies",
          "Leave Management & Encashment",
        ],
      },
      {
        id: "payroll-benefits",
        name: "Payroll, Tax & Provident Fund",
        tagline: "1-click gross-to-net payroll, bank advice, and trust accounting",
        overview:
          "Process multi-entity salaries, allowances, loans, statutory tax deductions, Provident Fund, and gratuity in minutes—generating bank transfer files and GL journals automatically.",
        benefits: [
          "Zero calculation errors in monthly payroll",
          "1-click commercial bank & MFS salary advice",
          "Automated General Ledger salary posting",
          "Transparent digital payslips for staff",
        ],
        features: [
          "Configurable Salary & Allowance Structures",
          "Automated Statutory Tax & Loan Recovery",
          "Provident Fund & Gratuity Accounting",
          "Final Settlement & Exit Clearance",
        ],
      },
      {
        id: "ess-appraisal",
        name: "Employee Self-Service & Appraisals",
        tagline: "Empower staff with mobile ESS and structured KPI evaluations",
        overview:
          "Let employees apply for leave, download payslips, and submit expense claims from web or mobile, while managers run transparent 360-degree KPI appraisals.",
        benefits: [
          "Cuts routine HR admin inquiries by 70%",
          "Faster manager approvals on mobile",
          "Objective KPI-based performance reviews",
          "Higher workforce engagement & retention",
        ],
        features: [
          "Web & Mobile ESS Portal",
          "360-Degree KPI & Appraisal Cycles",
          "Training & Skill Matrix Tracking",
          "Disciplinary & Compliance Records",
        ],
      },
    ],
  },
  {
    code: "PPC",
    label: "Production",
    title: "Production Planning & Control",
    summary:
      "Synchronize Bills of Materials (BOM), Material Requirement Planning (MRP), shop-floor scheduling, quality control, packaging, and plant maintenance.",
    subModules: [
      {
        id: "production-management",
        name: "Production Management",
        tagline: "End-to-end shop-floor execution from raw material issue to finished goods",
        overview:
          "Define multi-level Bills of Materials, machine routings, and pre-costing benchmarks. Track every manufacturing stage, WIP yield, and batch output with live General Ledger costing.",
        benefits: [
          "Exact batch-wise manufacturing cost visibility",
          "Minimizes raw material wastage and scrap",
          "Real-time floor progress per work order",
          "Direct integration with inventory and GL",
        ],
        features: [
          "Multi-Level Bill of Materials (BOM)",
          "Production Routing & Work Centers",
          "Pre-Costing vs Actual Variance",
          "Batch Yield & Scrap Tracking",
        ],
      },
      {
        id: "production-scheduling",
        name: "Production Planning & Scheduling",
        tagline: "Intelligent forward and backward scheduling for on-time delivery",
        overview:
          "Balance machine capacity, shift availability, and order deadlines with just-in-time scheduling that eliminates line bottlenecks and idle equipment.",
        benefits: [
          "Maximizes machine and labor utilization",
          "Reliable customer delivery commitments",
          "Eliminates idle time and rush overtime",
          "Clear visual capacity timelines",
        ],
        features: [
          "Forward & Backward Scheduling",
          "Just-In-Time (JIT) Configuration",
          "Capacity & Bottleneck Analysis",
          "Event & Stage Milestones",
        ],
      },
      {
        id: "plant-maintenance",
        name: "Plant Maintenance",
        tagline: "Preventive, corrective, and scheduled machinery upkeep",
        overview:
          "Keep factory floors running at peak availability by scheduling preventive maintenance cycles, logging breakdown tickets, and tracking spare-parts consumption.",
        benefits: [
          "Cuts unplanned equipment downtime",
          "Extends capital machinery lifespan",
          "Automated preventive service alerts",
          "Complete maintenance cost history",
        ],
        features: [
          "Preventive Maintenance Schedules",
          "Breakdown & Repair Ticketing",
          "Spare-Parts Inventory Link",
          "Asset Downtime & MTBF Logs",
        ],
      },
      {
        id: "mrp",
        name: "Material Requirement Planning",
        tagline: "Automated raw-material netting and purchase reservation",
        overview:
          "Calculate exact raw material requirements from active production plans and sales forecasts, automatically triggering purchase requisitions and warehouse reservations.",
        benefits: [
          "Eliminates line stoppages from stockouts",
          "Prevents excess raw-material holding cost",
          "Automated PR generation for buyers",
          "Higher manufacturing throughput",
        ],
        features: [
          "Automated MRP Netting Engine",
          "Consumption & Variance Analysis",
          "Inventory Reservation & Lead Times",
          "Lean Replenishment Triggers",
        ],
      },
      {
        id: "quality-control",
        name: "Quality Control",
        tagline: "Stage-wise inspection benchmarks aligned with global standards",
        overview:
          "Enforce structured quality checks at raw-material intake, in-process production, and finished-goods release so defective units are caught before dispatch.",
        benefits: [
          "Consistent product quality & lower returns",
          "Full defect root-cause traceability",
          "ISO-ready inspection records",
          "Higher customer trust and satisfaction",
        ],
        features: [
          "Quality Control MIS Dashboard",
          "Configurable QC Checklists",
          "Batch Hold & Approval Gates",
          "Defect & Rejection Analytics",
        ],
      },
      {
        id: "packaging",
        name: "Packaging & Barcoding",
        tagline: "Structured primary, secondary, and carton-level barcode tracking",
        overview:
          "Standardize product packaging hierarchies with unique serialized barcodes and automated packing lists for fast, error-free warehouse dispatch.",
        benefits: [
          "Unique barcode traceability per unit & carton",
          "Faster warehouse scanning & verification",
          "Eliminates packing & labeling errors",
          "Seamless integration with shipping",
        ],
        features: [
          "Multi-Tier Packaging Units",
          "Automated Barcode & Label Printing",
          "Carton Weight & Capacity Rules",
          "Real-Time Package Tracking",
        ],
      },
      {
        id: "shipping-logistics",
        name: "Shipping & Logistics",
        tagline: "Coordinate dispatch schedules, couriers, and delivery deadlines",
        overview:
          "Plan vehicle loading, courier handovers, and export/domestic shipment schedules from one unified logistics console with real-time delivery status.",
        benefits: [
          "On-time customer & export deliveries",
          "Optimized freight and fleet loading",
          "Automated packing & dispatch alerts",
          "Complete shipment audit history",
        ],
        features: [
          "Shipment Schedule Management",
          "Courier & Carrier Packing Lists",
          "Line Loading & Dispatch Gate-Pass",
          "Delivery Confirmation Tracking",
        ],
      },
    ],
  },
  {
    code: "PRD",
    label: "Productivity",
    title: "Productivity Management",
    summary:
      "Boost cross-team execution with integrated task boards, rule-based approval workflows, mobile enterprise apps, and real-time alerts.",
    subModules: [
      {
        id: "task-management",
        name: "Task Management",
        tagline: "Assign, prioritize, and track cross-departmental work in real time",
        overview:
          "Connect daily tasks directly to projects, customer tickets, and ERP transactions. Give managers live Kanban visibility into team workloads and upcoming deadlines.",
        benefits: [
          "Clear ownership and deadline accountability",
          "Higher cross-department collaboration",
          "Eliminates scattered spreadsheets & chat tasks",
          "Live productivity & completion metrics",
        ],
        features: [
          "Task Entry & Role Assignment",
          "Sprint & Milestone Planning",
          "Interactive Kanban Boards",
          "Deadline & Overdue Reports",
        ],
      },
      {
        id: "workflow-management",
        name: "Workflow Management",
        tagline: "Rule-driven multi-layer approvals enforcing company SOPs",
        overview:
          "Model threshold-based approval chains across finance, procurement, HR, and sales so every requisition, voucher, and policy exception follows strict governance.",
        benefits: [
          "Eliminates paper-file approval delays",
          "100% policy and threshold compliance",
          "Complete timestamped approval audit trail",
          "Automatic escalation on SLA breach",
        ],
        features: [
          "Multi-Layer Conditional Approvals",
          "Rule-Based Routing & Delegation",
          "Maker-Checker Verification",
          "Approval History & Audit Logs",
        ],
      },
      {
        id: "mobile-apps",
        name: "Mobile Enterprise Apps",
        tagline: "Run approvals, attendance, and field operations from Android & iOS",
        overview:
          "Put Rupantar ERP in the hands of executives and field staff—enabling GPS-verified attendance, leave requests, digital payslips, and 1-tap PO approvals on the go.",
        benefits: [
          "Instant executive approvals from anywhere",
          "Accurate GPS-verified field check-ins",
          "Paperless employee leave & expense claims",
          "Secure biometric app authentication",
        ],
        features: [
          "Mobile Attendance & GPS Tracking",
          "1-Tap Executive Approval Inbox",
          "Leave & Expense Claim Submission",
          "Digital Payslip & Notice Access",
        ],
      },
      {
        id: "notifications",
        name: "Real-Time Notifications",
        tagline: "Automated push, email, and SMS alerts for critical business events",
        overview:
          "Keep every stakeholder informed automatically when approvals await sign-off, budgets near thresholds, or project milestones approach deadlines.",
        benefits: [
          "Faster response times across departments",
          "Zero missed renewals or critical deadlines",
          "Configurable role-based alert rules",
          "Unified notification center",
        ],
        features: [
          "Push, Email & SMS Alert Channels",
          "Hierarchy & Escalation Routing",
          "Deadline & Approval Reminders",
          "Custom Event Trigger Rules",
        ],
      },
    ],
  },
  {
    code: "CRM",
    label: "CRM",
    title: "Customer Relationship Management",
    summary:
      "Convert leads faster, automate recurring service billing, resolve support tickets within SLA, and empower clients with a self-service portal.",
    subModules: [
      {
        id: "presales-crm",
        name: "Pre-Sales CRM",
        tagline: "Capture leads, track opportunities, and close deals with precision",
        overview:
          "Manage your complete sales funnel from initial prospect inquiry and qualification to weighted revenue forecasting and branded quotation generation.",
        benefits: [
          "Zero dropped leads or missed follow-ups",
          "Accurate weighted revenue forecasting",
          "Faster quote-to-order conversion",
          "Complete 360-degree prospect history",
        ],
        features: [
          "Lead Capture & Assignment",
          "Opportunity Stage Pipeline",
          "Quotation Versioning & Approval",
          "Follow-Up & Activity Tracking",
        ],
      },
      {
        id: "billing-invoicing",
        name: "Billing & Invoicing",
        tagline: "Automated multi-currency client invoicing and payment reconciliation",
        overview:
          "Generate accurate milestone, product, and subscription invoices directly from approved orders and contracts—posting seamlessly to Accounts Receivable.",
        benefits: [
          "Faster invoice dispatch and collections",
          "Zero manual billing calculation errors",
          "Automated aging & overdue reminders",
          "Direct General Ledger synchronization",
        ],
        features: [
          "Automated Invoice Generation",
          "Credit Notes & Adjustments",
          "Aging & Collection Dashboards",
          "Payment Gateway & Bank Sync",
        ],
      },
      {
        id: "service-billing",
        name: "Service & AMC Billing",
        tagline: "Automate recurring retainers, AMC renewals, and usage billing",
        overview:
          "Track annual maintenance contracts (AMC), SLA renewals, and recurring service schedules with automated renewal alerts and scheduled invoice runs.",
        benefits: [
          "100% on-time recurring revenue billing",
          "Zero missed contract renewals",
          "Clear contract profitability tracking",
          "Automated client renewal notices",
        ],
        features: [
          "Recurring & Retainer Schedules",
          "AMC & Contract Lifecycle",
          "Automated Renewal Alerts",
          "Usage & Milestone Billing",
        ],
      },
      {
        id: "support-ticketing",
        name: "Support Ticketing System",
        tagline: "SLA-backed help desk for rapid issue resolution and CSAT tracking",
        overview:
          "Centralize customer support requests across email, portal, and phone with automated agent routing, SLA countdown timers, and escalation rules.",
        benefits: [
          "Faster first-response and resolution times",
          "Higher customer retention and CSAT",
          "Clear agent performance visibility",
          "Zero lost support inquiries",
        ],
        features: [
          "Multi-Channel Ticket Intake",
          "SLA Timers & Auto-Escalation",
          "Knowledge Base & Canned Replies",
          "CSAT & Resolution Analytics",
        ],
      },
      {
        id: "rma",
        name: "Return Merchandise Authorization",
        tagline: "Structured warranty validation, repair, and replacement workflows",
        overview:
          "Verify product serial warranties instantly, authorize returns, track repair bench status, and issue replacements with full inventory and cost traceability.",
        benefits: [
          "Eliminates fraudulent warranty claims",
          "Faster customer replacement turnaround",
          "Accurate defective-stock accounting",
          "Full serial-number repair history",
        ],
        features: [
          "Serial & Warranty Verification",
          "RMA Approval & Return Tracking",
          "Repair & Replacement Workflows",
          "Defective Inventory Reconciliation",
        ],
      },
      {
        id: "customer-portal",
        name: "Customer Self-Service Portal",
        tagline: "24/7 branded portal for orders, invoices, tickets, and statements",
        overview:
          "Empower B2B and enterprise clients to place repeat orders, download statements, track shipments, and log support tickets without calling your team.",
        benefits: [
          "Cuts routine support call volume by 60%",
          "24/7 transparency for enterprise clients",
          "Faster self-service reorders & payments",
          "Stronger long-term client loyalty",
        ],
        features: [
          "Live Order & Shipment Tracking",
          "Invoice & Ledger Downloads",
          "Online Ticket Submission",
          "Role-Based Client Account Access",
        ],
      },
    ],
  },
  {
    code: "ADM",
    label: "Admin",
    title: "Office Administration Management",
    summary:
      "Digitize corporate facility operations including fleet vehicles, mailroom dispatch, visitor gate passes, and resource libraries.",
    subModules: [
      {
        id: "visitor-management",
        name: "Visitor Management",
        tagline: "Digital pre-booked appointments, QR gate passes, and lobby security",
        overview:
          "Replace paper lobby registers with a digital visitor portal that issues temporary visitor badges, notifies hosts instantly, and logs exact entry/exit timestamps.",
        benefits: [
          "Stronger workplace & reception security",
          "Faster, paperless guest check-in",
          "Instant host arrival notifications",
          "Complete audit-ready visitor logs",
        ],
        features: [
          "Pre-Booked Appointment Portal",
          "Digital Gate Pass & Badge Print",
          "Host Approval & Arrival Alerts",
          "Visitor History & Analytics",
        ],
      },
      {
        id: "fleet-management",
        name: "Corporate Fleet Management",
        tagline: "Track vehicle requisitions, fuel logs, maintenance, and driver rosters",
        overview:
          "Manage company vehicles, pool car bookings, fuel consumption per kilometer, fitness renewals, and driver assignments from one administrative dashboard.",
        benefits: [
          "Cuts fuel leakage and unauthorized trips",
          "Zero missed insurance or fitness renewals",
          "Optimized corporate vehicle utilization",
          "Clear cost-per-km reporting",
        ],
        features: [
          "Vehicle Requisition & Pool Booking",
          "Fuel & Mileage Log Tracking",
          "Maintenance & Renewal Alerts",
          "Driver Roster & Trip Sheets",
        ],
      },
      {
        id: "dispatch-management",
        name: "Dispatch & Mailroom Control",
        tagline: "Log incoming and outgoing couriers, parcels, and official letters",
        overview:
          "Maintain a searchable digital register of every incoming and outgoing document or parcel across branches with receiver sign-off and courier cost tracking.",
        benefits: [
          "Zero lost official documents or parcels",
          "Full chain-of-custody tracking",
          "Transparent departmental courier costs",
          "Instant dispatch status lookup",
        ],
        features: [
          "Incoming & Outgoing Mail Register",
          "Courier Vendor & Cost Tracking",
          "Digital Receiver Sign-Off",
          "Branch-to-Branch Parcel Logs",
        ],
      },
      {
        id: "library-resource",
        name: "Resource & Library Management",
        tagline: "Catalog corporate manuals, training assets, and shared equipment",
        overview:
          "Track internal reference books, compliance manuals, and shared office equipment with simple check-out, return-date reminders, and custodian records.",
        benefits: [
          "Prevents loss of shared office assets",
          "Easy search for compliance & training materials",
          "Automated overdue return reminders",
          "Clear custodian accountability",
        ],
        features: [
          "Asset & Document Cataloging",
          "Issue, Return & Renewal Tracking",
          "Custodian History Logs",
          "Overdue Reminder Alerts",
        ],
      },
    ],
  },
  {
    code: "PS",
    label: "Projects",
    title: "Project System",
    summary:
      "Deliver complex enterprise and engineering projects on time and on budget with unified planning, project accounting, inventory, and BOM.",
    subModules: [
      {
        id: "project-management",
        name: "Project Management",
        tagline: "Centralized control over milestones, teams, and client deliverables",
        overview:
          "Track every project phase, deliverable, and team assignment in real time—giving project directors live visibility into schedule health and completion status.",
        benefits: [
          "Higher on-time project delivery rates",
          "Clear milestone and task accountability",
          "Real-time executive status visibility",
          "Seamless cross-module ERP collaboration",
        ],
        features: [
          "Project Charter & Milestone Setup",
          "Team & Resource Allocation",
          "Live Progress & Health Dashboards",
          "Document & Deliverable Vault",
        ],
      },
      {
        id: "project-planning",
        name: "Project Planning & WBS",
        tagline: "Structured Work Breakdown Structures, Gantt timelines, and dependencies",
        overview:
          "Break complex implementations into manageable WBS tasks with baseline schedules, critical-path tracking, and automated delay alerts.",
        benefits: [
          "Identifies schedule bottlenecks early",
          "Accurate baseline-vs-actual tracking",
          "Optimized workforce and equipment scheduling",
          "Predictable project handovers",
        ],
        features: [
          "Work Breakdown Structure (WBS)",
          "Gantt & Critical-Path Timelines",
          "Resource Capacity Planning",
          "Baseline vs Actual Variance",
        ],
      },
      {
        id: "project-accounting",
        name: "Project Accounting",
        tagline: "Real-time project budgets, WIP billing, and profitability analysis",
        overview:
          "Capture every labor hour, material issue, subcontractor bill, and milestone invoice against each project code to measure exact margin in real time.",
        benefits: [
          "Live project P&L and margin visibility",
          "Prevents silent project budget overruns",
          "Automated milestone & WIP invoicing",
          "Audit-ready project cost ledgers",
        ],
        features: [
          "Project-Wise Budget & Cost Control",
          "Milestone & Progress Billing",
          "Subcontractor Bill Verification",
          "Project P&L & Cash-Flow Reports",
        ],
      },
      {
        id: "project-inventory",
        name: "Project Inventory",
        tagline: "Dedicated site-warehouse stock control for active project sites",
        overview:
          "Manage material requisitions, site transfers, and consumption across remote project sites so surplus stock is recovered and wastage is eliminated.",
        benefits: [
          "Zero unrecorded site material leakage",
          "Live stock visibility per project site",
          "Easy inter-site material transfers",
          "Accurate project material costing",
        ],
        features: [
          "Site-Specific Warehouse Tracking",
          "Project Material Requisitions",
          "Site-to-Site Stock Transfers",
          "Surplus Return & Reconciliation",
        ],
      },
      {
        id: "project-bom",
        name: "Project BOM",
        tagline: "Engineering Bills of Materials linked directly to procurement & budgets",
        overview:
          "Define exact material and equipment specifications per project phase, automatically validating site requisitions against approved engineering BOMs.",
        benefits: [
          "Blocks excess or unapproved site orders",
          "Accurate pre-bid project cost estimation",
          "Versioned engineering change control",
          "Direct sync with procurement & inventory",
        ],
        features: [
          "Phase-Wise Project BOM Builder",
          "BOM vs Actual Consumption Variance",
          "Revision & Change-Order Control",
          "Automated PR Generation from BOM",
        ],
      },
    ],
  },
  {
    code: "CSC",
    label: "Core Platform",
    title: "Core System Components",
    summary:
      "The enterprise foundation powering Rupantar ERP—multi-branch governance, executive BI, zero-trust SSO, document vaults, and automated DR.",
    subModules: [
      {
        id: "erp-core",
        name: "Rupantar ERP Core",
        tagline: "Modular, extensible architecture built for high-concurrency scale",
        overview:
          "A unified enterprise core connecting all 10 business suites on one normalized database with open REST/GraphQL APIs and zero vendor lock-in.",
        benefits: [
          "Single source of truth across all departments",
          "Modular rollout—activate suites as you grow",
          "High-concurrency performance under peak load",
          "Clean API integration with external systems",
        ],
        features: [
          "Unified Multi-Company Architecture",
          "Open REST & Webhook API Gateway",
          "Configurable Master Data Engine",
          "Zero-Downtime Upgrade Pipeline",
        ],
      },
      {
        id: "branch-management",
        name: "Branch Management",
        tagline: "Operate unlimited sister concerns, branches, and warehouses centrally",
        overview:
          "Configure branch-level data isolation, local approval hierarchies, and real-time head-office consolidation across all locations.",
        benefits: [
          "Strict branch-level operational isolation",
          "Instant head-office group consolidation",
          "Standardized SOPs across every location",
          "Fast onboarding of new branches",
        ],
        features: [
          "Multi-Branch & Entity Hierarchy",
          "Branch-Wise Access Scoping",
          "Inter-Branch Transaction Sync",
          "Consolidated Group Reporting",
        ],
      },
      {
        id: "business-intelligence",
        name: "Business Intelligence (BI)",
        tagline: "Executive KPI dashboards, drill-down analytics, and scheduled MIS",
        overview:
          "Turn live operational transactions into board-ready charts, cash-flow forecasts, and departmental scorecards without manual Excel compilation.",
        benefits: [
          "Real-time executive decision making",
          "Eliminates manual weekly MIS spreadsheets",
          "Drill-down from summary KPI to voucher",
          "Automated PDF & Excel report scheduling",
        ],
        features: [
          "Role-Based Executive Dashboards",
          "Custom KPI & Variance Widgets",
          "Scheduled MIS Email Delivery",
          "One-Click Excel / PDF Export",
        ],
      },
      {
        id: "identity-access",
        name: "Identity & Access Control (RBAC)",
        tagline: "Zero-trust security with SSO, 2FA, IP restrictions, and audit trails",
        overview:
          "Protect mission-critical enterprise data with granular screen- and field-level permissions, single sign-on (SSO), two-factor authentication, and immutable logs.",
        benefits: [
          "ISO 27001 aligned access governance",
          "Prevents unauthorized data edits or exports",
          "Complete forensic user activity trail",
          "Strict maker-checker separation of duties",
        ],
        features: [
          "Granular Role & Field-Level RBAC",
          "SSO / OIDC & 2FA Authentication",
          "IP Whitelisting & Session Controls",
          "Immutable Activity Audit Logs",
        ],
      },
      {
        id: "document-management",
        name: "Document Management",
        tagline: "Centralized, versioned vault for contracts, invoices, and compliance files",
        overview:
          "Attach, index, and version-control supporting documents directly against ERP transactions—making external audits fast and paperless.",
        benefits: [
          "Instant document retrieval during audits",
          "Eliminates physical filing cabinets",
          "Role-based view and download security",
          "Complete version history tracking",
        ],
        features: [
          "Transaction-Linked File Attachments",
          "Version Control & Expiry Alerts",
          "Full-Text Metadata Search",
          "Encrypted Cloud / On-Prem Storage",
        ],
      },
      {
        id: "backup-dr",
        name: "Automated Backup & DR",
        tagline: "Point-in-time recovery and immutable snapshots for business continuity",
        overview:
          "Safeguard your enterprise database with automated encrypted backups, offsite replication, and verified disaster-recovery runbooks.",
        benefits: [
          "Zero data loss with point-in-time recovery",
          "Ransomware-resilient immutable backups",
          "Rapid failover for business continuity",
          "Automated backup health monitoring",
        ],
        features: [
          "Automated Encrypted Daily Snapshots",
          "Point-in-Time Database Recovery",
          "Offsite Replication & DR Failover",
          "24/7 Backup Integrity Alerts",
        ],
      },
    ],
  },
];
