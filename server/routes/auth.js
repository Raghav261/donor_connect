// routes/auth.js
const express  = require("express");
const bcrypt   = require("bcryptjs");
const jwt      = require("jsonwebtoken");
const Donor    = require("../models/Donor");
const Patient  = require("../models/Patient");

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "donorconnect_secret_key_2024";

// ── Register Donor ──────────────────────────
// POST /api/auth/register/donor
router.post("/register/donor", async (req, res) => {
  try {
    const { name, email, phone, age, bloodType, hlaType, city, password, weight } = req.body;

    // Check if email already exists
    const existing = await Donor.findOne({ email });
    if (existing) return res.status(400).json({ error: "Email already registered" });

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const donor = new Donor({
      name, email, phone, age, bloodType,
      hlaType: hlaType || "",
      city, password: hashedPassword, weight,
    });

    await donor.save();

    const token = jwt.sign({ id: donor._id, role: "donor" }, JWT_SECRET, { expiresIn: "7d" });

    res.status(201).json({
      message: "Donor registered successfully!",
      token,
      user: { id: donor._id, name: donor.name, email: donor.email, role: "donor" },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── Register Patient ────────────────────────
// POST /api/auth/register/patient
router.post("/register/patient", async (req, res) => {
  try {
    const { name, email, phone, age, bloodType, hlaType, city, disease, password, urgency } = req.body;

    const existing = await Patient.findOne({ email });
    if (existing) return res.status(400).json({ error: "Email already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const patient = new Patient({
      name, email, phone, age, bloodType,
      hlaType: hlaType || "",
      city, disease, password: hashedPassword,
      urgency: urgency || "medium",
    });

    await patient.save();

    const token = jwt.sign({ id: patient._id, role: "patient" }, JWT_SECRET, { expiresIn: "7d" });

    res.status(201).json({
      message: "Patient registered successfully!",
      token,
      user: { id: patient._id, name: patient.name, email: patient.email, role: "patient" },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── Login ───────────────────────────────────
// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, password, role } = req.body;

    let user = null;
    if (role === "donor") {
      user = await Donor.findOne({ email });
    } else {
      user = await Patient.findOne({ email });
    }

    if (!user) return res.status(404).json({ error: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ error: "Invalid password" });

    const token = jwt.sign({ id: user._id, role }, JWT_SECRET, { expiresIn: "7d" });

    res.json({
      message: "Login successful",
      token,
      user: { id: user._id, name: user.name, email: user.email, role },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;