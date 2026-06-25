# Vistara Gifts — PRD

## Problem Statement
Premium, fully responsive B2B corporate gifting website for "Vistara Gifts" — **stateless, Vercel-deployable**. No database, no auth, no stored leads. Form submissions are emailed directly to `connect@vistaragifts.com`.

## Final Stack
- **Frontend:** React (CRA) + Tailwind + shadcn/ui + lucide-react + sonner
- **Production API:** Vercel Python serverless function (`/api/contact.py`) → Resend
- **Local dev API (this platform only):** FastAPI mirror at `/app/backend/server.py` → Resend
- **Fonts:** Playfair Display + Manrope
- **Palette:** Emerald `#064E3B` + Champagne Gold `#D4AF37` on warm white `#FAF7F1`

## Project Layout (Vercel-ready)
```
/app/
├── api/
│   ├── contact.py          ← Vercel Python serverless function
│   └── requirements.txt    ← resend
├── frontend/               ← React app (build via yarn)
├── backend/                ← FastAPI local-dev mirror (excluded on Vercel)
├── vercel.json
├── .vercelignore
└── DEPLOY.md               ← Step-by-step Vercel deploy guide
```

## Routes
| Path | Component |
|------|-----------|
| `/` | Home (hero, why-choose, categories, industries, process, client logos, FAQ, bottom CTA) |
| `/about` | About (vision, mission, values, trust) |
| `/contact` | Contact form (no map) |
| `/privacy-policy` | Privacy |
| `/terms-and-conditions` | Terms |
| `*` | redirects to `/` |

## What Stayed
- Contact Form + Quote Request Form (`/contact?source=quote`)
- WhatsApp floating button (+91 99676 15796)
- Catalogue Download Button (real PDF wired)
- Resend email integration (notification on every submission)
- SEO (per-page meta, JSON-LD, robots.txt, sitemap.xml)
- Client Logos + FAQ on Home

## What Was Removed (latest iteration, Dec 2025)
- MongoDB & motor + all DB operations
- `/admin/login`, `/admin/submissions`, AuthContext, ProtectedRoute
- JWT + bcrypt auth code
- Stored submissions / submissions list / stats endpoints
- Google Maps embed on Contact page

## Environment Variables (Vercel)
Set these in **Vercel Project → Settings → Environment Variables**:
- `RESEND_API_KEY` — `re_…`
- `SENDER_EMAIL` — `notifications@vistaragifts.com` (verified domain)
- `NOTIFICATION_EMAIL` — `connect@vistaragifts.com`

## Backlog
- **P2:** Rate-limit `/api/contact` (Vercel Edge Middleware / Upstash)
- **P2:** Honeypot / hCaptcha to prevent spam
- **P2:** Replace illustrative client logos with real ones
- **P3:** Testimonials carousel, blog/news, multi-language (Hindi)
