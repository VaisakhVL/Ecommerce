import React, { useState } from "react";
import "./Registerpage.css";
import '@fortawesome/fontawesome-free/css/all.min.css';
import { Link, useNavigate } from 'react-router-dom';
import axios from "axios";
function Registerpage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const validateForm = () => {
    let formErrors = {};
    let isValid = true;

    // Name validation
    if (!formData.name.trim()) {
      formErrors.name = "Full name is required";
      isValid = false;
    }

    // Email validation
    if (!formData.email) {
      formErrors.email = "Email is required";
      isValid = false;
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      formErrors.email = "Email address is invalid";
      isValid = false;
    }

    // Phone validation
    if (!formData.phone) {
      formErrors.phone = "Phone number is required";
      isValid = false;
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      formErrors.phone = "Enter a valid 10-digit phone number";
      isValid = false;
    }

    // Address validation
    if (!formData.address.trim()) {
      formErrors.address = "Address is required";
      isValid = false;
    }

    // Password validation
    if (!formData.password) {
      formErrors.password = "Password is required";
      isValid = false;
    } else if (formData.password.length < 6) {
      formErrors.password = "Password must be at least 6 characters";
      isValid = false;
    }

    // Confirm password validation
    if (!formData.confirmPassword) {
      formErrors.confirmPassword = "Confirm password is required";
      isValid = false;
    } else if (formData.confirmPassword !== formData.password) {
      formErrors.confirmPassword = "Passwords do not match";
      isValid = false;
    }

    setErrors(formErrors);
    return isValid;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("Form Submitted", formData);
      

      axios.post("http://127.0.0.1:5000/user", formData).then((result) => {
        console.log(result.data.message)
        if (result.data.status == 200) {
          alert(result.data.message)
          navigate("/login"); 
        }else{
          alert(result.data.message);
        }
      })
      .catch((err) =>{
        console.error(err);
      })

    }
  };


  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleSubmit}>
        <div className="register-brand-badge">
          <i className="bi bi-person-plus-fill"></i>
        </div>
        <h2>Create an Account</h2>
        <p className="register-subtext">Join thousands of happy shoppers today</p>

        <div className="input-group-custom">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          {errors.name && <p className="error-text">{errors.name}</p>}
        </div>

        <div className="input-group-custom">
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />
          {errors.email && <p className="error-text">{errors.email}</p>}
        </div>

        <div className="input-group-custom">
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number (10 Digits)"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          {errors.phone && <p className="error-text">{errors.phone}</p>}
        </div>

        <div className="input-group-custom">
          <input
            type="text"
            name="address"
            placeholder="Delivery Address"
            value={formData.address}
            onChange={handleChange}
            required
          />
          {errors.address && <p className="error-text">{errors.address}</p>}
        </div>

        <div className="input-group-custom password-field">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password (min. 6 chars)"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <span
            className="eye-icon"
            onClick={() => setShowPassword(!showPassword)}
            title={showPassword ? "Hide password" : "Show password"}
          >
            <i className={`bi ${showPassword ? "bi-eye-slash-fill" : "bi-eye-fill"}`}></i>
          </span>
          {errors.password && <p className="error-text">{errors.password}</p>}
        </div>

        <div className="input-group-custom password-field">
          <input
            type={showConfirm ? "text" : "password"}
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />
          <span
            className="eye-icon"
            onClick={() => setShowConfirm(!showConfirm)}
            title={showConfirm ? "Hide password" : "Show password"}
          >
            <i className={`bi ${showConfirm ? "bi-eye-slash-fill" : "bi-eye-fill"}`}></i>
          </span>
          {errors.confirmPassword && (
            <p className="error-text">{errors.confirmPassword}</p>
          )}
        </div>

        <button type="submit" className="register-submit-btn">
          Create Account <i className="bi bi-arrow-right ms-2"></i>
        </button>

        <p className="login-text">
          Already have an account? <Link to="/login">Sign In</Link>
        </p>
      </form>
    </div>
  );
}

export default Registerpage;
