const User = require("../models/User");
const Booking = require("../models/Booking");
const ParkingLocation = require("../models/ParkingLocation");

exports.getReports = async (req, res) => {
  try {

    const totalUsers = await User.countDocuments();
    const totalBookings = await Booking.countDocuments();
    const totalLocations = await ParkingLocation.countDocuments();

    // simple revenue calculation
    const bookings = await Booking.find().populate({
      path: "slotId",
      populate: {
        path: "location",
        select: "price"
      }
    });

    let totalRevenue = 0;

    bookings.forEach((b) => {
      if (b.slotId?.location?.price) {
        totalRevenue += b.slotId.location.price;
      }
    });

    res.json({
      totalUsers,
      totalBookings,
      totalLocations,
      totalRevenue
    });

  } catch (error) {

    res.status(500).json({
      message: "Server error",
      error: error.message
    });

  }
};