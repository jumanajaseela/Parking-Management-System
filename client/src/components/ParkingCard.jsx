

function ParkingCard({ slot, status, onBook }) {
  return (
    <div className="parking-card">
      <h3>Slot {slot}</h3>

      <p className={status === "available" ? "slot-available" : "slot-booked"}>
        {status === "available" ? "Available" : "Booked"}
      </p>

      {status === "available" && (
        <button className="book-btn" onClick={onBook}>
          Book Slot
        </button>
      )}
    </div>
  );
}

export default ParkingCard;