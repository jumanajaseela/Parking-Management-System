const Booking = require("../models/Booking");
const Slot = require("../models/Slot");
const jwt = require("jsonwebtoken");


// ================= CREATE BOOKING =================
exports.createBooking = async (req, res) => {
  try {

    const { slotId } = req.body;

    if (!slotId) {
      return res.status(400).json({ message: "Slot ID required" });
    }

    // ===== GET TOKEN =====
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.id;

    // ===== CHECK SLOT =====
    const slot = await Slot.findById(slotId).populate("location");

    if (!slot) {
      return res.status(404).json({ message: "Slot not found" });
    }

    if (slot.status === "booked") {
      return res.status(400).json({ message: "Slot already booked" });
    }

    // ===== DATE & TIME =====
    const currentDate = new Date();
    const currentTime = currentDate.toLocaleTimeString();

    // ===== CREATE BOOKING =====
    const booking = await Booking.create({
      user: userId,
      slotId: slotId,
      status: "booked",
      date: currentDate,
      time: currentTime
    });

    // ===== UPDATE SLOT STATUS =====
    slot.status = "booked";
    await slot.save();

    res.status(201).json({
      message: "Booking successful",
      booking
    });

  } catch (error) {

    console.error("BOOKING ERROR:", error);

    res.status(500).json({
      message: "Server error",
      error: error.message
    });

  }
};



// ================= USER BOOKINGS HISTORY =================
exports.getBookings = async (req, res) => {
  try {

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const userId = decoded.id;

    const bookings = await Booking.find({ user: userId })
      .populate({
        path: "slotId",
        select: "slotNumber",
        populate: {
          path: "location",
          select: "name"
        }
      })
      .sort({ createdAt: -1 });

    res.status(200).json(bookings);

  } catch (error) {

    console.error("FETCH BOOKINGS ERROR:", error);

    res.status(500).json({
      message: "Server error",
      error: error.message
    });

  }
};



// ================= ADMIN - GET ALL BOOKINGS =================
exports.getAllBookings = async (req, res) => {
  try {

    const bookings = await Booking.find()
      .populate("user", "name")
      .populate({
        path: "slotId",
        select: "slotNumber",
        populate: {
          path: "location",
          select: "name"
        }
      })
      .sort({ createdAt: -1 });

    res.status(200).json(bookings);

  } catch (error) {

    console.error("ADMIN BOOKINGS ERROR:", error);

    res.status(500).json({
      message: "Server error",
      error: error.message
    });

  }
};