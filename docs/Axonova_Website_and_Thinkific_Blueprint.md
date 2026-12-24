# Axonova Consulting & AI Academy of London
**Website Upgrade, Thinkific Integration & Digital Shop Proposal**  
Prepared for Owner Review (`axonovaconsulting.co.uk`) | December 2026

---

## Executive Summary

Your current website introduces Axonova's services well, but it works mainly as a static brochure. Based on our discussion notes (`Points for discussion with Yeabsira.docx`), this plan upgrades the site into a connected **training, digital product, and lead-generation platform**:

1. **Axonova AI Academy of London** — Replaces *AI Training* with a dedicated sub-brand logo, intro, and clickable course cards linking straight to **Thinkific**.
2. **Digital Shop** — Sells Prompt Libraries (`HR`, `Talent Acquisition`, `L&D`, `Performance Management`, `HRBP`, `Risk Management`), Toolkits, Playbooks, Handbooks, Books, and Frameworks with tested instant checkout.
3. **Our Work & Impact** — Showcases verified metrics (such as **2+ hours saved daily**), sectors, clients, case studies, and testimonials.
4. **Resources & Thought Leadership** — Easy-to-publish articles and executive briefings.
5. **AI Readiness Assessment** — Fixes current bugs and updates content and results.
6. **Book an Appointment** — Direct calendar booking for Discovery Calls and 1:1 Coaching.
7. **Email Capturing** — UK-compliant newsletter and lead-magnet capture.

> *Note: Sample figures, prices, and client labels in the UI mockups are illustrative placeholders to be replaced with verified Axonova details before launch.*

---

## 1. Platform Architecture & Site Map

The main Next.js website handles brand authority, SEO, Shop sales, Thought Leadership, Assessment, and Booking, while **Thinkific** handles course delivery, student accounts, payments, progress tracking, and certificates.

![Integrated Platform Architecture](./design-mockups/06-system-architecture.jpg)

| Navigation Item | Route | Purpose |
| :--- | :--- | :--- |
| **Home** | `/` | Value proposition, KPI proof bar, links to Academy, Shop & Work |
| **About Us** | `/about` | Mission, approach, and team credentials |
| **AI Academy** | `/academy` | **Axonova AI Academy of London** catalog linking to Thinkific |
| **Services** | `/service/...` | AI Consulting, AI Automations & Solutions, AI Coaching |
| **Shop** | `/shop` | Downloadable Prompt Libraries, Toolkits, Playbooks, Books, Frameworks |
| **Our Work** | `/our-work` | Numbers, sectors, case studies, and client testimonials |
| **Resources** | `/resources` | Thought leadership articles + newsletter sign-up |
| **AI Readiness** | `/ai-readiness-assessment` | 5-pillar diagnostic (redirects from old `/assesment`) |
| **Book Consultation** | `/book` | Calendar & payment booking for consultations and coaching |

![Redesigned Axonova Homepage Preview](./design-mockups/08-redesigned-homepage.jpg)

---

## 2. Thinkific Research (Course Management)

Thinkific is built specifically to handle the heavy lifting of an online academy without custom LMS development.

### What Thinkific Handles
- **Course Selling:** Drag-and-drop course builder (video, PDFs, quizzes, assignments, drip content), individual landing pages, student login, progress tracking, and **automatic completion certificates**.
- **Digital Products:** Supports one-time PDF/template downloads, though buyers must create a Thinkific student account to access them (no multi-item basket).
- **Webinars & Live Sessions:** Native **Zoom integration** for live lessons/cohorts plus Community **Live Events** with RSVP and calendar reminders.
- **Memberships & Communities:** Recurring subscriptions combining courses, downloads, and private discussion spaces.

![Thinkific Course Player and Completion Certificate](./design-mockups/09-thinkific-course-and-certificate.jpg)

### UK Pricing & Payment Rules (Important)

| Plan | Indicative UK Cost | Key Features | Recommendation |
| :--- | :--- | :--- | :--- |
| **Start** | **~£92/mo** *(~£69/mo annual)* | Unlimited courses & downloads, live lessons, memberships, 1 Community, custom domain, certificates, 2 admins | Good for initial launch (keeps small Thinkific footer badge) |
| **Grow** | **~£186/mo** *(~20–25% less annual)* | Removes Thinkific branding, 3 Communities, **B2B group orders & invoicing**, bulk enrollments, API & webhooks, 6 admins | **Best fit** once selling to corporate teams or syncing data |
| **Expand / Plus** | **~$499/mo** / Custom | Email white-labeling, 10+ Communities, SSO (`Plus` only), SCORM | Only needed for large enterprise SSO |

- **Payment Processing (TCommerce):** Use **Thinkific Payments (TCommerce)** in the UK. It supports **GBP (£)**, Apple Pay, Google Pay, and Klarna with **0% Thinkific platform fee** (only standard card fees).
- **Avoid Standalone Gateways Inside Thinkific:** Using standalone Stripe or PayPal adds a **2.0% surcharge on Start** (1.0% on Grow), and PayPal on Thinkific does not support subscriptions.
- **Custom Domain:** Host Thinkific cleanly at `academy.axonovaconsulting.co.uk`.

---

## 3. New Pages & Required Functionalities

### 3.1 Axonova AI Academy of London (`/academy`)
Replaces the static *AI Training* page with a dedicated sub-brand identity and clickable course catalog.

![Axonova AI Academy of London Sub-Brand Logo Concepts](./design-mockups/07-academy-logo-concepts.jpg)

![Axonova AI Academy of London Page Mockup](./design-mockups/01-academy-london-page.jpg)

**Required Features:**
- Dedicated **Axonova AI Academy of London** logo and executive introduction.
- Filter tabs (`All Courses`, `Live Webinars`, `Memberships`, `Corporate Tracks`).
- Clickable course cards (title, outcomes, modules/duration, certificate badge, GBP price) linking directly to each **Thinkific course landing page** for registration, payment, progress monitoring, and certificate issuance.
- Secondary enquiry path for multi-seat corporate training quotes.

---

### 3.2 Digital Shop (`/shop`)
A dedicated storefront for instant-download practical resources across six core functions (**HR, Talent Acquisition, L&D, Performance Management, HRBP, Risk Management**) and six formats (**Prompt Libraries, Toolkits, Playbooks, Handbooks, Books, Frameworks**).

![Axonova Digital Resource Shop Mockup](./design-mockups/02-digital-shop-page.jpg)

![Digital Shop Product Detail and Instant Delivery Email](./design-mockups/10-shop-product-detail-and-delivery.jpg)

**Recommended Payment Setup:**
- **Option A — Direct Stripe Checkout on Next.js (Recommended):** Supports multi-item baskets, Apple Pay/Google Pay, Individual vs. Team licenses, UK VAT invoices, and **instant download links via email** without forcing buyers to create a Thinkific login.
- **Option B — Thinkific Digital Downloads:** Faster zero-code launch, but limited to one item per checkout and requires student login.

**Payment QA Checklist Before Launch:**
- Test Visa/Mastercard/Apple Pay transactions (test mode + £1 live test).
- Verify webhook delivery so payment automatically triggers the secure download link and receipt email.
- Test declined card handling, duplicate webhook protection, and mobile checkout.

---

### 3.3 Our Work & Client Impact (`/our-work`)
Provides clear proof of ROI to convert enterprise and SME buyers.

![Our Work and Client Impact Mockup](./design-mockups/03-our-work-impact-page.jpg)

**Required Features:**
- **Impact Numbers:** Highlight key outcomes (e.g., **2+ hours daily savings**, adoption rates, workshops delivered).
- **Sectors & Clients:** Sector filter pills and an NDA-friendly client bar (logos where approved, anonymized sector badges where confidential).
- **Case Studies & Testimonials:** Structured *Challenge → Solution → Outcome* cards plus verified client quotes (also synced to the homepage).

---

### 3.4 Resources & AI Readiness Assessment

![Resources Thought Leadership and AI Readiness Assessment Mockup](./design-mockups/04-resources-and-assessment.jpg)

- **Resources (`/resources`):** CMS-powered hub (e.g., Sanity or MDX) for publishing Axonova's articles and thought leadership by topic (`AI Strategy`, `HR & L&D`, `Risk & Governance`), with reading times, SEO tags, and embedded newsletter capture.
- **AI Readiness Assessment (`/ai-readiness-assessment`):**
  - Refresh content across the 5 pillars (including AI governance & UK compliance).
  - Add a visual **5-pillar score breakdown** on the results page, downloadable summary, and direct link to book a debrief call.

---

### 3.5 Book an Appointment (`/book`)
Dedicated scheduling page for free discovery calls, paid strategy consultations, and 1:1 AI coaching.

![Book an Appointment Consultation and Coaching Mockup](./design-mockups/05-book-appointment-page.jpg)

**Required Features:**
- **Recommended Tool:** **Cal.com** (blends natively into Next.js branding, handles Stripe payments for paid sessions, and supports coaching intake forms; **Calendly** is an easy fallback).
- Real-time sync with Google/Outlook calendars in **Europe/London (GMT/BST)** time, automatic Zoom/Meet links, and automated confirmation/reminder emails.

---

### 3.6 Email Capturing (To Discuss)
- **Capture Points:** (1) AI Readiness Assessment, (2) Free Starter Prompt Pack lead magnet, (3) Newsletter sign-up in Resources/Footer, (4) Webinar waitlists, and (5) Shop checkout.
- **Recommended Tools:** **Brevo** (strong UK/EU GDPR compliance + built-in double opt-in) or **Kit** (great Thinkific sync), or **Resend Audiences** (already installed in codebase).
- **UK Compliance (UK GDPR & PECR):** Keep marketing opt-ins separate and unticked on checkout/assessment forms, use double opt-in for newsletters, and include one-click unsubscribe + Privacy Policy link.

---

## 4. Quick Fixes Found in Current Website Code

During the codebase check, a few technical bugs were found that should be fixed in Phase 1:

1. **Broken Assessment Link & Route Typo:** The current page sits at `/assesment`, while a service button links to `/ai-maturity-assessment` (404). Move to `/ai-readiness-assessment` with redirects.
2. **Missing Database Fields:** `api/assessment/route.js` does not save the respondent's `name`, `email`, or `company` into MongoDB—only their numeric answers.
3. **Assessment Email & Question Bug:** The automated email says *"Axonva Consulting"* and has an unlinked `[Link to Scheduling Page]` placeholder; Question `q11` uses an inverted scale instruction that confuses users.
4. **Placeholder Cleanup:** Remove leftover template references (`axonova.com` canonicals, unused Softuch/"Borem ipsum" files) and replace `#` social links in the footer.

---

## 5. Proposed Investment & Ongoing Support (ETB)

| Item | Fee | Schedule & What It Covers |
| :--- | :--- | :--- |
| **Full Implementation** | **50,000 ETB** *(One-Time)* | Complete build of all new/updated pages, Thinkific integration, Stripe Digital Shop + instant delivery, Booking, Assessment fixes, CMS, and QA |
| **Post-Launch Warranty** | **Included (0 ETB)** | **First 3 months** post-launch: bug fixes, stabilization, and monitoring |
| **Monthly Maintenance** | **10,000 ETB / month** | **Starting Month 4** (after 3 months): updates, Stripe/Thinkific/Cal.com upkeep, backups, minor updates & ongoing support |

*(Third-party SaaS fees such as Thinkific subscription, Stripe card fees, hosting, and email service are paid directly by Axonova. Suggested implementation split: 50% kickoff / 25% Week 3 / 25% launch.)*

---

## 6. Decisions Needed in Our Discussion

1. **Academy Logo:** Which sub-brand option (**A: Crest**, **B: Monogram Seal**, or **C: Horizontal Lockup**) do you prefer?
2. **Thinkific Tier:** Launch on **Start** (~£92/mo) or **Grow** (~£186/mo, white-labeled + B2B group orders + API)?
3. **Initial Academy Courses:** Which courses, webinars, and memberships will launch first, and at what GBP prices?
4. **Digital Shop Payment Engine:** Approve **Direct Stripe Checkout** (recommended for baskets & instant download) or use **Thinkific**?
5. **Shop Catalog:** Final list of Prompt Libraries, Toolkits, Playbooks, Books, and Frameworks + Individual vs. Team pricing.
6. **Client Proof:** Which metrics, client names/logos, testimonials, and case studies can be published publicly?
7. **Appointment Booking:** Confirm **Cal.com** vs. **Calendly**, advisor calendar, and consultation/coaching prices.
8. **Email Marketing:** Pick platform (**Brevo**, **Kit**, or **Resend**), free lead magnet, and UK VAT registration status.
9. **Commercial Terms:** Approve the **50,000 ETB** implementation fee, milestone split, and **10,000 ETB/month** retainer starting after Month 3.
