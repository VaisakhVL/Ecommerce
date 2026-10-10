import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import "./Sidebarr.css";

function Sidebarr() {
  const location = useLocation();

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <i className="bi bi-shield-lock-fill text-primary me-2"></i>
        <span>ShopAdmin</span>
      </div>

      <ul className="sidebar-menu">
        <Link to="/dashboard" className={location.pathname.toLowerCase() === "/dashboard" ? "active" : ""}>
          <li><i className="bi bi-grid-1x2-fill"></i> Dashboard</li>
        </Link>
        <Link to="/viewproduct" className={location.pathname === "/viewproduct" ? "active" : ""}>
          <li><i className="bi bi-boxes"></i> Inventory</li>
        </Link>
        <Link to="/addproduct" className={location.pathname === "/addproduct" ? "active" : ""}>
          <li><i className="bi bi-plus-circle-fill"></i> Add Product</li>
        </Link>
        <Link to="/Userdetails" className={location.pathname === "/Userdetails" ? "active" : ""}>
          <li><i className="bi bi-people-fill"></i> Customers</li>
        </Link>
        <Link to="/Myorders" className={location.pathname === "/Myorders" ? "active" : ""}>
          <li><i className="bi bi-receipt"></i> Orders</li>
        </Link>
        <Link to="/admin" className="logout-nav-item">
          <li><i className="bi bi-box-arrow-right"></i> Sign Out</li>
        </Link>
      </ul>
    </aside>
  );
}

export default Sidebarr;
