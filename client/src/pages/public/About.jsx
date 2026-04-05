import Navbar from "../../layouts/Navbar";
import "../../assets/styles.css";

function About() {
  return (
    <div>

      <Navbar/>

      <div className="about-container">

        {/* HERO TEXT */}
        <div className="about-header">
          <h1>We're solving urban parking, one slot at a time.</h1>

          <p>
            ParkEase was founded in 2022 with a singular mission: eliminate the
            frustration of finding parking. We partner with parking operators,
            shopping malls, and municipalities to digitize their parking infrastructure.
          </p>
        </div>

        {/* STATS */}
        <div className="about-stats">

          <div className="about-card">
            <div className="icon">🏢</div>
            <h2>340+</h2>
            <p>Partner Locations</p>
          </div>

          <div className="about-card">
            <div className="icon">👤</div>
            <h2>12K+</h2>
            <p>Registered Users</p>
          </div>

          <div className="about-card">
            <div className="icon">⭐</div>
            <h2>4.8</h2>
            <p>App Rating</p>
          </div>

        </div>

        {/* MISSION */}
        <div className="about-mission">
          <h2>Our Mission</h2>
          <p>
            To create a world where finding a parking spot is never a source of stress.
            We believe smart technology should serve everyday life, making cities more
            livable and commutes less painful.
          </p>
        </div>

        {/* TEAM */}
        <div className="about-team">

          <h2>Leadership Team</h2>

          <div className="team-grid">

            <div className="team-card">
              <div className="avatar">RK</div>
              <h3>Ravi Kumar</h3>
              <p>CEO & Co-Founder</p>
            </div>

            <div className="team-card">
              <div className="avatar">PM</div>
              <h3>Priya Mehta</h3>
              <p>CTO</p>
            </div>

            <div className="team-card">
              <div className="avatar">AS</div>
              <h3>Arun Sharma</h3>
              <p>Head of Operations</p>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default About;