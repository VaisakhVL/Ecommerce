import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./MyOrders.css";
import Sidebarr from "../../../Sidebar/Sidebarr";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:5000/findallorder");

      if (res.data?.status == 200) {
        console.log(res.data.data)
        setOrders(res.data.data);
      }
    } catch (err) {
      console.error("Error fetching orders:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) {
    return <div className="loading">Loading your orders...</div>;
  }

  return (
    <div className="admin-container">
      {/* Sidebar */}
      <Sidebarr />

      {/* Content */}
      <div className="content">
        <h2 className="admin-title">My Orders</h2>

        {orders.length === 0 ? (
          <p className="no-data">No orders found</p>
        ) : (
          orders.map((order) => (
            <div className="order-card" key={order._id}>
              <div className="order-header">
                <p>
                  <strong>Order ID:</strong> {order._id}
                </p>
              </div>

              <p>
                <strong>Date:</strong>{" "}
                {order.createdAt
                  ? new Date(order.createdAt).toLocaleDateString()
                  : "N/A"}
              </p>

              <p>
                <strong>Product Name:</strong>{" "}
                {order.productId?.ProductName}
              </p>

              <p>
                <strong>Category:</strong>{" "}
                {order.productId?.Category}
              </p>

              <p>
                <strong>Address:</strong>{" "}
                {order.userId?.Address}
              </p>

              <p>
                <strong>Total Amount:</strong> ₹{order.amount}
              </p>

              <div className="order-footer">
                <button
                  className="view-btn"
                  onClick={() => navigate(`/Adminorder/${order._id}`)}
                >
                  View Details
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default MyOrders;
