import React, { useState } from "react";
import "./ContactPage.css";

function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="contact-wrapper">
      {/* Header */}
      <header className="contact-hero">
        <div className="contact-hero-content">
          <span className="contact-badge">Support & Help</span>
          <h1>We’re Here to Help</h1>
          <p>Have an inquiry, feedback, or need order assistance? Our team is always ready to assist you.</p>
        </div>
      </header>

      <div className="contact-container">
        <div className="contact-grid">
          {/* Left: Contact Info Tiles */}
          <div className="contact-cards-column">
            <h2>Get In Touch</h2>
            <p className="contact-info-sub">
              Reach out to us through any of the channels below or send us a direct message.
            </p>

            <div className="contact-tile">
              <div className="tile-icon">
                <i className="bi bi-geo-alt-fill"></i>
              </div>
              <div className="tile-text">
                <strong>Our Headquarters</strong>
                <p>123 Infopark Expressway, Kochi, Kerala, India - 682042</p>
              </div>
            </div>

            <div className="contact-tile">
              <div className="tile-icon">
                <i className="bi bi-telephone-fill"></i>
              </div>
              <div className="tile-text">
                <strong>Direct Phone Line</strong>
                <p>+91 80891 50403 (Mon - Sat, 9am - 7pm IST)</p>
              </div>
            </div>

            <div className="contact-tile">
              <div className="tile-icon">
                <i className="bi bi-envelope-at-fill"></i>
              </div>
              <div className="tile-text">
                <strong>Email Support</strong>
                <p>support@ecommerce.com / orders@ecommerce.com</p>
              </div>
            </div>

            <div className="contact-tile">
              <div className="tile-icon">
                <i className="bi bi-clock-fill"></i>
              </div>
              <div className="tile-text">
                <strong>Response Window</strong>
                <p>Average response within 2-4 hours</p>
              </div>
            </div>
          </div>

          {/* Right: Message Form */}
          <div className="contact-form-card">
            <h2>Send a Message</h2>
            <p className="contact-form-sub">We read and respond to every note we receive.</p>

            {submitted ? (
              <div className="contact-success-state">
                <i className="bi bi-check-circle-fill text-success display-4"></i>
                <h4 className="mt-3">Message Dispatched!</h4>
                <p className="text-muted">
                  Thank you for reaching out. Our support representative will respond to your email shortly.
                </p>
                <button className="send-another-btn" onClick={() => setSubmitted(false)}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-actual-form">
                <div className="form-field-wrap">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="e.g. Sarah Jenkins"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-field-wrap">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="e.g. sarah@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-field-wrap">
                  <label>Your Message</label>
                  <textarea
                    name="message"
                    rows="5"
                    placeholder="How can our support team assist you today?"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="contact-submit-btn">
                  Send Message <i className="bi bi-send-fill ms-2"></i>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Map Section */}
        <div className="contact-map-card">
          <div className="map-header">
            <h4><i className="bi bi-pin-map-fill text-primary me-2"></i> Find Our Distribution Center</h4>
          </div>
          <iframe
            title="shop-location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.364116502232!2d76.2673!3d9.9312!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d3a57b9a9ef%3A0x84d013d8ef9b7b3f!2sKochi!5e0!3m2!1sen!2sin!4v1635696464855!5m2!1sen!2sin"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
