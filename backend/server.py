from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="Vistara Gifts API")
api_router = APIRouter(prefix="/api")


# ---------- Models ----------
class ContactSubmission(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    full_name: str
    company_name: Optional[str] = ""
    email: EmailStr
    phone: str
    requirement_details: str
    source: str = "contact"  # contact | quote
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class ContactSubmissionCreate(BaseModel):
    full_name: str = Field(min_length=2, max_length=100)
    company_name: Optional[str] = Field(default="", max_length=150)
    email: EmailStr
    phone: str = Field(min_length=6, max_length=20)
    requirement_details: str = Field(min_length=5, max_length=2000)
    source: Optional[str] = "contact"


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "Vistara Gifts API is live"}


@api_router.get("/health")
async def health():
    return {"status": "ok", "service": "vistara-gifts"}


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
    return submission


@api_router.get("/contact/submissions", response_model=List[ContactSubmission])
async def list_contact_submissions(limit: int = 200):
    items = await db.contact_submissions.find({}, {"_id": 0}).sort("created_at", -1).to_list(limit)
    for it in items:
        if isinstance(it.get('created_at'), str):
            try:
                it['created_at'] = datetime.fromisoformat(it['created_at'])
            except Exception:
                it['created_at'] = datetime.now(timezone.utc)
    return items


@api_router.get("/contact/stats")
async def submission_stats():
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

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
