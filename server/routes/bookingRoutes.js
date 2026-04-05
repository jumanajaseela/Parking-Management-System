const express = require("express");
const router = express.Router();

const { createBooking, getBookings, getAllBookings } = require("../controllers/bookingController");

const protect = require("../middleware/authMiddleware");

// ================= CREATE BOOKING =================
router.post("/", protect, createBooking);

// ================= USER BOOKING HISTORY =================
router.get("/history", protect, getBookings);

// ================= ADMIN VIEW ALL BOOKINGS =================
router.get("/", protect, getAllBookings);

module.exports = router;