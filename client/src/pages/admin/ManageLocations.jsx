import { useEffect, useState } from "react";
import API from "../../services/api";
import "../../assets/styles.css";

function ManageLocations() {

  const [locations, setLocations] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    totalSlots: ""
  });

  const token = localStorage.getItem("token");

  // ================= FETCH LOCATIONS =================
  const fetchLocations = async () => {
    try {
      const res = await API.get("/locations", {
        headers: { Authorization: `Bearer ${token}` }
      });

      setLocations(res.data);

    } catch (error) {
      console.error("Error fetching locations", error);
    }
  };

  useEffect(() => {
    fetchLocations();
  }, []);

  // ================= INPUT CHANGE =================
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // ================= ADD LOCATION =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await API.post(
        "/locations",
        formData,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      alert("Location added successfully");

      setFormData({
        name: "",
        address: "",
        totalSlots: ""
      });

      fetchLocations();

    } catch (error) {
      alert(error.response?.data?.message || "Error adding location");
    }
  };

  // ================= DELETE LOCATION =================
  const deleteLocation = async (id) => {

    if (!window.confirm("Delete this location?")) return;

    try {

      await API.delete(`/locations/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      fetchLocations();

    } catch (error) {
      console.error("Delete error", error);
    }
  };

  return (

    <div className="container">

      <h1>Manage Locations</h1>

      {/* ================= ADD LOCATION ================= */}

      <div className="card">

        <h3>Add New Location</h3>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Location Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="totalSlots"
            placeholder="Total Slots"
            value={formData.totalSlots}
            onChange={handleChange}
            required
          />

          <button className="button">Add Location</button>

        </form>

      </div>

      {/* ================= LOCATION LIST ================= */}

      <div className="card">

        <h3>All Locations</h3>

        {locations.length === 0 ? (
          <p>No locations found</p>
        ) : (

          <table className="table">

            <thead>
              <tr>
                <th>Name</th>
                <th>Address</th>
                <th>Total Slots</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {locations.map((loc) => (

                <tr key={loc._id}>

                  <td>{loc.name}</td>
                  <td>{loc.address}</td>
                  <td>{loc.totalSlots}</td>

                  <td>

                    <button
                      className="delete-btn"
                      onClick={() => deleteLocation(loc._id)}
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        )}

      </div>

    </div>

  );
}

export default ManageLocations;