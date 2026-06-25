"""Backend tests for Vistara Gifts API"""
import os
import requests
import pytest

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://vistara-gifts.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture
def s():
    sess = requests.Session()
    sess.headers.update({"Content-Type": "application/json"})
    return sess


def test_health(s):
    r = s.get(f"{API}/health", timeout=30)
    assert r.status_code == 200
    data = r.json()
    assert data.get("status") == "ok"


def test_create_contact_valid_and_persist(s):
    payload = {
        "full_name": "TEST Aarav Mehta",
        "company_name": "TEST Acme",
        "email": "test_aarav@example.com",
        "phone": "+91 9876543210",
        "requirement_details": "Need 100 welcome kits with notebook bottle lanyard branding",
        "source": "quote",
    }
    r = s.post(f"{API}/contact", json=payload, timeout=30)
    assert r.status_code == 200, r.text
    data = r.json()
    assert data["full_name"] == payload["full_name"]
    assert data["email"] == payload["email"]
    assert data["source"] == "quote"
    assert "id" in data and len(data["id"]) > 0
    assert "created_at" in data

    # verify persisted in list
    r2 = s.get(f"{API}/contact/submissions", timeout=30)
    assert r2.status_code == 200
    items = r2.json()
    assert isinstance(items, list)
    assert any(it["id"] == data["id"] for it in items)


def test_contact_invalid_email(s):
    payload = {
        "full_name": "TEST Bad Email",
        "company_name": "TEST",
        "email": "not-an-email",
        "phone": "+919876543210",
        "requirement_details": "Some sufficient detail here",
        "source": "contact",
    }
    r = s.post(f"{API}/contact", json=payload, timeout=30)
    assert r.status_code == 422


def test_contact_missing_required(s):
    payload = {"email": "ok@example.com"}
    r = s.post(f"{API}/contact", json=payload, timeout=30)
    assert r.status_code == 422


def test_contact_stats(s):
    r = s.get(f"{API}/contact/stats", timeout=30)
    assert r.status_code == 200
    data = r.json()
    for k in ["total", "quote", "contact"]:
        assert k in data
        assert isinstance(data[k], int)
    assert data["total"] >= data["quote"]
    assert data["total"] >= data["contact"]


def test_submissions_sorted_desc(s):
    # create two and check order
    base = {
        "full_name": "TEST Sort A",
        "company_name": "TEST",
        "email": "sorta@example.com",
        "phone": "+919999999999",
        "requirement_details": "Some details for sort test A",
        "source": "contact",
    }
    a = s.post(f"{API}/contact", json=base, timeout=30).json()
    base["full_name"] = "TEST Sort B"
    base["email"] = "sortb@example.com"
    b = s.post(f"{API}/contact", json=base, timeout=30).json()
    items = s.get(f"{API}/contact/submissions", timeout=30).json()
    idx_a = next((i for i, it in enumerate(items) if it["id"] == a["id"]), -1)
    idx_b = next((i for i, it in enumerate(items) if it["id"] == b["id"]), -1)
    assert idx_a != -1 and idx_b != -1
    assert idx_b < idx_a  # B was created after A, so should come first
