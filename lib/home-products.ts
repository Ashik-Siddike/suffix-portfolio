import { productDetails } from "./products";

export const productTabs = [
  { id: "enterprise", label: "Enterprise Software", icon: "layers" },
  { id: "telecom", label: "Telecom", icon: "radio-tower" },
  { id: "sales", label: "Sales & Distribution", icon: "store" },
  { id: "ai", label: "AI-Products", icon: "sparkles" },
  { id: "iot", label: "IoT Operations", icon: "cpu" },
  { id: "digital", label: "Customer Solutions", icon: "globe" },

] as const;

export type FilterCategory = (typeof productTabs)[number]["id"];

export interface ProductItem {
  id: string;
  category: FilterCategory;
  title: string;
  icon: string;
  description: string;
  checklist: string[];
  techTags: string[];
  actionLabel: string;
  actionHref: string;
}

// Solution portfolio supplied by SuffixIT; links use existing solution pages.
const portfolioProducts: ProductItem[] = [
  {
    "id": "erp-consulting",
    "category": "enterprise",
    "title": "ERP Consulting",
    "icon": "target",
    "description": "Plan ERP selection, configuration and rollout around your business processes and reporting needs.",
    "checklist": [
      "ERP requirements & process review",
      "Configuration & rollout planning",
      "Training & implementation support"
    ],
    "techTags": [
      "ERP Planning",
      "Configuration",
      "Support"
    ],
    "actionLabel": "Explore Solution",
    "actionHref": "/services/erp-consulting"
  },
  {
    "id": "inventory",
    "category": "enterprise",
    "title": "Inventory & Requisition Management",
    "icon": "store",
    "description": "Connect stock records, internal requisitions and warehouse movements in one operational workflow.",
    "checklist": [
      "Stock visibility across warehouses",
      "Internal requisitions & approvals",
      "Reorder alerts & stock reporting"
    ],
    "techTags": [
      "Inventory",
      "Requisitions",
      "Warehouses"
    ],
    "actionLabel": "Explore Solution",
    "actionHref": "/products/rupantor-inventory"
  },
  {
    "id": "odms",
    "category": "sales",
    "title": "Order & Distributor Management",
    "icon": "shopping-bag",
    "description": "Coordinate distributor orders, fulfilment and sales visibility across your distribution network.",
    "checklist": [
      "Distributor order management",
      "Delivery & fulfilment tracking",
      "Sales & stock reporting"
    ],
    "techTags": [
      "ODMS",
      "Distributors",
      "Order Tracking"
    ],
    "actionLabel": "Discuss This Solution",
    "actionHref": "/contact"
  },
  {
    "id": "call-center",
    "category": "telecom",
    "title": "Call Center, Voice Blast & SMS",
    "icon": "phone",
    "description": "Bring customer calls, voice campaigns and business messaging into a coordinated communication workflow.",
    "checklist": [
      "Call center workflow management",
      "Voice & SMS campaign planning",
      "Agent activity & campaign reports"
    ],
    "techTags": [
      "Call Center",
      "Voice Blast",
      "SMS"
    ],
    "actionLabel": "Discuss This Solution",
    "actionHref": "/contact"
  },
  {
    "id": "consumer-survey",
    "category": "telecom",
    "title": "Consumer Contact & Survey",
    "icon": "users",
    "description": "Organise customer outreach, collect survey responses and turn feedback into useful reports.",
    "checklist": [
      "Customer contact management",
      "Survey forms & response capture",
      "Feedback analysis & reporting"
    ],
    "techTags": [
      "Customer Outreach",
      "Surveys",
      "Reports"
    ],
    "actionLabel": "Discuss This Solution",
    "actionHref": "/contact"
  },
  {
    "id": "video-conferencing",
    "category": "telecom",
    "title": "Video Conferencing",
    "icon": "video",
    "description": "Connect teams and customers through online meetings and browser-based collaboration.",
    "checklist": [
      "Online video meeting rooms",
      "Screen sharing & collaboration",
      "Team & customer communication"
    ],
    "techTags": [
      "Video Meetings",
      "Collaboration",
      "WebRTC"
    ],
    "actionLabel": "Explore Solution",
    "actionHref": "/services/video-conferencing"
  },
  {
    "id": "energy-monitoring",
    "category": "iot",
    "title": "Industrial Energy Monitoring",
    "icon": "cpu",
    "description": "Bring power quality, load telemetry and energy billing information into a connected monitoring view.",
    "checklist": [
      "Energy & load data collection",
      "Power quality monitoring",
      "Usage reports & billing insights"
    ],
    "techTags": [
      "Energy",
      "Load Telemetry",
      "Monitoring"
    ],
    "actionLabel": "Explore Solution",
    "actionHref": "/services/industrial-energy-monitoring"
  },
  {
    "id": "automation-iot",
    "category": "iot",
    "title": "Automation & IoT",
    "icon": "settings",
    "description": "Connect smart hardware, sensors and telematics with the systems used by your operations team.",
    "checklist": [
      "Smart sensor & hardware integration",
      "Operational data & monitoring",
      "Automation workflows & alerts"
    ],
    "techTags": [
      "Sensors",
      "Automation",
      "Telematics"
    ],
    "actionLabel": "Explore Solution",
    "actionHref": "/services/iot-solutions"
  },
  {
    "id": "vehicle-management",
    "category": "iot",
    "title": "Vehicle Management",
    "icon": "compass",
    "description": "Coordinate vehicle activity, fleet records and maintenance needs through connected operational tools.",
    "checklist": [
      "Vehicle location & activity tracking",
      "Fleet records & trip management",
      "Maintenance schedules & reporting"
    ],
    "techTags": [
      "Fleet Operations",
      "Telematics",
      "Maintenance"
    ],
    "actionLabel": "Discuss This Solution",
    "actionHref": "/contact"
  },
  {
    "id": "meeting-room",
    "category": "iot",
    "title": "Meeting Room Management",
    "icon": "monitor",
    "description": "Organise room availability, reservations and meeting schedules for shared office spaces.",
    "checklist": [
      "Room availability & booking",
      "Meeting schedule management",
      "Room usage & occupancy reporting"
    ],
    "techTags": [
      "Room Booking",
      "Scheduling",
      "Occupancy"
    ],
    "actionLabel": "Discuss This Solution",
    "actionHref": "/contact"
  },
  {
    "id": "custom-apps",
    "category": "digital",
    "title": "Custom Applications",
    "icon": "code",
    "description": "Build business applications around your workflows, users and existing systems.",
    "checklist": [
      "Workflow & requirements discovery",
      "Custom business applications",
      "Integration & ongoing support"
    ],
    "techTags": [
      "Custom Software",
      "Workflows",
      "Integration"
    ],
    "actionLabel": "Explore Solution",
    "actionHref": "/services/custom-software"
  },
  {
    "id": "android-ios",
    "category": "digital",
    "title": "Android & iOS Apps",
    "icon": "smartphone",
    "description": "Create mobile experiences for your customers and teams, connected to your business systems.",
    "checklist": [
      "Android & iOS application delivery",
      "Business system & API integration",
      "Mobile workflow & usability design"
    ],
    "techTags": [
      "Android",
      "iOS",
      "Mobile Apps"
    ],
    "actionLabel": "Explore Solution",
    "actionHref": "/services/mobile-apps"
  },
  {
    "id": "domain-hosting",
    "category": "digital",
    "title": "Domain & Hosting",
    "icon": "cloud",
    "description": "Support your online presence with domain services, hosting and infrastructure maintenance.",
    "checklist": [
      "Domain registration & management",
      "Managed application hosting",
      "Infrastructure monitoring & support"
    ],
    "techTags": [
      "Domains",
      "Hosting",
      "Infrastructure"
    ],
    "actionLabel": "Explore Solution",
    "actionHref": "/services/cloud-hosting"
  },
  {
    "id": "ai-chatbot",
    "category": "ai",
    "title": "AI Chatbot & Virtual Assistant",
    "icon": "message-square",
    "description": "24/7 Bangla and English conversational support connected directly to your ERP, orders, and support desk.",
    "checklist": [
      "Bangla & English natural language support",
      "Live order, invoice & HR leave lookup",
      "Smooth handoff to human support agents"
    ],
    "techTags": ["AI Chatbot", "Virtual Assistant", "ERP Sync"],
    "actionLabel": "Explore Solution",
    "actionHref": "/contact-sales?solution=ai-chatbot"
  },
  {
    "id": "ai-bi",
    "category": "ai",
    "title": "AI Business Intelligence (AI BI)",
    "icon": "cpu",
    "description": "Turn multi-branch sales, inventory, and financial ledgers into plain-language forecasts and executive alerts.",
    "checklist": [
      "Natural-language queries over ERP data",
      "Demand forecasting & stock alerts",
      "Automated daily executive digests"
    ],
    "techTags": ["AI BI", "Forecasting", "Analytics"],
    "actionLabel": "Explore Solution",
    "actionHref": "/contact-sales?solution=ai-bi"
  },
  {
    "id": "ai-call-center",
    "category": "ai",
    "title": "AI Call Center Software",
    "icon": "phone",
    "description": "Intelligent call routing, live agent assist, and automated quality scoring for customer operations.",
    "checklist": [
      "Smart IVR & intent-based queue routing",
      "Real-time call transcription & sentiment",
      "Automated QA scoring across calls"
    ],
    "techTags": ["Voice AI", "Smart IVR", "QA Scoring"],
    "actionLabel": "Explore Solution",
    "actionHref": "/contact-sales?solution=ai-call-center"
  },
  {
    "id": "ai-predictive",
    "category": "ai",
    "title": "AI Predictive Maintenance",
    "icon": "bolt",
    "description": "Detect transformer, generator, and industrial equipment anomalies before costly downtime occurs.",
    "checklist": [
      "Telemetry analysis from MQTT & Modbus",
      "Early alerts on thermal drift & load spikes",
      "Automated maintenance ticket scheduling"
    ],
    "techTags": ["Predictive AI", "Telemetry", "IoT"],
    "actionLabel": "Explore Solution",
    "actionHref": "/contact-sales?solution=ai-predictive"
  },
  {
    "id": "ai-agents",
    "category": "ai",
    "title": "AI Agent & Workflow Automation",
    "icon": "bot",
    "description": "Autonomous agents that read documents, validate approvals, and execute tasks across your ERP and CRM.",
    "checklist": [
      "Automated invoice OCR & PO matching",
      "Multi-step approvals with audit trails",
      "Direct ERP, Email & REST API sync"
    ],
    "techTags": ["AI Agents", "Workflow AI", "Automation"],
    "actionLabel": "Explore Solution",
    "actionHref": "/contact-sales?solution=ai-agents"
  }
];

export const homeProducts: ProductItem[] = [
      // 1. FFMS
      {
        id: "ffms",
        category: "sales",
        title: "Field Force Management (FFMS)",
        icon: "map-pin",
        description:
          "Complete field operations suite: real-time GPS tracking across all 64 districts, offline-first mobile order booking, beat plan adherence, and distributor stock sync.",
        checklist: [
          "99.2% GPS geofencing & beat adherence",
          "Full offline mode with SQLite local auto-sync",
          "Instant DSR order booking & receipt printing",
        ],
        techTags: ["Flutter Mobile", "Offline SQLite", "Geofencing", "DSR Booking"],
        actionLabel: "View Product Details",
        actionHref: "/products/field-force",
      },

      // 2. Rupantar ERP Suite
      {
        id: "erp",
        category: "enterprise",
        title: "Rupantar ERP Suite",
        icon: "layers",
        description:
          "Unified enterprise resource planning: multi-warehouse inventory stock tracking, purchase procurement approvals, automated sales invoicing, and compliant double-entry general ledger.",
        checklist: [
          "Real-time central inventory across all branches",
          "Procurement PO creation & 3-way matching",
          "Automated NBR compliant VAT & Tax invoicing",
        ],
        techTags: ["Multi-Warehouse", "Sales & Billing", "Procurement PO", "General Ledger"],
        actionLabel: "View Product Details",
        actionHref: "/products/rupantar-erp",
      },

      // 3. Rupantar HCM & Payroll
      {
        id: "hcm",
        category: "enterprise",
        title: "Rupantar HCM & Payroll",
        icon: "users",
        description:
          "End-to-end employee lifecycle, biometric attendance machines integration, automated statutory payroll, and employee self-service mobile app.",
        checklist: [
          "Biometric device sync (ZKTeco/Hikvision)",
          "Provident fund & tax slab calculation",
          "Leave approval & shift roaster workflows",
        ],
        techTags: ["Biometric Sync", "BEFTN Bank", "Tax Slabs", "Employee Portal"],
        actionLabel: "View Product Details",
        actionHref: "/products/rupantar-hcm",
      },

      // 4. Smart POS & Billing
      {
        id: "pos",
        category: "sales",
        title: "Smart POS & Billing",
        icon: "receipt",
        description:
          "Rapid barcode checkout, thermal receipt printing, offline sale preservation, and multi-counter cash drawer reconciliation.",
        checklist: [
          "Works offline during internet cuts",
          "Instant daily shift end & cash auditing",
          "Touch-screen & barcode terminal ready",
        ],
        techTags: ["Thermal Print", "Daily Ledger", "Touch POS", "Cash Drawer"],
        actionLabel: "View Product Details",
        actionHref: "/products/smart-pos",
      },

      // 5. Suffix E-commerce
      {
        id: "ecom",
        category: "sales",
        title: "Suffix E-commerce",
        icon: "shopping-cart",
        description:
          "High-converting digital storefront, multi-currency cart, payment gateways integration, and automated courier API dispatch.",
        checklist: [
          "Headless high-speed Next.js storefront",
          "Real-time warehouse stock reservation",
          "Abandoned cart recovery & automated SMS",
        ],
        techTags: ["Next.js Fast", "Courier API", "Multi-Currency", "Stock Sync"],
        actionLabel: "View Product Details",
        actionHref: "/products/ecommerce",
      },

      // 6. Suffix Provident Fund
      {
        id: "pf",
        category: "enterprise",
        title: "Suffix Provident Fund",
        icon: "landmark",
        description:
          "Statutory provident fund accounting: member ledgers, automated monthly interest accrual, loan against PF, and annual audit reports.",
        checklist: [
          "Individual employee online ledger statements",
          "Configurable interest rates & profit sharing",
          "Loan application & installment deduction",
        ],
        techTags: ["Member Portal", "Loan Engine", "Statutory Audit", "Profit Sharing"],
        actionLabel: "View Product Details",
        actionHref: "/products/provident-fund",
      },

      // 7. Interconnect Billing (ICX)
      {
        id: "icx",
        category: "telecom",
        title: "Interconnect Billing (ICX)",
        icon: "radio-tower",
        description:
          "Carrier-grade CDR rating engine handling millions of concurrent calls, SMS settlements, interconnect tariffs, and regulatory invoices.",
        checklist: [
          "Multi-tier peak/off-peak tariff matrices",
          "Real-time fraud traffic detection & alert",
          "BTRC & ANS/ICX automated reconciliation",
        ],
        techTags: ["High CDR", "Carrier Invoice", "Tariff Matrix", "BTRC Audit"],
        actionLabel: "View Product Details",
        actionHref: "/products/interconnect-billing",
      },

      // 8. Hotel & Resort Booking Suite
      {
        id: "hotel",
        category: "digital",
        title: "Hotel & Resort Booking Suite",
        icon: "hotel",
        description:
          "End-to-end hotel operations: interactive room booking calendar, guest front-desk check-in, housekeeping status, restaurant POS, and online booking engine.",
        checklist: [
          "Interactive drag-and-drop room reservation grid",
          "Guest identity card scan & folio management",
          "Restaurant & banquet bill sync to room folio",
        ],
        techTags: ["Room Calendar", "Front Desk Check-in", "Housekeeping", "Restaurant POS"],
        actionLabel: "View Product Details",
        actionHref: "/products/hotel-booking",
      },

      // 9. Bulk SMS & WebRTC Meeting
      {
        id: "sms",
        category: "telecom",
        title: "Bulk SMS & WebRTC Meeting",
        icon: "message-square",
        description:
          "Telecom-grade transactional SMS gateway API with 99.99% OTP delivery rates, combined with encrypted WebRTC video conference rooms for remote teams.",
        checklist: [
          "Sub-second OTP delivery with direct operator SMPP",
          "Masking & non-masking campaign dashboard",
          "Zero-install HD browser video rooms & screen share",
        ],
        techTags: ["Direct SMPP", "OTP Instant", "WebRTC Video", "End-to-End Encrypted"],
        actionLabel: "View Product Details",
        actionHref: "/products/bulk-sms-meeting",
      },
      ...productDetails.filter((product) => product.kind === "iot").map((product): ProductItem => ({
        id: product.slug,
        category: "iot",
        title: product.name,
        icon: "cpu",
        description: product.summary,
        checklist: product.features.slice(0, 3),
        techTags: ["Industrial IoT", "Monitoring", "Alerts"],
        actionLabel: "View Product Details",
        actionHref: `/products/${product.slug}`,
      })),
      ...portfolioProducts,
    ];
