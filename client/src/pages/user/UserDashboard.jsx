import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import "../../assets/styles.css";

function UserDashboard() {

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");
  }, []);

  const cards = [
    {
      title: "Search Parking",
      desc: "Find available parking spaces near you",
      route: "/search-parking",
      icon: "🅿️"
    },
    {
      title: "Booking History",
      desc: "View your previous parking bookings",
      route: "/booking-history",
      icon: "📜"
    },
    {
      title: "Profile",
      desc: "Manage your account details",
      route: "/profile",
      icon: "👤"
    },
    {
      title: "Payment",
      desc: "Pay your parking fee securely",
      route: "/payment",
      icon: "💳"
    }
  ];

  return (
    <div className="dashboard-container">

      <div className="dashboard-header">
        <h1>Welcome, {user?.name} 👋</h1>
        <p>Manage your parking activities here.</p>
      </div>

      <div className="dashboard-grid">

        {cards.map((card, index) => (
          <div className="dashboard-card" key={index}>

            <div className="dashboard-icon">
              {card.icon}
            </div>

            <h3>{card.title}</h3>
            <p>{card.desc}</p>

            <button
              className="dashboard-btn"
              onClick={() => navigate(card.route)}
            >
              Go
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default UserDashboard;