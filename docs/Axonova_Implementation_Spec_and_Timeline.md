# Axonova Consulting & AI Academy of London
## Complete Feature List, Page-by-Page Specification & 8-Week Implementation Timeline

**Baseline Document:** `Axonova_Website_and_Thinkific_Blueprint.md`  
**Website Stack:** Next.js 15 (App Router), React 19, MongoDB / Mongoose, Resend, Bootstrap 5 + SCSS  
**External Learning Portal:** Thinkific (`academy.axonovaconsulting.co.uk`)  
**Date:** December 20, 2026

---

## 1. Confirmed Scope & Payment Boundary

To keep the platform clean, fast to maintain, and free of duplicate user accounts:

- **Courses (`Axonova AI Academy of London`):** The Next.js website **does NOT sell courses directly** or process course registration/payments. `/academy` showcases the Academy logo, intro, and filterable course cards with summaries, and **links out directly to Thinkific**, where Thinkific handles course landing pages, student login, GBP checkout (`TCommerce`), video delivery, progress monitoring, certificates, webinars, and memberships.
- **Digital Shop & Paid Consultations/Coaching:** The Next.js website **DOES implement full end-to-end payments, basket checkout, webhooks, VAT invoices, and instant file delivery** using **Stripe Checkout**, **Cloudflare R2 / AWS S3** (private signed downloads), **MongoDB**, **Resend**, and **Cal.com** (for consultation/coaching payments and calendar sync).

![Axonova Website Pages — Feature and Payment Boundary Map](./design-mockups/12-pages-and-payment-boundary-map.jpg)

---

## 2. All Features Required for the System to Work

### 2.1 Global Navigation, Codebase Cleanup & SEO
- **Updated Header & Mobile Menu (`menu-data.js`, `header-3.jsx`, `mobile-menus.jsx`):** Replace `AI Training` with `AI Academy`; add `Shop`, `Our Work`, `Resources`; replace header buttons with `AI Readiness` (`/ai-readiness-assessment`) and `Book Consultation` (`/book`).
- **Template Cleanup & Domain Fix:** Update canonical/OG URLs from `axonova.com` to `axonovaconsulting.co.uk` across `app/page.jsx`, `about/page.jsx`, and `service/[service]/page.jsx`; remove or clean unused placeholder components (`contact-inner.jsx`, `about/brand.jsx`, `about/job-area.jsx`); replace `#` social links in `footer-3.jsx` and `contact-form-area.jsx`.
- **Technical SEO & Analytics:** Dynamic `sitemap.xml`, `robots.txt`, OpenGraph tags, and GA4 (`G-933ZPDQHR4`) conversion events for Shop purchases, Thinkific outbound clicks, Assessment completions, and Booking confirmations.

### 2.2 Axonova AI Academy of London + Thinkific Integration
- **Academy Sub-Brand Identity:** Finalize logo asset (Concept A, B, or C) for header, Thinkific portal, and completion certificates.
- **Thinkific Portal Setup:** Map custom subdomain `academy.axonovaconsulting.co.uk` via DNS CNAME; enable **Thinkific Payments (TCommerce GBP)**; upload course videos/modules, quizzes, and certificates; configure live Zoom webinars and Community Membership spaces.
- **Next.js Academy Catalog (`/academy`):** Structured `courses` dataset (title, audience, modules, duration, GBP price display, Thinkific landing URL + UTM params), filter tabs (`All Courses`, `Live Webinars`, `Memberships`, `Corporate`), and corporate group inquiry button routing to `/book`.

### 2.3 Digital Shop & Built-In Payment Infrastructure
- **Product Catalog Schema (MongoDB + CMS/JSON):** Support 6 Formats (`Prompt Libraries`, `Toolkits`, `Playbooks`, `Handbooks`, `Books`, `Frameworks`) × 6 Functions (`HR`, `Talent Acquisition`, `L&D`, `Performance Management`, `HRBP`, `Risk Management`), plus Individual vs. Team license pricing, sample previews, and file keys.
- **Basket State:** Client-side cart (`ContextProvider` + `localStorage`) supporting add/remove, quantity/license tier switching, promo/coupon code support, and slide-over basket drawer.
- **Stripe Checkout API (`/api/shop/checkout`):** Server-side calculation of GBP line items (never trust client prices), Stripe Checkout Session creation (`payment_method_types: card, apple_pay, google_pay`, `tax_id_collection` for UK B2B VAT, promotion codes), redirecting user to hosted Stripe Checkout.
- **Stripe Webhook & Fulfillment (`/api/webhooks/stripe`):** Verify `stripe-signature` header; enforce idempotency on `checkout.session.completed`; create `Order` record in MongoDB; generate unique cryptographically random download token (valid e.g. 72 hours / max 5 downloads).
- **Private File Storage & Signed Delivery (`/api/shop/download/[token]`):** Store digital products (`.pdf`, `.zip`, `.docx`, Notion links) in a **private Cloudflare R2 or AWS S3 bucket** (never in `public/`); validate token & expiry before issuing a short-lived signed download URL.
- **Automated Fulfillment & Receipt Email:** Use **Resend** (`resend` already installed) to send branded confirmation email with instant download button, license summary, and VAT invoice/receipt details.

![Digital Shop Stripe Checkout and Instant Download Success Page](./design-mockups/13-shop-checkout-and-success-page.jpg)

### 2.4 Our Work, Testimonials & Case Studies
- **KPI Counter Engine:** Configurable metrics module (`2+ hours daily time saved`, adoption %, workshops delivered, sectors served) rendered on both `/our-work` and Homepage (`CounterArea`).
- **Case Studies & Sector Filtering:** Filterable portfolio (`HR & People Ops`, `Financial Services`, `Professional Services`, `Healthcare`, `Public Sector`) with structured *Challenge → Solution → Outcome* schema and NDA-safe anonymized client badge support.
- **Testimonials System:** Verified quotes component synced between `/our-work` and Homepage `TestimonialArea`.

### 2.5 Resources (Thought Leadership CMS)
- **Headless CMS / MDX Pipeline:** Integrate **Sanity.io** (or structured MDX content folder) so Axonova can create, tag, edit, and publish Thought Leadership articles without code deployments.
- **Article Features:** Topic filtering (`AI Strategy`, `HR & L&D`, `Risk & Governance`, `Prompt Engineering`), read-time calculation, author card, SEO `Article` JSON-LD schema, and embedded Shop/Academy callout cards.

### 2.6 AI Readiness Assessment Fixes & Upgrade
- **Route & Redirects:** Serve canonical tool at `/ai-readiness-assessment` and add permanent redirects from `/assesment` and `/ai-maturity-assessment`.
- **Database Schema Fix (`/api/assessment`):** Persist `name`, `email`, `company`, `marketingOptIn`, `pillarScores` (5 sections), `totalScore`, and timestamp into MongoDB.
- **UX & Email Fixes:** Reword `q11` positively (eliminate inverted scoring instruction); fix `"Axonva"` typo and replace `[Link to Scheduling Page]` with live `/book` URL in Resend email.
- **Results Dashboard Upgrade:** Render 5-pillar horizontal/radar chart, pillar-specific Academy/Shop recommendations, downloadable PDF summary, and pre-filled `"Book Free 20-Min Debrief"` CTA.

### 2.7 Book an Appointment (Consultation & Paid Coaching)
- **Cal.com Embed (`/book`):** Native React embed (`@calcom/embed-react`) styled to match `#0b3937` / `#a9fa60`.
- **Session Types & Payments:**
  - *Free AI Discovery Call (20–30 mins)* — no charge.
  - *Executive AI Strategy Consultation (60 mins)* — Stripe payment collected prior to slot confirmation.
  - *1:1 Personalised AI Coaching (45–60 mins)* — Stripe payment collected prior to slot confirmation (single session or bundle).
- **Calendar & Video Automation:** 2-way Google/Outlook Calendar sync in `Europe/London` (GMT/BST), auto-generated Zoom/Meet/Teams link, intake questions, and 24h/1h reminders.

### 2.8 Email Capture & UK Legal Compliance
- **Capture Forms & API (`/api/newsletter/subscribe` & `/api/newsletter/confirm`):** Reusable capture bar on Homepage, Footer, `/resources`, and Free Lead Magnet gate.
- **ESP Sync:** Connect to **Brevo**, **Kit**, or **Resend Audiences** using **Double Opt-In** (atomic single-use verification token with confirmation button page so email security bots cannot auto-confirm).
- **UK GDPR & PECR Compliance:** Separate unticked marketing consent checkboxes, Cookie Consent banner (blocking GA4 until accepted if required), `/privacy-policy`, `/terms`, and `/cookie-policy`, plus 1-click unsubscribe.

---

## 3. Complete Page-by-Page Inventory & Requirements

### 3.1 Website Pages (`axonovaconsulting.co.uk`)

| # | Page / Route | Status | Payment / External Role | Required UI Sections, Data & Dependencies | Mockup Reference |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | `/` *(Home)* | **Update** | Links to Academy, Shop, Assessment, Book | Updated hero CTAs, KPI counter strip (`2+ hrs saved`), Academy/Shop highlight cards, activated Testimonials & latest Resources | `08-redesigned-homepage.jpg` |
| **2** | `/about` | **Update** | Content only | Existing Mission, Approach, Team credentials; clean SEO canonical to `.co.uk`; remove unused template references | Existing page |
| **3** | `/academy` *(Replaces `/service/ai-training`)* | **New** | **Links out to Thinkific** *(No payment on site)* | Academy sub-brand logo, London intro, category tabs, clickable course cards (`title, duration, cert badge, £ price, Thinkific URL`), corporate quote CTA; 301 redirect `/service/ai-training` → `/academy` | `01-academy-london-page.jpg`, `07-academy-logo-concepts.jpg` |
| **4** | `/service/[service]` | **Update** | Links to `/book` | Keep `ai-consulting`, `ai-automations`, `ai-coaching`; update CTAs to `/book`; fix broken `/ai-maturity-assessment` link | Existing page |
| **5** | `/shop` | **New** | **Stripe Checkout (Built-in)** | Dual-axis filters (6 Formats × 6 Functions), keyword search, product grid, License badge, slide-over Basket drawer + Checkout button | `02-digital-shop-page.jpg` |
| **6** | `/shop/[slug]` | **New** | **Stripe Checkout (Built-in)** | 3D cover mockup, sample prompt/page preview, file formats included, Individual vs. Team License selector, instant Buy Now CTA | `10-shop-product-detail-and-delivery.jpg` |
| **7** | `/shop/success` | **New** | **Stripe Verification + Delivery** | Verifies Stripe `session_id`, shows order summary, instant `Download Now` signed-link buttons, VAT receipt PDF link, Academy cross-sell | `13-shop-checkout-and-success-page.jpg` |
| **8** | `/our-work` | **New** | Content + Links to `/book` | Hero KPI banner (`2+ hrs saved`), Sector filter pills, NDA-safe Client bar, Case Study cards, Testimonials grid | `03-our-work-impact-page.jpg` |
| **9** | `/our-work/[slug]` | **New** | Content + Links to `/book` | Full Case Study view: KPI strip, Client info sidebar, *Challenge → Solution → Outcome* breakdown, `"Book Similar Engagement"` CTA | `14-case-study-and-article-detail.jpg` |
| **10** | `/resources` | **New** | Email Capture | Thought Leadership CMS feed, category pills, search bar, featured article, inline Newsletter + Free Prompt Pack opt-in | `04-resources-and-assessment.jpg` |
| **11** | `/resources/[slug]` | **New** | Email Capture + Shop CTA | Clean article reader, author bio, read time, SEO Article schema, embedded related Shop product card & Newsletter signup | `14-case-study-and-article-detail.jpg` |
| **12** | `/ai-readiness-assessment` | **Fix & Upgrade** | Lead Capture + Links to `/book` | 301 redirect from `/assesment`; refreshed 20 questions (fix `q11`); MongoDB lead + 5-pillar save; 5-pillar visual chart, PDF summary & Debrief CTA | `04-resources-and-assessment.jpg` |
| **13** | `/book` *(+ update `/new-service`)* | **New** | **Cal.com + Stripe (Paid Sessions)** | Session selector (Free Discovery / Paid Strategy Consult / Paid 1:1 Coaching), interactive calendar (`Europe/London`), intake form, Stripe payment for paid tiers | `05-book-appointment-page.jpg` |
| **14** | `/contact` | **Update** | General Enquiry | Existing Resend contact form; clean SEO metadata; optional quick link to `/book` for instant scheduling | Existing page |
| **15** | `/privacy-policy`, `/terms`, `/cookie-policy` | **New** | Legal / UK Compliance | UK GDPR notice, PECR newsletter rules, Digital Shop non-refundable instant-download disclosures, Cookie policy | Required text pages |

![Case Study Detail and Thought Leadership Article Detail Mockups](./design-mockups/14-case-study-and-article-detail.jpg)

### 3.2 External Thinkific Portal & Backend API Routes

- **Thinkific Pages (`academy.axonovaconsulting.co.uk`):** Academy Home, Individual Course Landing Pages (curriculum + bio + FAQ), Student Registration & TCommerce GBP Checkout, Course Player & Progress Tracker, Automated Completion Certificates, Live Zoom Webinars, Membership Community. *(Visualized in `09-thinkific-course-and-certificate.jpg`.)*
- **Next.js Backend API Routes Required:**
  - `POST /api/shop/checkout` — Validates cart SKUs/licenses from DB & creates Stripe Checkout Session.
  - `POST /api/webhooks/stripe` — Verifies Stripe webhook, persists MongoDB `Order`, issues download token, triggers Resend fulfillment email.
  - `GET /api/shop/download/[token]` — Checks download limits/expiry & redirects to signed R2/S3 file URL.
  - `POST /api/assessment` — Updated to persist contact info, consent, and 5-pillar scores + corrected Resend email.
  - `POST /api/newsletter/subscribe` & `GET/POST /api/newsletter/confirm` — UK GDPR Double Opt-In + ESP sync.
  - `POST /api/contact` — Existing enquiry handler (clean domain references).

---

## 4. 8-Week Implementation Timeline

Based on `Axonova_Website_and_Thinkific_Blueprint.md`, the delivery is organized across **8 weeks** in **5 parallel tracks** so core fixes and the Thinkific Academy go live early (Week 3) while the custom Stripe Digital Shop, Case Studies, CMS, and full QA launch cleanly by Week 8.

![Axonova 8-Week Project Implementation Timeline](./design-mockups/15-implementation-timeline-gantt.jpg)

### Week-by-Week Execution Plan

| Timeline | Track / Focus | Key Engineering & Setup Tasks | Owner / Client Dependencies |
| :--- | :--- | :--- | :--- |
| **Week 1** | **Track 1: Foundation & Cleanup** / **Track 2: Academy Kickoff** | Fix `/assesment` route -> `/ai-readiness-assessment`, fix `q11` polarity, update MongoDB schema & email typos; clean `axonova.com` / Softuch placeholders; update `menu-data.js` & footer; provision Stripe, R2/S3, and Thinkific accounts. | Approve **Academy Logo** (A/B/C), choose **Thinkific Plan** (`Start` vs `Grow`), verify Stripe UK account & VAT status. |
| **Week 2** | **Track 2: Thinkific & `/academy`** / **Track 1: Legal Pages** | Configure `academy.axonovaconsulting.co.uk` DNS + TCommerce GBP; brand Thinkific theme & certificate template; build `/academy` page in Next.js with course cards linking to Thinkific; publish `/privacy-policy`, `/terms`, `/cookie-policy`. | Upload initial course videos/modules, pricing, and descriptions to Thinkific; confirm legal policy text. |
| **Week 3** | **Track 2 Launch (`Academy Live`)** / **Track 3: Booking (`/book`)** | QA all Thinkific outbound course links & UTM tracking; launch `/book` with **Cal.com** React embed, `Europe/London` timezone, Google/Outlook sync, Zoom/Meet links, and Stripe pre-payment for Coaching/Consultations; upgrade Assessment 5-pillar results UI. | Connect advisor calendar to Cal.com; confirm Discovery / Strategy / 1:1 Coaching durations & GBP prices. |
| **Week 4** | **Track 3: `/our-work` & Home Sync** / **Track 4: Shop Backend** | Build `/our-work` + `/our-work/[slug]` (KPI strip `2+ hrs saved`, Sector filters, Testimonials) and re-enable Homepage KPI & Testimonial sections; create MongoDB `Product`/`Order` schemas, private R2/S3 file bucket, and `/api/shop/checkout`. | Supply verified KPIs, 2–4 Case Studies, client testimonials, and client logo permissions (or NDA titles). |
| **Week 5** | **Track 4: Digital Shop UI & Fulfillment** | Build `/shop` (6 Formats × 6 Functions filter UI, Basket drawer), `/shop/[slug]` (Sample previews, Individual/Team licenses), `/api/webhooks/stripe`, `/api/shop/download/[token]`, `/shop/success`, and Resend receipt/download emails. | Provide final Digital Shop files (`.pdf`, `.zip`, Notion templates), descriptions, cover graphics & GBP prices. |
| **Week 6** | **Track 5: Resources CMS & Email Capture** | Set up **Sanity.io** (or MDX) for `/resources` + `/resources/[slug]`; build Double Opt-In newsletter API + Brevo/Kit/Resend Audiences sync + lead-magnet delivery flow; add Cookie Consent banner. | Supply initial 3–5 Thought Leadership articles + free Lead Magnet file (e.g. *Starter HR Prompt Pack*). |
| **Week 7** | **Track 4 Launch (`Shop Live`) & Payment QA** | Full payment QA: Stripe test cards + **£1 live transaction test** (Visa, Mastercard, Apple Pay, VAT ID); test webhook idempotency, declined cards, expiring download links, and mobile responsiveness across iOS/Android. | Complete £1 live checkout verification & confirm VAT receipt formatting with accountant if VAT-registered. |
| **Week 8** | **Track 5: Final UAT, SEO & Full Launch** | Final cross-browser QA, Lighthouse performance check, `sitemap.xml` / GA4 conversion verification, Thinkific Webinar & Membership link verification, production deploy & monitoring handover. | Final owner sign-off and public launch announcement. |

---

---

## 5. Project Investment, Payment Schedule & Ongoing Support (ETB)

### 5.1 Development & Support Fees

| Fee Component | Amount (ETB) | Timing / Coverage | What Is Included |
| :--- | :--- | :--- | :--- |
| **Full Implementation Fee** | **50,000 ETB** *(One-Time)* | Covers full 8-week build & launch | All new & updated Next.js pages, Thinkific integration & `/academy`, Digital Shop + Stripe Checkout + signed downloads + VAT receipts, `/our-work`, `/resources` CMS, `/book` (Cal.com + Stripe), AI Readiness fixes/upgrade, Email Capture, and live payment QA |
| **Post-Launch Stabilization** | **0 ETB** *(Included)* | **Months 1–3** after launch | Bug fixes, webhook/payment monitoring, minor text/image tweaks, and handover support |
| **Ongoing Retainer** | **10,000 ETB / month** | **Month 4 onwards** *(after 3 months)* | Monthly security & dependency updates, Stripe/Cal.com/Thinkific monitoring, backups/uptime checks, minor UI/content updates, and priority technical support |

**Suggested Milestone Payment Split for the 50,000 ETB Implementation (Confirm in Discussion):**
- **50% (25,000 ETB)** upon project kickoff (Week 1)
- **25% (12,500 ETB)** upon Academy & Booking launch (Week 3)
- **25% (12,500 ETB)** upon Shop Live & Final Platform Launch sign-off (Week 8)

### 5.2 Scope Boundaries & Third-Party SaaS Costs (Paid Directly by Axonova)

- **Included in the 10,000 ETB/month Retainer (Month 4+):** Technical maintenance, bug fixes, minor page/content adjustments, and integration upkeep. Major new feature builds outside this blueprint (e.g., custom mobile apps or bespoke AI SaaS portals) are quoted separately.
- **External Platform Subscriptions (Client-Owned Accounts):** Thinkific (`Start` ~£92/mo or `Grow` ~£186/mo), Stripe transaction processing fees, domain/hosting (Vercel), database/storage (MongoDB Atlas, Cloudflare R2/S3), Cal.com, Sanity CMS, and email provider (Brevo/Kit/Resend) are billed directly by those providers to Axonova's accounts.

---

## 6. Immediate Next Steps to Start Week 1

1. **Confirm Owner Decisions & Commercial Terms:** Finalize Academy logo choice, Thinkific plan (`Start` vs. `Grow`), initial course URLs, Shop SKUs/pricing, Stripe UK business/VAT setup, and approve the **50,000 ETB** implementation + **10,000 ETB/month (after Month 3)** support agreement.
2. **Grant Sandbox & DNS Access:** Provide DNS access (`axonovaconsulting.co.uk`) for `academy.` CNAME + Resend SPF/DKIM, Stripe API keys (Test + Live), and Cal.com/CMS workspace access.
3. **Begin Week 1 Build:** Start immediately with codebase cleanup, Assessment fixes, Thinkific domain setup, and `/academy` page development.
