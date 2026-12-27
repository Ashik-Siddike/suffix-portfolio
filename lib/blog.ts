export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  excerpt: string;
  image: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "industrial-energy-and-multi-utility-monitoring-with-ecometrix",
    title: "Real-Time Industrial Energy & Multi-Utility Monitoring: Unifying Electricity, Water, Boilers & Climate",
    category: "Industrial IoT",
    date: "",
    readTime: "",
    author: "Suffix IT IoT & Automation Lab",
    authorRole: "Industrial Telemetry Engineering",
    excerpt:
      "How manufacturing plants and economic zones use EcoMetrix IoT Gateways to monitor MDB power, water flow, air compressors, boilers, and room climate with remote On/Off control and instant alerts.",
    image: "/assets/services/industrial-energy-monitoring/ecometrix-mdb-panel-gateway.jpg",
    sections: [
      {
        heading: "Why Factories Lose Visibility Across Utilities",
        body: "Most industrial facilities track electricity, water flow, diesel generators, boilers, and air compressors through manual logbooks checked once per shift. By the time an abnormal power factor drop, compressed air leak, or boiler steam loss is noticed on a monthly utility bill, significant energy and production budget has already been wasted.",
      },
      {
        heading: "RS-485 Modbus Telemetry & Remote On/Off Control",
        body: "By mounting industrial EcoMetrix IoT Gateway Devices inside Main Distribution Boards (MDBs) and utility rooms, plant engineers collect live telemetry every second over RS-485 Modbus and 4–20 mA sensor loops. Operators gain real-time dashboards for grid, solar, and generator load alongside remote On/Off switching and instant threshold alarms.",
      },
      {
        heading: "Automated Carbon Footprint & Utility Billing",
        body: "Beyond live monitoring, unified interval logs automatically calculate daily plant carbon footprint (t-CO2eq) and generate meter-accurate utility bills—helping economic zones and multi-unit factories cut peak demand penalties and stay audit-ready.",
      },
    ],
  },
  {
    slug: "automating-gate-security-with-ai-anpr-vehicle-management",
    title: "Automating Industrial & Commercial Gate Security with AI-Powered ANPR Vehicle Management",
    category: "Smart Security & AI",
    date: "",
    readTime: "",
    author: "Suffix IT AI & Vision Team",
    authorRole: "Computer Vision & Gate Systems",
    excerpt:
      "Replacing slow manual vehicle registers with high-accuracy AI license plate recognition, automated boom barriers, digital gate passes, and real-time unauthorized vehicle alerts.",
    image: "/assets/products/vehicle-management/anpr-gate-barrier-integration.jpg",
    sections: [
      {
        heading: "Eliminating Gate Bottlenecks & Manual Registers",
        body: "High-traffic industrial zones, export processing zones, and commercial campuses handle thousands of daily vehicle movements. Manual paper registers slow down entry lanes, introduce human transcription errors, and leave security teams without searchable photographic proof.",
      },
      {
        heading: "High-Accuracy OCR in Challenging Conditions",
        body: "Suffix IT's Automatic Number Plate Recognition (ANPR) & Vehicle Management System uses AI-powered OCR engineered to capture license plates accurately even in low light, glare, motion blur, or heavy rain—automatically matching plates against authorized and stickered vehicle lists.",
      },
      {
        heading: "Real-Time Alerts, Digital Gate Passes & Multi-Zone Control",
        body: "Every entry and exit is logged with timestamped vehicle photos and cropped plate images. Unauthorized or blacklisted vehicles trigger instant control-room notifications, while management can export XLS/PDF movement and gate pass reports across multiple zones from one portal.",
      },
    ],
  },
  {
    slug: "high-throughput-interconnect-billing-icx-cdr-mediation",
    title: "High-Throughput Interconnect Billing (ICX): Automating CDR Mediation, Rating & Settlements",
    category: "Telecom Engineering",
    date: "",
    readTime: "",
    author: "Suffix IT Telecom Engineering",
    authorRole: "Carrier Billing & Mediation Team",
    excerpt:
      "How carrier and interconnect operators process millions of switch CDRs accurately with automated rate decks, bilateral netting, dispute reconciliation, and regulatory reporting.",
    image: "/assets/core product/icx-01-mediation.jpg",
    sections: [
      {
        heading: "The Challenge of High-Volume Switch Mediation",
        body: "Telecom interconnect operators ingest millions of Call Detail Records (CDRs) daily across heterogeneous switches. Any delay or parsing error in CDR mediation directly translates into revenue leakage, delayed partner invoices, and billing disputes.",
      },
      {
        heading: "Automated Rating, Bilateral Netting & Dispute Resolution",
        body: "Suffix IT's Interconnect Billing platform automates switch CDR collection, normalization, multi-currency carrier rate decks, and bilateral settlement netting. Built-in reconciliation tools compare partner CDRs side by side to isolate rate variances before invoices are finalized.",
      },
      {
        heading: "Continuous Database Alerts & Regulatory Compliance",
        body: "With automated daily and monthly regulatory reports, real-time trunk QoS (ASR/ACD) monitoring, and proactive database health alerts, carrier finance and NOC teams maintain uninterrupted billing accuracy.",
      },
    ],
  },
  {
    slug: "multi-branch-erp-general-ledger-and-inventory-sync",
    title: "Eliminating Month-End Bottlenecks with Multi-Branch ERP General Ledger & Inventory Sync",
    category: "Enterprise ERP",
    date: "",
    readTime: "",
    author: "Suffix IT Enterprise Architecture",
    authorRole: "ERP & Core Systems Team",
    excerpt:
      "How unified General Ledger accounting, multi-warehouse inventory control, and integrated HR & payroll eliminate spreadsheet reconciliation across growing organizations.",
    image: "/assets/core product/erp-01-finance.jpg",
    sections: [
      {
        heading: "Why Disconnected Spreadsheets Break at Scale",
        body: "When an organization expands across multiple branches, factories, or warehouses, disconnected accounting and stock spreadsheets create silent inventory drift and weeks-long month-end closing delays.",
      },
      {
        heading: "Real-Time General Ledger & Multi-Company Control",
        body: "Rupantor ERP connects procurement, sales orders, inventory valuation, asset management, and HR & payroll directly to a multi-company, multi-currency General Ledger—so every approved transaction updates financial statements in real time.",
      },
      {
        heading: "Audit-Ready Executive Reporting",
        body: "Finance leaders can drill down into division-level P&L, cash flow, and stock aging instantly or export structured Excel and PDF reports without manual data stitching.",
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
