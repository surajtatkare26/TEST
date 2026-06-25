# Vistara Gifts — PRD

## Problem Statement
Build a premium, modern, fully responsive corporate website for "Vistara Gifts", a B2B corporate gifting & promotional merchandise company in India serving HR teams, procurement managers, marketing departments, startups, SMEs and large enterprises.

## Stack
- **Frontend:** React (CRA) + Tailwind + shadcn/ui + framer-motion + lucide-react
- **Backend:** FastAPI + Motor (MongoDB)
- **Fonts:** Playfair Display (headings) + Manrope (body)
- **Palette:** Deep Emerald `#064E3B` + Champagne Gold `#D4AF37` on warm white / cream `#FAF7F1`

## Architecture
- `/app/backend/server.py` — FastAPI app with `/api/health`, `/api/contact` (POST), `/api/contact/submissions` (GET), `/api/contact/stats` (GET)
- `/app/frontend/src/App.js` — routes: `/`, `/about`, `/contact`, `/privacy-policy`, `/terms-and-conditions`, `/admin/submissions`
- Shared `Layout` (Navbar + Footer + scroll-to-top)
- `LegalLayout` component reused by Privacy & Terms pages
- MongoDB collection: `contact_submissions`

## What's Implemented (Dec 2025)
- ✅ Sticky responsive navbar with desktop nav, mobile hamburger, two CTAs (Quote, Download Catalogue)
- ✅ Home page: hero, why-choose (6), product categories (10 with images), industries (8), 6-step process, bottom CTA
- ✅ About page: hero, vision/mission cards, 5 core values, 6 trust factors, CTA banner
- ✅ Contact page: validated form (name, company, email, phone, requirement), success state, contact info card, business hours, Google Maps embed
- ✅ Privacy Policy + Terms & Conditions: legally formatted with sticky sidebar nav (desktop)
- ✅ Premium dark emerald footer with brand, quick links, contact, hours, 5 social icons, copyright
- ✅ Admin submissions viewer (`/admin/submissions`) showing leads with stats
- ✅ SEO meta tags + custom favicon (SVG "V" mark)
- ✅ Contact form persists to MongoDB; backend pytest 100%, frontend E2E 100%

## Persona / Users
- Decision makers: HR heads, procurement managers, marketing leads, founders
- Goal: trust signal → request quote / download catalogue

## Core Requirements (Static)
- Premium B2B aesthetic, mobile responsive, fast loading, SEO-friendly
- Lead generation focused (quote request + catalogue download)
- All interactive elements have unique `data-testid` attributes (kebab-case)
- All API routes prefixed `/api`; frontend uses `REACT_APP_BACKEND_URL`

## Backlog / Deferred
- **P1:** Replace placeholder catalogue PDF URL with real PDF (user will provide)
- **P1:** Auth-protect `/admin/submissions` (currently public — note flagged by tester)
- **P2:** Email notifications on new submission (Resend/SendGrid integration)
- **P2:** Basic rate limiting on `/api/contact` to prevent spam
- **P2:** Client logos / testimonials section
- **P2:** Case studies / past projects gallery
- **P3:** Multi-language (Hindi) toggle
- **P3:** Live chat / WhatsApp click-to-chat widget

## Known Notes
- Catalogue button currently links to a sample PDF (`https://www.africau.edu/images/default/sample.pdf`) — set in `/app/frontend/src/lib/api.js` `CATALOGUE_PDF_URL`. Replace with real link.
- All phone/address/social URLs are realistic dummy values per user choice.
