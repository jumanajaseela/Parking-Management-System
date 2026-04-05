import Navbar from "../../layouts/Navbar";
import { useNavigate } from "react-router-dom";
import "../../assets/styles.css";

function Home() {

  const navigate = useNavigate();

  return (
    <div>

      <Navbar/>

      {/* HERO */}
      <div className="hero">

        <div className="hero-content">

          <span className="badge">⚡ Smart Parking Technology</span>

          <h1>
            Find & Book <span className="highlight">Parking</span> in Seconds
          </h1>

          <p>
            Smart, fast, and reliable parking solution
          </p>

          <div className="hero-buttons">

            <button 
              className="primary-btn"
              onClick={() => navigate("/register")}
            >
              Get Started
            </button>

            <button 
              className="primary-btn"
              onClick={() => navigate("/login")}
            >
              Sign In
            </button>

          </div>

        </div>
      </div>

      {/* FEATURES SECTION */}
      <div className="features-section">

        <h2 className="section-title">Why Choose ParkEase?</h2>
        <p className="section-sub">
          Smart, fast, and reliable parking solution
        </p>

        <div className="features-grid">

          <div className="feature-box">
            <div className="feature-icon">🚗</div>
            <h3>Real-time Slots</h3>
            <p>Check parking availability instantly.</p>
          </div>

          <div className="feature-box">
            <div className="feature-icon">⚡</div>
            <h3>Fast Booking</h3>
            <p>Book parking within seconds.</p>
          </div>

          <div className="feature-box">
            <div className="feature-icon">💳</div>
            <h3>Easy Payment</h3>
            <p>Multiple secure payment options.</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Home;