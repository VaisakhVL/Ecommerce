import React from "react";
import { useNavigate } from "react-router-dom";
import "./OrderSuccess.css";

function OrderSuccess() {
  const navigate = useNavigate();

  return (
    <div className="order-success-page">
      <div className="success-container">
        <div className="success-icon-wrapper">
          <i className="bi bi-check-circle-fill"></i>
        </div>
        <h2>Order Confirmed!</h2>
        <span className="order-confirmed-subbadge">Payment Status: Verified</span>
        <p>
          Thank you for shopping with us! Your order has been placed successfully and is now being packaged with love and care.
        </p>

        <div className="order-perks-box">
          <div className="perk-row">
            <i className="bi bi-box-seam text-primary"></i>
            <span>Estimated delivery in 2-4 business days</span>
          </div>
          <div className="perk-row">
            <i className="bi bi-bell text-primary"></i>
            <span>SMS & Email notifications dispatched</span>
          </div>
        </div>

        <div className="buttons">
          <button className="orders-btn" onClick={() => navigate("/orderview")}>
            <i className="bi bi-receipt me-2"></i> Track Orders
          </button>
          <button className="home-btn" onClick={() => navigate("/home")}>
            <i className="bi bi-bag me-2"></i> Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}

export default OrderSuccess;
