from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
import os
import asyncio
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import Optional

import resend


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Resend config
RESEND_API_KEY = os.environ.get('RESEND_API_KEY', '').strip()
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev').strip()
NOTIFICATION_EMAIL = os.environ.get('NOTIFICATION_EMAIL', '').strip()
if RESEND_API_KEY:
    resend.api_key = RESEND_API_KEY

app = FastAPI(title="Vistara Gifts API")
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


# ---------- Models ----------
class ContactSubmissionCreate(BaseModel):
    full_name: str = Field(min_length=2, max_length=100)
    company_name: Optional[str] = Field(default="", max_length=150)
    email: EmailStr
    phone: str = Field(min_length=6, max_length=20)
    requirement_details: str = Field(min_length=5, max_length=2000)
    source: Optional[str] = "contact"


def _build_email_html(p: ContactSubmissionCreate, label: str) -> str:
    safe_details = p.requirement_details.replace('<', '&lt;').replace('>', '&gt;').replace('\n', '<br/>')
    return f"""
    <!doctype html>
    <html><body style="font-family: Arial, Helvetica, sans-serif; background:#FAF7F1; padding:24px; color:#111827;">
      <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #E5E7EB;border-radius:12px;overflow:hidden;">
        <tr><td style="background:#064E3B;padding:24px 32px;color:#ffffff;">
          <div style="font-size:11px;letter-spacing:3px;color:#D4AF37;text-transform:uppercase;">Vistara Gifts</div>
          <div style="font-size:22px;font-weight:700;margin-top:6px;">New {label}</div>
        </td></tr>
        <tr><td style="padding:28px 32px;">
          <table width="100%" cellpadding="6" cellspacing="0" style="font-size:14px;color:#111827;">
            <tr><td style="color:#6B7280;width:140px;">Name</td><td><strong>{p.full_name}</strong></td></tr>
            <tr><td style="color:#6B7280;">Company</td><td>{(p.company_name or '—')}</td></tr>
            <tr><td style="color:#6B7280;">Email</td><td><a href="mailto:{p.email}" style="color:#064E3B;">{p.email}</a></td></tr>
            <tr><td style="color:#6B7280;">Phone</td><td><a href="tel:{p.phone}" style="color:#064E3B;">{p.phone}</a></td></tr>
            <tr><td style="color:#6B7280;">Source</td><td>{p.source}</td></tr>
          </table>
          <div style="margin-top:24px;padding:16px;background:#FAF7F1;border-left:3px solid #D4AF37;border-radius:6px;">
            <div style="font-size:11px;letter-spacing:2px;color:#064E3B;text-transform:uppercase;margin-bottom:8px;">Requirement</div>
            <div style="font-size:14px;line-height:1.6;color:#111827;">{safe_details}</div>
          </div>
        </td></tr>
        <tr><td style="background:#F9FAFB;padding:16px 32px;color:#6B7280;font-size:12px;border-top:1px solid #E5E7EB;">
          Submitted via vistaragifts.com — reply directly to <strong>{p.email}</strong>.
        </td></tr>
      </table>
    </body></html>
    """


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "Vistara Gifts API is live", "stateless": True}


@api_router.get("/health")
async def health():
    return {
        "status": "ok",
        "service": "vistara-gifts",
        "email_configured": bool(RESEND_API_KEY and NOTIFICATION_EMAIL),
    }


@api_router.post("/contact")
async def submit_contact(payload: ContactSubmissionCreate):
    """Stateless: validates payload, sends email via Resend, no DB write."""
    if not (RESEND_API_KEY and NOTIFICATION_EMAIL):
        raise HTTPException(status_code=503, detail="Email service is not configured.")

    source = (payload.source or "contact").strip().lower()
    label = "Quote Request" if source == "quote" else "Contact Enquiry"

    params = {
        "from": f"Vistara Gifts <{SENDER_EMAIL}>",
        "to": [NOTIFICATION_EMAIL],
        "reply_to": payload.email,
        "subject": f"New {label}: {payload.full_name}" + (f" — {payload.company_name}" if payload.company_name else ""),
        "html": _build_email_html(payload, label),
    }
    try:
        result = await asyncio.to_thread(resend.Emails.send, params)
        email_id = result.get("id") if isinstance(result, dict) else None
        logger.info(f"Enquiry email sent (id={email_id}) to {NOTIFICATION_EMAIL}")
        return {"ok": True, "email_id": email_id}
    except Exception as exc:  # noqa: BLE001
        logger.warning(f"Resend send failed: {exc}")
        raise HTTPException(status_code=502, detail="Could not send your enquiry right now. Please try again or email us directly.") from exc


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=False,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)
