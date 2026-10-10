import React, { useState } from 'react';
import './Adminlogin.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { useNavigate, Link } from "react-router-dom";

function Adminlogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleAutoFill = () => {
    setFormData({
      email: "admin@example.com",
      password: "admin123"
    });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setError('Please fill in both email and password.');
      return;
    }

    if (formData.email === "admin@example.com" && formData.password === "admin123") {
      alert('Admin Login Successful! Redirecting to Dashboard...');
      navigate('/Dashboard');
    } else {
      setError('Invalid admin credentials. Use demo: admin@example.com / admin123');
    }
  };

  return (
    <div className="admin-login-wrapper">
      <div className="admin-glow-orb glow-1"></div>
      <div className="admin-glow-orb glow-2"></div>

      <div className="admin-login-card">
        <div className="admin-badge-header">
          <div className="admin-icon-shield">
            <i className="fa-solid fa-shield-halved"></i>
          </div>
          <h2>Admin Control Center</h2>
          <p>Secure authentication for store managers & staff</p>
        </div>

        <form className="admin-form-element" onSubmit={handleSubmit}>
          <div className="input-field-group">
            <label>Admin Email</label>
            <div className="input-box">
              <i className="fa-regular fa-envelope"></i>
              <input
                type="email"
                name="email"
                placeholder="admin@example.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="input-field-group">
            <label>Password</label>
            <div className="input-box">
              <i className="fa-solid fa-lock"></i>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
              />
              <span
                className="eye-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
                role="button"
                aria-label="Toggle password visibility"
              >
                <i className={`fa-solid ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
              </span>
            </div>
          </div>

          {error && (
            <div className="error-alert">
              <i className="fa-solid fa-circle-exclamation me-2"></i>
              {error}
            </div>
          )}

          <button type="submit" className="admin-submit-btn">
            <span>Sign In to Dashboard</span>
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </form>

        {/* Demo Quick Fill Card */}
        <div className="demo-credentials-box">
          <div className="demo-info">
            <span className="demo-tag">DEMO</span>
            <code>admin@example.com / admin123</code>
          </div>
          <button type="button" onClick={handleAutoFill} className="btn-autofill">
            Auto-fill
          </button>
        </div>

        <div className="admin-card-footer">
          <Link to="/" className="back-store-link">
            <i className="fa-solid fa-chevron-left me-1"></i> Return to Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Adminlogin;
