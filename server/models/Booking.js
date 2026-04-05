const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  slotId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Slot",
    required: true,
  },

  // Store date as a proper Date object for formatting
  date: {
    type: Date,
    default: Date.now, // automatically set current date
  },

  // Store time as string, e.g., "10:00 AM - 11:00 AM"
  time: {
    type: String,
    default: "", 
  },

  status: {
    type: String,
    enum: ["booked", "completed", "cancelled"],
    default: "booked",
  },
}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);