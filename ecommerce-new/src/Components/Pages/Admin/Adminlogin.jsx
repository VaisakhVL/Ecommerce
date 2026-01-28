import React, { useState } from 'react'
import "./Adminlogin.css"
import '@fortawesome/fontawesome-free/css/all.min.css';
import { useNavigate } from "react-router-dom";

function Adminlogin() {
  const navigate = useNavigate();

  const[formData, setFormData] = useState({
    email : "",
    password : "",
  });

  const [showPassword,setShowPassword] = useState(false);
  const [error, setError] = useState('');
 

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]:e.target.value});
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic Validation
   if(!formData.email || !formData.password){
    setError('Please fill in all fields');
    return;
   }

  //  Static admin credentials
  if(formData.email === "admin@example.com" && formData.password === "admin123"){
    alert('Admin Login Successfull!');
    navigate('/Dashboard');
  }else {
    setError('Invalid admin credentials');
  }
  };
  return (
  <div className="admin-login-container">
      <form className="admin-login-form" onSubmit={handleSubmit}>
        <h2>Admin Login</h2>

        <div className="input-group">
          <i className="fa-solid fa-user"></i>
          <input
            type="email"
            name="email"
            placeholder="Admin Email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <i className="fa-solid fa-lock"></i>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />
          <span
            className="eye-icon"
            onClick={() => setShowPassword(!showPassword)}
          >
            <i className={`fa-solid ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
          </span>
        </div>

        {error && <p className="error-text">{error}</p>}

        <button type="submit" className="login-btn">
          Login
        </button>
      </form>
    </div>
  )
}

export default Adminlogin
