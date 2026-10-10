import React from "react";
import "./AboutPage.css";
import { Link } from "react-router-dom";

function AboutPage() {
  return (
    <div className="about-wrapper">
      {/* Hero Header */}
      <header className="about-hero">
        <div className="about-hero-content">
          <span className="about-badge">Our Story</span>
          <h1>Redefining Modern Online Shopping</h1>
          <p>
            Curating exceptional products, engineering smooth experiences, and delivering trust to your doorstep every single day.
          </p>
        </div>
      </header>

      {/* Metrics Banner */}
      <div className="about-metrics-bar">
        <div className="metric-tile">
          <strong>50K+</strong>
          <span>Happy Customers</span>
        </div>
        <div className="metric-tile">
          <strong>10K+</strong>
          <span>Products Shipped</span>
        </div>
        <div className="metric-tile">
          <strong>99.8%</strong>
          <span>Satisfaction Rate</span>
        </div>
        <div className="metric-tile">
          <strong>24/7</strong>
          <span>Customer Support</span>
        </div>
      </div>

      <div className="about-container">
        {/* Mission and Vision Grid */}
        <div className="mission-vision-grid">
          <div className="value-card">
            <div className="value-icon">
              <i className="bi bi-bullseye"></i>
            </div>
            <h3>Our Mission</h3>
            <p>
              To democratize access to high-quality goods by providing a seamless, fast, and transparent e-commerce experience with top-tier customer satisfaction.
            </p>
          </div>

          <div className="value-card">
            <div className="value-icon">
              <i className="bi bi-eye-fill"></i>
            </div>
            <h3>Our Vision</h3>
            <p>
              To lead as the most customer-centric marketplace, connecting discerning shoppers with exceptional craftsmanship and innovative technology.
            </p>
          </div>

          <div className="value-card">
            <div className="value-icon">
              <i className="bi bi-shield-check"></i>
            </div>
            <h3>Our Values</h3>
            <p>
              Integrity, product authenticity, security, and uncompromising quality in every parcel we dispatch to our valued community.
            </p>
          </div>
        </div>

        {/* Leadership Section */}
        <div className="leadership-section">
          <h2>Leadership & Founding Vision</h2>
          <p className="leadership-sub">Guided by passion for great design and engineering</p>

          <div className="founders-grid">
            <div className="founder-card">
              <div className="founder-avatar">
                <i className="bi bi-person-circle"></i>
              </div>
              <h4>Vaisakh VL</h4>
              <span className="founder-role">Founder & Lead Engineer</span>
              <p className="founder-bio">
                Passionate about crafting intuitive, high-performance web applications that make modern digital commerce joyful and accessible.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Strip */}
        <div className="about-cta-strip">
          <h3>Ready to start exploring?</h3>
          <p>Discover thousands of handpicked deals in our latest catalog.</p>
          <Link to="/Userproduct">
            <button className="about-explore-btn">
              <i className="bi bi-bag-check-fill me-2"></i> Browse All Products
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
