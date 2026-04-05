const express = require("express");
const router = express.Router();
const Slot = require("../models/Slot");

// ================= GET ALL SLOTS =================
router.get("/", async (req, res) => {
  try {
    const slots = await Slot.find();
    res.json(slots);
  } catch (error) {
    res.status(500).json({ message: "Error fetching slots" });
  }
});

// ================= GET SLOTS BY LOCATION =================
router.get("/location/:locationId", async (req, res) => {
  try {

    const { locationId } = req.params;

    const slots = await Slot.find({
      location: locationId
    });

    res.json(slots);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching slots by location" });
  }
});

module.exports = router;