import React, { useEffect, useState } from "react";
import API from "../../services/api";

function BookingHistory() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await API.get("/bookings/history");
        setBookings(response.data);
      } catch (error) {
        console.error("Error fetching booking history:", error);
      }
    };
    fetchBookings();
  }, []);

  return (
    <div className="booking-history-container" style={{ padding: "40px" }}>
      <h2 style={{ marginBottom: "20px", color: "#10b981" }}>Booking History</h2>

      {/* Table view */}
      <div className="table-responsive">
        <table
          className="booking-history-table"
          style={{ width: "100%", borderCollapse: "collapse" }}
        >
          <thead>
            <tr>
              <th>Slot Number</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {bookings.length === 0 ? (
              <tr>
                <td
                  colSpan="4"
                  style={{ textAlign: "center", color: "#94a3b8" }}
                >
                  No bookings found.
                </td>
              </tr>
            ) : (
              bookings.map((booking) => (
                <tr key={booking._id}>
                  <td>{booking.slotId?.slotNumber || "N/A"}</td>

                  <td>
                    {booking.date
                      ? new Date(booking.date).toLocaleDateString()
                      : "-"}
                  </td>

                  <td>{booking.time || "-"}</td>

                  <td className={`status-${booking.status.toLowerCase()}`}>
                    {booking.status.charAt(0).toUpperCase() +
                      booking.status.slice(1)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="booking-cards" style={{ marginTop: "30px" }}>
        {bookings.map((booking) => (
          <div
            key={booking._id}
            className="booking-card"
            style={{
              background: "rgba(15, 23, 42, 0.85)",
              padding: "20px",
              marginBottom: "15px",
              borderRadius: "12px",
              border: "1px solid rgba(30,41,59,0.6)",
            }}
          >
            <p>
              <strong>Slot:</strong> {booking.slotId?.slotNumber || "N/A"}
            </p>

            <p>
              <strong>Date:</strong>{" "}
              {booking.date
                ? new Date(booking.date).toLocaleDateString()
                : "-"}
            </p>

            <p>
              <strong>Time:</strong> {booking.time || "-"}
            </p>

            <p className={`status status-${booking.status.toLowerCase()}`}>
              <strong>Status:</strong>{" "}
              {booking.status.charAt(0).toUpperCase() +
                booking.status.slice(1)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BookingHistory;