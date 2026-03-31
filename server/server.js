// ─────────────────────────────────────────────
//  DonorConnect  |  Backend Server  |  server.js
// ─────────────────────────────────────────────
const express    = require("express");
const mongoose   = require("mongoose");
const cors       = require("cors");
const dotenv     = require("dotenv");

dotenv.config();

const app = express();

// ── Middleware ──────────────────────────────
app.use(cors());
app.use(express.json());

// ── Database Connection ─────────────────────
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/donorconnect";

mongoose.connect(MONGO_URI)
  .then(() => console.log("✅  MongoDB connected successfully"))
  .catch((err) => console.error("❌  MongoDB connection error:", err));

// ── Routes ──────────────────────────────────
const donorRoutes   = require("./routes/donors");
const patientRoutes = require("./routes/patients");
const matchRoutes   = require("./routes/matches");
const authRoutes    = require("./routes/auth");

app.use("/api/auth", authRoutes);

// app.use("/api/donors", donorRoutes);
// app.use("/api/patients", patientRoutes);
// app.use("/api/matches", matchRoutes);

/*app.use("/api/auth",     authRoutes);
app.use("/api/donors",   donorRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/matches",  matchRoutes);*/

// ── Health Check ────────────────────────────
app.get("/", (req, res) => {
  res.json({
    message: "🩸 DonorConnect API is running",
    version: "1.0.0",
    endpoints: {
      auth:     "/api/auth",
      donors:   "/api/donors",
      patients: "/api/patients",
      matches:  "/api/matches",
    },
  });
});

// ── Start Server ────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀  Server running on http://localhost:${PORT}`);
});