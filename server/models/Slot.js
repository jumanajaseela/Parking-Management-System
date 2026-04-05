const mongoose = require("mongoose");

const slotSchema = new mongoose.Schema({

  slotNumber: {
    type: String,
    required: true
  },

  status: {
    type: String,
    default: "available"
  },

  // 🔹 Link slot to parking location
  location: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "ParkingLocation", // ✅ must match model name
    required: true
  }

});

module.exports = mongoose.model("Slot", slotSchema);