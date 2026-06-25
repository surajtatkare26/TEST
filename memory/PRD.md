# Vistara Gifts — PRD

## Problem Statement
Premium, fully responsive B2B corporate gifting website for "Vistara Gifts" serving HR teams, procurement managers, marketing departments, startups, SMEs and large enterprises across India.

## Stack
- **Frontend:** React (CRA) + Tailwind + shadcn/ui + framer-motion + lucide-react + sonner
- **Backend:** FastAPI + Motor (MongoDB) + Resend (email notifications)
- **Fonts:** Playfair Display (headings) + Manrope (body)
- **Palette:** Deep Emerald `#064E3B` + Champagne Gold `#D4AF37` on warm white / `#FAF7F1`

## Architecture
- `/app/backend/server.py` — `/api/health`, `/api/contact` (POST → DB + async email), `/api/contact/submissions`, `/api/contact/stats`
- `/app/frontend/src/App.js` — routes: `/`, `/about`, `/contact`, `/privacy-policy`, `/terms-and-conditions`, `/admin/submissions`
- `Layout` wraps Navbar + Outlet + Footer + WhatsAppFab (floating button)
- `LegalLayout` reused by Privacy & Terms
- `useSEO` hook updates `<title>` + meta description + canonical per route
- MongoDB collection: `contact_submissions`

## What's Implemented
**Dec 2025 — MVP (iteration 1):**
- Sticky responsive navbar with desktop nav + mobile hamburger + Quote/Catalogue CTAs
- Home: hero, why-choose (6), product categories (10), industries (8), 6-step process, bottom CTA
- About: vision, mission, 5 core values, 6 trust factors
- Contact: validated form with success state + contact info + business hours
- Privacy Policy + Terms & Conditions with sticky on-page nav (desktop)
- Premium dark emerald footer + admin submissions viewer

**Dec 2025 — Iteration 2 (current):**
- ✅ Floating WhatsApp button (`+91 99676 15796`, bottom-left, with ping animation)
- ✅ Client Logos / "Trusted By" strip on Home (8 illustrative brand marks)
- ✅ FAQ section on Home (6 B2B gifting questions, shadcn Accordion)
- ✅ Email notifications via Resend — sends styled HTML alert to `connect@vistaragifts.com` on every submission (graceful fallback if key missing or domain unverified)
- ✅ SEO: per-page title + meta description + canonical (useSEO hook), JSON-LD Organization + WebSite schema, `/robots.txt`, `/sitemap.xml`, Open Graph tags
- ✅ Google Maps removed from Contact page
- ✅ Real phone (+91 99676 15796) + email (connect@vistaragifts.com) used throughout

## Resend Email — Important Setup Notes (USER ACTION NEEDED)
- API key configured in `/app/backend/.env` as `RESEND_API_KEY`.
- **Currently in Resend TEST MODE.** Resend's test mode only allows sending to the account-owner's email (suraj.tatkare26@gmail.com).
- To send notifications to `connect@vistaragifts.com` in production:
  1. Log in to Resend → **Domains** → add `vistaragifts.com`
  2. Add the DNS records Resend shows (SPF, DKIM)
  3. Once verified, change `SENDER_EMAIL` in `/app/backend/.env` to e.g. `notifications@vistaragifts.com` and restart backend.
- The contact form continues to work fully even if email fails — submissions are always saved to MongoDB.

## Backlog / Deferred
- **P1:** Auth-protect `/admin/submissions` (currently public — leads are PII)
- **P1:** Verify Resend domain `vistaragifts.com` so emails actually deliver to `connect@vistaragifts.com`
- **P1:** Replace placeholder catalogue PDF (`CATALOGUE_PDF_URL` in `/app/frontend/src/lib/api.js`) with real PDF
- **P2:** Replace illustrative client logos with real client logos
- **P2:** Rate limiting on `/api/contact` (anti-spam)
- **P2:** Testimonials carousel below client logos
- **P3:** Multi-language (Hindi) toggle, live chat widget, case studies gallery

## Test IDs (key)
`site-navbar`, `site-footer`, `whatsapp-fab`, `hero-request-quote`, `hero-download-catalogue`,
`section-client-logos`, `section-faq`, `faq-item-{0..5}`, `client-logo-{0..7}`,
`contact-input-name`, `contact-input-email`, `contact-input-phone`, `contact-input-details`, `contact-submit`, `contact-success`,
`page-home`, `page-about`, `page-contact`, `page-privacy`, `page-terms`, `page-admin`
