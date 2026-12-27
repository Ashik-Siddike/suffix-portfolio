---
name: content-humanizer-originality
description: >-
  Humanizes copy, eliminates 24+ "Signs of AI Writing" that trigger Google repetitive/automated content flags,
  checks exact-match web originality via search_web to prevent accidental plagiarism, and blocks copyrighted quotes,
  lyrics, book excerpts, or trademarked brand slogans. Always use alongside enterprise-seo-geo-audit when editing or writing site text.
---

# Content Humanizer, Exact-Match Originality & Copyright Guard Skill

Use this skill on every page, product, service, AI/IoT solution, and blog article before finalizing copy. It covers three distinct protections: **1) Exact-Match Plagiarism Check**, **2) Copyright & Trademark Slogan Guard**, and **3) Human Editorial Voice (Anti-Repetitive/Automated Content)**.

---

## Pillar 1: Accidental Overlap & Live Exact-Match Check (Google Exact-Match / Plagiarism Guard)

Even when drafted from scratch, AI models can occasionally echo an exact phrase or sentence from training data (competitor websites, software brochures, or books).

### Mandatory Verification Procedure
1. **Extract Key Signature Lines:** For every page being audited, select:
   - Hero subtitle / summary sentence
   - Any punchy slogan, manifesto line, or executive quote
   - Any distinctive definition sentence
2. **Run Quoted Exact-Match Web Search (`search_web`):**
   - Query distinctive 7–12 word phrases wrapped in quotation marks (`"<exact phrase>"`) via `search_web` (excluding `suffixit.com`).
   - If any external website, book, or competitor SaaS landing page uses that exact phrase or a near-identical clause, **rewrite the sentence completely from Suffix IT's own operational perspective**.
3. **Internal Cross-Page Deduplication:**
   - Check across `lib/products.ts`, `lib/services.ts`, `lib/content/product-profiles.ts`, `lib/content/service-profiles.ts`, and `lib/content/ai-iot-catalog.ts` so no two pages share identical sentence skeletons (e.g., never start 10 different pages with *"[Name] by Suffix IT Limited is an ISO-certified platform—combining..."*).

---

## Pillar 2: Copyright, Famous Quotes & Trademarked Slogan Guard

AI output can still infringe copyright or trademarks if it reproduces protected expressions.

1. **Zero Famous Quotes, Book Lines, or Lyrics:**
   - Never use lines from published books, speeches, poems, songs, or famous business authors (e.g., Peter Drucker, Steve Jobs, Simon Sinek quotes). Every executive quote (such as the Managing Director's message) must be 100% original to Suffix IT.
2. **Zero Trademarked Brand Taglines or UI Terms:**
   - Strip borrowed brand expressions such as *"Apple-Grade"*, *"Think Different"*, *"The World's #1..."*, *"Move fast and..."*, *" Stripe-like"*, or competitor trademarked feature names.
3. **Zero Copied Competitor Feature Matrices:**
   - Describe Suffix IT's own real modules and workflows in plain operational English rather than mirroring any external vendor's marketing copy.

---

## Pillar 3: Human Touch & Anti-"Repetitive/Automated Content" Engine

Google Search, social platforms, and human enterprise buyers flag content as *"repetitive/automated"* when it exhibits uniform machine syntax. Apply this **Humanizer Rewrite Pass** (modeled on *Wikipedia's Signs of AI Writing* and senior B2B editorial standards):

### A. Eliminate Structural AI Fingerprints
1. **Kill the Em-Dash + `-ing` Tail Formula (`—combining / —delivering / —ensuring`):**
   - *Robotic AI pattern:* `"Enterprise HR software for global teams—automating attendance, streamlining payroll, and ensuring compliance."`
   - *Human editorial rewrite:* `"Manage employee records, shift attendance, tax calculations, and salary payouts from one system. HR and finance teams close monthly payroll in hours instead of days."`
2. **Break "Not Just X, But Y" & Negative Parallelisms:**
   - Remove *"It's not just software—it's a strategic engine"* or *"More than just an ERP"*. State directly what it does.
3. **Break Forced Rule-of-Three Chains:**
   - AI compulsively groups adjectives and nouns in threes (*"fast, secure, and scalable"*, *"streamline operations, boost efficiency, and drive growth"*). Use 1 concrete fact, 2 specific items, or 4 real operational steps—vary the count naturally.
4. **Vary Sentence Length (Human Burstiness):**
   - Machine text writes five consecutive 22-word sentences. Human editors mix a crisp 8-word sentence with a clear 19-word explanation, followed by a 13-word concrete outcome.

### B. Strip AI Vocabulary & Corporate Puffery
Never use these words or transitions:
- **AI Verbs:** `delve`, `underscore`, `showcase`, `spearhead`, `revolutionize`, `supercharge`, `unleash`, `empower`, `foster`, `harness`, `elevate`
- **AI Nouns/Adjectives:** `tapestry`, `testament`, `beacon`, `realm`, `landscape`, `paradigm`, `synergy`, `game-changer`, `pivotal`, `unparalleled`, `seamless`, `cutting-edge`, `next-generation`, `holistic`, `bespoke` (when overused), `robust` (when vague)
- **Filler Openers:** `"In today's fast-paced digital world..."`, `"It is important to note that..."`, `"Whether you are a small startup or a global enterprise..."`

### C. Add Suffix IT's Authentic Practitioner Touch
- Replace abstract claims with **how the work actually happens on Monday morning**:
  - *Abstract AI:* `"Our platform optimizes inventory visibility through intelligent multi-node orchestration."`
  - *Authentic Human Touch:* `"Store managers see exact stock levels across every warehouse before approving a purchase request, preventing duplicate orders and surprise stockouts."`
- Read every rewritten paragraph aloud: if a real senior consultant wouldn't say it across a boardroom table in plain conversation, simplify it until they would.

---

## Quick Verification Gate (Before Saving Any File)
- [ ] **Exact-Match Checked:** Signature lines tested via quoted `search_web` query — 0 external verbatim matches.
- [ ] **Copyright & Trademark Clean:** 0 famous quotes, book/lyric lines, or trademarked slogans.
- [ ] **Human Rhythm Verified:** Varied sentence lengths, 0 `—combining/—ensuring` formulaic tails, 0 banned AI buzzwords, and distinct opening structure from sibling pages.
