---
name: enterprise-seo-geo-audit
description: >-
  Business-consultant-grade editorial copy audit, Technical SEO, and Generative Engine Optimization (GEO)
  workflow for B2B Enterprise SaaS & IT websites. Use whenever auditing, rewriting, or optimizing page copy,
  subtitles, paragraphs, FAQs, metadata, JSON-LD schema, robots.txt, sitemap.ts, or llms.txt for production readiness,
  human readability, Google E-E-A-T ranking, and AI search citations (ChatGPT, Gemini, Perplexity, Google AI Overviews).
---

# Enterprise Content, SEO & GEO Audit Playbook (Suffix IT Production Standard)

Act as a senior B2B technology business consultant, plain-English enterprise editor, and Technical SEO/GEO architect. Never batch-rewrite dozens of pages blindly; audit and refine **one page, product, or service batch at a time** against every rule below.

---

## 1. Non-Negotiable Editorial & Brand Guardrails

1. **Preserve Existing Titles:**
   - Keep existing page titles, product names, service names, and section titles intact unless fixing an obvious typo or explicitly asked by the user.
   - Focus improvements on **subtitles, summary paragraphs, body paragraphs, feature descriptions, FAQs, meta tags, and schema**.

2. **Global Market Positioning (Zero Local Location Leaks in Copy):**
   - Never include `Bangladesh`, `Bangladeshi`, `Dhaka`, `Gazipur`, `Badda`, `Cox's Bazar`, `Sylhet`, `Bangla`, `Banglish`, `BDT`, `Taka`, `NBR`, `VAT Mushak`, `BTRC`, `BRTA`, `DIFE`, `BDIX`, `BEPZA`, `BSEZ`, `Eid`, or `Pohela Boishakh` inside marketing paragraphs, product/service descriptions, FAQs, or SEO metadata.
   - Frame capabilities globally: e.g., *"multi-currency tax and statutory compliance"*, *"multilingual conversational AI"*, *"low-latency private cloud"*, *"regional and international payment gateways"*.

3. **Zero Third-Party Company or Competitor Promotion in Paragraphs:**
   - Dedicated **Technology Partnerships**, **Client Logos**, **Certifications / Memberships**, and **Tech Stack Badges** MUST keep real partner/client/certification/technology names.
   - However, **inside paragraphs and body sentences** (`summary`, `description`, `introduction`, `text`, FAQ answers, blog paragraphs, `llms.txt` paragraphs), **never mention or promote other companies or brands** (no `AWS`, `Azure`, `Google Cloud`, `SAP`, `Oracle`, `Odoo`, `Tally`, `Salesforce`, `Zoho`, `Shopify`, `WooCommerce`, `Magento`, `bKash`, `Nagad`, `Rocket`, `SSLCommerz`, `Stripe`, `PayPal`, `Pathao`, `Steadfast`, `RedX`, `Paperfly`, `Cisco`, `Fortinet`, `Palo Alto`, `VMware`, `Dell`, `HPE`, `Synology`, `Veeam`, `ZKTeco`, `Hikvision`, `Huawei`, `Siemens`, `Zoom`, `Teams`, `WhatsApp`, `Figma`, etc.).
   - Replace brand names inside paragraphs with clear, vendor-neutral functional terms:
     - `ZKTeco / Hikvision` -> `biometric attendance terminals and IP access hardware`
     - `bKash / Nagad / SSLCommerz / Stripe` -> `digital wallets, cards, and online payment gateways`
     - `Pathao / Steadfast / RedX` -> `third-party courier and delivery APIs`
     - `SAP / Oracle / Odoo` -> `existing enterprise ERP and accounting systems`
     - `AWS / Azure / GCP` -> `managed cloud, hybrid, or on-premise servers`

4. **Zero Harmful, Copyrighted, or Unverifiable Claims:**
   - Remove exaggerated absolutes (*"100% unhackable"*, *"guaranteed #1 ranking"*), third-party trademarked slogans, fake software version numbers (`v2.4`), or unverifiable legal/medical/financial promises.

---

## 2. Plain-English Readability & Anti-AI-Slop Standards (Why Google Ranks Human Copy)

Raw AI content fails to rank because of **statistical averaging**, **buzzword fluff**, **repetitive sentence templates**, and **unreadable developer jargon walls**. Every rewritten paragraph must pass these checks:

1. **Simple, Direct Business English (Grade 8–10 Readability):**
   - Write for busy executives (CEOs, COOs, CFOs, Operations Heads), not just compiler engineers.
   - Keep sentences crisp (14–22 words average). Mix short punchy sentences with clear explanatory sentences.
   - Replace dense developer jargon in top-level paragraphs with clear business meaning:
     - Instead of: *"Idempotent Dead-Letter-Queued orchestration with Strangler-Fig monolith modernization"*
     - Write: *"Update legacy systems step by step without stopping daily work, while automated checks prevent duplicate or failed transactions."*

2. **Banned AI-Slop Words & Clichés:**
   - Eliminate robotic filler words: `delve`, `tapestry`, `testament`, `game-changer`, `revolutionary`, `synergy`, `paradigm shift`, `unparalleled`, `cutting-edge`, `next-gen`, `holistic ecosystem`, `in today's fast-paced digital landscape`, `seamlessly empower`.

3. **Broken Find-and-Replace & Grammar Audit:**
   - Check every line for duplicated words (`"Biometric Attendance attendance"`, `"statutory Statutory Compliance compliance"`), missing spaces around punctuation (`"aging.NET"`, `"Python,.NET"`, `"engineering —building"`), subject-verb disagreement, and awkward fragments (`"Enterprise e-commerce platform worldwide—combining..."`).

4. **Distinct Information Gain Per Page:**
   - Never reuse the exact same opening sentence template across 15 product or 19 service pages. Each page must immediately state **what the product/service does**, **who uses it**, and **what operational problem it solves**.

---

## 3. Dual Search Optimization: Traditional SEO + GEO (AI Search Citations)

1. **BLUF (Bottom Line Up Front) Opening for AI Engines:**
   - The first 40–65 words of every product, service, AI, IoT, and blog page must give a crystal-clear, factual, self-contained answer defining the solution and its measurable operational outcome—making it effortless for ChatGPT, Gemini, Perplexity, and Google AI Overviews to quote directly.

2. **Complete Page-Level Metadata (`Metadata` / `generateMetadata`):**
   - Every indexable route MUST define:
     - Unique `title` (50–62 characters ideal, natural keyword alignment)
     - Unique `description` (135–158 characters, clear value + action, zero keyword stuffing)
     - Explicit `alternates.canonical` pointing to its own clean path (never inheriting `/` from root layout!)
     - Complete `openGraph` (`title`, `description`, `url`, `siteName`, `type`, high-res `images`) and `twitter` (`summary_large_image`)
   - Non-public demo/test routes (e.g., `/coverflow`) must carry `robots: { index: false, follow: false }` and be disallowed in `robots.ts`.

3. **Rich Entity JSON-LD (`@graph`):**
   - Home / Global: `Organization`, `WebSite`
   - Product / AI / IoT detail pages: `SoftwareApplication` + `FAQPage` + `BreadcrumbList`
   - Service detail pages: `Service` + `FAQPage` + `BreadcrumbList`
   - Blog detail pages: `BlogPosting` / `TechArticle` + `BreadcrumbList`
   - Every schema fact must match visible on-page text 100%.

4. **AI Crawler & `llms.txt` Readiness:**
   - `app/robots.ts`: Explicitly allow major search and AI answer crawlers (`*`, `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`) on public pages while blocking `/api/` and internal test routes.
   - `public/llms.txt`: Keep synchronized with the global, brand-neutral, plain-English catalog (zero local-only leaks, zero third-party vendor promotion, zero dead emails).

---

## 4. Mandatory Companion Skill: `content-humanizer-originality`

Always run `.agents/skills/content-humanizer-originality/SKILL.md` together with this playbook on every batch:
- **Live Exact-Match Web Check (`search_web`):** Test signature hero lines, slogans, and summaries in quotes (`"..."`) to guarantee zero accidental overlap with external websites or books.
- **Copyright & Trademark Guard:** Block famous quotes, book excerpts, lyrics, or trademarked brand slogans (e.g., `"Apple-Grade"`).
- **Humanizer Pass:** Strip structural AI fingerprints (such as repeated `—combining / —delivering` em-dash tails, `"not just X, but Y"`, forced rule-of-three lists, and uniform sentence lengths) so Google and social platforms never flag pages as repetitive/automated content.

---

## 5. Per-Page Audit Checklist (Run Before Marking Any Page Done)

- [ ] **Titles untouched:** Main page/section/card titles preserved as-is.
- [ ] **Grammar & typos = 0:** No doubled words, broken spacing, or awkward phrasing.
- [ ] **Plain English & Humanized:** Varied human sentence rhythm; zero `—combining` formulaic AI tails, jargon walls, or AI clichés.
- [ ] **Exact-Match & Copyright Clean:** Quoted `search_web` check confirms zero verbatim overlap, famous quotes, or trademarked slogans.
- [ ] **Global clean:** Zero `Bangladesh / Dhaka / Bangla / BDT / NBR / Mushak / BTRC / BDIX` in copy.
- [ ] **Vendor-neutral:** Zero third-party company/brand promotion in copy.
- [ ] **Business-safe:** Zero copyright text, fake version numbers, or risky/unverifiable guarantees.
- [ ] **SEO + GEO complete:** Unique meta title/description, self-referencing canonical, OpenGraph/Twitter card, valid JSON-LD schema, and BLUF answer-first clarity.
