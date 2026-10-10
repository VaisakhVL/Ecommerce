
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Sidebarr from '../../../Sidebar/Sidebarr';
import "./OrderDetails.css"

function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  const findOrder = async () => {
    try {
      const res = await axios.get(
        `http://127.0.0.1:5000/findoneorder/${id}`
      );
      console.log(res.data);
      setOrder(res.data.data); 
    } catch (err) {
      console.error('Error fetching order', err);
    }
  };

  useEffect(() => {
    findOrder();
  }, [id]);

  return (
    <div className="admin-container">
      {/* Sidebar */}
      <Sidebarr />

      {/* Page Content */}
      <div className="content">
        <div className="admin-order-detail-card">
          <div className="admin-order-header">
            <div>
              <span className="admin-subtitle">Order Inspector</span>
              <h2 className="admin-title">Order #{order?._id?.slice(-8).toUpperCase()}</h2>
            </div>
            <Link to="/Myorders">
              <button className="btn btn-outline-secondary btn-sm px-3 rounded-pill">
                <i className="bi bi-arrow-left me-1"></i> Back to Orders
              </button>
            </Link>
          </div>

          <div className="row g-4 mt-2">
            {/* Left: Product & Amount */}
            <div className="col-lg-7">
              <div className="admin-order-item-box p-3 rounded-4 bg-light mb-4">
                <h5 className="fw-bold mb-3">Item Details</h5>
                <div className="d-flex gap-3 align-items-center">
                  <div className="admin-item-thumb">
                    {order?.productId?.image?.filename ? (
                      <img
                        src={`http://127.0.0.1:5000/${order.productId.image.filename}`}
                        alt={order?.productId?.ProductName}
                      />
                    ) : (
                      <i className="bi bi-image text-muted"></i>
                    )}
                  </div>
                  <div>
                    <span className="badge bg-primary-subtle text-primary mb-1">
                      {order?.productId?.Category || 'General'}
                    </span>
                    <h5 className="mb-1 text-dark fw-bold">{order?.productId?.ProductName || "Product"}</h5>
                    <div className="text-muted small">
                      Unit Price: ₹{Number(order?.productId?.Price || 0).toLocaleString('en-IN')}
                    </div>
                  </div>
                </div>
              </div>

              <div className="admin-order-finance p-3 rounded-4 border">
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Total Charged</span>
                  <strong className="fs-4 text-primary">₹{Number(order?.amount || 0).toLocaleString('en-IN')}</strong>
                </div>
                <div className="d-flex justify-content-between text-muted small">
                  <span>Payment Mode</span>
                  <span className="fw-semibold text-dark">{order?.paymentMethod || 'Cash on Delivery (COD)'}</span>
                </div>
              </div>
            </div>

            {/* Right: Shipping & Customer */}
            <div className="col-lg-5">
              <div className="admin-customer-info p-4 rounded-4 border bg-white">
                <h5 className="fw-bold mb-3">Customer Information</h5>
                <div className="mb-3">
                  <small className="text-muted d-block">Full Name</small>
                  <strong className="text-dark">{order?.userId?.FullName || order?.userId?.name || "Customer"}</strong>
                </div>
                <div className="mb-3">
                  <small className="text-muted d-block">Email Address</small>
                  <span className="text-dark">{order?.userId?.EmailAddress || order?.userId?.email || "N/A"}</span>
                </div>
                <div className="mb-3">
                  <small className="text-muted d-block">Phone Number</small>
                  <span className="text-dark">{order?.userId?.PhoneNumber || order?.userId?.phone || "N/A"}</span>
                </div>
                <div>
                  <small className="text-muted d-block">Delivery Address</small>
                  <p className="mb-0 text-dark small">{order?.userId?.Address || order?.userId?.address || "N/A"}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderDetails;

