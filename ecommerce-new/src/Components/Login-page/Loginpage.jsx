import React, { useState } from 'react';
import './Loginpage.css';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Loginpage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const validateForm = () => {
    let formErrors = {};
    let isValid = true;

    if (!formData.email) {
      formErrors.email = 'Email is required';
      isValid = false;
    } else if (!/\S+@\S+\.\S+$/.test(formData.email)) {
      formErrors.email = 'Email address is invalid';
      isValid = false;
    }

    if (!formData.password) {
      formErrors.password = 'Password is required';
      isValid = false;
    } else if (formData.password.length < 6) {
      formErrors.password = 'Password must be at least 6 characters';
      isValid = false;
    }

    setErrors(formErrors);
    return isValid;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log('Form Submitted', formData);

      axios
        .post('http://127.0.0.1:5000/users', formData)
        .then((result) => {
          if (result.status === 200 && result.data?.data?._id) {
            alert(result.data.message || 'Login successful');
            localStorage.setItem("id", result.data.data._id);
            navigate("/home");
          } else {
            alert(result.data.message || 'Login failed');
          }
        })
        .catch((err) => {
          alert(err.response?.data?.message || 'Login failed');
        });
    }
  };


  return (

    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Welcome Back</h2>
        <p className="login-subtext">Login to continue shopping</p>

        {/* Email field */}
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />
        {errors.email && <p className="error-text">{errors.email}</p>}

        {/* Password field with eye icon */}
        <div className="password-wrapper">
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <span
            className="eye-icon"
            onClick={() => setShowPassword(!showPassword)}
          >
            <i
              className={`fa-solid ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}
            ></i>
          </span>
        </div>
        {errors.password && <p className="error-text">{errors.password}</p>}

        {/* Forgot password link */}
        <div className="forgot-password">
          <Link to="">Forgot Password?</Link>
        </div>

        <button type="submit" className="login-btn">
          Login
        </button>

        <p className="login-text">
          Don't have an account? <Link to="/register">Register</Link>
        </p>

        <div className="social-login">
          <p>Or login with</p>
          <div className="social-icons">
            <a href="#" className="google">
              <i className="fa-brands fa-google"></i>
            </a>
            <a href="#" className="facebook">
              <i className="fa-brands fa-facebook-f"></i>
            </a>
            <a href="#" className="twitter">
              <i className="fa-brands fa-twitter"></i>
            </a>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Loginpage;



