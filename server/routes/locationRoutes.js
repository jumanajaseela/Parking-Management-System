const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const {
  createLocation,
  getLocations,
  getLocationById,
  updateLocation,
  deleteLocation
} = require("../controllers/locationController");


// ADMIN ONLY
router.post("/", protect, adminOnly, createLocation);
router.put("/:id", protect, adminOnly, updateLocation);
router.delete("/:id", protect, adminOnly, deleteLocation);

// USERS
router.get("/", getLocations);
router.get("/:id", getLocationById);

module.exports = router;