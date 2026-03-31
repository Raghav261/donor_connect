// routes/matches.js
// ─────────────────────────────────────────────
//  This file contains the AI Matching Algorithm
// ─────────────────────────────────────────────
const express = require("express");
const Match   = require("../models/Match");
const Donor   = require("../models/Donor");
const Patient = require("../models/Patient");
const router  = express.Router();

// ── AI Matching Algorithm ───────────────────
// This function calculates how compatible a donor and patient are.
// Returns a score from 0–100 and a breakdown of each factor.

function calculateCompatibility(donor, patient) {
  let score = 0;
  const breakdown = { bloodScore: 0, hlaScore: 0, locationScore: 0, urgencyBonus: 0 };

  // 1. Blood type compatibility (40 points max)
  const blood = {
    "O-":  ["A+","A-","B+","B-","AB+","AB-","O+","O-"],
    "O+":  ["A+","B+","AB+","O+"],
    "A-":  ["A+","A-","AB+","AB-"],
    "A+":  ["A+","AB+"],
    "B-":  ["B+","B-","AB+","AB-"],
    "B+":  ["B+","AB+"],
    "AB-": ["AB+","AB-"],
    "AB+": ["AB+"],
  };
  if (blood[donor.bloodType]?.includes(patient.bloodType)) {
    breakdown.bloodScore = 40;
    score += 40;
  } else if (donor.bloodType === patient.bloodType) {
    breakdown.bloodScore = 35;
    score += 35;
  }

  // 2. HLA (tissue type) compatibility (40 points max)
  if (donor.hlaType && patient.hlaType) {
    if (donor.hlaType.trim() === patient.hlaType.trim()) {
      breakdown.hlaScore = 40;
      score += 40;
    } else {
      // Partial HLA match — count matching alleles
      const dAlleles = donor.hlaType.split(",").map(a => a.trim());
      const pAlleles = patient.hlaType.split(",").map(a => a.trim());
      const matches  = dAlleles.filter(a => pAlleles.includes(a)).length;
      const partialScore = Math.round((matches / Math.max(dAlleles.length, 1)) * 30);
      breakdown.hlaScore = partialScore;
      score += partialScore;
    }
  } else {
    // No HLA data — give a neutral middle score
    breakdown.hlaScore = 15;
    score += 15;
  }

  // 3. Location proximity (15 points max)
  if (donor.city.toLowerCase() === patient.city.toLowerCase()) {
    breakdown.locationScore = 15;
    score += 15;
  } else {
    breakdown.locationScore = 5;
    score += 5;
  }

  // 4. Urgency bonus (5 points)
  if (patient.urgency === "urgent") {
    breakdown.urgencyBonus = 5;
    score += 5;
  }

  return { score: Math.min(100, score), ...breakdown };
}

// ── Pick resources based on city ────────────
function getResources(city) {
  const resources = {
    Mumbai:    { lab: "Apollo Diagnostics, Bandra",       doctor: "Dr. Meera Sharma (+91-98201-11234)", hospital: "Kokilaben Dhirubhai Ambani Hospital" },
    Delhi:     { lab: "SRL Diagnostics, Connaught Place", doctor: "Dr. Rakesh Gupta (+91-98111-22345)",  hospital: "AIIMS New Delhi" },
    Bengaluru: { lab: "Thyrocare, Indiranagar",           doctor: "Dr. Priya Nair (+91-98441-33456)",   hospital: "Manipal Hospital Bengaluru" },
    Mohali:    { lab: "Dr Lal PathLabs, Phase 7",         doctor: "Dr. Sunita Verma (+91-98141-44567)",  hospital: "Fortis Hospital Mohali" },
    Chennai:   { lab: "Metropolis Healthcare, Anna Nagar",doctor: "Dr. Anil Kumar (+91-98401-55678)",   hospital: "Apollo Hospital Chennai" },
    Hyderabad: { lab: "Vijaya Diagnostics, Jubilee Hills", doctor: "Dr. Kavitha Reddy (+91-98481-66789)",hospital: "KIMS Hospital Hyderabad" },
    Kolkata:   { lab: "Suraksha Diagnostics, Salt Lake",  doctor: "Dr. Subhash Bose (+91-98301-77890)",  hospital: "Medica Superspecialty Hospital" },
    Pune:      { lab: "Neuberg Diagnostics, Kothrud",     doctor: "Dr. Anjali Kulkarni (+91-98221-88901)",hospital: "Ruby Hall Clinic Pune" },
  };
  return resources[city] || {
    lab:      "Local Diagnostics Centre",
    doctor:   "Dr. Assigned Doctor (Contact hospital)",
    hospital: "Government Medical College Hospital",
  };
}

// ── Run AI Match ────────────────────────────
// POST /api/matches/run-ai-match
// This is the main endpoint the frontend calls to trigger AI matching
router.post("/run-ai-match", async (req, res) => {
  try {
    const availableDonors   = await Donor.find({ available: true, matched: false });
    const unmatchedPatients = await Patient.find({ matched: false });

    if (!availableDonors.length)   return res.status(400).json({ error: "No available donors" });
    if (!unmatchedPatients.length) return res.status(400).json({ error: "No unmatched patients" });

    let bestMatch = null;
    let bestScore = 0;
    let bestDonor   = null;
    let bestPatient = null;

    // Compare every donor with every patient and find the best pair
    for (const donor of availableDonors) {
      for (const patient of unmatchedPatients) {
        // Skip if already matched
        const alreadyMatched = await Match.findOne({ donor: donor._id, patient: patient._id });
        if (alreadyMatched) continue;

        const result = calculateCompatibility(donor, patient);

        // Prioritize urgent patients (they jump the queue)
        const effectiveScore = patient.urgency === "urgent"
          ? result.score + 10
          : result.score;

        if (effectiveScore > bestScore) {
          bestScore   = effectiveScore;
          bestMatch   = result;
          bestDonor   = donor;
          bestPatient = patient;
        }
      }
    }

    if (!bestDonor || !bestPatient) {
      return res.status(404).json({ error: "No suitable matches found at this time" });
    }

    const resources = getResources(bestDonor.city);
    const status    = bestPatient.urgency === "urgent" ? "urgent" : "pending";

    // Save match to database
    const match = new Match({
      donor:   bestDonor._id,
      patient: bestPatient._id,
      compatibilityScore: bestMatch.score,
      bloodScore:    bestMatch.bloodScore,
      hlaScore:      bestMatch.hlaScore,
      locationScore: bestMatch.locationScore,
      urgencyBonus:  bestMatch.urgencyBonus,
      status,
      recommendedLab:      resources.lab,
      recommendedDoctor:   resources.doctor,
      recommendedHospital: resources.hospital,
      meetingLocation:     `${bestDonor.city} (Common location selected by AI)`,
      appointmentDate:     new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
      donorNotified:   true,
      patientNotified: true,
      aiNotes: `AI matched based on ${bestMatch.bloodScore}pt blood compatibility, ${bestMatch.hlaScore}pt HLA match, ${bestMatch.locationScore}pt location score.`,
    });

    await match.save();

    // Return the populated match
    const populated = await Match.findById(match._id)
      .populate("donor",   "-password")
      .populate("patient", "-password");

    res.status(201).json({
      message: "✅ AI match found!",
      match: populated,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── GET all matches ─────────────────────────
router.get("/", async (req, res) => {
  try {
    const matches = await Match.find()
      .populate("donor",   "-password")
      .populate("patient", "-password")
      .sort({ createdAt: -1 });
    res.json(matches);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── GET single match ────────────────────────
router.get("/:id", async (req, res) => {
  try {
    const match = await Match.findById(req.params.id)
      .populate("donor",   "-password")
      .populate("patient", "-password");
    if (!match) return res.status(404).json({ error: "Match not found" });
    res.json(match);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── Confirm a match ─────────────────────────
// PATCH /api/matches/:id/confirm
router.patch("/:id/confirm", async (req, res) => {
  try {
    const match = await Match.findById(req.params.id);
    if (!match) return res.status(404).json({ error: "Match not found" });

    match.status = "matched";
    await match.save();

    // Mark donor and patient as matched
    await Donor.findByIdAndUpdate(match.donor,   { matched: true, available: false });
    await Patient.findByIdAndUpdate(match.patient,{ matched: true });

    res.json({ message: "Match confirmed!", match });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── Reject a match ──────────────────────────
router.patch("/:id/reject", async (req, res) => {
  try {
    const match = await Match.findByIdAndUpdate(
      req.params.id,
      { status: "rejected" },
      { new: true }
    );
    res.json({ message: "Match rejected", match });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;