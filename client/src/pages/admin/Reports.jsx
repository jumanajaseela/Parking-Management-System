import { useEffect, useState } from "react";
import API from "../../services/api";
import "../../assets/styles.css";

function Reports() {

  const [report, setReport] = useState({
    totalUsers: 0,
    totalBookings: 0,
    totalLocations: 0,
    totalRevenue: 0
  });

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {

      const res = await API.get("/reports");

      setReport(res.data);

    } catch (error) {
      console.error("Error fetching reports:", error);
    }
  };

  return (
    <div className="container">

      <h1>Reports & Analytics</h1>

      <div className="grid">

        <div className="dashboard-card">
          <h3>Total Users</h3>
          <p>{report.totalUsers}</p>
        </div>

        <div className="dashboard-card">
          <h3>Total Bookings</h3>
          <p>{report.totalBookings}</p>
        </div>

        <div className="dashboard-card">
          <h3>Total Locations</h3>
          <p>{report.totalLocations}</p>
        </div>

        <div className="dashboard-card">
          <h3>Total Revenue</h3>
          <p>₹{report.totalRevenue}</p>
        </div>

      </div>

    </div>
  );
}

export default Reports;