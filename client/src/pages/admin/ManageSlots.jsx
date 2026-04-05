import { useEffect, useState } from "react";
import API from "../../services/api";
import "../../assets/styles.css";

function ManageSlots() {

  const [locations, setLocations] = useState([]);
  const [slotStats, setSlotStats] = useState({});

  useEffect(() => {
    fetchLocations();
  }, []);

  const fetchLocations = async () => {
    try {

      const res = await API.get("/locations");
      setLocations(res.data);

      // Fetch slots for each location
      res.data.forEach((loc) => {
        fetchSlots(loc._id);
      });

    } catch (error) {
      console.error("Error fetching locations:", error);
    }
  };

  const fetchSlots = async (locationId) => {
    try {

      const res = await API.get(`/slots/location/${locationId}`);

      const slots = res.data;

      const available = slots.filter(
        (slot) => slot.status === "available"
      ).length;

      const booked = slots.filter(
        (slot) => slot.status === "booked"
      ).length;

      setSlotStats((prev) => ({
        ...prev,
        [locationId]: {
          total: slots.length,
          available,
          booked
        }
      }));

    } catch (error) {
      console.error("Error fetching slots:", error);
    }
  };

  return (
    <div className="container">

      <h1>Manage Parking Slots</h1>

      {locations.map((loc) => {

        const stats = slotStats[loc._id];

        return (
          <div className="card" key={loc._id}>

            <h3>{loc.name}</h3>

            <p><strong>Address:</strong> {loc.address}</p>

            <p><strong>Total Slots:</strong> {stats ? stats.total : "Loading..."}</p>

            <p><strong>Available:</strong> {stats ? stats.available : "Loading..."}</p>

            <p><strong>Booked:</strong> {stats ? stats.booked : "Loading..."}</p>

          </div>
        );

      })}

    </div>
  );
}

export default ManageSlots;