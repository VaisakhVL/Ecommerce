import React from "react";
import "./Landingpage.css";
import { Link } from "react-router-dom";

function Landingpage() {
  return (
    <div>



      {/* ---------------- HERO SECTION ---------------- */}
      <div className="hero">
        <h1>Welcome to E-COMMERCE</h1>
        <p>Your one-stop shop for the best deals online</p>
        <Link to="/login">
          <button className="cta-btn">Start Shopping</button>
        </Link>
      </div>

      {/* ---------------- FOOTER ---------------- */}
      <footer className="footer">
        <p>© 2025 E-Commerce. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Landingpage;
