import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API_BASE = `${BACKEND_URL}/api`;

export const api = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
});

export const submitContact = (data) => api.post("/contact", data).then((r) => r.data);
export const fetchSubmissions = () => api.get("/contact/submissions").then((r) => r.data);
export const fetchStats = () => api.get("/contact/stats").then((r) => r.data);

// Placeholder catalogue URL — replace with real PDF link later
export const CATALOGUE_PDF_URL = "https://www.africau.edu/images/default/sample.pdf";
