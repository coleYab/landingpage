# Axonova Consulting & AI Academy of London
**Website Upgrade, Page-by-Page Plan, 5-Week Timeline & Investment**  
Prepared for Owner Review (`axonovaconsulting.co.uk`) | December 2026

---

## Executive Summary & Payment Boundary

This upgrade turns `axonovaconsulting.co.uk` into a connected **training, digital commerce, authority, and lead-generation platform** with a clear separation of payments:

- **Courses (`Axonova AI Academy of London`):** The website **does NOT sell courses or collect course fees directly**. `/academy` showcases the Academy logo, intro, and clickable course cards linking to **Thinkific** (`academy.axonovaconsulting.co.uk`), where registration, GBP checkout (`TCommerce`), video delivery, progress tracking, certificates, webinars, and memberships run.
- **Digital Shop & Paid Bookings:** The website **DOES implement full built-in payments, basket checkout, webhooks, VAT receipts, and instant delivery** via **Stripe Checkout**, **Cloudflare R2 / AWS S3**, **MongoDB**, **Resend**, and **Cal.com**.

---

## 1. Complete Page-by-Page Plan & Core Features

| # | Route | Status | Payment / Link | Key Features & Requirements |
| :--- | :--- | :--- | :--- | :--- |
| **1** | `/` *(Home)* | **Update** | Links to all | Hero CTAs, KPI proof bar (`2+ hrs saved`), Academy & Shop cards, testimonials, latest Resources |
| **2** | `/about` | **Update** | Content only | Mission, Approach & Team; fix SEO canonical to `.co.uk`; clean unused placeholders |
| **3** | `/academy` *(Replaces `/service/ai-training`)* | **New** | **Links out to Thinkific** | Academy logo, intro, category tabs, clickable Thinkific course cards; 301 from `/service/ai-training` |
| **4** | `/service/[service]` | **Update** | Links to `/book` | `ai-consulting`, `ai-automations`, `ai-coaching`; update CTAs to `/book`; fix `/ai-maturity-assessment` 404 |
| **5** | `/shop` | **New** | **Stripe Checkout** | 6 Formats (`Prompt Libraries`, `Toolkits`, `Playbooks`, `Handbooks`, `Books`, `Frameworks`) × 6 Functions (`HR`, `TA`, `L&D`, `Perf. Mgmt`, `HRBP`, `Risk`) + Basket |
| **6** | `/shop/[slug]` | **New** | **Stripe Checkout** | Product cover, sample prompt/page preview, file formats, Individual vs. Team License selector, `Buy Now` CTA |
| **7** | `/shop/success` | **New** | **Stripe + Delivery** | Verifies `session_id`, order summary, signed instant `Download Now` links, VAT receipt PDF & email backup |
| **8** | `/our-work` | **New** | Links to `/book` | KPI counters (`2+ hrs saved`), sector filter pills, NDA-safe client bar, case study cards, testimonials |
| **9** | `/our-work/[slug]` | **New** | Links to `/book` | Full case study detail: KPI strip, client sidebar, *Challenge → Solution → Outcome*, engagement CTA |
| **10** | `/resources` | **New** | Email Capture | Headless CMS (Sanity/MDX) thought leadership feed, topic filters, search, Newsletter + Free Prompt Pack |
| **11** | `/resources/[slug]` | **New** | Email + Shop CTA | Article reader, author bio, read time, SEO schema, embedded Shop product card & GDPR newsletter form |
| **12** | `/ai-readiness-assessment` | **Fix & Upgrade** | Lead + `/book` | 301 from `/assesment`; fix `q11`, MongoDB lead/score save & `"Axonva"` typo; add 5-pillar chart, PDF & Debrief CTA |
| **13** | `/book` *(+ update `/new-service`)* | **New** | **Cal.com + Stripe** | Free Discovery Call + Paid Strategy Consultation & 1:1 Coaching via Stripe, `Europe/London` & Zoom sync |
| **14** | `/contact` | **Update** | Enquiry | Existing Resend contact form; clean SEO metadata; quick link to `/book` |
| **15** | `/privacy-policy`, `/terms`, `/cookie-policy` | **New** | UK Compliance | UK GDPR notice, PECR email rules, instant digital download refund terms, Cookie Consent banner |

### Supporting Platform & Backend Requirements
- **Thinkific (`academy.axonovaconsulting.co.uk`):** Custom subdomain, completion certificates, Zoom webinars & Community memberships. Tier: **Start** (`~£92/mo` or `~£69/mo` annual) or **Grow** (`~£186/mo` — white-label, B2B group orders, API/webhooks). Use **TCommerce** in GBP (`0%` platform fee; avoids `2.0%` gateway surcharge).
- **Backend APIs:** `POST /api/shop/checkout` (Stripe GBP + VAT ID), `POST /api/webhooks/stripe` (signature verify, MongoDB `Order`, token), `GET /api/shop/download/[token]` (R2/S3 signed URL), `POST /api/assessment` (lead + 5-pillar save), `POST /api/newsletter/subscribe` & `/confirm` (UK GDPR Double Opt-In).

---

## 2. 5-Week Implementation Timeline

| Week | Workstream | Key Deliverables & Engineering Tasks |
| :--- | :--- | :--- |
| **Week 1** | **Foundation, Fixes & Thinkific** | Fix `/assesment`, `q11`, MongoDB & email bugs; clean placeholders; update nav & legal pages; set up `academy.` DNS, logo & TCommerce GBP; provision Stripe, R2/S3 & Cal.com. |
| **Week 2** | **`/academy`, `/book` & `/our-work`** *(Milestone 1)* | Build `/academy` catalog linking to Thinkific; launch `/book` (Cal.com + Stripe, `Europe/London`); build `/our-work` + `/our-work/[slug]` & sync homepage proof. |
| **Week 3** | **Shop Backend & UI** | Set up MongoDB `Product`/`Order` & private R2/S3 storage; build `/shop` (6×6 filters, basket), `/shop/[slug]` (previews, licenses), and `/api/shop/checkout` (Stripe + VAT ID). |
| **Week 4** | **Fulfillment, CMS & Email** | Build `/api/webhooks/stripe`, signed downloads, `/shop/success` & Resend VAT receipts; launch `/resources` + `/resources/[slug]` CMS; add Double Opt-In Email Capture & Cookie banner. |
| **Week 5** | **Assessment, QA & Go-Live** *(Full Launch)* | Upgrade Assessment 5-pillar chart & PDF; run Stripe test cards + **£1 live payment test** (Cards, Apple Pay, webhooks, downloads); mobile/SEO/GA4 QA; production launch. |

---

## 3. Investment, Payment Terms & Ongoing Support (ETB)

| Fee Component | Amount (ETB) | Schedule / Coverage | What Is Included |
| :--- | :--- | :--- | :--- |
| **Full Implementation Fee** | **50,000 ETB** *(One-Time)* | Complete **5-week** build & launch | All new & updated Next.js pages, Thinkific integration (`/academy`), Digital Shop + Stripe Checkout + signed downloads + VAT receipts, `/our-work`, `/resources` CMS, `/book`, AI Readiness fixes/upgrade, Email Capture, and live QA |
| **Post-Launch Warranty** | **0 ETB** *(Included)* | **Months 1–3** after launch | Stabilization, bug fixes, webhook/payment monitoring, and minor text/image adjustments |
| **Ongoing Monthly Retainer** | **10,000 ETB / month** | **Month 4 onwards** *(after 3 months)* | Monthly security & dependency updates, Stripe/Cal.com/Thinkific monitoring, backups/uptime checks, minor UI/content updates, and priority support |

> *Milestone split (50,000 ETB): 50% (25,000 ETB) Week 1 kickoff | 25% (12,500 ETB) Week 2 Academy & Booking | 25% (12,500 ETB) Week 5 launch. External SaaS fees (Thinkific, Stripe fees, hosting, MongoDB, R2/S3, Cal.com, CMS, email provider) are paid directly by Axonova.*
