import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || ""; // empty on Vercel → relative /api
export const API_BASE = `${BACKEND_URL}/api`;

export const api = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
});

export const submitContact = (data) => api.post("/contact", data).then((r) => r.data);

// Vistara Gifts catalogue PDF — 2026 edition
export const CATALOGUE_PDF_URL = "/DUMMY.pdf";
