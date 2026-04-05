import { useState } from "react";
import "../../assets/styles.css";

function ManagePricing() {

  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("");

  const [pricingList, setPricingList] = useState([
    { location: "Mall Parking", price: 50 },
    { location: "Hospital Parking", price: 40 },
    { location: "City Center Parking", price: 60 }
  ]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!location || !price) {
      alert("Please enter location and price");
      return;
    }

    const newPricing = {
      location: location,
      price: price
    };

    setPricingList([...pricingList, newPricing]);

    setLocation("");
    setPrice("");

    alert("Pricing added successfully");
  };

  return (
    <div className="container">

      <h1>Manage Parking Pricing</h1>

      <div className="card">

        <h3>Add / Update Pricing</h3>

        <form onSubmit={handleSubmit}>

          <input
            className="input"
            type="text"
            placeholder="Parking Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <input
            className="input"
            type="number"
            placeholder="Price per Hour (₹)"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <button className="button">
            Save Pricing
          </button>

        </form>

      </div>

      <div className="card">

        <h3>Current Pricing</h3>

        {pricingList.map((item, index) => (
          <p key={index}>
            {item.location} — ₹{item.price} / hour
          </p>
        ))}

      </div>

    </div>
  );
}

export default ManagePricing;