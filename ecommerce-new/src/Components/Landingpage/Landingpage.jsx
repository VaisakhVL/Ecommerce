import React from "react";
import "./Landingpage.css";
import { Link } from "react-router-dom";

function Landingpage() {
  return (
    <div className="landing-wrapper">
      {/* ---------------- NAVIGATION HEADER ---------------- */}
      <header className="landing-nav">
        <div className="landing-nav-container">
          <Link to="/" className="landing-logo">
            <span className="logo-icon">⚡</span> ApexMart
          </Link>
          <div className="landing-nav-actions">
            <Link to="/admin" className="nav-admin-link">
              Admin Portal
            </Link>
            <Link to="/login" className="nav-login-btn">
              Sign In
            </Link>
            <Link to="/register" className="nav-signup-btn">
              Create Account
            </Link>
          </div>
        </div>
      </header>

      {/* ---------------- HERO SECTION ---------------- */}
      <section className="landing-hero">
        <div className="hero-glow-orb hero-glow-1"></div>
        <div className="hero-glow-orb hero-glow-2"></div>

        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-pulse"></span>
            ✨ Next-Gen E-Commerce Experience
          </div>

          <h1 className="hero-title">
            Shop Smarter, <br />
            <span className="gradient-text">Live Better.</span>
          </h1>

          <p className="hero-subtitle">
            Explore thousands of handpicked electronics, computing gear, and everyday lifestyle accessories with lightning-fast delivery and verified authentic quality.
          </p>

          <div className="hero-actions">
            <Link to="/login" className="btn-primary-hero">
              <span>Start Shopping Now</span>
              <i className="bi bi-arrow-right"></i>
            </Link>
            <Link to="/admin" className="btn-secondary-hero">
              <span>Admin Demo</span>
            </Link>
          </div>

          {/* Stats Bar */}
          <div className="hero-stats">
            <div className="stat-item">
              <h4>50K+</h4>
              <p>Happy Customers</p>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <h4>99.8%</h4>
              <p>On-Time Delivery</p>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <h4>4.9 ★</h4>
              <p>Trust Score</p>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <h4>100%</h4>
              <p>Genuine Stock</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- FEATURES SECTION ---------------- */}
      <section className="landing-features">
        <div className="features-container">
          <div className="feature-card">
            <div className="feature-icon-wrapper icon-blue">
              <i className="bi bi-truck"></i>
            </div>
            <h3>Free & Express Shipping</h3>
            <p>Enjoy free insured shipping on all orders over ₹499 with real-time tracking.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper icon-purple">
              <i className="bi bi-shield-check"></i>
            </div>
            <h3>Bank-Grade Security</h3>
            <p>Every transaction is protected with end-to-end 256-bit SSL encryption.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper icon-green">
              <i className="bi bi-arrow-repeat"></i>
            </div>
            <h3>30-Day Easy Returns</h3>
            <p>Not completely satisfied? Return or exchange with our hassle-free policy.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper icon-amber">
              <i className="bi bi-headset"></i>
            </div>
            <h3>24/7 Dedicated Support</h3>
            <p>Our friendly customer care team is always here to help you around the clock.</p>
          </div>
        </div>
      </section>

      {/* ---------------- BANNER CTA ---------------- */}
      <section className="landing-cta-banner">
        <div className="cta-banner-content">
          <h2>Ready to Elevate Your Shopping?</h2>
          <p>Join over 50,000 smart shoppers today and get instant access to exclusive deals.</p>
          <Link to="/register" className="btn-cta-white">
            Get Started Free
          </Link>
        </div>
      </section>

      {/* ---------------- FOOTER ---------------- */}
      <footer className="landing-footer">
        <p>© 2026 ApexMart Inc. All rights reserved. Designed for speed, security & aesthetics.</p>
      </footer>
    </div>
  );
}

export default Landingpage;
