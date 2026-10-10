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
        <div className="admin-orders-header">
          <div>
            <span className="admin-subtitle">Order Fulfillment</span>
            <h2 className="admin-title">Customer Orders</h2>
          </div>
          <span className="badge bg-success-subtle text-success border border-success-subtle px-3 py-2 rounded-pill fw-bold">
            Total Orders: {orders.length}
          </span>
        </div>

        {orders.length === 0 ? (
          <div className="no-data py-5 text-center text-muted bg-white rounded-4 border">
            <i className="bi bi-box2 display-5 d-block mb-2 text-secondary"></i>
            No customer orders placed yet.
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="product-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Product Item</th>
                  <th>Category</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th className="text-end">Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td>
                      <code className="text-dark fw-bold">#{order._id.slice(-8).toUpperCase()}</code>
                    </td>
                    <td>
                      <strong className="d-block text-dark">{order.userId?.FullName || order.userId?.name || "Customer"}</strong>
                      <small className="text-muted">{order.userId?.PhoneNumber || "No phone"}</small>
                    </td>
                    <td>
                      <span className="fw-medium text-dark">{order.productId?.ProductName || "Item"}</span>
                    </td>
                    <td>
                      <span className="table-category-pill">{order.productId?.Category || "General"}</span>
                    </td>
                    <td>
                      <strong className="text-dark">₹{Number(order.amount || 0).toLocaleString("en-IN")}</strong>
                    </td>
                    <td>
                      <span className="badge bg-success-subtle text-success border border-success-subtle px-2 py-1 rounded-pill">
                        <i className="bi bi-check-circle-fill me-1"></i> Received
                      </span>
                    </td>
                    <td className="text-end">
                      <button
                        className="btn btn-outline-primary btn-sm px-3 rounded-pill fw-semibold"
                        onClick={() => navigate(`/Adminorder/${order._id}`)}
                      >
                        Details <i className="bi bi-chevron-right ms-1"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyOrders;
