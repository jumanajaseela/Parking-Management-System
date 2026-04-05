const ParkingLocation = require("../models/ParkingLocation");
const Slot = require("../models/Slot"); // ✅ Import Slot model


// CREATE LOCATION (Admin)
exports.createLocation = async (req, res) => {
  try {

    const { name, address, totalSlots } = req.body;

    // Create location
    const location = await ParkingLocation.create({
      name,
      address,
      totalSlots
    });

    // ✅ Auto create slots
    const slots = [];

    for (let i = 1; i <= totalSlots; i++) {
      slots.push({
        slotNumber: `S${i}`,
        status: "available",
        location: location._id
      });
    }

    await Slot.insertMany(slots);

    res.status(201).json({
      message: "Location created and slots generated successfully",
      location
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// GET ALL LOCATIONS (User)
exports.getLocations = async (req, res) => {
  try {

    const locations = await ParkingLocation.find();

    res.json(locations);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// GET SINGLE LOCATION
exports.getLocationById = async (req, res) => {
  try {

    const location = await ParkingLocation.findById(req.params.id);

    if (!location) {
      return res.status(404).json({ message: "Location not found" });
    }

    res.json(location);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// UPDATE LOCATION (Admin)
exports.updateLocation = async (req, res) => {
  try {

    const location = await ParkingLocation.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!location) {
      return res.status(404).json({ message: "Location not found" });
    }

    res.json(location);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// DELETE LOCATION (Admin)
exports.deleteLocation = async (req, res) => {
  try {

    const location = await ParkingLocation.findByIdAndDelete(req.params.id);

    if (!location) {
      return res.status(404).json({ message: "Location not found" });
    }

    // ✅ Also delete slots of that location
    await Slot.deleteMany({ location: req.params.id });

    res.json({ message: "Location and its slots deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};