const express = require("express");
const router = express.Router();
const Plan = require("../models/Plan");

// GET all plans
router.get("/", async (req, res) => {
  try {
    const plans = await Plan.find().sort({ createdAt: -1 });
    res.json(plans);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST new plan (robust + validated)
router.post("/", async (req, res) => {
  try {
    const { name, plot, rooms } = req.body;

    // Basic validation
    if (!name || !plot || !plot.width || !plot.height || !Array.isArray(rooms)) {
      return res.status(400).json({ message: "Invalid plan data" });
    }

    // Ensure every room has required fields
    const normalizedRooms = rooms.map((room, index) => ({
      name: room.name || `Room ${index + 1}`,
      width: Number(room.width),
      height: Number(room.height),
    }));

    const plan = new Plan({
      name,
      plot: {
        width: Number(plot.width),
        height: Number(plot.height),
      },
      rooms: normalizedRooms,
    });

    const savedPlan = await plan.save();
    res.status(201).json(savedPlan);
  } catch (err) {
    console.error("❌ Save plan failed:", err.message);
    res.status(400).json({ message: err.message });
  }
});

// DELETE plan
router.delete("/:id", async (req, res) => {
  try {
    await Plan.findByIdAndDelete(req.params.id);
    res.json({ message: "Plan deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
