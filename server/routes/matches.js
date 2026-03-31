// routes/patients.js
const express = require("express");
const Patient = require("../models/Patient");
const router  = express.Router();

// GET all patients
router.get("/", async (req, res) => {
  try {
    const patients = await Patient.find().select("-password");
    res.json(patients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET urgent patients only
router.get("/urgent", async (req, res) => {
  try {
    const patients = await Patient.find({ urgency: "urgent", matched: false }).select("-password");
    res.json(patients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single patient
router.get("/:id", async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id).select("-password");
    if (!patient) return res.status(404).json({ error: "Patient not found" });
    res.json(patient);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE urgency
router.patch("/:id/urgency", async (req, res) => {
  try {
    const { urgency } = req.body;
    const patient = await Patient.findByIdAndUpdate(
      req.params.id,
      { urgency },
      { new: true }
    ).select("-password");
    res.json({ message: "Urgency updated", patient });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE patient
router.delete("/:id", async (req, res) => {
  try {
    await Patient.findByIdAndDelete(req.params.id);
    res.json({ message: "Patient deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;