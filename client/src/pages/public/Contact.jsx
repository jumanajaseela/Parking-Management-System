import Navbar from "../../layouts/Navbar";
import "../../assets/styles.css";

function Contact() {
  return (
    <div>

      <Navbar />

      <div className="contact-container">

        {/* HEADER */}
        <div className="contact-header">
          <h1>Get In Touch</h1>
          <p>
            Have a question or want to partner with us? We'd love to hear from you.
          </p>
        </div>

        <div className="contact-grid">

          {/* FORM */}
          <div className="contact-form">

            <h2>Send a Message</h2>

            <input type="text" placeholder="Full Name" />
            <input type="email" placeholder="Email" />
            <input type="text" placeholder="Subject" />

            <textarea placeholder="Message"></textarea>

            <button className="primary-btn">Send Message</button>

          </div>

          {/* CONTACT INFO */}
          <div className="contact-info">

            <div className="info-box">
              <span>📧</span>
              <div>
                <h3>Email</h3>
                <p>support@parkease.in</p>
              </div>
            </div>

            <div className="info-box">
              <span>📞</span>
              <div>
                <h3>Phone</h3>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="info-box">
              <span>📍</span>
              <div>
                <h3>Office</h3>
                <p>14/2 Tech Park, Whitefield</p>
                <p>Bangalore – 560066</p>
              </div>
            </div>

            <div className="info-box">
              <span>🕐</span>
              <div>
                <h3>Support Hours</h3>
                <p>Mon–Sat: 9AM – 8PM IST</p>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Contact;