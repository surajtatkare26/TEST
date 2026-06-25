# Vistara Gifts — Deploy to Vercel

The site is now **fully stateless** — no MongoDB, no auth, no storage. Form submissions are emailed directly to `connect@vistaragifts.com` via Resend.

## Project Layout

```
/
├── api/
│   ├── contact.py          ← Vercel Python serverless function (POST /api/contact)
│   └── requirements.txt    ← Python deps for serverless (resend)
├── frontend/               ← React app (CRA)
│   ├── package.json
│   ├── public/
│   └── src/
├── vercel.json             ← Build config + SPA rewrites
└── DEPLOY.md               ← This guide
```

The `/backend/` folder is kept ONLY for local development on the Emergent platform. It is excluded from Vercel via `.vercelignore`.

---

## One-Time Setup

### 1. Push the repo to GitHub
```bash
cd /app
git init  # if not already a repo
git add -A
git commit -m "Vercel-ready stateless build"
git remote add origin https://github.com/<your-user>/vistara-gifts.git
git push -u origin main
```

### 2. Import the repo into Vercel
1. Go to **https://vercel.com/new**
2. Select your GitHub repo
3. Framework Preset: **Other** (vercel.json handles everything)
4. **Root Directory:** leave as `.` (repo root)
5. Click **Deploy** — the first build will likely show "Email service is not configured" until you add env vars (next step).

### 3. Add Environment Variables (Vercel dashboard)

**Project → Settings → Environment Variables** — add the following for **Production, Preview, Development**:

| Key                   | Value                                                                              |
| --------------------- | ---------------------------------------------------------------------------------- |
| `RESEND_API_KEY`      | `re_Regfd37n_CiTJkF9BTGSJHMNV199uRFCD` (or rotate to a new key from resend.com)   |
| `SENDER_EMAIL`        | `notifications@vistaragifts.com` (your verified Resend domain)                     |
| `NOTIFICATION_EMAIL`  | `connect@vistaragifts.com` (where enquiries land)                                  |

After adding, click **Redeploy** on the latest deployment so the new env vars are picked up.

### 4. (Optional) Custom Domain
Vercel → Project → **Domains** → add `vistaragifts.com` and `www.vistaragifts.com` → follow the DNS instructions Vercel shows (typically an A record + a CNAME).

---

## How it Works

* **Frontend:** Vercel builds the React app from `/frontend` (CRA `yarn build`) and serves it as static files.
* **API:** Vercel auto-detects `/api/contact.py` as a Python serverless function. The frontend posts to a relative URL `/api/contact`, so it hits the function on the same origin (no CORS hassles).
* **Email:** The function reads env vars, validates the form payload, and calls Resend. No data is persisted anywhere.
* **SPA routing:** `vercel.json` rewrites any non-`/api/*` request to `/index.html` so React Router works on deep links.

---

## Testing After Deploy

1. Visit `https://<your-vercel-url>/`
2. Click **Request a Quote** → fill the form → submit
3. You should receive an enquiry email at `connect@vistaragifts.com` within seconds.

If you hit issues, check **Vercel → Project → Deployments → latest → Functions** logs for the `api/contact` function.

---

## Local Development (Emergent platform)

The `/backend/server.py` FastAPI app still runs here for local dev under supervisor. It exposes the same `/api/contact` contract, so the frontend behaves identically. Both implementations share the same `RESEND_API_KEY` from `/backend/.env`.

To switch the frontend off-platform to your Vercel deployment, set `REACT_APP_BACKEND_URL=""` (empty) — it will then call the relative `/api` on the same domain.
