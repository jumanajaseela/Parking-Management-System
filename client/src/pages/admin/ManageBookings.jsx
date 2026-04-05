import { useEffect, useState } from "react";
import API from "../../services/api";
import "../../assets/styles.css";

function ManageBookings() {

  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {

      const res = await API.get("/bookings");

      setBookings(res.data);

    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
  };

  return (
    <div className="container">

      <h1>Manage Bookings</h1>

      <div className="card">

        <h3>All Bookings</h3>

        {bookings.length === 0 && (
          <p>No bookings found</p>
        )}

        {bookings.map((booking) => (

          <p key={booking._id}>

            User: {booking.user?.name} | 
            Location: {booking.slotId?.location?.name} | 
            Slot: {booking.slotId?.slotNumber} | 
            Time: {booking.time || "N/A"}

          </p>

        ))}

      </div>

    </div>
  );
}

export default ManageBookings;