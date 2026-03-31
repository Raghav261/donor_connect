// routes/donors.js
const express = require("express");
const Donor   = require("../models/Donor");
const router  = express.Router();

// GET all donors
router.get("/", async (req, res) => {
  try {
    const donors = await Donor.find().select("-password");
    res.json(donors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET available donors only
router.get("/available", async (req, res) => {
  try {
    const donors = await Donor.find({ available: true, matched: false }).select("-password");
    res.json(donors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single donor by ID
router.get("/:id", async (req, res) => {
  try {
    const donor = await Donor.findById(req.params.id).select("-password");
    if (!donor) return res.status(404).json({ error: "Donor not found" });
    res.json(donor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE donor availability
router.patch("/:id/availability", async (req, res) => {
  try {
    const { available } = req.body;
    const donor = await Donor.findByIdAndUpdate(
      req.params.id,
      { available },
      { new: true }
    ).select("-password");
    res.json({ message: "Availability updated", donor });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE donor
router.delete("/:id", async (req, res) => {
  try {
    await Donor.findByIdAndDelete(req.params.id);
    res.json({ message: "Donor deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;