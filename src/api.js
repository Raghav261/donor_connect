// src/api.js
// ─────────────────────────────────────────────────────────────
//  All functions to talk to your backend server from the frontend
// ─────────────────────────────────────────────────────────────
import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api" });

// Attach token to every request automatically
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

// ── Auth ─────────────────────────────────────
export const registerDonor   = (data) => API.post("/auth/register/donor",   data);
export const registerPatient = (data) => API.post("/auth/register/patient", data);
export const login           = (data) => API.post("/auth/login",            data);

// ── Donors ───────────────────────────────────
export const getAllDonors       = ()       => API.get("/donors");
export const getAvailableDonors = ()       => API.get("/donors/available");
export const updateAvailability = (id, v)  => API.patch(`/donors/${id}/availability`, { available: v });

// ── Patients ─────────────────────────────────
export const getAllPatients  = ()     => API.get("/patients");
export const getUrgent       = ()     => API.get("/patients/urgent");
export const updateUrgency   = (id,u) => API.patch(`/patients/${id}/urgency`, { urgency: u });

// ── Matches ──────────────────────────────────
export const getAllMatches  = ()   => API.get("/matches");
export const runAIMatch    = ()   => API.post("/matches/run-ai-match");
export const confirmMatch  = (id) => API.patch(`/matches/${id}/confirm`);
export const rejectMatch   = (id) => API.patch(`/matches/${id}/reject`);