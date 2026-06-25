"""Backend tests for Vistara Gifts API — includes auth + contact flows."""
import os
import requests
import pytest

BASE_URL = os.environ["REACT_APP_BACKEND_URL"].rstrip("/")
API = f"{BASE_URL}/api"

ADMIN_EMAIL = "connect@vistaragifts.com"
ADMIN_PASSWORD = "Suraj@23"


@pytest.fixture
def s():
    sess = requests.Session()
    sess.headers.update({"Content-Type": "application/json"})
    return sess


@pytest.fixture
def token(s):
    r = s.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD}, timeout=30)
    assert r.status_code == 200, r.text
    return r.json()["token"]


@pytest.fixture
def auth_s(s, token):
    s.headers.update({"Authorization": f"Bearer {token}"})
    return s


# ---------- Health ----------
def test_health(s):
    r = s.get(f"{API}/health", timeout=30)
    assert r.status_code == 200
    assert r.json().get("status") == "ok"


# ---------- Auth ----------
class TestAuth:
    def test_login_valid(self, s):
        r = s.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD}, timeout=30)
        assert r.status_code == 200, r.text
        data = r.json()
        assert "token" in data and isinstance(data["token"], str) and len(data["token"]) > 20
        assert data["email"] == ADMIN_EMAIL
        assert data["role"] == "admin"
        assert isinstance(data["expires_in"], int) and data["expires_in"] > 0

    def test_login_wrong_password(self, s):
        r = s.post(f"{API}/auth/login", json={"email": ADMIN_EMAIL, "password": "wrong-pass"}, timeout=30)
        assert r.status_code == 401
        assert r.json().get("detail") == "Invalid email or password"

    def test_login_wrong_email(self, s):
        r = s.post(f"{API}/auth/login", json={"email": "nobody@vistaragifts.com", "password": ADMIN_PASSWORD}, timeout=30)
        assert r.status_code == 401
        assert r.json().get("detail") == "Invalid email or password"

    def test_login_missing_email(self, s):
        r = s.post(f"{API}/auth/login", json={"password": ADMIN_PASSWORD}, timeout=30)
        assert r.status_code == 422

    def test_login_malformed_email(self, s):
        r = s.post(f"{API}/auth/login", json={"email": "not-an-email", "password": "x"}, timeout=30)
        assert r.status_code == 422

    def test_me_no_token(self, s):
        r = s.get(f"{API}/auth/me", timeout=30)
        assert r.status_code == 401

    def test_me_with_token(self, auth_s):
        r = auth_s.get(f"{API}/auth/me", timeout=30)
        assert r.status_code == 200
        data = r.json()
        assert data["email"] == ADMIN_EMAIL
        assert data["role"] == "admin"

    def test_me_garbage_token(self, s):
        s.headers.update({"Authorization": "Bearer not.a.real.jwt"})
        r = s.get(f"{API}/auth/me", timeout=30)
        assert r.status_code == 401

    def test_me_wrong_scheme(self, s):
        s.headers.update({"Authorization": "Basic abcdef"})
        r = s.get(f"{API}/auth/me", timeout=30)
        assert r.status_code == 401


# ---------- Protected endpoints ----------
class TestProtected:
    def test_submissions_without_token(self, s):
        r = s.get(f"{API}/contact/submissions", timeout=30)
        assert r.status_code == 401

    def test_submissions_with_token(self, auth_s):
        r = auth_s.get(f"{API}/contact/submissions", timeout=30)
        assert r.status_code == 200
        assert isinstance(r.json(), list)

    def test_stats_without_token(self, s):
        r = s.get(f"{API}/contact/stats", timeout=30)
        assert r.status_code == 401

    def test_stats_with_token(self, auth_s):
        r = auth_s.get(f"{API}/contact/stats", timeout=30)
        assert r.status_code == 200
        data = r.json()
        for k in ("total", "quote", "contact"):
            assert k in data and isinstance(data[k], int)
        assert data["total"] >= data["quote"]
        assert data["total"] >= data["contact"]


# ---------- Public contact endpoint ----------
class TestContact:
    def test_create_contact_public_no_auth(self, s):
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
        return data["id"]

    def test_create_then_verify_in_protected_list(self, s, auth_s):
        payload = {
            "full_name": "TEST Persist Check",
            "company_name": "TEST Co",
            "email": "test_persist@example.com",
            "phone": "+919876543200",
            "requirement_details": "Persistence verification flow",
            "source": "contact",
        }
        r = s.post(f"{API}/contact", json=payload, timeout=30)
        assert r.status_code == 200
        new_id = r.json()["id"]

        r2 = auth_s.get(f"{API}/contact/submissions", timeout=30)
        assert r2.status_code == 200
        items = r2.json()
        assert any(it["id"] == new_id for it in items)

    def test_contact_invalid_email(self, s):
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

    def test_contact_missing_required(self, s):
        r = s.post(f"{API}/contact", json={"email": "ok@example.com"}, timeout=30)
        assert r.status_code == 422
