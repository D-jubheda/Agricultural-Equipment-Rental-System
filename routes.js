const express = require("express");
const router = express.Router();

// GET /api/equipment - Get all agricultural equipment
router.get("/equipment", (req, res) => {
  res.json({
    message: "Fetched equipment list",
    categories: ["Tractors", "Harvesters", "Rotavators", "Seed Drills", "Sprayers", "Water Pumps"]
  });
});

// POST /api/bookings - Create a new equipment rental booking
router.post("/bookings", (req, res) => {
  const { equipmentId, durationDays, dailyRate, fieldAddress } = req.body;
  const totalCost = durationDays * dailyRate;
  res.status(201).json({
    bookingStatus: "PENDING",
    equipmentId,
    durationDays,
    fieldAddress,
    totalCost
  });
});

module.exports = router;