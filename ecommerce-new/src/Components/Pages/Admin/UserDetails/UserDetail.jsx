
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
     <Sidebarr/>

      {/* ===== Content ===== */}
      <div className="content">
        <div className="user-detail-container">
          {users.length === 0 ? (
            <div className="error-message">No users found.</div>
          ) : (
            users.map((user) => (
              <div className="user-detail-card" key={user._id}>
                <h2>User Details 👤</h2>

                <div className="user-detail-row">
                  <strong>Name:</strong> <span>{user.FullName}</span>
                </div>

                <div className="user-detail-row">
                  <strong>Email:</strong> <span>{user.EmailAddress}</span>
                </div>

                <div className="user-detail-row">
                  <strong>Phone:</strong>{" "}
                  <span>{user.PhoneNumber || "N/A"}</span>
                </div>

                <div className="user-detail-row">
                  <strong>Role:</strong>{" "}
                  <span>{user.role || "User"}</span>
                </div>

                <div className="user-detail-row">
                  <strong>Address:</strong>{" "}
                  <span>{user.Address || "N/A"}</span>
                </div>

                <div className="back-btn-container">
                  <Link to="/dashboard" className="back-btn">
                    ← Back to dashboard
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default UserDetail;

