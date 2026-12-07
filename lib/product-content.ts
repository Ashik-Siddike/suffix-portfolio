import type { Product } from "./products";
export type ProductModule = { title: string; text: string };
type ProductContent = { lead: string; audience: string[]; modules: ProductModule[]; source?: string };
const content: Record<string, ProductContent> = {
  "rupantar-hcm": {
    lead: "Simplify and automate employee records, biometric attendance, leave, holidays, payroll, tax, and provident fund in one organized HR platform.",
    audience: ["Corporate & SME HR teams", "RMG & manufacturing compliance teams", "Finance & payroll controllers"],
    source: "https://www.suffixit.com/products/rupantar-hcm",
    modules: [
      { title: "Core Employee Directory & Lifecycle", text: "Maintain centralized employee profiles, appointment letters, service books, probation reviews, promotions, increments, transfers, and full-and-final settlements in one searchable digital record." },
      { title: "Biometric Attendance, Shifts & Overtime", text: "Pull real-time check-in/out logs via TCP/IP from ZKTeco, Hikvision, Realtime, and Virdi devices—or GPS mobile check-ins—with automated late rules, rotating factory shifts, and Bangladesh Labour Law overtime calculations." },
      { title: "Leave, Holiday Calendar & Multi-Tier Approvals", text: "Configure earned, casual, sick, and maternity leave balances, branch-wise holiday calendars, carry-forward policies, and supervisor-to-HR approval workflows with instant mobile notifications." },
      { title: "Automated Payroll, Salary Structures & Benefits", text: "Run zero-error gross-to-net payroll across grades, custom allowances, attendance deductions, festival bonuses, loans/advances, and multi-branch pay cycles in seconds." },
      { title: "NBR Income Tax (TDS), Provident Fund & Gratuity", text: "Calculate monthly NBR fiscal-year TDS withholdings, rebates, Section 108 annual return statements, employee/employer Provident Fund matching, PF loans, and gratuity accrual automatically." },
      { title: "1-Click Bank Advice, MFS & ERP GL Sync", text: "Export ready-to-upload salary disbursement files for commercial banks (EBL, BRAC, Prime, City, DBBL) and MFS channels (bKash, Nagad, Rocket) while auto-posting salary vouchers to Rupantar ERP." },
    ],
  },
  "payroll-system": {
    lead: "Bring the details of payroll into one connected workflow.",
    audience: ["HR & payroll teams", "Finance teams", "Multi-branch businesses"],
    source: "https://www.suffixit.com/product/payroll-system",
    modules: [
      { title: "Flexible pay components", text: "Configure earnings, benefits and deductions around your organisation's payroll requirements." },
      { title: "Pay periods & departments", text: "Manage multiple pay periods, departments and branch requirements within the payroll workflow." },
      { title: "Pay runs & payslips", text: "Calculate payroll, review pay runs and use configurable payslips. The published module supports cancelling and recalculating a pay run." },
      { title: "Financial integration", text: "Connect payroll with General Ledger expense distribution and bank reconciliation workflows in Rupantor ERP." },
      { title: "Audit trails", text: "Review the history of master-data and financial changes through the payroll module's audit trails." },
      { title: "Time & attendance add-on", text: "Discuss the optional Employee Tracker Plus module for time collection, approval rules and attendance information." },
    ],
  },
  "provident-fund": {
    lead: "Transparent, audit-ready administration of employee contributions, trust investments, PF loans, profit distribution, and final settlements.",
    audience: ["PF Trustee Boards & auditors", "HR & Compensation teams", "Finance & Trust Accounts teams"],
    source: "https://www.suffixit.com/products/provident-fund",
    modules: [
      { title: "Member Profiles, Nominees & Opening Balances", text: "Maintain complete PF member directories with joining dates, nominee share percentages, KYC records, and segregated opening balances for own contribution, employer match, and accrued profit." },
      { title: "NBR Recognized PF Trust Chart of Accounts", text: "Operate a dedicated double-entry accounting ledger strictly separated from corporate operating accounts—producing trustee Trial Balances, Income & Expenditure statements, and audit-ready Balance Sheets." },
      { title: "Monthly Payroll Contribution Sync", text: "Post monthly employee and employer PF contributions automatically from Rupantar HCM & Payroll or import validated Excel/CSV feeds from any external payroll system with zero duplicate entries." },
      { title: "PF Loan Management & Installment Recovery", text: "Enforce service-length and balance-percentage loan caps, multi-level trustee approvals, interest amortization schedules, early payoffs, and automatic monthly deduction routing back to payroll." },
      { title: "Trust Investments & Weighted Profit Distribution", text: "Track FDRs, Treasury Bonds, and Savings Certificates with maturity alerts—then calculate and allocate annual investment profit proportionally across every member account in one click." },
      { title: "Tenure-Based Vesting, Forfeiture & Final Settlements", text: "Automate resignation, retirement, and exit payouts using service-year refund policies—calculating vested employer shares, forfeiture transfers, loan adjustments, and downloadable member PF certificates." },
    ],
  },
  "rupantar-erp": {
    lead: "One operational backbone connecting finance, NBR VAT compliance, supply chain, and multi-branch inventory.",
    audience: ["Manufacturing & RMG groups", "Finance & VAT compliance teams", "Multi-branch distributors & enterprises"],
    source: "https://www.suffixit.com/products/rupantar-erp",
    modules: [
      { title: "Multi-Company Double-Entry General Ledger", text: "Automate real-time journal posting across sister concerns, factories, divisions, and cost centers with instant consolidated trial balances, P&L statements, and multi-currency ledgers." },
      { title: "NBR VAT (Mushak) & Statutory Tax Engine", text: "Generate audit-ready Mushak-6.3, 6.10, and 9.1 VAT schedules alongside automated TDS/VDS withholding calculations and period-end statutory tax summaries." },
      { title: "Procurement, LC & 3-Way Invoice Matching", text: "Control spend from purchase requisition and vendor RFQ to Purchase Order, Goods Receipt Note (GRN), Back-to-Back LC tracking, and automated 3-way supplier bill verification." },
      { title: "Multi-Warehouse Inventory & Costing", text: "Track live stock across central depots, factory stores, and branch outlets using FIFO or weighted-average valuation, batch/expiry rules, and automated reorder triggers." },
      { title: "Sales Orders, Credit Limits & Invoicing", text: "Manage quotations, dealer credit limits, delivery challans, promotional price lists, and GST/VAT-compliant customer billing tied directly to Accounts Receivable." },
      { title: "Production, BOM & Connected HCM Sync", text: "Plan Bill of Materials (BOM), raw material issuance, work-in-progress batch costing, and native payroll voucher posting with Rupantar HCM & Payroll." },
    ],
  },
  "rupantor-inventory": {
    lead: "Centralized stock visibility, paperless store requisitions, multi-tier approvals, barcode GRN, and real-time multi-warehouse control.",
    audience: ["Factory & central warehouse teams", "Distribution & trading enterprises", "Procurement & finance controllers"],
    source: "https://www.suffixit.com/products/rupantor-inventory",
    modules: [
      { title: "Multi-Warehouse, Rack & Bin Control", text: "Monitor live stock quantities, reserved stock, and valuation across central Dhaka hubs, factory godowns, regional depots, and branch stores from one unified inventory dashboard." },
      { title: "Digital Store Requisition & Approval Workflows", text: "Replace paper indent slips with structured department requisition submissions, budget checks, multi-level manager approvals, gate passes, and verified store issuance." },
      { title: "Barcode & QR Goods Receipt (GRN) & Dispatch", text: "Use USB/Bluetooth barcode scanners and thermal label printers to verify supplier GRNs, speed up picking and packing, and eliminate manual stock-entry shrinkage." },
      { title: "Batch, Serial, Expiry (FIFO / FEFO) & Multi-UOM", text: "Track lot numbers, warranty serials, and shelf-life expiry alerts with FIFO/FEFO picking—plus automatic unit conversions (buying in cartons or tons, issuing in pieces or kg)." },
      { title: "Inter-Warehouse Transfers & Cycle Counting", text: "Manage branch-to-branch transfers with delivery challans, in-transit tracking, receiver sign-offs, blind physical stock-taking, and audited variance adjustments." },
      { title: "Automated Reorder Alerts & ERP Valuation Sync", text: "Trigger min/max safety-stock purchase alerts automatically while posting real-time FIFO or weighted-average COGS and inventory valuation directly to Rupantar ERP." },
    ],
  },
  "field-force": {
    lead: "Monitor field teams, assign daily beats and tasks, verify GPS attendance, and capture offline orders and reports in real time.",
    audience: ["FMCG & distribution sales teams (SRs)", "Pharmaceutical field forces (MPOs)", "Field service, inspection & survey teams"],
    source: "https://www.suffixit.com/products/field-force",
    modules: [
      { title: "Geo-Fenced Attendance & Task Scheduling", text: "Assign daily beat plans, outlet visits, and field service jobs while enforcing radius-locked GPS check-ins and automatic fake-GPS app blocking." },
      { title: "Live GPS Tracking & Route Playback", text: "Monitor active field employees across 64 districts on a real-time map, review historical route paths, and spot unvisited outlets or tour-plan deviations instantly." },
      { title: "Offline-First Mobile Order Booking & DCR", text: "Capture FMCG secondary sales orders, pharma Doctor/Chemist Call Reports (DCR), and sample logs in zero-signal rural upazilas or indoor markets using local SQLite storage with automatic sync." },
      { title: "Trade Schemes, Credit Limits & Field Collections", text: "Apply quantity-slab promotions automatically, check live distributor/retailer credit limits before order confirmation, and log cash or cheque collections with digital receipts." },
      { title: "Merchandising Photo Proof & TA/DA Claims", text: "Capture live camera-only shelf/display photos, field surveys, and GPS-verified mileage or travel allowance (TA/DA) expense claims for rapid supervisor approval." },
      { title: "KPI Leaderboards & Native ERP / ODMS Sync", text: "Evaluate strike rates, SKU-wise target vs. achievement, and territory productivity in real time while pushing approved orders directly into Rupantar ERP, ODMS, SAP, or Odoo." },
    ],
  },
  "ecommerce": {
    lead: "Launch a sub-second online storefront connected natively to digital payments, multi-courier delivery, real-time inventory, and centralized order management.",
    audience: ["D2C retail & fashion brands", "Multi-branch omnichannel chains", "B2B wholesalers & marketplaces"],
    source: "https://www.suffixit.com/products/ecommerce",
    modules: [
      { title: "SEO-First Next.js Storefront & Rich Catalog", text: "Let customers browse products effortlessly on mobile and desktop with sub-0.8s load speed, size/color variants, faceted search, Bangla/English UI, and rich Product Schema for Google ranking." },
      { title: "Digital Payments, MFS & COD Fraud Screening", text: "Accept SSLCommerz, bKash, Nagad, Rocket, Visa/Mastercard, Stripe, and Cash on Delivery (COD) with pre-dispatch OTP verification and courier delivery-ratio fraud scoring to cut fake returns." },
      { title: "Centralized Order Management (Web + Social OMS)", text: "Manage website checkouts alongside phone, Facebook Messenger, and WhatsApp orders in one unified fulfillment pipeline—complete with invoice printing, partial shipments, and RMA returns." },
      { title: "Real-Time Inventory, POS & ERP Synchronization", text: "Reserve stock the millisecond an order is placed across your online store, Smart POS retail counters, and Rupantor Inventory warehouses—eliminating overselling and posting sales directly to Rupantar ERP." },
      { title: "Automated Courier Dispatch & Live Parcel Tracking", text: "Push orders in 1 click to Pathao, Steadfast, RedX, Paperfly, or international couriers with auto-generated airway bills, two-way live delivery status webhooks, and COD settlement reconciliation." },
      { title: "Promotions, Loyalty, B2B Tiers & Ad Analytics", text: "Run flash sales, coupon codes, gift vouchers, reward points, and B2B wholesale price tiers—paired with server-side Meta CAPI, Google Analytics 4, and SKU-level margin dashboards." },
    ],
  },
  "hotel-booking": {
    lead: "Unify commission-free direct bookings, front-desk room operations, guest profiles, bKash/card payments, and automated night audits in one hospitality PMS.",
    audience: ["Boutique hotels & city business hotels", "Eco-resorts & beach resorts (Cox's Bazar, Sylhet, Gazipur)", "Multi-property hotel chains & serviced apartments"],
    source: "https://www.suffixit.com/products/hotel-booking",
    modules: [
      { title: "0% Commission Direct Booking Engine & OTA Sync", text: "Accept instant single or multi-room reservations on your own website with live room availability—synced with Booking.com, Agoda, GoZayaan, and ShareTrip to prevent winter and holiday double-bookings." },
      { title: "Visual Room Availability Calendar & Front-Desk PMS", text: "Manage walk-ins, phone/WhatsApp bookings, corporate blocks, room upgrades, early check-ins, and late check-outs from one drag-and-drop color-coded tape chart." },
      { title: "Guest CRM, NID/Passport Records & Group Folios", text: "Maintain complete guest profiles, stay history, NID/passport scans, VIP preferences, and consolidated or split master folios for families, tours, and corporate retreats." },
      { title: "bKash, Nagad, SSLCommerz & International Payments", text: "Collect instant advance booking deposits and checkout settlements via bKash, Nagad, SSLCommerz, Visa/Mastercard, Stripe, cash, or corporate credit accounts with automated receipts." },
      { title: "Restaurant POS, Spa, Minibar & Housekeeping Sync", text: "Post dining, room-service KOT, banquet, laundry, and spa bills directly onto the guest's active room folio while housekeeping updates room readiness (Clean, Dirty, Inspecting) in real time." },
      { title: "Dynamic Seasonal Tariffs, NBR VAT & 1-Click Night Audit", text: "Automate weekend/peak-season pricing, promo codes, travel-agent commissions, itemized VAT & Service Charge bills, ADR/RevPAR analytics, and daily Rupantar ERP accounting sync." },
    ],
  },
  "interconnect-billing": {
    lead: "Calculate incoming and outgoing voice charges accurately across telecom operators with high-speed CDR mediation, automated partner reconciliation, and transparent inter-operator settlements.",
    audience: ["ICX & IGW telecom operators", "ANS, MNO, PSTN & IPTSP carriers", "Wholesale voice & telecom finance teams"],
    source: "https://www.suffixit.com/products/interconnect-billing",
    modules: [
      { title: "Multi-Switch CDR Mediation & Deduplication", text: "Ingest, normalize, deduplicate, and archive 50M+ daily raw binary, ASN.1, and CSV Call Data Records (CDRs) from Huawei, ZTE, Dialogic, Ribbon/Sonus, and Asterisk/FreeSWITCH softswitches." },
      { title: "Incoming & Outgoing Voice Rating Engine", text: "Rate domestic and international call traffic accurately by destination prefix, originating/terminating trunk, time-of-day band, call duration pulse (1/1, 6/6, 60/60), and effective date." },
      { title: "Automated CDR Reconciliation & Dispute Control", text: "Compare partner operator invoices and CDR files side-by-side against internal switch records to isolate prefix, duration, or rate discrepancies in minutes instead of weeks." },
      { title: "Inter-Operator Payable, Receivable & Netting Settlements", text: "Generate transparent inter-operator invoices, credit/debit notes, bilateral netting-off statements, multi-currency FX settlements, and synced Rupantar ERP accounting entries." },
      { title: "BTRC Multi-Party Revenue Sharing & Audit Reports", text: "Execute complex BTRC revenue-sharing splits across ICX, IGW, and ANS partners automatically with immutable raw-CDR-to-invoice audit trails and regulator-ready usage summaries." },
      { title: "Real-Time ASR, ACD & Trunk QoS Monitoring", text: "Track Answer-Seizure Ratio (ASR), Average Call Duration (ACD), Minutes of Use (MoU), concurrent channels, and missing-CDR-file alerts to stop route degradation or revenue leaks fast." },
    ],
  },
  "bulk-sms-meeting": {
    lead: "Unify high-speed BTRC-compliant Bulk SMS & OTP APIs with encrypted, zero-download WebRTC video meetings on your own branded domain.",
    audience: ["Banks, FinTechs & e-commerce platforms", "Enterprise IT, HR & executive teams", "Telehealth, EdTech & SaaS product teams"],
    source: "https://www.suffixit.com/products/bulk-sms-meeting",
    modules: [
      { title: "Priority OTP, REST & SMPP v3.4 Gateway", text: "Dispatch sub-second 2FA login codes, banking alerts, and e-commerce order updates over dedicated transactional queues with JSON REST APIs, SMPP binds, IP allowlists, and real-time DLR webhooks." },
      { title: "BTRC-Compliant Masking, Non-Masking & Bangla Unicode", text: "Send branded Masking Sender IDs across GP, Robi, Banglalink, and Teletalk—or instant Non-Masking routes—with lossless Bangla Unicode concatenation and automated DND/opt-out filtering." },
      { title: "Segmented Bulk SMS Campaign Studio", text: "Upload Excel/CSV audiences, personalize messages with dynamic merge tags, schedule festival or billing reminders, and track per-department credit usage and delivery ROI live." },
      { title: "Encrypted Browser-Based WebRTC Video Rooms", text: "Host 1080p HD virtual meetings, client demos, telehealth sessions, and webinars directly inside desktop and mobile browsers with zero third-party app installs or USD per-seat Zoom fees." },
      { title: "Private-Cloud SFU Architecture & Sovereign Privacy", text: "Deploy SFU media routing and local TURN/STUN relays inside your own private cloud or BDIX data center with waiting-room lobbies, host locks, HD screen sharing, chat, and local recordings." },
      { title: "SMS-Triggered Instant Meetings & ERP/CRM Embedding", text: "Automatically send branded SMS invites and reminders containing one-click WebRTC meeting links directly from Rupantar ERP, EzyComm Call Center, hospital portals, or custom applications." },
    ],
  },
  "transformer-monitoring": {
    lead: "Keep operational status visible, wherever your team is.",
    audience: ["Operations teams", "Maintenance teams", "Electrical infrastructure teams"],
    source: "https://www.suffixit.com/product/transformer-monitoring",
    modules: [
      { title: "Transformer status", text: "View the operational status of multiple transformers through a connected system." },
      { title: "Monitoring history", text: "Review historical information to better understand transformer activity over time." },
      { title: "Remote notifications", text: "Receive the remote alarms and notifications supported by the monitoring system." },
      { title: "Mobile & desktop access", text: "Access monitoring information from a mobile device or computer." },
    ],
  },
  "smart-pos": {
    lead: "High-speed offline barcode billing, NBR VAT receipts, MFS/card split payments, and real-time multi-branch inventory control.",
    audience: ["Supershops & departmental stores", "Fashion boutiques & footwear chains", "Pharmacies & multi-outlet retailers"],
    source: "https://www.suffixit.com/products/smart-pos",
    modules: [
      { title: "Sub-50ms Barcode, Touch & Weight-Scale Billing", text: "Process peak-hour checkout queues effortlessly with USB/Bluetooth barcode scanners, keyboard shortcuts, digital weight-scale barcode parsing, and instant Epson/Rongta/Zebra thermal receipts." },
      { title: "100% Offline-Resilient Counter Checkout", text: "Keep printing invoices during store internet drops or power switches using local terminal caching—automatically syncing every receipt number, VAT entry, and stock deduction when online." },
      { title: "NBR VAT (Mushak) & Split Payment Tender", text: "Print NBR-compliant VAT invoices and reconcile split tenders across Cash, Debit/Credit Cards, bKash, Nagad, and Rocket with zero end-of-day spreadsheet errors." },
      { title: "Fashion Matrix, Pharmacy Expiry & Multi-Outlet Stock", text: "Manage clothing size/color/style variants, pharmacy batch expiry & generic lookups, central warehouse transfers, and real-time stock sync across physical outlets and Suffix E-Commerce." },
      { title: "Promotions, Customer Loyalty & Receipt Exchanges", text: "Push branch-wide seasonal discounts, BOGO combos, member reward points, gift vouchers, and tamper-proof receipt-linked returns from head office in one click." },
      { title: "Blind Shift Closing, Anti-Fraud & ERP GL Sync", text: "Track every void, discount override, and cash-drawer trigger with blind Z-report cashier reconciliation and automatic daily sales/COGS posting into Rupantar ERP." },
    ],
  },
  "call-center-software": {
    lead: "Omnichannel contact center software built for inbound care and outbound campaigns.",
    audience: ["Customer support teams", "Sales & telemarketing", "Enterprise contact centers"],
    modules: [
      { title: "Smart ACD & Multi-Level IVR", text: "Skill-based call routing, custom IVR menus, and priority VIP queues." },
      { title: "WebRTC Browser Softphone", text: "Take and place HD calls directly in the browser with no desktop installation." },
      { title: "Outbound Dialer & Voice Blast", text: "Preview/auto-dialers and scheduled bulk voice campaigns with live tracking." },
      { title: "CRM Screen-Pop & Ticketing", text: "Instant caller history pop-ups, call dispositions, and integrated support tickets." },
      { title: "Call Recording & Live Wallboards", text: "Encrypted call archives, supervisor whisper/barge-in, and real-time SLA metrics." },
    ],
  },
  "odms": {
    lead: "Connect primary orders, distributor credit limits, and warehouse dispatch in real time.",
    audience: ["FMCG & manufacturing brands", "Regional distributors", "Supply chain teams"],
    modules: [
      { title: "Distributor Self-Service Portal", text: "Dealers place primary orders, check stock availability, and track shipments 24/7." },
      { title: "Trade Schemes & Bonus Slabs", text: "Automate quantity slabs, free goods, and seasonal trade discounts without manual billing errors." },
      { title: "Credit Limit & Aging Control", text: "Enforce dealer credit caps and overdue invoice holds automatically at order entry." },
      { title: "Dispatch, Challan & Transit Tracking", text: "Generate delivery challans, partial shipments, and proof-of-delivery confirmations." },
      { title: "Secondary Sales & Stock Visibility", text: "Track distributor-to-retailer sell-through alongside Field Force (FFMS) orders." },
    ],
  },
  "consumer-survey": {
    lead: "Capture structured customer feedback across SMS, voice, and field teams in real time.",
    audience: ["Brand & market research teams", "Customer experience leads", "Field survey operations"],
    modules: [
      { title: "Dynamic Multi-Logic Survey Builder", text: "Create branching questionnaires with ratings, photos, and geo-tagged responses." },
      { title: "Offline Mobile Field Capture", text: "Surveyors collect consumer responses in remote areas with automatic background sync." },
      { title: "Omnichannel SMS & Voice Outreach", text: "Trigger automated post-purchase SMS links or IVR feedback surveys." },
      { title: "NPS, CSAT & Sentiment Dashboards", text: "Track real-time satisfaction scores segmented by region, product, and campaign." },
      { title: "Clean CSV & Executive Reporting", text: "Export validated response datasets and visual campaign summaries in one click." },
    ],
  },
};
export function getProductContent(product: Product): ProductContent {
  return content[product.slug] ?? {
    lead: product.summary,
    audience: product.category === "ERP & people" ? ["HR teams", "Business administrators", "Operations teams"] : product.category === "Communication" ? ["Customer-facing teams", "Business administrators", "Distributed teams"] : ["Business owners", "Operations teams", "Retail teams"],
    modules: product.features.map(title => ({ title, text: "Explore how " + title.toLowerCase() + " fits your business requirements in a product walkthrough with our team." })),
  };
}
