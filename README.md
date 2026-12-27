# Suffix IT Limited — Corporate Website & Portfolio

Modern enterprise website for **Suffix IT Limited**, built with **Next.js 16 (App Router, Turbopack)**, **React 19**, **TypeScript 5**, and **Tailwind CSS 3**.

It showcases **15 enterprise software products**, **19 IT & engineering services**, **5 AI solutions**, **Industrial IoT systems**, **engineering blog posts**, and integrated **direct SMTP contact & demo request workflows**.

---

## Features

- **71 Statically Prerendered Routes (SSG):** Fast initial loads across Home, About, Career, Products, Services, AI, IoT, Blog, Contact, and Contact Sales pages.
- **Enterprise Motion & Interactivity:** Smooth scrolling (`lenis`), scroll-triggered animations (`framer-motion`, `gsap`), interactive physics pill fields (`matter-js`), 3D scenes (`@splinetool/react-spline`), and drag/swipe testimonial carousels.
- **Direct SMTP Contact & Inquiry API (`/api/contact`):**
  - Sends form submissions directly through your company mail server via **Nodemailer** (no third-party email API required).
  - Includes **Google reCAPTCHA v2** verification, hidden honeypot spam trap, and per-IP rate limiting (5 requests / 10 minutes).
  - Formats incoming leads in order: **Name → Organization → Phone → Email → Solution → Details**.
- **SEO & Generative Engine Optimization (GEO):**
  - Dynamic `sitemap.xml` and AI-crawler-friendly `robots.txt`.
  - Official `public/llms.txt` index for AI search engines (ChatGPT, Perplexity, Gemini, Claude).
  - Schema.org JSON-LD structured data (`Organization`, `WebSite`, `CollectionPage`, `ItemList`, `Product`, `Service`, `FAQPage`, `BlogPosting`, `BreadcrumbList`).
  - Complete OpenGraph, Twitter Card, and canonical metadata.
- **Dynamic Contact QR Codes:** Auto-generated vCard QR codes for direct sales and technical leadership contacts via `qrcode`.
- **Inspect Guard Toggle:** Optional DevTools protection controlled by a single flag (`BLOCK_INSPECT`) inside `components/common/DevToolsGuard.tsx`.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Framework** | Next.js `16.4.6` (App Router, Turbopack) |
| **UI Library** | React `19.3.1`, TypeScript `5.9.3` |
| **Styling** | Tailwind CSS `3.4.19`, `clsx`, `tailwind-merge`, Radix UI (`accordion`, `avatar`), Lucide Icons |
| **Animation & 3D** | Framer Motion `14`, GSAP `3.15`, Lenis `1.3`, Matter.js `0.20`, Spline `4.2` |
| **Backend & Security** | Next.js Route Handler, Nodemailer `11`, Google reCAPTCHA v2 |
| **Utilities** | QRCode `1.5` |
| **Runtime & Hosting** | Node.js, PM2 (`next start -p 3001`) |

---

## Routes Overview

- `/` — Homepage (Hero, Core Products, Services, Engagement Models, Clients, Testimonials)
- `/about` — Company story, vision, mission, values, certifications, careers teaser
- `/career` — Open positions & hiring process
- `/products` & `/products/[slug]` — 15 Enterprise Software Products (ERP, HCM, Payroll, PF, Inventory, FFMS, Smart POS, E-Commerce, Hotel PMS, ICX Billing, Bulk SMS & WebRTC, EzyComm, ODMS, Consumer Survey, Transformer Monitoring)
- `/services` & `/services/[slug]` — 19 IT & Engineering Services (Custom Software, Web & E-Commerce, Mobile Apps, ERP Consulting, Technical SEO & GEO, System Integration, Dedicated Teams, Cloud & Hosting, Storage & Backup, IT Infrastructure, IT & OT Security, Power & Cooling, IoT, Energy Monitoring, Call Center, Bulk SMS, Video Conferencing, LMS, HMS)
- `/ai` & `/ai/[slug]` — 5 AI Solutions (AI Chatbot, AI BI, AI Call Center, AI Agents, AI & IoT Consultancy)
- `/iot` & `/iot/[slug]` — IoT Hub & ANPR Vehicle Management System
- `/blog` & `/blog/[slug]` — Engineering Insights & 4 Technical Articles
- `/contact` & `/contact-sales` — Book a Demo & Project Inquiry forms with leadership contact cards
- `/api/contact` — `POST` endpoint for inquiry submission
- `/robots.txt`, `/sitemap.xml`, `/llms.txt` — Search & AI crawler discovery files

---

## Getting Started

### Prerequisites

- **Node.js** 20+ (recommended)
- **npm** 10+

### Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Copy environment template
cp .env.example .env.local

# 3. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the local development server (`http://localhost:3000`) |
| `npm run build` | Builds the optimized production bundle into `.next/` |
| `npm start` | Runs the production server on port `3001` (`next start -p 3001`) |
| `npm run typecheck` | Runs strict TypeScript checks (`tsc --noEmit`) |
| `npm run lint` | Runs ESLint across the repository |

---

## Environment Variables

Copy `.env.example` to `.env.local` (never commit real passwords or secret keys):

```env
# Site URL (used for canonical URLs, OpenGraph, sitemap.xml, robots.txt & JSON-LD)
NEXT_PUBLIC_SITE_URL=https://suffixit.com

# Direct Company SMTP Email Configuration (Zero Third-Party)
SMTP_HOST=mail.suffixit.com
SMTP_PORT=465
SMTP_USER=noreply@suffixit.com
SMTP_PASS=your-email-password
CONTACT_TO_EMAIL=info@suffixit.com

# Google reCAPTCHA v2 ("I'm not a robot" Checkbox)
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your-recaptcha-site-key
RECAPTCHA_SECRET_KEY=your-recaptcha-secret-key
```

> **Note:** Use port `465` for SSL (`secure: true`) or `587` for STARTTLS. If a password contains `#`, `$`, or spaces, wrap the value in single quotes (`'...'`).

---

## Project Structure

```text
suffixit-portfolio/
├── app/                      # Next.js App Router pages, layouts, API, SEO files
│   ├── api/contact/          # Direct SMTP & reCAPTCHA contact endpoint
│   ├── about/ career/        # Company & hiring pages
│   ├── ai/ iot/              # AI & IoT hubs and dynamic [slug] routes
│   ├── blog/                 # Blog listing & article [slug] pages
│   ├── contact/              # Book a Demo page
│   ├── contact-sales/        # Project Inquiry page
│   ├── products/             # Products hub & 15 [slug] detail pages
│   ├── services/             # Services hub & 19 [slug] detail pages
│   ├── globals.css           # Global styles & design tokens
│   ├── layout.tsx            # Root layout, fonts, icons & base metadata
│   ├── robots.ts             # robots.txt generator (includes AI crawlers)
│   └── sitemap.ts            # sitemap.xml generator
├── components/               # Modular React components
│   ├── ai/ iot/              # AI & IoT feature explorers and heroes
│   ├── common/               # Shared utilities (e.g., DevToolsGuard)
│   ├── forms/                # Unified inquiry & reCAPTCHA forms
│   ├── layout/               # Header, Footer, JsonLd schema
│   ├── products/             # Product cards & detail sections
│   ├── sections/             # Homepage & shared landing sections
│   ├── services/             # Service showcases, data maps & detail views
│   └── ui/                   # Reusable interactive & animated primitives
├── lib/                      # Typed data catalogs & site configuration
│   ├── content/              # Product, Service, AI & IoT profiles
│   ├── about.ts              # About page content
│   ├── blog.ts               # Blog articles
│   ├── content.ts            # Homepage content & FAQs
│   ├── products.ts           # Product catalog definitions
│   ├── services.ts           # Service catalog definitions
│   └── site.ts               # Core site constants
├── public/                   # Static assets, icons & llms.txt
│   ├── assets/               # Optimized images & media
│   └── llms.txt              # Official AI discovery index
├── .env.example              # Environment variable template
├── next.config.ts            # Next.js configuration
├── package.json              # Scripts & dependencies
└── tsconfig.json             # TypeScript configuration
```

---

## Production Deployment (PM2)

### 1. Build Locally (or on CI)

```bash
npm run build
```

Upload the updated `.next/`, `public/` (or changed asset folders such as `public/assets/audit-fixes/` and `public/llms.txt`), `package.json`, `package-lock.json`, and `.env` / `.env.local` to the server.

### 2. Start or Restart with PM2

```bash
# First-time start
pm2 start node_modules/next/dist/bin/next --name suffixit -- start -p 3001
pm2 save

# Subsequent deployments (after uploading a fresh .next build)
pm2 restart suffixit

# If .env values were updated
pm2 restart suffixit --update-env

# Check health & logs
pm2 status
pm2 logs suffixit --lines 30
```

---

## Maintenance Notes

- **Security:** Keep `.env.local` out of Git and rotate any SMTP passwords or reCAPTCHA keys that were previously used for testing.
- **reCAPTCHA Domains:** Ensure the production domain (and any staging/test IP) is registered in the Google reCAPTCHA Admin Console for the active Site Key.
- **Updating `llms.txt`:** Whenever new products, services, or blog articles are added, update `public/llms.txt` alongside `app/sitemap.ts`.
