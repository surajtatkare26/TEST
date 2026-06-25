from fastapi import FastAPI, APIRouter, HTTPException, Depends, Header
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import asyncio
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta

import bcrypt
import jwt
import resend


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Resend
RESEND_API_KEY = os.environ.get('RESEND_API_KEY', '').strip()
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev').strip()
NOTIFICATION_EMAIL = os.environ.get('NOTIFICATION_EMAIL', '').strip()
if RESEND_API_KEY:
    resend.api_key = RESEND_API_KEY

# Auth
JWT_SECRET = os.environ['JWT_SECRET']
JWT_ALGORITHM = "HS256"
JWT_EXPIRES_HOURS = 24 * 7  # 7 days
ADMIN_EMAIL = os.environ.get('ADMIN_EMAIL', '').strip().lower()
_ADMIN_PASSWORD_PLAIN = os.environ.get('ADMIN_PASSWORD', '')
# Pre-compute the bcrypt hash once at startup (cost = 12)
ADMIN_PASSWORD_HASH = (
    bcrypt.hashpw(_ADMIN_PASSWORD_PLAIN.encode('utf-8'), bcrypt.gensalt(rounds=12)).decode('utf-8')
    if _ADMIN_PASSWORD_PLAIN else ''
)

app = FastAPI(title="Vistara Gifts API")
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


# ---------- Models ----------
class ContactSubmission(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    full_name: str
    company_name: Optional[str] = ""
    email: EmailStr
    phone: str
    requirement_details: str
    source: str = "contact"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class ContactSubmissionCreate(BaseModel):
    full_name: str = Field(min_length=2, max_length=100)
    company_name: Optional[str] = Field(default="", max_length=150)
    email: EmailStr
    phone: str = Field(min_length=6, max_length=20)
    requirement_details: str = Field(min_length=5, max_length=2000)
    source: Optional[str] = "contact"


class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=1, max_length=200)


class LoginResponse(BaseModel):
    token: str
    email: EmailStr
    role: str = "admin"
    expires_in: int


class AdminUser(BaseModel):
    email: EmailStr
    role: str = "admin"


# ---------- Auth helpers ----------
def create_access_token(email: str) -> tuple[str, int]:
    expires_seconds = JWT_EXPIRES_HOURS * 3600
    payload = {
        "sub": email,
        "role": "admin",
        "exp": datetime.now(timezone.utc) + timedelta(seconds=expires_seconds),
        "iat": datetime.now(timezone.utc),
        "type": "access",
    }
    token = jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)
    return token, expires_seconds


def verify_password(plain: str, hashed: str) -> bool:
    if not (plain and hashed):
        return False
    try:
        return bcrypt.checkpw(plain.encode('utf-8'), hashed.encode('utf-8'))
    except Exception:
        return False


async def require_admin(authorization: Optional[str] = Header(default=None)) -> AdminUser:
    if not authorization or not authorization.lower().startswith("bearer "):
        raise HTTPException(status_code=401, detail="Not authenticated")
    token = authorization.split(" ", 1)[1].strip()
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Session expired. Please log in again.")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")
    if payload.get("type") != "access" or payload.get("role") != "admin":
        raise HTTPException(status_code=401, detail="Invalid token")
    email = (payload.get("sub") or "").lower()
    if email != ADMIN_EMAIL:
        raise HTTPException(status_code=401, detail="Account no longer authorised")
    return AdminUser(email=email, role="admin")


# ---------- Email helpers ----------
def _build_email_html(s: ContactSubmission) -> str:
    label = "Quote Request" if s.source == "quote" else "Contact Enquiry"
    safe_details = s.requirement_details.replace('<', '&lt;').replace('>', '&gt;').replace('\n', '<br/>')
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
            <tr><td style="color:#6B7280;width:140px;">Name</td><td><strong>{s.full_name}</strong></td></tr>
            <tr><td style="color:#6B7280;">Company</td><td>{s.company_name or '—'}</td></tr>
            <tr><td style="color:#6B7280;">Email</td><td><a href="mailto:{s.email}" style="color:#064E3B;">{s.email}</a></td></tr>
            <tr><td style="color:#6B7280;">Phone</td><td><a href="tel:{s.phone}" style="color:#064E3B;">{s.phone}</a></td></tr>
            <tr><td style="color:#6B7280;">Source</td><td>{s.source}</td></tr>
            <tr><td style="color:#6B7280;">Received</td><td>{s.created_at.strftime('%d %b %Y · %H:%M UTC')}</td></tr>
          </table>
          <div style="margin-top:24px;padding:16px;background:#FAF7F1;border-left:3px solid #D4AF37;border-radius:6px;">
            <div style="font-size:11px;letter-spacing:2px;color:#064E3B;text-transform:uppercase;margin-bottom:8px;">Requirement</div>
            <div style="font-size:14px;line-height:1.6;color:#111827;">{safe_details}</div>
          </div>
        </td></tr>
        <tr><td style="background:#F9FAFB;padding:16px 32px;color:#6B7280;font-size:12px;border-top:1px solid #E5E7EB;">
          Submitted via vistaragifts.com — reply directly to <strong>{s.email}</strong>.
        </td></tr>
      </table>
    </body></html>
    """


async def _send_notification_email(submission: ContactSubmission) -> Optional[str]:
    if not (RESEND_API_KEY and NOTIFICATION_EMAIL):
        logger.info("Email notification skipped (missing RESEND_API_KEY or NOTIFICATION_EMAIL).")
        return None
    label = "Quote Request" if submission.source == "quote" else "Enquiry"
    params = {
        "from": f"Vistara Gifts <{SENDER_EMAIL}>",
        "to": [NOTIFICATION_EMAIL],
        "reply_to": submission.email,
        "subject": f"New {label}: {submission.full_name}" + (f" — {submission.company_name}" if submission.company_name else ""),
        "html": _build_email_html(submission),
    }
    try:
        result = await asyncio.to_thread(resend.Emails.send, params)
        email_id = result.get("id") if isinstance(result, dict) else None
        logger.info(f"Notification email sent (id={email_id}) to {NOTIFICATION_EMAIL}")
        return email_id
    except Exception as exc:  # noqa: BLE001 - graceful, never fail submission
        logger.warning(f"Failed to send notification email: {exc}")
        return None


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "Vistara Gifts API is live"}


@api_router.get("/health")
async def health():
    return {"status": "ok", "service": "vistara-gifts", "email_configured": bool(RESEND_API_KEY and NOTIFICATION_EMAIL)}


# ---- Auth ----
@api_router.post("/auth/login", response_model=LoginResponse)
async def auth_login(payload: LoginRequest):
    if not (ADMIN_EMAIL and ADMIN_PASSWORD_HASH):
        raise HTTPException(status_code=500, detail="Admin credentials not configured on server")
    email_in = payload.email.strip().lower()
    if email_in != ADMIN_EMAIL or not verify_password(payload.password, ADMIN_PASSWORD_HASH):
        # Constant-ish response (don't leak which field was wrong)
        raise HTTPException(status_code=401, detail="Invalid email or password")
    token, expires_in = create_access_token(email_in)
    return LoginResponse(token=token, email=email_in, role="admin", expires_in=expires_in)


@api_router.get("/auth/me", response_model=AdminUser)
async def auth_me(user: AdminUser = Depends(require_admin)):
    return user


# ---- Contact ----
@api_router.post("/contact", response_model=ContactSubmission)
async def create_contact_submission(payload: ContactSubmissionCreate):
    submission = ContactSubmission(
        full_name=payload.full_name.strip(),
        company_name=(payload.company_name or "").strip(),
        email=payload.email,
        phone=payload.phone.strip(),
        requirement_details=payload.requirement_details.strip(),
        source=(payload.source or "contact").strip().lower(),
    )
    doc = submission.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.contact_submissions.insert_one(doc)
    asyncio.create_task(_send_notification_email(submission))
    return submission


@api_router.get("/contact/submissions", response_model=List[ContactSubmission])
async def list_contact_submissions(limit: int = 200, user: AdminUser = Depends(require_admin)):
    items = await db.contact_submissions.find({}, {"_id": 0}).sort("created_at", -1).to_list(limit)
    for it in items:
        if isinstance(it.get('created_at'), str):
            try:
                it['created_at'] = datetime.fromisoformat(it['created_at'])
            except Exception:
                it['created_at'] = datetime.now(timezone.utc)
    return items


@api_router.get("/contact/stats")
async def submission_stats(user: AdminUser = Depends(require_admin)):
    total = await db.contact_submissions.count_documents({})
    quote = await db.contact_submissions.count_documents({"source": "quote"})
    contact = await db.contact_submissions.count_documents({"source": "contact"})
    return {"total": total, "quote": quote, "contact": contact}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
