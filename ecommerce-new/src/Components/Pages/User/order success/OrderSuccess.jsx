import React from "react";
import { useNavigate } from "react-router-dom";
import "./OrderSuccess.css";

function OrderSuccess() {
  const navigate = useNavigate();

  return (
    <div className="order-success-page">
      <div className="success-container">
        <div className="success-icon">✅</div>
        <h2>Order Placed Successfully!</h2>
        <p>
          Thank you for your purchase. Your order has been placed successfully
          and is being processed. You will receive an update soon.
        </p>

        <div className="buttons">
          <button className="home-btn" onClick={() => navigate("/home")}>
            Continue Shopping
          </button>
          <button className="orders-btn" onClick={() => navigate("/orderview")}>
            View My Orders
          </button>
        </div>
      </div>
    </div>
  );
}

export default OrderSuccess;
