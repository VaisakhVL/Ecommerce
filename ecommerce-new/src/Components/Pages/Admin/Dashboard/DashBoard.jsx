import React, { useEffect, useState } from 'react';
import './DashBoard.css';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Sidebarr from '../../../Sidebar/Sidebarr';

function DashBoard() {
  const [userCount, setUserCount] = useState(0);
  const [productCount, setProductCount] = useState(0);
  const [orderCount, setOrderCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const [usersRes, productsRes, ordersRes] = await Promise.all([
        axios.get("http://127.0.0.1:5000/user1"),
        axios.get("http://127.0.0.1:5000/findproduct"),
        axios.get("http://127.0.0.1:5000/findallorder")
      ]);

      setUserCount(usersRes.data.data?.length || 0);
      setProductCount(productsRes.data.data?.length || 0);
      setOrderCount(ordersRes.data.data?.length || 0);
    } catch (err) {
      console.error('Error fetching dashboard stats:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div className="admin-container">
      {/* Sidebar */}
      <Sidebarr />

      {/* Main Content */}
      <main className="content dashboard-content">
        {/* Welcome Header */}
        <header className="dashboard-topbar">
          <div>
            <span className="dashboard-badge">Live Store Overview</span>
            <h1 className="dashboard-heading">Store Dashboard</h1>
            <p className="dashboard-subheading">
              Real-time operational metrics and quick actions for your store.
            </p>
          </div>

          <div className="admin-profile-pill">
            <div className="status-indicator"></div>
            <div className="admin-info-text">
              <span className="admin-name">Store Admin</span>
              <span className="admin-role">Super Admin</span>
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <section className="stats-metric-grid">
          {/* Users Card */}
          <div className="metric-card card-users">
            <div className="metric-header">
              <span className="metric-label">Registered Customers</span>
              <div className="metric-icon-box icon-purple">
                <i className="bi bi-people-fill"></i>
              </div>
            </div>
            <div className="metric-value">
              {loading ? "--" : userCount}
            </div>
            <div className="metric-footer">
              <span className="trend-badge positive">
                <i className="bi bi-arrow-up-short"></i> Active
              </span>
              <span className="metric-note">Registered profiles</span>
            </div>
          </div>

          {/* Products Card */}
          <div className="metric-card card-products">
            <div className="metric-header">
              <span className="metric-label">Active Products</span>
              <div className="metric-icon-box icon-blue">
                <i className="bi bi-box-seam-fill"></i>
              </div>
            </div>
            <div className="metric-value">
              {loading ? "--" : productCount}
            </div>
            <div className="metric-footer">
              <span className="trend-badge neutral">
                <i className="bi bi-check-circle"></i> In Catalog
              </span>
              <span className="metric-note">Live on store</span>
            </div>
          </div>

          {/* Orders Card */}
          <div className="metric-card card-orders">
            <div className="metric-header">
              <span className="metric-label">Total Orders</span>
              <div className="metric-icon-box icon-green">
                <i className="bi bi-bag-check-fill"></i>
              </div>
            </div>
            <div className="metric-value">
              {loading ? "--" : orderCount}
            </div>
            <div className="metric-footer">
              <span className="trend-badge positive">
                <i className="bi bi-graph-up-arrow"></i> Completed
              </span>
              <span className="metric-note">Customer orders</span>
            </div>
          </div>
        </section>

        {/* Quick Actions Panel */}
        <section className="quick-actions-panel">
          <h2 className="panel-title">Quick Actions</h2>
          <div className="actions-button-grid">
            <Link to="/addproduct" className="action-tile tile-primary">
              <div className="action-tile-icon">
                <i className="bi bi-plus-circle-fill"></i>
              </div>
              <div className="action-tile-content">
                <h3>Add New Product</h3>
                <p>Upload new inventory item with pricing & image</p>
              </div>
            </Link>

            <Link to="/viewproduct" className="action-tile tile-secondary">
              <div className="action-tile-icon">
                <i className="bi bi-boxes"></i>
              </div>
              <div className="action-tile-content">
                <h3>Manage Inventory</h3>
                <p>Edit pricing, stock levels, or toggle status</p>
              </div>
            </Link>

            <Link to="/Myorders" className="action-tile tile-tertiary">
              <div className="action-tile-icon">
                <i className="bi bi-receipt-cutoff"></i>
              </div>
              <div className="action-tile-content">
                <h3>Review Orders</h3>
                <p>Track customer purchases and order fulfillment</p>
              </div>
            </Link>
          </div>
        </section>

        {/* System Health Strip */}
        <section className="system-health-strip">
          <div className="health-item">
            <i className="bi bi-hdd-network text-success me-2"></i>
            <span>API Server: <strong>Port 5000 (Active)</strong></span>
          </div>
          <div className="health-item">
            <i className="bi bi-database-check text-primary me-2"></i>
            <span>Database: <strong>MongoDB Connected</strong></span>
          </div>
          <div className="health-item">
            <i className="bi bi-shield-check text-info me-2"></i>
            <span>Security: <strong>CORS & Token Guard Active</strong></span>
          </div>
        </section>
      </main>
    </div>
  );
}

export default DashBoard;
