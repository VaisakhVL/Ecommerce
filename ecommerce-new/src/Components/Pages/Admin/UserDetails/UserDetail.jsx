
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./UserDetail.css";
import Sidebarr from "../../../Sidebar/Sidebarr";

function UserDetail() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("http://127.0.0.1:5000/user1")
      .then((res) => {
        setUsers(res.data.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load user details.");
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="loading">Loading user details...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="admin-container">
      {/* ===== Sidebar ===== */}
      <Sidebarr />

      {/* ===== Content ===== */}
      <div className="content">
        <div className="admin-customers-header">
          <div>
            <span className="admin-subtitle">Customer Management</span>
            <h2 className="admin-title">Registered Users</h2>
          </div>
          <span className="badge bg-primary-subtle text-primary border border-primary-subtle px-3 py-2 rounded-pill fw-bold">
            Total Users: {users.length}
          </span>
        </div>

        <div className="user-detail-container">
          {users.length === 0 ? (
            <div className="no-data py-5 text-center text-muted bg-white rounded-4 border">
              <i className="bi bi-people display-5 d-block mb-2 text-secondary"></i>
              No users registered yet.
            </div>
          ) : (
            <div className="table-wrapper">
              <table className="product-table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Email Address</th>
                    <th>Phone</th>
                    <th>Role</th>
                    <th>Delivery Address</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user._id}>
                      <td>
                        <div className="user-avatar-cell">
                          <div className="user-avatar-circle">
                            {(user.FullName || user.name || "U").charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <strong>{user.FullName || user.name || "Anonymous"}</strong>
                            <small className="text-muted d-block">ID: {user._id?.slice(-6)}</small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="text-dark fw-medium">{user.EmailAddress || user.email}</span>
                      </td>
                      <td>
                        <span className="text-muted">{user.PhoneNumber || user.phone || "N/A"}</span>
                      </td>
                      <td>
                        <span className="badge bg-info-subtle text-info border border-info-subtle px-2 py-1 rounded-pill">
                          {user.role || "Customer"}
                        </span>
                      </td>
                      <td>
                        <span className="text-muted small address-cell">{user.Address || user.address || "N/A"}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default UserDetail;

