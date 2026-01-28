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
    <div className="contact-container">
      <header className="contact-header">
        <h1>Contact Us</h1>
        <p>We’d love to hear from you! Reach out anytime.</p>
      </header>

      <div className="contact-content">
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>
            Have questions, feedback, or business inquiries? Fill out the form
            or reach us through the details below.
          </p>

          <div className="info-box">
            <h4>📍 Address</h4>
            <p>123 Market Street, Kochi, Kerala, India</p>
          </div>

          <div className="info-box">
            <h4>📞 Phone</h4>
            <p>+91 98765 43210</p>
          </div>

          <div className="info-box">
            <h4>📧 Email</h4>
            <p>support@shopease.com</p>
          </div>
        </div>

        <div className="contact-form">
          <h2>Send Us a Message</h2>
          {submitted ? (
            <p className="success-msg">
              ✅ Thank you! Your message has been sent successfully.
            </p>
          ) : (
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <textarea
                name="message"
                rows="5"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
              <button type="submit">Send Message</button>
            </form>
          )}
        </div>
      </div>

      <div className="map-section">
        <iframe
          title="shop-location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.364116502232!2d76.2673!3d9.9312!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d3a57b9a9ef%3A0x84d013d8ef9b7b3f!2sKochi!5e0!3m2!1sen!2sin!4v1635696464855!5m2!1sen!2sin"
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>

     
    </div>
  );
}

export default ContactPage;
