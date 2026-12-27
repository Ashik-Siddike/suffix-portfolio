import { productDetails } from "./products";

export const productTabs = [
  { id: "enterprise", label: "Enterprise Software", icon: "layers" },
  { id: "telecom", label: "Telecom", icon: "radio-tower" },
  { id: "sales", label: "Sales & Distribution", icon: "store" },
  { id: "ai", label: "AI-Products", icon: "sparkles" },
  { id: "iot", label: "IoT Solution", icon: "cpu" },
  { id: "digital", label: "Customised Solution", icon: "globe" },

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
    "category": "digital",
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
    "title": "Inventory & Requisitions",
    "icon": "store",
    "description": "Connect multi-warehouse stock records, digital store requisitions, barcode-verified GRNs, and real-time FIFO valuation in one operational workflow.",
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
    "actionLabel": "Explore Solution",
    "actionHref": "/products/odms"
  },
  {
    "id": "call-center",
    "category": "telecom",
    "title": "EzyComm Call Center & Voice",
    "icon": "phone",
    "description": "Omnichannel contact center software unifying inbound ACD/IVR routing, outbound dialers, voice blast, and SMS campaigns.",
    "checklist": [
      "Smart ACD & IVR call routing",
      "Outbound dialer & voice blast",
      "Agent SLA & campaign reporting"
    ],
    "techTags": [
      "EzyComm",
      "Call Center",
      "Voice Blast"
    ],
    "actionLabel": "Explore Product",
    "actionHref": "/products/call-center-software"
  },
  {
    "id": "consumer-survey",
    "category": "sales",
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
    "actionLabel": "Explore Solution",
    "actionHref": "/products/consumer-survey"
  },
  {
    "id": "video-conferencing",
    "category": "telecom",
    "title": "Video Conferencing",
    "icon": "video",
    "description": "Connect teams and customers through online video meetings, room scheduling, and browser-based collaboration.",
    "checklist": [
      "Online video meeting rooms & scheduling",
      "Room availability & occupancy tracking",
      "Screen sharing & team communication"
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
    "description": "Track electricity, water, gas, air compressors, and boilers in real time with remote on/off control, threshold alerts, and automated utility billing.",
    "checklist": [
      "Electricity, water, compressor, boiler & BMS",
      "Remote on/off control & real-time alerts",
      "Carbon tracking & automated utility billing"
    ],
    "techTags": [
      "Multi-Utility",
      "EcoMetrix IEMS",
      "Carbon & Billing"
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
    "actionLabel": "Explore Solution",
    "actionHref": "/iot/vehicle-management"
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
    "id": "ai-chatbot",
    "category": "ai",
    "title": "AI Chatbot & Virtual Assistant",
    "icon": "message-square",
    "description": "24/7 multilingual customer and internal help-desk assistant connected directly to your orders, ERP records, and support team.",
    "checklist": [
      "Multilingual natural-language answers",
      "Live order, invoice & HR leave lookup",
      "Smooth handoff to human support agents"
    ],
    "techTags": ["AI Chatbot", "Virtual Assistant", "ERP Sync"],
    "actionLabel": "Explore Solution",
    "actionHref": "/ai/ai-chatbot"
  },
  {
    "id": "ai-bi",
    "category": "ai",
    "title": "AI Business Intelligence (AI BI)",
    "icon": "cpu",
    "description": "Ask plain-language questions across sales, inventory, and finance data to get instant forecasts and executive alerts.",
    "checklist": [
      "Plain-language queries over ERP data",
      "Demand forecasting & stock alerts",
      "Automated daily executive digests"
    ],
    "techTags": ["AI BI", "Forecasting", "Analytics"],
    "actionLabel": "Explore Solution",
    "actionHref": "/ai/ai-bi"
  },
  {
    "id": "ai-call-center",
    "category": "ai",
    "title": "AI Call Center Software",
    "icon": "phone",
    "description": "Smart voice routing, real-time agent guidance, and automated quality scoring for high-volume contact centers.",
    "checklist": [
      "Smart IVR & intent-based queue routing",
      "Real-time call transcription & sentiment",
      "Automated QA scoring across calls"
    ],
    "techTags": ["Voice AI", "Smart IVR", "QA Scoring"],
    "actionLabel": "Explore Solution",
    "actionHref": "/ai/ai-call-center"
  },
  {
    "id": "ai-agents",
    "category": "ai",
    "title": "AI Agent & Workflow Automation",
    "icon": "bot",
    "description": "Software agents that read incoming documents, check approval rules, and complete routine tasks across your ERP and CRM.",
    "checklist": [
      "Automated invoice OCR & PO matching",
      "Multi-step approvals with audit trails",
      "Direct ERP, email & REST API sync"
    ],
    "techTags": ["AI Agents", "Workflow AI", "Automation"],
    "actionLabel": "Explore Solution",
    "actionHref": "/ai/ai-agents"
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
          "Track field reps on a live GPS map, verify store visits, capture orders offline on mobile, and sync sales straight to your central office.",
        checklist: [
          "99.2% GPS geofencing & route adherence",
          "Full offline mode with local auto-sync",
          "Instant mobile order booking & receipt printing",
        ],
        techTags: ["Flutter Mobile", "Offline SQLite", "Geofencing", "Mobile Orders"],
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
          "Run multi-warehouse inventory, purchasing approvals, sales billing, and double-entry accounting from one connected platform across every branch.",
        checklist: [
          "Real-time central inventory across all branches",
          "Purchase orders with 3-way invoice matching",
          "Automated tax & statutory compliance invoicing",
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
          "Manage employee records, biometric attendance sync, shift rosters, tax deductions, and monthly salary payouts in one place.",
        checklist: [
          "Biometric attendance device sync (TCP/IP & API)",
          "Provident fund & income tax calculation",
          "Leave approvals & shift roster schedules",
        ],
        techTags: ["Biometric Sync", "Bank Advice", "Tax Slabs", "Employee Portal"],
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
          "Fast barcode checkout, thermal receipt printing, offline billing during internet drops, and clear end-of-shift cash drawer counts.",
        checklist: [
          "Keeps billing offline during internet drops",
          "Quick daily shift close & cash reconciliation",
          "Touch-screen & barcode scanner ready",
        ],
        techTags: ["Thermal Print", "Daily Ledger", "Touch POS", "Cash Drawer"],
        actionLabel: "View Product Details",
        actionHref: "/products/smart-pos",
      },

      // 5. Suffix E-commerce
      {
        id: "ecom",
        category: "digital",
        title: "Suffix E-commerce",
        icon: "shopping-cart",
        description:
          "Launch a fast online store with multi-currency checkout, online payment integration, live warehouse stock sync, and automated delivery dispatch.",
        checklist: [
          "High-speed Next.js storefront",
          "Real-time warehouse stock reservation",
          "Abandoned cart recovery & order alerts",
        ],
        techTags: ["Next.js Fast", "Courier API", "Multi-Currency", "Stock Sync"],
        actionLabel: "View Product Details",
        actionHref: "/products/ecommerce",
      },

      // 6. Provident Fund Management
      {
        id: "pf",
        category: "enterprise",
        title: "Provident Fund Management",
        icon: "landmark",
        description:
          "Manage employee provident fund accounts with member ledgers, monthly contribution matching, profit distribution, loan tracking, and audit reports.",
        checklist: [
          "Individual employee online ledger statements",
          "Configurable return rates & profit sharing",
          "PF loan applications & payroll deductions",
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
          "High-volume telecom billing software that processes millions of daily call records, applies multi-tier carrier rates, and automates partner settlements.",
        checklist: [
          "Multi-tier peak & off-peak tariff matrices",
          "Real-time anomalous traffic detection & alerts",
          "Automated carrier & regulatory reconciliation",
        ],
        techTags: ["High CDR", "Carrier Invoice", "Tariff Matrix", "Regulatory Audit"],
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
