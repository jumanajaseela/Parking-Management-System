import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import "../../assets/styles.css";

function SearchParking() {

  const navigate = useNavigate();

  const [locations, setLocations] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState("");
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);

  // FETCH LOCATIONS
  useEffect(() => {
    fetchLocations();
  }, []);

  const fetchLocations = async () => {
    try {
      const res = await API.get("/locations");
      setLocations(res.data);
    } catch (error) {
      console.error("Error fetching locations:", error);
    }
  };

  // FETCH SLOTS BASED ON LOCATION
  const fetchSlots = async (locationId) => {
    try {

      const res = await API.get(`/slots/location/${locationId}`);

      const normalizedSlots = res.data.map((slot) => ({
        ...slot,
        status: slot.status?.trim().toLowerCase(),
      }));

      setSlots(normalizedSlots);

    } catch (error) {
      console.error("Error fetching slots:", error);
    }
  };

  // LOCATION SELECT
  const handleLocationChange = (e) => {

    const locationId = e.target.value;

    setSelectedLocation(locationId);

    fetchSlots(locationId);

  };

  // BOOK SLOT
  const handleBooking = async () => {

    if (!selectedSlot) {
      alert("Select slot first");
      return;
    }

    try {

      await API.post("/bookings", { slotId: selectedSlot._id });

      alert(`Slot ${selectedSlot.slotNumber} booked`);

      navigate("/booking-confirmation");

    } catch (error) {
      console.error(error);
      alert("Booking failed");
    }

  };

  return (

    <div className="dashboard-container">

      <h1>Search Parking</h1>

      {/* LOCATION SELECT */}

      <select
        value={selectedLocation}
        onChange={handleLocationChange}
        className="input"
      >

        <option value="">Select Parking Location</option>

        {locations.map((loc) => (
          <option key={loc._id} value={loc._id}>
            {loc.name}
          </option>
        ))}

      </select>


      {/* SLOTS */}

      <div className="slot-grid">

        {slots.map((slot) => {

          const isBooked = slot.status === "booked";

          return (

            <div
              key={slot._id}
              className={`slot ${isBooked ? "occupied" : "available"} ${
                selectedSlot?._id === slot._id ? "selected" : ""
              }`}
              onClick={() => {
                if (!isBooked) setSelectedSlot(slot);
              }}
            >

              <div className="slot-id">{slot.slotNumber}</div>

              <div className="slot-status">
                {isBooked ? "Occupied" : "Available"}
              </div>

            </div>

          );

        })}

      </div>


      {/* BOOK BUTTON */}

      {selectedSlot && (

        <div className="selected-slot-box">

          <h3>Selected Slot: {selectedSlot.slotNumber}</h3>

          <button className="book-btn" onClick={handleBooking}>
            Book Slot
          </button>

        </div>

      )}

    </div>
  );
}

export default SearchParking;