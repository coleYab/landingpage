# Axonova Consulting & AI Academy Platform

Marketing, digital commerce, assessment, and academy web application for **Axonova Consulting** (`axonovaconsulting.co.uk`), built with Next.js 15 App Router, React 19, Bootstrap 5 / SCSS, Stripe, MongoDB / Mongoose, Resend, and PDF generation via `pdf-lib`.

## Key Features & Routes

- **Homepage & Services (`/`, `/about`, `/service/[service]`, `/contact`)**: Practical AI consulting, workflow automations, executive coaching, testimonials, and UK-GDPR cookie preferences.
- **Axonova AI Academy of London (`/academy`)**: Course, live webinar, and membership showcase with an interactive Thinkific course-player preview linking out to the external Thinkific portal (`academy.axonovaconsulting.co.uk`) — keeping all course checkout external.
- **Digital Resource Shop (`/shop`, `/shop/[slug]`, `/shop/success`)**: Dual-axis format/function filter catalog with slide-over floating `CartDrawer`, Individual & Team (15 Staff) licences, Stripe Checkout in GBP, signed private R2/S3 or local PDF downloads, and PDF VAT receipts.
- **Consultation & Coaching Booking (`/book`, `/book/success`)**: Discovery Call scheduling (with Cal.com embed option or built-in London slot picker) and paid Strategy / 1:1 Coaching booking with Stripe Checkout.
- **AI Readiness Assessment (`/ai-readiness-assessment`)**: 12-question organisational AI readiness scoring tool with executive results dashboard, tailored next steps, and downloadable PDF diagnostic report.
- **Case Studies & Thought Leadership (`/our-work`, `/our-work/[slug]`, `/resources`, `/resources/[slug]`)**: Filterable client outcomes and MDX briefings (`content/resources/*.mdx` with optional Sanity.io override).
- **UK GDPR Newsletter (`/newsletter/confirm`, `/newsletter/unsubscribe`)**: Double opt-in subscription flow delivering the Starter HR Prompt Pack PDF upon verification.
- **Policy & SEO Routes**: `/privacy-policy`, `/terms`, `/cookie-policy`, `/sitemap.xml`, `/robots.txt`, plus permanent 301 redirects in [`next.config.mjs`](next.config.mjs).

## Requirements

- **Node.js** (LTS)
- **pnpm**

## Getting Started

1. Install dependencies and generate local digital product/lead-magnet PDFs (if not already present in `storage/`):

   ```bash
   pnpm install
   node scripts/generate-digital-assets.mjs
   ```

2. Configure environment variables:

   ```bash
   cp .env.example .env.local
   ```

   Fill in your keys inside `.env.local`. See [`.env.example`](.env.example) for the complete list (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_THINKIFIC_URL`, `MONGODB_URI`, `RESEND_API_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `S3_*`, optional `NEXT_PUBLIC_CALCOM_*`, `BREVO_*`, `KIT_*`, `SANITY_*`).

   > Without `MONGODB_URI` or `S3_*` configured locally, persistence falls back cleanly to `.local-data/` and local PDFs in `storage/` for development and testing.

3. Run the development server:

   ```bash
   pnpm dev
   ```

   Open `http://localhost:3000`.

## Scripts

- `pnpm dev`: Start the Next.js development server.
- `pnpm build`: Create an optimized production build.
- `pnpm start`: Start the production server.
- `pnpm lint`: Run Next.js ESLint checks (`next lint`).
- `node scripts/generate-digital-assets.mjs`: Generate starter PDFs under `storage/products/` and `storage/lead-magnets/`.
- `node scripts/verify-flows.mjs`: Verify routes, redirects, assessment report generation, booking, and newsletter APIs against a running server.

## Project Structure

- `src/app/` — App Router pages, legal/SEO routes, and API endpoints (`src/app/api/`)
- `src/components/` — Client feature modules (`academy/`, `assessment/`, `book/`, `common/`, `our-work/`, `resources/`, `shop/`) and homepage sections (`homes/`)
- `src/data/` — Structured catalogues for courses, digital products, booking sessions, assessments, case studies, and resources
- `src/lib/` — MongoDB connection & Mongoose models (`models/`), `.local-data` persistence fallback, Stripe client, S3/R2 signed storage, `pdf-lib` generators, Resend transactional email helpers, ESP sync, and analytics
- `src/layout/` — Navigation header (`header-3.jsx`), footer (`footer-3.jsx`), menus, and wrapper
- `content/resources/` — MDX thought-leadership articles
- `storage/` — Private local digital product & lead-magnet PDFs
- `public/assets/` — Static images, fonts, and SCSS/CSS stylesheets
