import React, { useState, useEffect } from 'react';
import './Navbar.css';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const userId = localStorage.getItem("id");

  // Fetch cart count when logged in or when location changes
  useEffect(() => {
    if (userId) {
      axios
        .get(`http://127.0.0.1:5000/findallcart/${userId}`)
        .then((res) => {
          if (res.data?.data) {
            setCartCount(res.data.data.length);
          }
        })
        .catch(() => {
          // silently handle if offline or not found
        });
    }
  }, [userId, location.pathname]);

  // Close menu on route transition
  useEffect(() => {
    setIsNavOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("id");
    navigate("/login");
  };

  const navLinks = [
    { path: '/home', label: 'Home', icon: 'bi-house-door' },
    { path: '/Userproduct', label: 'Products', icon: 'bi-grid' },
    { path: '/orderview', label: 'My Orders', icon: 'bi-receipt' },
    { path: '/about', label: 'About', icon: 'bi-info-circle' },
    { path: '/Contact', label: 'Contact', icon: 'bi-envelope' },
  ];

  const isCurrentActive = (path) => {
    return location.pathname.toLowerCase() === path.toLowerCase();
  };

  return (
    <header className="navbar-wrapper">
      <nav className="luxury-navbar">
        <div className="navbar-container">

          {/* Left: Brand Identity */}
          <Link className="navbar-brand" to="/home">
            <div className="brand-icon-box">
              <i className="bi bi-bag-check-fill"></i>
            </div>
            <div className="brand-text-group">
              <span className="brand-name">ApexMart</span>
              <span className="brand-tag">STORE</span>
            </div>
          </Link>

          {/* Mobile Hamburger Button */}
          <button
            className={`navbar-toggle-btn ${isNavOpen ? 'open' : ''}`}
            type="button"
            onClick={() => setIsNavOpen(!isNavOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isNavOpen}
          >
            <span className="hamburger-bar"></span>
            <span className="hamburger-bar"></span>
            <span className="hamburger-bar"></span>
          </button>

          {/* Center Navigation Links & Right Actions */}
          <div className={`navbar-menu-drawer ${isNavOpen ? 'show' : ''}`}>
            
            {/* Nav Links */}
            <ul className="nav-links-list">
              {navLinks.map((item) => {
                const active = isCurrentActive(item.path);
                return (
                  <li key={item.path} className="nav-item">
                    <Link
                      to={item.path}
                      className={`nav-link ${active ? 'active' : ''}`}
                      onClick={() => setIsNavOpen(false)}
                    >
                      <i className={`bi ${item.icon} nav-link-icon`}></i>
                      <span>{item.label}</span>
                      {active && <span className="active-dot"></span>}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Right: Actions (Cart & Logout) */}
            <div className="navbar-actions">
              <Link
                to="/cart"
                className={`cart-action-btn ${isCurrentActive('/cart') ? 'active' : ''}`}
                onClick={() => setIsNavOpen(false)}
              >
                <div className="cart-icon-wrapper">
                  <i className="bi bi-cart3"></i>
                  {cartCount > 0 && <span className="cart-badge-pill">{cartCount}</span>}
                </div>
                <span className="cart-btn-label">Cart</span>
              </Link>

              <button
                className="logout-action-btn"
                onClick={handleLogout}
                title="Sign out of your account"
              >
                <i className="bi bi-box-arrow-right me-2"></i>
                <span>Logout</span>
              </button>
            </div>

          </div>

        </div>
      </nav>
    </header>
  );
}

export default Navbar;
