"""
Vercel Python serverless function — POST /api/contact

Validates the payload, then sends a notification email via Resend.
Stateless: no DB writes, no auth.

Required environment variables (set in Vercel → Project → Settings → Environment Variables):
    RESEND_API_KEY        Your Resend API key (re_...)
    SENDER_EMAIL          From address on a verified domain (e.g. notifications@vistaragifts.com)
    NOTIFICATION_EMAIL    Where enquiries are delivered (e.g. connect@vistaragifts.com)
"""
from http.server import BaseHTTPRequestHandler
import json
import os
import re

import resend

RESEND_API_KEY = os.environ.get("RESEND_API_KEY", "").strip()
SENDER_EMAIL = os.environ.get("SENDER_EMAIL", "onboarding@resend.dev").strip()
NOTIFICATION_EMAIL = os.environ.get("NOTIFICATION_EMAIL", "").strip()

if RESEND_API_KEY:
    resend.api_key = RESEND_API_KEY


EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")


def _build_html(p: dict, label: str) -> str:
    safe_details = (
        (p.get("requirement_details") or "")
        .replace("<", "&lt;").replace(">", "&gt;").replace("\n", "<br/>")
    )
    company = p.get("company_name") or "—"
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
            <tr><td style="color:#6B7280;width:140px;">Name</td><td><strong>{p.get('full_name','')}</strong></td></tr>
            <tr><td style="color:#6B7280;">Company</td><td>{company}</td></tr>
            <tr><td style="color:#6B7280;">Email</td><td><a href="mailto:{p.get('email','')}" style="color:#064E3B;">{p.get('email','')}</a></td></tr>
            <tr><td style="color:#6B7280;">Phone</td><td><a href="tel:{p.get('phone','')}" style="color:#064E3B;">{p.get('phone','')}</a></td></tr>
            <tr><td style="color:#6B7280;">Source</td><td>{p.get('source','contact')}</td></tr>
          </table>
          <div style="margin-top:24px;padding:16px;background:#FAF7F1;border-left:3px solid #D4AF37;border-radius:6px;">
            <div style="font-size:11px;letter-spacing:2px;color:#064E3B;text-transform:uppercase;margin-bottom:8px;">Requirement</div>
            <div style="font-size:14px;line-height:1.6;color:#111827;">{safe_details}</div>
          </div>
        </td></tr>
        <tr><td style="background:#F9FAFB;padding:16px 32px;color:#6B7280;font-size:12px;border-top:1px solid #E5E7EB;">
          Submitted via vistaragifts.com — reply directly to <strong>{p.get('email','')}</strong>.
        </td></tr>
      </table>
    </body></html>
    """


class handler(BaseHTTPRequestHandler):
    # --- helpers ---
    def _send_json(self, status: int, payload: dict) -> None:
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    # --- routes ---
    def do_OPTIONS(self):  # noqa: N802
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def do_POST(self):  # noqa: N802
        # --- parse body ---
        try:
            length = int(self.headers.get("Content-Length", "0") or 0)
            raw = self.rfile.read(length).decode("utf-8") if length else ""
            data = json.loads(raw) if raw else {}
        except (ValueError, json.JSONDecodeError):
            self._send_json(400, {"detail": "Invalid JSON payload"})
            return
        if not isinstance(data, dict):
            self._send_json(400, {"detail": "Invalid payload"})
            return

        # --- validate ---
        full_name = (data.get("full_name") or "").strip()
        company_name = (data.get("company_name") or "").strip()
        email = (data.get("email") or "").strip()
        phone = (data.get("phone") or "").strip()
        requirement_details = (data.get("requirement_details") or "").strip()
        source = (data.get("source") or "contact").strip().lower()

        if len(full_name) < 2 or len(full_name) > 100:
            self._send_json(422, {"detail": "Please enter your full name."})
            return
        if not EMAIL_RE.match(email):
            self._send_json(422, {"detail": "Please enter a valid email address."})
            return
        if len(phone) < 6 or len(phone) > 20:
            self._send_json(422, {"detail": "Please enter a valid phone number."})
            return
        if len(requirement_details) < 5 or len(requirement_details) > 2000:
            self._send_json(422, {"detail": "Please share a few details about your requirement."})
            return
        if len(company_name) > 150:
            self._send_json(422, {"detail": "Company name is too long."})
            return

        # --- check config ---
        if not (RESEND_API_KEY and NOTIFICATION_EMAIL):
            self._send_json(503, {"detail": "Email service is not configured."})
            return

        # --- send ---
        label = "Quote Request" if source == "quote" else "Contact Enquiry"
        payload = {
            "full_name": full_name,
            "company_name": company_name,
            "email": email,
            "phone": phone,
            "requirement_details": requirement_details,
            "source": source,
        }
        subject = f"New {label}: {full_name}" + (f" — {company_name}" if company_name else "")
        params = {
            "from": f"Vistara Gifts <{SENDER_EMAIL}>",
            "to": [NOTIFICATION_EMAIL],
            "reply_to": email,
            "subject": subject,
            "html": _build_html(payload, label),
        }
        try:
            result = resend.Emails.send(params)
            email_id = result.get("id") if isinstance(result, dict) else None
            self._send_json(200, {"ok": True, "email_id": email_id})
        except Exception as exc:  # noqa: BLE001
            print(f"Resend send failed: {exc}")
            self._send_json(502, {"detail": "Could not send your enquiry right now. Please try again or email us directly."})
