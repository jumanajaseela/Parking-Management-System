import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../services/api";
import "../../assets/styles.css";

function Booking() {
  const { id } = useParams(); // slotId
  const navigate = useNavigate();

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const handleBooking = async () => {
    try {
      await API.post("/bookings", {
        slotId: id,
        date,
        time
      });

      alert("Booking confirmed");
      navigate("/booking-confirmation");

    } catch (error) {
      console.error("Booking error:", error);
    }
  };

  return (
    <div className="container">
      <h1>Book Parking</h1>

      <div className="card">
        <input
          className="form-control"
          type="date"
          onChange={(e) => setDate(e.target.value)}
        />

        <input
          className="form-control"
          type="time"
          onChange={(e) => setTime(e.target.value)}
        />

        <button className="primary-btn" onClick={handleBooking}>
          Confirm Booking
        </button>
      </div>
    </div>
  );
}

export default Booking;