import React from 'react'
import "./Navbar.css"
import { Link, useNavigate } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () =>{
    localStorage.removeItem("id");
    navigate("/login");
  }
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
        <div className="container-fluid">

          {/* Brand */}
          <a className="navbar-brand fw-bold text-primary" href="#">
            <i className="bi bi-bag-check-fill me-2"></i> Ecommerce
          </a>

          {/* Toggle button */}
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navbar Items */}
          <div className="collapse navbar-collapse" id="navbarNav">
            
            {/* Left Links */}
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a className="nav-link active ms-5" aria-current="page" href="/home">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link ms-5" href="/Userproduct">Products</a>
              </li>
               <li className="nav-item">
                <a className="nav-link ms-5" href="/orderview">My Orders</a>
              </li>

              <li className="nav-item">
                <a className="nav-link ms-5" href="/About">About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link ms-5" href="/Contact">Contact</a>
              </li>
            </ul>

          

            {/* Cart + Login */}
            <Link to="/cart">
              <button className="btn btn-warning me-2 cart">Cart</button>
            </Link>

            <Link to="/login">
              <button className="btn btn-primary login"
              onClick={handleLogout}
              >Logout</button>
            </Link>

          </div>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
