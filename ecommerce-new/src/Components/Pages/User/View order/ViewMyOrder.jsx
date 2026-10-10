import React, { useEffect, useState } from "react";
import "./ViewMyOrder.css";
import { Link, useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function ViewMyOrder() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrders] = useState(null);
  const [loading, setLoading] = useState(true);

  const findorder = () => {
    axios.get(`http://127.0.0.1:5000/findoneorder/${id}`)
      .then((res) => {
        setOrders(res.data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching order', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    const userId = localStorage.getItem("id");
    if (!userId) {
      navigate("/login");
      return;
    }
    findorder();
  }, [id]);

  if (loading) {
    return (
      <div className="view-order-page">
        <div className="view-order-container text-center py-5">
          <div className="spinner-border text-primary" role="status"></div>
          <p className="mt-3 text-muted">Retrieving order details...</p>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="view-order-page">
        <div className="view-order-container text-center py-5">
          <h3>Order Details Not Found</h3>
          <Link to="/orderview">
            <button className="back-btn mt-3">Back to Orders</button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="view-order-page">
      <div className="view-order-container">
        {/* Top Header */}
        <div className="order-details-header">
          <div>
            <span className="order-sub-title">Order Summary</span>
            <h2 className="order-main-title">Invoice #{order._id.slice(-8).toUpperCase()}</h2>
          </div>
          <Link to="/orderview">
            <button className="back-btn">
              <i className="bi bi-arrow-left me-1"></i> Back to Orders
            </button>
          </Link>
        </div>

        {/* Status Tracker */}
        <div className="order-status-card">
          <div className="status-badge-row">
            <span className="badge-status-pill confirmed">
              <i className="bi bi-check2-circle me-1"></i> Confirmed & Processing
            </span>
            <span className="order-date-text">Payment Method: {order.paymentMethod || 'COD'}</span>
          </div>
          <div className="order-timeline-dots">
            <div className="timeline-dot active">
              <div className="dot"></div>
              <span>Placed</span>
            </div>
            <div className="timeline-line active"></div>
            <div className="timeline-dot active">
              <div className="dot"></div>
              <span>Processing</span>
            </div>
            <div className="timeline-line"></div>
            <div className="timeline-dot">
              <div className="dot"></div>
              <span>Shipped</span>
            </div>
            <div className="timeline-line"></div>
            <div className="timeline-dot">
              <div className="dot"></div>
              <span>Delivered</span>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="order-content-grid">
          {/* Product details */}
          <div className="order-product-card">
            <h4 className="card-section-title">Purchased Item</h4>
            <div className="product-item-row">
              <div className="product-thumb">
                {order.productId?.image?.filename ? (
                  <img
                    src={`http://127.0.0.1:5000/${order.productId.image.filename}`}
                    alt={order.productId.ProductName}
                  />
                ) : (
                  <div className="no-img-thumb"><i className="bi bi-image text-muted"></i></div>
                )}
              </div>
              <div className="product-meta">
                <span className="badge bg-light text-dark mb-1">{order.productId?.Category || 'General'}</span>
                <h5 className="product-heading">{order.productId?.ProductName || 'Unnamed Product'}</h5>
                <div className="pricing-meta">
                  <span>Price: ₹{Number(order.productId?.Price || 0).toLocaleString('en-IN')}</span>
                  <span className="text-muted">•</span>
                  <span className="text-primary fw-bold">Charged: ₹{Number(order.amount || 0).toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Shipping details */}
          <div className="shipping-info-card">
            <h4 className="card-section-title">Delivery Information</h4>
            <div className="shipping-rows">
              <div className="info-row">
                <i className="bi bi-person text-primary"></i>
                <div>
                  <small>Recipient</small>
                  <strong>{order.userId?.FullName || order.userId?.name || 'Customer'}</strong>
                </div>
              </div>
              <div className="info-row">
                <i className="bi bi-geo-alt text-primary"></i>
                <div>
                  <small>Delivery Address</small>
                  <p className="mb-0">{order.userId?.Address || 'Registered delivery address'}</p>
                </div>
              </div>
              <div className="info-row">
                <i className="bi bi-telephone text-primary"></i>
                <div>
                  <small>Phone Contact</small>
                  <strong>{order.userId?.PhoneNumber || order.userId?.phone || 'Not provided'}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Summary */}
        <div className="order-total-card">
          <div className="total-label">Grand Total Paid</div>
          <div className="total-value">₹{Number(order.amount || 0).toLocaleString('en-IN')}</div>
        </div>
      </div>
    </div>
  );
}

export default ViewMyOrder;
