import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API_BASE = `${BACKEND_URL}/api`;
const TOKEN_KEY = "vg_admin_token";

export const api = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
});

// Attach Authorization header automatically if a token exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const setToken = (t) => {
  if (t) localStorage.setItem(TOKEN_KEY, t);
  else localStorage.removeItem(TOKEN_KEY);
};
export const getToken = () => localStorage.getItem(TOKEN_KEY);

// Public endpoints
export const submitContact = (data) => api.post("/contact", data).then((r) => r.data);

// Admin (Bearer required)
export const fetchSubmissions = () => api.get("/contact/submissions").then((r) => r.data);
export const fetchStats = () => api.get("/contact/stats").then((r) => r.data);

// Auth
export const login = (email, password) =>
  api.post("/auth/login", { email, password }).then((r) => r.data);
export const fetchMe = () => api.get("/auth/me").then((r) => r.data);

// Vistara Gifts catalogue PDF — 2026 edition
export const CATALOGUE_PDF_URL = "https://customer-assets.emergentagent.com/job_vistara-gifts/artifacts/sf0hnyvi_VISTARA%20GIFTS%20CATLOUGE%202026.pdf";
