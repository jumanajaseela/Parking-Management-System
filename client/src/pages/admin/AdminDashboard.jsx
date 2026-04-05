import { useNavigate } from "react-router-dom";
import "../../assets/styles.css";

function AdminDashboard() {

  const navigate = useNavigate();

  const cards = [
    {
      title: "Manage Locations",
      desc: "Add and manage parking locations",
      route: "/admin/locations",
      icon: "📍"
    },
    {
      title: "Manage Slots",
      desc: "Create and manage parking slots",
      route: "/admin/slots",
      icon: "🅿️"
    },
    {
      title: "Manage Bookings",
      desc: "View and control all bookings",
      route: "/admin/bookings",
      icon: "📋"
    },
    {
      title: "Manage Pricing",
      desc: "Set parking prices",
      route: "/admin/pricing",
      icon: "💰"
    },
    {
      title: "Reports",
      desc: "View system reports",
      route: "/admin/reports",
      icon: "📊"
    }
  ];

  return (
    <div className="dashboard-container">

      <div className="dashboard-header">
        <h1>Admin Dashboard ⚙️</h1>
        <p>Manage your parking system here.</p>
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
              Open
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default AdminDashboard;