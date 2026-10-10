import React from 'react';
import './Footer.css';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer-luxury">
      {/* Trust banner */}
      <div className="footer-perks-strip">
        <div className="perks-container">
          <div className="perk-box">
            <i className="bi bi-shield-check"></i>
            <div>
              <strong>100% Safe Payments</strong>
              <span>Protected by 256-bit SSL</span>
            </div>
          </div>
          <div className="perk-box">
            <i className="bi bi-truck"></i>
            <div>
              <strong>Express Delivery</strong>
              <span>Fast courier at your doorstep</span>
            </div>
          </div>
          <div className="perk-box">
            <i className="bi bi-arrow-repeat"></i>
            <div>
              <strong>Easy Returns</strong>
              <span>7 days replacement policy</span>
            </div>
          </div>
          <div className="perk-box">
            <i className="bi bi-headset"></i>
            <div>
              <strong>24/7 Help Support</strong>
              <span>Dedicated customer care</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-main-container">
        {/* Brand Column */}
        <div className="footer-col brand-col">
          <div className="footer-brand">
            <i className="bi bi-bag-check-fill text-primary me-2"></i>
            <span>E-Commerce</span>
          </div>
          <p className="footer-desc">
            Your destination for curated, high-performance technology, fashion, and lifestyle essentials.
          </p>
          <div className="footer-social-links">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
              <i className="bi bi-facebook"></i>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
              <i className="bi bi-twitter-x"></i>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <i className="bi bi-instagram"></i>
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="Github">
              <i className="bi bi-github"></i>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h4 className="footer-heading">Explore Store</h4>
          <ul className="footer-nav-list">
            <li><Link to="/home">Featured Home</Link></li>
            <li><Link to="/Userproduct">Browse Catalog</Link></li>
            <li><Link to="/cart">My Shopping Cart</Link></li>
            <li><Link to="/orderview">Order History</Link></li>
          </ul>
        </div>

        {/* Company Links */}
        <div className="footer-col">
          <h4 className="footer-heading">Company</h4>
          <ul className="footer-nav-list">
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/Contact">Contact & Support</Link></li>
            <li><Link to="/admin">Admin Portal</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-col">
          <h4 className="footer-heading">Customer Care</h4>
          <div className="footer-contact-info">
            <p><i className="bi bi-geo-alt me-2 text-primary"></i> Kochi, Kerala, India</p>
            <p><i className="bi bi-envelope me-2 text-primary"></i> support@ecommerce.com</p>
            <p><i className="bi bi-telephone me-2 text-primary"></i> +91 80891 50403</p>
          </div>
        </div>
      </div>

      <div className="footer-copyright-bar">
        <p>&copy; {new Date().getFullYear()} E-Commerce Inc. All rights reserved. Crafted with excellence.</p>
      </div>
    </footer>
  );
}

export default Footer;
