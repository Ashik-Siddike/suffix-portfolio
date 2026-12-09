export interface ServiceMetric {
  value: string;
  label: string;
  sublabel: string;
}

export interface ServiceMediaConfig {
  heroImage: string;
  spotlightImage: string;
  capabilityImages: string[];
  metrics: ServiceMetric[];
  techStack: string[];
  heroBadges: { icon: string; text: string }[];
  categoryTag: string;
}

export const defaultServiceMedia: ServiceMediaConfig = {
  heroImage: "/assets/services/services-hero-cinematic.jpg",
  spotlightImage: "/assets/services/custom-software.jpg",
  capabilityImages: [
    "/assets/services/delivery-phase-1.jpg",
    "/assets/services/delivery-phase-2.jpg",
    "/assets/services/delivery-phase-3.jpg",
    "/assets/services/delivery-phase-4.jpg",
  ],
  metrics: [
    { value: "50+", label: "Enterprise Projects", sublabel: "Built & deployed since 2017" },
    { value: "99.98%", label: "Operational Reliability", sublabel: "High-availability architecture" },
    { value: "3.4x", label: "Process Acceleration", sublabel: "Eliminates manual workflows" },
    { value: "100%", label: "Codebase Ownership", sublabel: "Zero vendor lock-in" },
  ],
  techStack: ["TypeScript", "Next.js", "Node.js / NestJS", "PostgreSQL", "Docker", "AWS / Cloud"],
  heroBadges: [
    { icon: "shield", text: "Enterprise Architecture" },
    { icon: "zap", text: "High Availability SLA" },
    { icon: "check", text: "Production Ready" },
  ],
  categoryTag: "Enterprise Solutions",
};

export const serviceMediaRegistry: Record<string, ServiceMediaConfig> = {
  "dedicated-teams": {
    heroImage: "/assets/product-service/bpo-staffing.jpeg",
    spotlightImage: "/assets/services/v2/developer-workstation-on-slate-desk-95df207c.jpg",
    capabilityImages: [
      "/assets/services/service-dedicated-teams-hero-3d.jpg",
      "/assets/services/v2/software-engineering-studio-desk-77b403b8.jpg",
      "/assets/services/dedicated-team-collaboration.webp",
      "/assets/about/workspace-placeholder.jpg",
    ],
    metrics: [
      { value: "Top 1%", label: "Vetted Senior Engineers", sublabel: "Architectural & production battle-tested" },
      { value: "48h", label: "Rapid Squad Deployment", sublabel: "Zero ramp-up delay to Day-1 commit" },
      { value: "100%", label: "Direct Git & Slack Sync", sublabel: "Embedded inside your daily standups" },
      { value: "0%", label: "Vendor Overhead & Lock-in", sublabel: "Transparent hourly & monthly sprints" },
    ],
    techStack: ["React / Next.js", "Node.js / Go / Python", "Flutter & Mobile", "AWS / Docker / K8s", "PostgreSQL / Redis", "CI/CD & QA Automation"],
    heroBadges: [
      { icon: "users", text: "Top 1% Senior Engineers" },
      { icon: "zap", text: "48-Hour Squad Match" },
      { icon: "shield", text: "100% Code IP Ownership" },
    ],
    categoryTag: "Staff Augmentation & Dedicated Squads",
  },
  "web-ecommerce": {
    heroImage: "/assets/services/v2/digital-commerce-desk-with-devices-7e7c9420.jpg",
    spotlightImage: "/assets/services/v2/digital-commerce-desk-performanc-15be819f.jpg",
    capabilityImages: [
      "/assets/services/service-ecommerce-hero-3d.jpg",
      "/assets/services/service-ecommerce-conversion-architecture.jpg",
      "/assets/services/service-ecommerce-integration-ecosystem.jpg",
      "/assets/services/web-ecommerce.jpg",
    ],
    metrics: [
      { value: "24+", label: "Commerce Deployments", sublabel: "B2B & D2C online storefronts" },
      { value: "+32%", label: "Average Conversion Lift", sublabel: "Streamlined checkout journeys" },
      { value: "< 0.8s", label: "Core Web Vitals Index", sublabel: "Sub-second product page load" },
      { value: "10+", label: "Payment & ERP Connectors", sublabel: "bKash, Nagad, Visa & ERP sync" },
    ],
    techStack: ["Next.js 15", "Tailwind CSS", "bKash & Nagad APIs", "PostgreSQL", "Redis Cache", "Docker"],
    heroBadges: [
      { icon: "zap", text: "< 0.8s Speed Index" },
      { icon: "credit-card", text: "bKash, Nagad & Cards" },
      { icon: "box", text: "Multi-Warehouse Stock Sync" },
    ],
    categoryTag: "Omnichannel Web & Commerce",
  },
  "custom-software": {
    heroImage: "/assets/services/v2/software-engineering-studio-desk-77b403b8.jpg",
    spotlightImage: "/assets/services/v2/developer-workstation-on-slate-desk-95df207c.jpg",
    capabilityImages: [
      "/assets/product-service/custom-software.jpeg",
      "/assets/product-service/custom-software.jpeg",
      "/assets/services/delivery-phase-2.jpg",
      "/assets/services/delivery-phase-3.jpg",
    ],
    metrics: [
      { value: "50+", label: "Bespoke Enterprise Systems", sublabel: "Built around precise business workflows" },
      { value: "99.98%", label: "System Availability SLA", sublabel: "Fault-tolerant microservice core" },
      { value: "3.4x", label: "Operational Speed", sublabel: "Eliminates spreadsheets & handoffs" },
      { value: "100%", label: "IP & Codebase Ownership", sublabel: "Full source code handover" },
    ],
    techStack: ["TypeScript", "NestJS", "React / Next.js", "PostgreSQL", "RabbitMQ", "Kubernetes"],
    heroBadges: [
      { icon: "shield", text: "Role-Based Audit Trail" },
      { icon: "zap", text: "3.4x Faster Operations" },
      { icon: "layers", text: "Multi-System API Sync" },
    ],
    categoryTag: "Core Enterprise Backbone",
  },
  "mobile-apps": {
    heroImage: "/assets/services/v2/smartphones-and-laptop-on-desk-fe249343.jpg",
    spotlightImage: "/assets/services/v2/ruggedized-tablet-and-smartphone-e5816694.jpg",
    capabilityImages: [
      "/assets/product-service/android-ios-apps.jpeg",
      "/assets/product-service/android-ios-apps.jpeg",
      "/assets/services/delivery-phase-2.jpg",
      "/assets/services/delivery-phase-4.jpg",
    ],
    metrics: [
      { value: "40+", label: "Production Mobile Apps", sublabel: "Native iOS & Android apps deployed" },
      { value: "99.2%", label: "GPS Telemetry Accuracy", sublabel: "Geofenced tracking across 64 districts" },
      { value: "100%", label: "Offline-First Reliability", sublabel: "Local SQLite caching & auto-sync" },
      { value: "< 16ms", label: "60 FPS Render Speed", sublabel: "Hardware-accelerated native Flutter" },
    ],
    techStack: ["Flutter 3", "Dart", "Native Swift / Kotlin", "SQLite", "Firebase FCM", "GraphQL / REST"],
    heroBadges: [
      { icon: "map-pin", text: "99.2% GPS Geofencing" },
      { icon: "database", text: "Full Offline SQLite Sync" },
      { icon: "smartphone", text: "60 FPS Native Performance" },
    ],
    categoryTag: "Field & Consumer Mobility",
  },
  "cloud-hosting": {
    heroImage: "/assets/services/v2/enterprise-data-center-corridor-8363c25d.jpg",
    spotlightImage: "/assets/services/v2/devops-workstation-displaying-cl-fe743572.jpg",
    capabilityImages: [
      "/assets/product-service/cloud-hosting.jpeg",
      "/assets/services/services-hero-cinematic.jpg",
      "/assets/services/delivery-phase-1.jpg",
      "/assets/services/delivery-phase-4.jpg",
    ],
    metrics: [
      { value: "99.99%", label: "Guaranteed Infrastructure SLA", sublabel: "Tier-3 certified data centers" },
      { value: "15 Min", label: "RTO Recovery Objective", sublabel: "Geo-replicated automatic snapshots" },
      { value: "256-bit", label: "Bank-Grade Encryption", sublabel: "PCI-DSS & ISO 27001 compliant" },
      { value: "24/7/365", label: "Dedicated NOC Center", sublabel: "Instant detection & auto failover" },
    ],
    techStack: ["AWS / GCP / Bare Metal", "Docker & Kubernetes", "Terraform", "Cloudflare Enterprise", "Prometheus & Grafana"],
    heroBadges: [
      { icon: "cloud", text: "Tier-3 Enterprise SLA" },
      { icon: "shield", text: "Automated Geo-Snapshots" },
      { icon: "zap", text: "24/7 Dedicated NOC Support" },
    ],
    categoryTag: "Cloud Architecture & Hosting",
  },
  "storage-backup": {
    heroImage: "/assets/services/v2/server-storage-arrays-in-room-644699d0.jpg",
    spotlightImage: "/assets/services/v2/it-governance-desk-with-monitors-60e1dc9c.jpg",
    capabilityImages: [
      "/assets/product-service/storage-backup.jpeg",
      "/assets/product-service/storage-backup.jpeg",
      "/assets/services/delivery-phase-2.jpg",
      "/assets/services/delivery-phase-4.jpg",
    ],
    metrics: [
      { value: "100%", label: "Data Restoration Audit", sublabel: "Immutable WORM backup retention" },
      { value: "15 Min", label: "Point-in-Time Restore", sublabel: "Zero operational downtime" },
      { value: "3-2-1", label: "Gold Standard Strategy", sublabel: "3 copies, 2 media, 1 offsite vault" },
      { value: "Zero", label: "Ransomware Vulnerability", sublabel: "Cryptographically air-gapped" },
    ],
    techStack: ["Veeam Enterprise", "TrueNAS ZFS", "AWS S3 Glacier", "Automated Hash Validation", "Encrypted Tunnel"],
    heroBadges: [
      { icon: "database", text: "Immutable 3-2-1 Vault" },
      { icon: "clock", text: "15-Min Point-in-Time Restore" },
      { icon: "shield", text: "Air-Gapped Disaster Vault" },
    ],
    categoryTag: "Enterprise Data Protection",
  },
  "erp-consulting": {
    heroImage: "/assets/services/v2/boardroom-prepared-for-architect-2ac83e36.jpg",
    spotlightImage: "/assets/services/v2/workspace-with-laptop-and-tablet-8175464d.jpg",
    capabilityImages: [
      "/assets/services/core-erp-consulting.jpg",
      "/assets/services/erp-consulting.jpg",
      "/assets/services/delivery-phase-1.jpg",
      "/assets/services/delivery-phase-3.jpg",
    ],
    metrics: [
      { value: "100%", label: "NBR VAT 9.1 Compliant", sublabel: "Automated auditable tax engine" },
      { value: "99.98%", label: "Inventory Stock Accuracy", sublabel: "Multi-warehouse real-time sync" },
      { value: "3x", label: "Faster Financial Closing", sublabel: "Unified double-entry general ledger" },
      { value: "15+", label: "Connected Core Modules", sublabel: "Procurement, HR, POS & Billing" },
    ],
    techStack: ["Rupantar ERP Core", "PostgreSQL", "NBR Mushak API", "Redis Queue", "Power BI / Tableau"],
    heroBadges: [
      { icon: "file-text", text: "NBR VAT 9.1 Compliant" },
      { icon: "box", text: "Multi-Warehouse Stock Sync" },
      { icon: "layers", text: "Automated Double-Entry GL" },
    ],
    categoryTag: "Enterprise ERP & Operations",
  },
  "it-ot-security": {
    heroImage: "/assets/product-service/it-ot-security.jpeg",
    spotlightImage: "/assets/services/services-hero-cinematic.jpg",
    capabilityImages: [
      "/assets/product-service/it-ot-security.jpeg",
      "/assets/services/services-hero-cinematic.jpg",
      "/assets/services/delivery-phase-2.jpg",
      "/assets/services/delivery-phase-4.jpg",
    ],
    metrics: [
      { value: "Zero-Trust", label: "Micro-Segmentation", sublabel: "Perimeter defense for SCADA & IT" },
      { value: "< 15 Sec", label: "Threat Detection MTTR", sublabel: "Real-time SIEM/SOC anomaly mitigation" },
      { value: "100%", label: "VAPT Audit Pass Rate", sublabel: "Penetration testing & system hardening" },
      { value: "ISO 27001", label: "Framework Compliance", sublabel: "Enterprise risk & governance" },
    ],
    techStack: ["Fortinet / Cisco", "Wazuh SIEM", "WireGuard / IPsec", "Snort IDS/IPS", "EDR Agents"],
    heroBadges: [
      { icon: "shield", text: "Zero-Trust Architecture" },
      { icon: "zap", text: "Real-time Threat Mitigation" },
      { icon: "lock", text: "SCADA & OT Isolation" },
    ],
    categoryTag: "Cybersecurity & Infrastructure",
  },
  "iot-solutions": {
    heroImage: "/assets/services/v2/factory-automation-control-room-df27e54d.jpg",
    spotlightImage: "/assets/services/v2/iot-gateway-enclosure-and-laptop-cdc32120.jpg",
    capabilityImages: [
      "/assets/product-service/ai-iot-consulting.jpeg",
      "/assets/product-service/industrial-energy-monitoring.jpeg",
      "/assets/services/delivery-phase-1.jpg",
      "/assets/services/delivery-phase-3.jpg",
    ],
    metrics: [
      { value: "50,000+", label: "Connected Sensor Nodes", sublabel: "Transformers, gensets & meters" },
      { value: "Sub-Second", label: "Telemetry Processing", sublabel: "MQTT over TLS edge broker" },
      { value: "99.9%", label: "Industrial Site Uptime", sublabel: "Cellular 4G/NB-IoT & RS485 Modbus" },
      { value: "-18%", label: "Energy Waste Reduction", sublabel: "Automated power factor alerts" },
    ],
    techStack: ["MQTT / Modbus RTU", "TimescaleDB", "Node.js Microservices", "Next.js Dashboard", "Grafana"],
    heroBadges: [
      { icon: "cpu", text: "Sub-Second Telemetry" },
      { icon: "wifi", text: "4G / NB-IoT / Modbus RS485" },
      { icon: "zap", text: "-18% Energy Waste Reduction" },
    ],
    categoryTag: "Smart Industrial Telemetry",
  },
  "seo": {
    heroImage: "/assets/services/v2/desk-with-monitor-displaying-met-dd221273.jpg",
    spotlightImage: "/assets/services/v2/digital-commerce-desk-with-devices-cf78d1fa.jpg",
    capabilityImages: [
      "/assets/product-service/seo-growth.jpeg",
      "/assets/services/seo.jpg",
      "/assets/services/delivery-phase-1.jpg",
      "/assets/services/delivery-phase-4.jpg",
    ],
    metrics: [
      { value: "95+", label: "Core Web Vitals", sublabel: "Technical speed & crawl health" },
      { value: "3x", label: "Organic Visibility", sublabel: "Structured schema & intent SEO" },
      { value: "100%", label: "Clean Indexing", sublabel: "Sitemaps, canonicals & metadata" },
      { value: "Live", label: "Conversion Funnel", sublabel: "Search-to-lead attribution" },
    ],
    techStack: ["Next.js Metadata & Schema", "Google Search Console", "GA4 Attribution", "Core Web Vitals", "Technical Audits"],
    heroBadges: [
      { icon: "zap", text: "95+ Core Web Vitals" },
      { icon: "check", text: "Structured Schema Markup" },
      { icon: "shield", text: "White-Hat Growth SEO" },
    ],
    categoryTag: "Search Visibility & Growth",
  },
  "system-integration": {
    heroImage: "/assets/product-service/system-integration.jpeg",
    spotlightImage: "/assets/services/bento-architect-access.jpg",
    capabilityImages: [
      "/assets/product-service/system-integration.jpeg",
      "/assets/services/bento-architect-access.jpg",
      "/assets/services/delivery-phase-2.jpg",
      "/assets/services/delivery-phase-3.jpg",
    ],
    metrics: [
      { value: "Zero", label: "Data Silos", sublabel: "Unified ERP, CRM & device sync" },
      { value: "< 100ms", label: "API Bridging", sublabel: "REST, GraphQL & event queues" },
      { value: "100%", label: "Data Integrity", sublabel: "Transactional retry & audit logs" },
      { value: "24/7", label: "Webhook Health", sublabel: "Automated failure alerting" },
    ],
    techStack: ["REST & GraphQL", "RabbitMQ / Kafka", "PostgreSQL", "Webhook Gateways", "OAuth 2.0 / JWT", "Docker"],
    heroBadges: [
      { icon: "layers", text: "Unified Data Bus" },
      { icon: "zap", text: "Real-Time Webhooks" },
      { icon: "shield", text: "Transactional Integrity" },
    ],
    categoryTag: "Enterprise System Integration",
  },
  "it-infrastructure": {
    heroImage: "/assets/product-service/it-infrastructure.jpeg",
    spotlightImage: "/assets/services/bento-code-review-qa.jpg",
    capabilityImages: [
      "/assets/product-service/it-infrastructure.jpeg",
      "/assets/services/bento-code-review-qa.jpg",
      "/assets/services/delivery-phase-1.jpg",
      "/assets/services/delivery-phase-4.jpg",
    ],
    metrics: [
      { value: "10 Gbps", label: "Fiber Backbone", sublabel: "Redundant core switching" },
      { value: "99.98%", label: "Network Uptime", sublabel: "Failover WAN & routing" },
      { value: "Wi-Fi 6", label: "Campus Coverage", sublabel: "High-density enterprise wireless" },
      { value: "24/7", label: "Proactive Care", sublabel: "Rack, UPS & firewall health" },
    ],
    techStack: ["Cisco / Mikrotik", "Fortinet Firewalls", "Optical Fiber", "Enterprise Wi-Fi 6", "VLAN Segmentation"],
    heroBadges: [
      { icon: "shield", text: "10 Gbps Fiber Core" },
      { icon: "zap", text: "Enterprise Wi-Fi 6" },
      { icon: "check", text: "Structured Rack Design" },
    ],
    categoryTag: "Corporate Networks & Servers",
  },
  "call-center-services": {
    heroImage: "/assets/core product/Modern EzyComm Agent Dashboard.png",
    spotlightImage: "/assets/services/v2/ip-phone-and-headset-on-bfe6090d.jpg",
    capabilityImages: [
      "/assets/core product/Modern EzyComm Agent Dashboard.png",
      "/assets/core product/Ezycomm Agent Profile Dashboard.png",
      "/assets/core product/EzyComm Contact Center Dashboard (1).png",
      "/assets/services/bpo-staffing.jpg",
    ],
    metrics: [
      { value: "24/7", label: "Omnichannel Desk", sublabel: "Inbound, outbound & live chat" },
      { value: "< 15s", label: "Average Pickup", sublabel: "Trained multi-lingual agents" },
      { value: "100%", label: "QA Monitored", sublabel: "Recorded & audited calls" },
      { value: "Live", label: "SLA Reporting", sublabel: "Transparent CSAT & FCR KPIs" },
    ],
    techStack: ["EzyComm Contact Center", "Voice Blast Campaigns", "Live Chat Support", "CRM Ticketing", "SLA Dashboards"],
    heroBadges: [
      { icon: "users", text: "Trained Support Agents" },
      { icon: "zap", text: "Inbound & Outbound Ops" },
      { icon: "shield", text: "100% QA & SLA Tracked" },
    ],
    categoryTag: "Managed Call Center & Voice Services",
  },
  "industrial-energy-monitoring": {
    heroImage: "/assets/services/v2/energy-meters-mounted-in-panel-6d17b105.jpg",
    spotlightImage: "/assets/core product/Suffix-IT-Plant-Dashboard.jpg.jpeg",
    capabilityImages: [
      "/assets/product-service/industrial-energy-monitoring.jpeg",
      "/assets/core product/Suffix-IT-Plant-Dashboard.jpg.jpeg",
      "/assets/product-service/transformer-monitoring-system.jpeg",
      "/assets/services/iot-solutions.jpg",
    ],
    metrics: [
      { value: "Sub-Second", label: "Load Telemetry", sublabel: "3-phase kW, kVA & PF tracking" },
      { value: "-18%", label: "Energy Waste", sublabel: "Peak demand & PF optimization" },
      { value: "24/7", label: "Plant Alerts", sublabel: "Instant voltage & overload alarms" },
      { value: "Auto", label: "Utility Billing", sublabel: "Feeder & tenant sub-metering" },
    ],
    techStack: ["Modbus RTU/TCP", "MQTT Edge Gateways", "TimescaleDB", "Smart Energy Meters", "Grafana"],
    heroBadges: [
      { icon: "zap", text: "3-Phase Power Quality" },
      { icon: "cpu", text: "Sub-Metering & Billing" },
      { icon: "shield", text: "Overload Fault Alerts" },
    ],
    categoryTag: "Industrial Energy Telemetry",
  },
  "video-conferencing": {
    heroImage: "/assets/services/v2/executive-boardroom-with-video-c-36504cc9.jpg",
    spotlightImage: "/assets/services/v2/glass-huddle-pod-displaying-screen-33368d73.jpg",
    capabilityImages: [
      "/assets/product-service/video-conferencing.jpeg",
      "/assets/products/video-conferencing-new.jpg",
      "/assets/products/bulk-sms-meeting-new.jpg",
      "/assets/services/delivery-phase-2.jpg",
    ],
    metrics: [
      { value: "1080p60", label: "HD Video Rooms", sublabel: "Low-latency WebRTC streams" },
      { value: "Zero", label: "App Installs", sublabel: "Runs directly in web browsers" },
      { value: "E2E", label: "Encrypted Rooms", sublabel: "Private cloud or on-premise" },
      { value: "Full", label: "Collaboration", sublabel: "Screen share, chat & recordings" },
    ],
    techStack: ["WebRTC SFU", "TLS / DTLS-SRTP", "SIP Interop", "Private Cloud", "Browser Media APIs"],
    heroBadges: [
      { icon: "zap", text: "Zero-Download Browser UI" },
      { icon: "shield", text: "End-to-End Encrypted" },
      { icon: "users", text: "On-Premise or Cloud" },
    ],
    categoryTag: "Enterprise Video Collaboration",
  },
  "bulk-sms": {
    heroImage: "/assets/services/v2/monitor-and-smartphone-on-desk-d1110407.jpg",
    spotlightImage: "/assets/products/bulk-sms-meeting/smartphone-displaying-banking-ot-eec21509.jpg",
    capabilityImages: [
      "/assets/product-service/bulk-sms-web-meeting.jpeg",
      "/assets/products/bulk-sms-meeting-new.jpg",
      "/assets/services/delivery-phase-1.jpg",
      "/assets/services/delivery-phase-4.jpg",
    ],
    metrics: [
      { value: "< 2s", label: "OTP Dispatch", sublabel: "Priority transactional SMPP routes" },
      { value: "500k/min", label: "Campaign Scale", sublabel: "Managed masking & non-masking ops" },
      { value: "1080p", label: "WebRTC Rooms", sublabel: "Managed browser video collaboration" },
      { value: "Live", label: "DLR & SLA Logs", sublabel: "Carrier receipts & uptime monitoring" },
    ],
    techStack: ["Direct SMPP v3.4", "REST JSON API", "WebRTC SFU Rooms", "Masking Compliance", "Webhook DLR Analytics"],
    heroBadges: [
      { icon: "zap", text: "Sub-2s Managed OTP" },
      { icon: "check", text: "Branded Sender Masking" },
      { icon: "shield", text: "Encrypted WebRTC Rooms" },
    ],
    categoryTag: "Managed Messaging & WebRTC Services",
  },
  "hospital-management": {
    heroImage: "/assets/services/v2/hospital-reception-desk-with-mon-241fcaf7.jpg",
    spotlightImage: "/assets/services/v2/tablet-displaying-medical-record-a8442d3b.jpg",
    capabilityImages: [
      "/assets/colapsing-card/Hospital_workstation_displaying__20261027094755.jpg",
      "/assets/services/bento-ip-ownership.jpg",
      "/assets/services/delivery-phase-2.jpg",
      "/assets/services/delivery-phase-3.jpg",
    ],
    metrics: [
      { value: "100%", label: "Patient Traceability", sublabel: "OPD, IPD & EMR records" },
      { value: "Live", label: "Pharmacy & Lab", sublabel: "Automated diagnostics & billing" },
      { value: "Zero", label: "Billing Leakage", sublabel: "Bed, procedure & insurance sync" },
      { value: "24/7", label: "Clinical Uptime", sublabel: "On-premise or cloud deployment" },
    ],
    techStack: ["OPD/IPD Core", "EMR Records", "Lab & LIS Sync", "Pharmacy Inventory", "HL7 / REST APIs"],
    heroBadges: [
      { icon: "shield", text: "Unified Patient EMR" },
      { icon: "check", text: "OPD, IPD & Lab Billing" },
      { icon: "database", text: "Pharmacy Stock Sync" },
    ],
    categoryTag: "Healthcare & Hospital Systems",
  },
  "learning-management": {
    heroImage: "/assets/services/v2/corporate-training-studio-desk-m-193a40ad.jpg",
    spotlightImage: "/assets/services/v2/laptop-showing-video-lesson-modules-edd13c2b.jpg",
    capabilityImages: [
      "/assets/services/custom-software.jpg",
      "/assets/services/bento-agile-sprints.jpg",
      "/assets/services/delivery-phase-1.jpg",
      "/assets/services/delivery-phase-4.jpg",
    ],
    metrics: [
      { value: "50k+", label: "Concurrent Learners", sublabel: "Scalable course delivery" },
      { value: "SCORM", label: "Standards Ready", sublabel: "Quizzes, modules & certificates" },
      { value: "Live", label: "Virtual Classes", sublabel: "WebRTC classroom integration" },
      { value: "Auto", label: "Progress Reports", sublabel: "Cohort & completion analytics" },
    ],
    techStack: ["Next.js Portal", "WebRTC Classrooms", "SCORM / xAPI", "Automated Grading", "PDF Certificates"],
    heroBadges: [
      { icon: "users", text: "Cohort & Course Portals" },
      { icon: "check", text: "Automated Assessments" },
      { icon: "zap", text: "Verified Certificates" },
    ],
    categoryTag: "Digital Learning & Training",
  },
  "power-cooling": {
    heroImage: "/assets/services/v2/monitor-displaying-data-center-m-3830ea66.jpg",
    spotlightImage: "/assets/services/v2/enterprise-data-center-corridor-8363c25d.jpg",
    capabilityImages: [
      "/assets/services/storage-backup.jpg",
      "/assets/services/core-storage-backup.jpg",
      "/assets/product-service/it-infrastructure.jpeg",
      "/assets/services/delivery-phase-4.jpg",
    ],
    metrics: [
      { value: "N+1", label: "Power Redundancy", sublabel: "Online modular UPS & ATS" },
      { value: "PAC", label: "Precision Cooling", sublabel: "Hot/cold aisle thermal control" },
      { value: "24/7", label: "Env Telemetry", sublabel: "Humidity & heat threshold alarms" },
      { value: "99.99%", label: "Facility Uptime", sublabel: "Zero thermal shutdowns" },
    ],
    techStack: ["Online Modular UPS", "Precision Air Conditioning", "ATS Panels", "Environmental Sensors"],
    heroBadges: [
      { icon: "zap", text: "N+1 Power Redundancy" },
      { icon: "shield", text: "Precision Cooling (PAC)" },
      { icon: "cpu", text: "24/7 Thermal Telemetry" },
    ],
    categoryTag: "Data Center Power & Cooling",
  },
};

export function getServiceMedia(slug: string): ServiceMediaConfig {
  return serviceMediaRegistry[slug] || defaultServiceMedia;
}
