export interface ProductMetric {
  value: string;
  label: string;
  sub: string;
}

export interface ProductPersona {
  role: string;
  badge: string;
  summary: string;
  points: string[];
}

export interface ProductMediaConfig {
  heroImage: string;
  architectureImage: string;
  version: string;
  releaseBadge: string;
  tagline: string;
  telemetry: ProductMetric[];
  personas: ProductPersona[];
  deploymentSpecs: {
    cloud: string[];
    onPremise: string[];
  };
  hardwareIntegrations: string[];
}

export const defaultProductMedia: ProductMediaConfig = {
  heroImage: "/assets/products/rupantar-erp/desktop-monitor-displaying-dashb-209cc0d4.jpg",
  architectureImage: "/assets/products/rupantar-erp/erp-devices-on-conference-table-33c31e0f.jpg",
  version: "v3.4 Enterprise Cloud",
  releaseBadge: "Production-Tested Architecture",
  tagline: "High-Performance Enterprise Software Built for Scalable Operations",
  telemetry: [
    { value: "< 50ms", label: "Query Execution", sub: "Hardware-accelerated processing" },
    { value: "99.99%", label: "Operational Reliability", sub: "Enterprise SLA guaranteed" },
    { value: "100%", label: "Audit Readiness", sub: "Immutable transaction logs" },
    { value: "Zero", label: "Data Discrepancy", sub: "Real-time automated reconciliation" },
  ],
  personas: [
    {
      role: "Operations & HR Leaders",
      badge: "Team Management",
      summary: "Streamline day-to-day employee lifecycle workflows, shift planning, and approvals without paperwork.",
      points: [
        "Automated biometric timeclock ingestion",
        "Configurable multi-tier approval chains",
        "Departmental shift scheduling & overtime limits",
      ],
    },
    {
      role: "Finance & Accounts Teams",
      badge: "Disbursement & General Ledger",
      summary: "Eliminate spreadsheet formula errors with instant salary disbursements and automated GL posting.",
      points: [
        "1-click BEFTN & electronic banking export",
        "Automated NBR tax slab deductions & allowances",
        "Direct journal auto-posting to Rupantar ERP",
      ],
    },
    {
      role: "Employees & Staff",
      badge: "Self-Service Portal",
      summary: "Empower staff with immediate transparency over their earnings, deductions, and tax withholdings.",
      points: [
        "Encrypted PDF payslip download via portal & email",
        "Live leave balance tracker & request submission",
        "Tax assessment certificates available on demand",
      ],
    },
  ],
  deploymentSpecs: {
    cloud: [
      "Fully managed high-availability cloud hosting",
      "Automatic hourly encrypted database backups",
      "Continuous rolling updates with zero downtime",
      "Multi-tenant data isolation & TLS 1.3 encryption",
    ],
    onPremise: [
      "Deploy directly on corporate bare-metal or private VM",
      "Air-gapped operation capability with offline SQLite sync",
      "Direct direct-access SQL queries & internal API hooks",
      "Complete in-house compliance with local data residency laws",
    ],
  },
  hardwareIntegrations: ["Biometric Attendance", "ESC/POS Thermal Printers", "Barcode Scanners", "BEFTN Bank Gateways"],
};

export const productMediaRegistry: Record<string, ProductMediaConfig> = {
  "payroll-system": {
    heroImage: "/assets/products/payroll-system/corporate-workstation-displaying-f3864e98.jpg",
    architectureImage: "/assets/products/payroll-system/corporate-accounting-suite-works-370a8333.jpg",
    version: "v3.4 Statutory Cloud",
    releaseBadge: "NBR Tax 2024-25 Slabs Compliant",
    tagline: "Automated Salary Engine, Biometric Synchronization & BEFTN Bank Disbursement",
    telemetry: [
      { value: "10,000+", label: "Concurrent Employees", sub: "Full payroll computed in < 3 seconds" },
      { value: "1-Click", label: "BEFTN Bank Advice", sub: "Compatible with all 60+ scheduled banks" },
      { value: "100%", label: "NBR Tax Compliance", sub: "Automated withholding, slabs & certificates" },
      { value: "99.99%", label: "Ledger Accuracy", sub: "Zero manual spreadsheet formulas" },
    ],
    personas: [
      {
        role: "HR & People Operations",
        badge: "Workforce Administration",
        summary: "Ditch manual attendance books and complex overtime spreadsheets with automated device synchronization.",
        points: [
          "Direct TCP/IP sync with biometric timeclocks across all branches",
          "Automated late-in, early-out penalty rules and weekend overtime multipliers",
          "Comprehensive employee lifecycle archive with salary revision history",
        ],
      },
      {
        role: "CFOs & Finance Controllers",
        badge: "Cash Flow & Audit Integrity",
        summary: "Disburse payroll in minutes while ensuring every single taka reconciles with your General Ledger.",
        points: [
          "Export bank advice files matching City Bank, EBL, BRAC, Dutch-Bangla formats",
          "Statutory tax calculation with female/male thresholds and investment tax credits",
          "Auto-create double-entry journal vouchers in Rupantar ERP or your accounting suite",
        ],
      },
      {
        role: "Employees & Field Staff",
        badge: "Self-Service Empowerment",
        summary: "Provide employees transparent access to digital payslips, tax deductions, and attendance records.",
        points: [
          "Secure digital payslips with QR verification delivered via SMS and email",
          "Transparent breakdown of basic pay, house rent, medical, and bonus components",
          "Employee tax deduction certificates generated instantly at fiscal year-end",
        ],
      },
      {
        role: "Internal & External Auditors",
        badge: "Governance & Compliance",
        summary: "Satisfy statutory labor regulations and external tax audits with immutable change ledgers.",
        points: [
          "Audit logs capturing user ID, timestamp, and previous vs updated salary values",
          "Provident Fund (PF) and Gratuity contribution schedules with interest calculation",
          "Ready-to-submit NBR withholding tax return summaries (Monthly & Annual)",
        ],
      },
    ],
    deploymentSpecs: {
      cloud: [
        "Secure cloud infrastructure on AWS / Suffix Cloud",
        "Automated hourly geo-replicated backups with disaster recovery",
        "Guaranteed 99.95% application uptime SLA",
        "Zero server maintenance: automatic statutory tax slab updates",
      ],
      onPremise: [
        "Deploy on your internal corporate servers or private data center",
        "Air-gapped operation support without continuous internet requirement",
        "Direct SQL access for custom Business Intelligence (PowerBI / Tableau)",
        "Permanent one-time perpetual license with dedicated local support",
      ],
    },
    hardwareIntegrations: [
      "Biometric Timeclocks",
      "Realtime & Virdi Fingerprint Devices",
      "BEFTN / NPSB Electronic Bank Systems",
      "Rupantar ERP Accounting Core",
    ],
  },
  "rupantar-hcm": {
    heroImage: "/assets/products/rupantar-hcm/rupantar-hcm-hero-enterprise.jpg",
    architectureImage: "/assets/products/rupantar-hcm/modern-corporate-lobby-and-works-65dd2514.jpg",
    version: "v4.1 Enterprise HCM",
    releaseBadge: "Full-Cycle HR & Talent Suite",
    tagline: "End-to-End Human Capital Management: Recruitment to Retirement",
    telemetry: [
      { value: "50,000+", label: "Active Profiles", sub: "High-density multi-branch workforce" },
      { value: "Realtime", label: "Biometric Ingestion", sub: "Live branch timeclock telemetry" },
      { value: "1-Click", label: "Multi-Entity Payroll", sub: "Unified payroll across group companies" },
      { value: "99.98%", label: "Attendance Accuracy", sub: "Geofenced mobile & biometric check-in" },
    ],
    personas: [
      {
        role: "Chief Human Resources Officer",
        badge: "Strategic HR",
        summary: "Align organizational talent with business goals through performance KPIs and retention tracking.",
        points: [
          "360-degree appraisal cycles and competency scorecards",
          "Organization hierarchy charts with real-time reporting trees",
          "Workforce turnover, attrition analytics and predictive hiring insights",
        ],
      },
      {
        role: "Payroll & Compensation Managers",
        badge: "Total Rewards",
        summary: "Execute complex salary structures with automated benefits, PF, gratuity and insurance administration.",
        points: [
          "Multi-branch compensation matrices with custom currency conversions",
          "Integrated Provident Fund trust accounting and loan advances",
          "Statutory tax withholding reports conforming to NBR directives",
        ],
      },
      {
        role: "Branch & Department Supervisors",
        badge: "Line Management",
        summary: "Manage roster shifts, approve overtime, and review leave requests with zero administrative friction.",
        points: [
          "Mobile-friendly leave and roster approval dashboard",
          "Real-time visibility into branch absenteeism and shift coverage",
          "Delegated approvals with automatic escalation triggers",
        ],
      },
    ],
    deploymentSpecs: {
      cloud: [
        "Dedicated isolated database instance on enterprise cloud",
        "Role-based SSO integration (Azure AD, Google Workspace)",
        "Continuous 24/7 telemetry monitoring & intrusion prevention",
        "Automated compliance patch releases",
      ],
      onPremise: [
        "Kubernetes containerized or bare-metal Linux installation",
        "Complete enterprise data sovereignty inside your own DMZ",
        "Active Directory & LDAP integration for internal corporate users",
        "Direct internal network bridge to biometric hardware controllers",
      ],
    },
    hardwareIntegrations: ["Biometric Attendance", "Facial Recognition Scanners", "RFID Proximity Cards", "Rupantar ERP Core"],
  },
  "rupantar-erp": {
    heroImage: "/assets/products/rupantar-erp/desktop-monitor-displaying-dashb-209cc0d4.jpg",
    architectureImage: "/assets/products/rupantar-erp/erp-devices-on-conference-table-33c31e0f.jpg",
    version: "v5.2 Unified Core",
    releaseBadge: "NBR-Compliant VAT & Supply Chain",
    tagline: "Unified Multi-Warehouse Inventory, Double-Entry General Ledger & NBR VAT",
    telemetry: [
      { value: "99.98%", label: "Inventory Accuracy", sub: "Real-time ledger & automated reorder" },
      { value: "3x", label: "Faster Reconciliation", sub: "Automated double-entry GL matching" },
      { value: "Unlimited", label: "Multi-Warehouse", sub: "Inter-branch stock transfer & routing" },
      { value: "100%", label: "NBR Mushak Compliant", sub: "Automated VAT 6.3, 6.7 & 9.1 generation" },
    ],
    personas: [
      {
        role: "Managing Directors & CEOs",
        badge: "Executive Control",
        summary: "Gain real-time visibility across all company branches, cash flow positions, and profit margins.",
        points: [
          "Consolidated multi-company balance sheets and profit & loss",
          "Automated executive dashboard on mobile with key business KPIs",
          "Granular role-based approval limits for purchases and disbursements",
        ],
      },
      {
        role: "Supply Chain & Warehouse Heads",
        badge: "Logistics Optimization",
        summary: "Eliminate stockouts, dead stock, and inventory loss across regional warehouses.",
        points: [
          "Real-time perpetual stock valuation (FIFO / Weighted Average)",
          "Barcode-driven goods receipt note (GRN) and dispatch verification",
          "Automated purchase order trigger on minimum threshold breach",
        ],
      },
    ],
    deploymentSpecs: {
      cloud: [
        "Tier-3 data center hosting with 99.98% uptime SLA",
        "Daily automated off-site encrypted backups",
        "Load-balanced application cluster with Redis caching",
        "Full web-browser access from anywhere with SSL encryption",
      ],
      onPremise: [
        "Host on your local server with direct Gigabit LAN connectivity",
        "Complete independence from external internet outages",
        "Direct connection to barcode printers, scales and POS terminals",
        "Full database access for internal IT and database administrators",
      ],
    },
    hardwareIntegrations: ["Barcode Scanners", "Zebra Thermal Label Printers", "Electronic Weighing Scales", "Touch POS Terminals"],
  },
  "provident-fund": {
    heroImage: "/assets/products/provident-fund/dual-screen-workstation-displayi-783b9f6c.jpg",
    architectureImage: "/assets/products/provident-fund/laptop-displaying-financial-dash-c08f97ad.jpg",
    version: "v2.8 Trust Ledger",
    releaseBadge: "Auditable Trust Accounting",
    tagline: "Automated Employee Contributions, PF Loans & Pro-Rata Profit Distribution",
    telemetry: [
      { value: "100%", label: "Ledger Accuracy", sub: "Separate trust chart of accounts" },
      { value: "1-Click", label: "Profit Split", sub: "Weighted annual yield distribution" },
      { value: "Auto", label: "Payroll Sync", sub: "Monthly deductions & loan recovery" },
      { value: "24/7", label: "Member Portal", sub: "Live balances & annual statements" },
    ],
    personas: [],
    deploymentSpecs: {
      cloud: ["Isolated Trust Database", "Encrypted Daily Backups", "Role-Based Trustee Access"],
      onPremise: ["Private Server Deployment", "Direct Payroll DB Link", "Immutable Audit Logs"],
    },
    hardwareIntegrations: ["Rupantar HCM & Payroll", "Rupantar ERP Ledger", "Commercial Bank Portals"],
  },
  "rupantor-inventory": {
    heroImage: "/assets/products/rupantor-inventory/monitor-displaying-inventory-das-5df48ae1.jpg",
    architectureImage: "/assets/products/rupantor-inventory/control-room-viewing-distributio-843fda8d.jpg",
    version: "v3.0 Realtime",
    releaseBadge: "Batch, Serial & Multi-Warehouse",
    tagline: "Live Stock Control, Digital Requisitions & Barcode-Verified Warehouse Transfers",
    telemetry: [
      { value: "99.8%", label: "Stock Accuracy", sub: "Barcode-verified cycle counts" },
      { value: "Multi-Site", label: "Warehouses", sub: "Inter-branch transfer tracking" },
      { value: "FIFO/FEFO", label: "Valuation", sub: "Batch & expiry traceability" },
      { value: "Auto", label: "Reorder Alerts", sub: "Zero production stockouts" },
    ],
    personas: [],
    deploymentSpecs: {
      cloud: ["Real-Time Cloud Inventory", "Mobile Scanner Sync", "Automated Daily Snapshots"],
      onPremise: ["LAN Warehouse Deployment", "Direct Barcode Printer Link", "ERP General Ledger Sync"],
    },
    hardwareIntegrations: ["Handheld Barcode Scanners", "Zebra Label Printers", "Rupantar ERP Core"],
  },
  "field-force": {
    heroImage: "/assets/products/field-force/modern-sales-war-room-display-37ac201a.jpg",
    architectureImage: "/assets/products/field-force/boardroom-displaying-gps-route-t-f519ee29.jpg",
    version: "v2.8 Enterprise",
    releaseBadge: "Offline-First GPS & Beat Automation",
    tagline: "Live GPS Route Telemetry, Geo-Fenced Check-Ins & Offline Order Booking",
    telemetry: [
      { value: "99.2%", label: "GPS Accuracy", sub: "Geo-fenced outlet verification" },
      { value: "100%", label: "Offline Sync", sub: "SQLite local order queuing" },
      { value: "+35%", label: "Beat Coverage", sub: "Optimized daily route plans" },
      { value: "Live", label: "ERP Dispatch", sub: "Instant field-to-warehouse sync" },
    ],
    personas: [],
    deploymentSpecs: {
      cloud: ["High-Frequency GPS Ingestion", "Auto-Scaling Mobile APIs", "Encrypted Telemetry Logs"],
      onPremise: ["Private Mobile Sync Gateway", "Direct ERP Order Bridge", "Corporate SSO Support"],
    },
    hardwareIntegrations: ["Android & iOS Smartphones", "Bluetooth Thermal Printers", "Rupantar ERP & ODMS"],
  },
  "smart-pos": {
    heroImage: "/assets/products/smart-pos/pos-terminal-and-display-checkout-04548a44.jpg",
    architectureImage: "/assets/products/smart-pos/pos-terminal-and-ultrabook-displ-895c64ac.jpg",
    version: "v3.5 Retail",
    releaseBadge: "Sub-Second Counter Billing",
    tagline: "Fast Barcode Checkout, Offline Resilience & Real-Time Multi-Outlet Stock Sync",
    telemetry: [
      { value: "0.4s", label: "Scan-to-Bill", sub: "Keyboard & touch checkout" },
      { value: "100%", label: "Offline Ready", sub: "Zero downtime during Wi-Fi drops" },
      { value: "Live", label: "Outlet Sync", sub: "Unified chain & online inventory" },
      { value: "Zero", label: "Cash Variance", sub: "Blind shift reconciliation" },
    ],
    personas: [],
    deploymentSpecs: {
      cloud: ["Multi-Branch Cloud Sync", "Centralized Promo Engine", "Automated Sales & Tax Reports"],
      onPremise: ["Local Store Counter Cache", "ESC/POS Hardware Drivers", "ERP Journal Auto-Posting"],
    },
    hardwareIntegrations: ["ESC/POS Thermal Printers", "USB/Bluetooth Scanners", "Cash Drawers", "Weighing Scales"],
  },
  "odms": {
    heroImage: "/assets/products/odms/desktop-monitor-displaying-order-86c256c9.jpg",
    architectureImage: "/assets/products/odms/logistics-control-office-oversee-dce50bc3.jpg",
    version: "v2.9 Distribution",
    releaseBadge: "Primary & Secondary Channel Sync",
    tagline: "Distributor Self-Service Ordering, Credit Guardrails & Live Depot Dispatch",
    telemetry: [
      { value: "3x", label: "Faster Dispatch", sub: "Zero manual order re-entry" },
      { value: "100%", label: "Credit Control", sub: "Automated dealer credit caps" },
      { value: "Auto", label: "Trade Schemes", sub: "Volume slabs & bonus goods" },
      { value: "Live", label: "Transit View", sub: "Challan & POD tracking" },
    ],
    personas: [],
    deploymentSpecs: {
      cloud: ["24/7 Dealer Web & Mobile Portal", "Regional Depot Routing", "Encrypted Financial Logs"],
      onPremise: ["Private ERP Order Gateway", "Direct Warehouse Challan Link", "Role-Based Channel Access"],
    },
    hardwareIntegrations: ["Field Force (FFMS)", "Rupantar ERP Core", "Warehouse Barcode Systems"],
  },
  "consumer-survey": {
    heroImage: "/assets/products/consumer-survey/modern-market-research-analytics-9f6b7679.jpg",
    architectureImage: "/assets/products/consumer-survey/market-research-analytics-displa-d6d5a846.jpg",
    version: "v2.1 Insights",
    releaseBadge: "Omnichannel Field Research",
    tagline: "Offline Mobile Surveys, SMS/Voice Outreach & Real-Time NPS/CSAT Dashboards",
    telemetry: [
      { value: "100%", label: "Offline Capture", sub: "Remote field data collection" },
      { value: "Geo-Tagged", label: "Verification", sub: "GPS & timestamp authenticity" },
      { value: "Live", label: "NPS & CSAT", sub: "Real-time regional charts" },
      { value: "1-Click", label: "Data Export", sub: "Clean CSV, Excel & API feeds" },
    ],
    personas: [],
    deploymentSpecs: {
      cloud: ["Scalable Survey Collector", "Automated SMS/Voice Triggers", "Real-Time Analytics Portal"],
      onPremise: ["Private Research Vault", "Encrypted Respondent Data", "Custom BI Warehouse Export"],
    },
    hardwareIntegrations: ["Android Field Tablets", "SMS & Voice Gateway", "EzyComm Contact Center"],
  },
  "ecommerce": {
    heroImage: "/assets/products/ecommerce/modern-digital-commerce-war-room-9ddd1c89.jpg",
    architectureImage: "/assets/products/ecommerce/storefront-warehouse-sync-equipment-c6c8e541.jpg",
    version: "v3.8 Headless",
    releaseBadge: "Next.js Storefront & Omnichannel",
    tagline: "Sub-Second Storefronts, 1-Page Checkout & Real-Time Warehouse Inventory Lock",
    telemetry: [
      { value: "< 0.8s", label: "Page Load", sub: "Edge-cached SSR storefront" },
      { value: "+38%", label: "Conversion", sub: "Frictionless mobile checkout" },
      { value: "Live", label: "Stock Lock", sub: "Synced with POS & ERP" },
      { value: "99.99%", label: "Campaign Uptime", sub: "Flash-sale auto-scaling" },
    ],
    personas: [],
    deploymentSpecs: {
      cloud: ["Global Edge CDN", "Auto-Scaling Checkout Queue", "PCI-DSS Ready Gateways"],
      onPremise: ["Private Storefront Cluster", "Direct ERP & POS Webhooks", "Custom Courier APIs"],
    },
    hardwareIntegrations: ["Payment Gateways", "Courier Dispatch APIs", "Smart POS & Rupantar ERP"],
  },
  "hotel-booking": {
    heroImage: "/assets/products/hotel-booking/hotel-reception-desk-monitor-dis-8111b787.jpg",
    architectureImage: "/assets/products/hotel-booking/sleek-monitor-displaying-hotel-c-c2559001.jpg",
    version: "v2.7 Hospitality",
    releaseBadge: "Direct Booking & Cloud PMS",
    tagline: "Commission-Free Room Reservations, Front-Desk Folios & Automated Night Audit",
    telemetry: [
      { value: "0%", label: "OTA Commission", sub: "Direct website bookings" },
      { value: "Live", label: "Room Calendar", sub: "Front desk & housekeeping sync" },
      { value: "+22%", label: "RevPAR Lift", sub: "Dynamic seasonal rate plans" },
      { value: "5 Min", label: "Night Audit", sub: "Automated daily closing" },
    ],
    personas: [],
    deploymentSpecs: {
      cloud: ["Multi-Property Cloud PMS", "Embedded Website Booking Widget", "Encrypted Guest Folios"],
      onPremise: ["Local Resort Server Option", "POS & Restaurant Folio Link", "Keycard & Gate Hooks"],
    },
    hardwareIntegrations: ["Payment Gateways", "Restaurant POS", "Keycard Encoders"],
  },
  "interconnect-billing": {
    heroImage: "/assets/products/interconnect-billing/monitors-displaying-network-traf-f6ac788e.jpg",
    architectureImage: "/assets/products/interconnect-billing/workstation-displaying-carrier-s-10650dbd.jpg",
    version: "v4.0 Carrier",
    releaseBadge: "High-Throughput CDR Mediation",
    tagline: "50M+ Daily CDR Mediation, Dynamic Prefix Rating & Automated Carrier Settlement",
    telemetry: [
      { value: "50M+", label: "Daily CDRs", sub: "Parallel switch mediation" },
      { value: "99.999%", label: "Rating Precision", sub: "Prefix-tree tariff engine" },
      { value: "Zero", label: "Revenue Leakage", sub: "Automated dispute matching" },
      { value: "99.99%", label: "Carrier SLA", sub: "Active-passive redundancy" },
    ],
    personas: [],
    deploymentSpecs: {
      cloud: ["High-Throughput Mediation Cluster", "Encrypted CDR Archive", "Multi-Currency Rate Decks"],
      onPremise: ["Carrier Data Center Core", "Direct Softswitch SFTP/Stream", "Regulatory Report Engine"],
    },
    hardwareIntegrations: ["Huawei & ZTE Switches", "Dialogic & SIP Gateways", "Enterprise Accounting"],
  },
  "bulk-sms-meeting": {
    heroImage: "/assets/products/bulk-sms-meeting/monitor-and-smartphone-on-desk-49e13206.jpg",
    architectureImage: "/assets/products/bulk-sms-meeting/hardware-software-composition-on-f8fcef18.jpg",
    version: "v2.4 Comms",
    releaseBadge: "SMPP OTP Gateway & WebRTC",
    tagline: "500k/min Transactional SMS Delivery Paired With Encrypted Browser Video Rooms",
    telemetry: [
      { value: "500k/min", label: "SMS Throughput", sub: "Priority OTP delivery" },
      { value: "< 1s", label: "OTP Latency", sub: "Live carrier DLR webhooks" },
      { value: "1080p", label: "WebRTC Video", sub: "Zero-download browser rooms" },
      { value: "E2E", label: "Encryption", sub: "Private meeting perimeter" },
    ],
    personas: [],
    deploymentSpecs: {
      cloud: ["Multi-Route SMPP Gateway", "Global WebRTC SFU Nodes", "REST API & Webhook Logs"],
      onPremise: ["Private WebRTC Meeting Server", "Direct Telco VPN Links", "On-Premise Recording Vault"],
    },
    hardwareIntegrations: ["Direct Telco SMPP", "REST APIs", "Desktop & Mobile Browsers"],
  },
  "call-center-software": {
    heroImage: "/assets/products/call-center-software/monitor-displaying-agent-workspace-16f81463.jpg",
    architectureImage: "/assets/products/call-center-software/modern-contact-center-floor-inte-60db9082.jpg",
    version: "v3.2 EzyComm",
    releaseBadge: "Omnichannel ACD, IVR & Voice Blast",
    tagline: "Smart Call Routing, WebRTC Browser Softphone & Automated Outbound Campaigns",
    telemetry: [
      { value: "< 2s", label: "ACD Routing", sub: "Skill & intent-based queues" },
      { value: "10k+/hr", label: "Voice Blast", sub: "Automated outbound campaigns" },
      { value: "100%", label: "Call Recorded", sub: "Encrypted searchable archives" },
      { value: "Live", label: "Wallboards", sub: "Whisper, barge & SLA alerts" },
    ],
    personas: [],
    deploymentSpecs: {
      cloud: ["Cloud SIP & WebRTC Core", "Auto-Scaling Dialer Workers", "CRM Screen-Pop Webhooks"],
      onPremise: ["Private Telephony Server", "Local Voice Recording Storage", "Direct E1/SIP Trunking"],
    },
    hardwareIntegrations: ["SIP Trunks & IP Phones", "WebRTC Headsets", "CRM & Rupantar ERP"],
  },
  "transformer-monitoring": {
    heroImage: "/assets/products/transformer-monitoring/workstation-monitor-displays-sca-a836f2f5.jpg",
    architectureImage: "/assets/products/transformer-monitoring/command-room-with-monitors-and-3ad346a3.jpg",
    version: "v2.2 Edge IoT",
    releaseBadge: "24/7 Substation & Thermal Telemetry",
    tagline: "Real-Time Oil Temperature, Load Balancing & Instant Fault Alerts Across Substations",
    telemetry: [
      { value: "24/7", label: "Live Telemetry", sub: "Continuous edge polling" },
      { value: "< 1s", label: "Fault Alerts", sub: "SMS, email & push alarms" },
      { value: "100%", label: "Offline Buffer", sub: "Edge store-and-forward" },
      { value: "SCADA", label: "Compatible", sub: "Modbus RTU, MQTT & OPC-UA" },
    ],
    personas: [],
    deploymentSpecs: {
      cloud: ["TLS-Encrypted MQTT Broker", "Time-Series Telemetry DB", "Multi-Site Substation Map"],
      onPremise: ["Local Plant SCADA Bridge", "Air-Gapped OT Network", "SMS Modem Alert Failover"],
    },
    hardwareIntegrations: ["Thermal & Oil Sensors", "Modbus RTU Gateways", "4G/NB-IoT Modems", "SCADA PLCs"],
  },
};

export function getProductMedia(slug: string): ProductMediaConfig {
  return productMediaRegistry[slug] || defaultProductMedia;
}
