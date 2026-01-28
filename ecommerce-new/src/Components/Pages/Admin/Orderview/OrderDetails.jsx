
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
    <div className="view-order-page">
      <div className="view-order">
        <h2>Order Details</h2>

        <div className="order-summary">
          <p><strong>Order ID:</strong> {order?._id}</p>
          <p><strong>Date:</strong> {order?.createdAt}</p>
          <p>
            <strong>Status:</strong>
            <span className="status delivered">{order?.status}</span>
          </p>
          <p><strong>Total:</strong> ₹{order?.amount}</p>
        </div>

        <div className="shipping-info">
          <h3>Shipping Information</h3>
          <p><strong>Name:</strong> {order?.userId?.FullName}</p>
          <p><strong>Email:</strong> {order?.userId?.EmailAddress}</p>
          <p><strong>Phone:</strong> {order?.userId?.PhoneNumber}</p>
          <p><strong>Address:</strong> {order?.userId?.Address}</p>
        </div>

        <div className="product-list">
          <h3>Ordered Products</h3>

          <div className="product-item">
            <img
              src={`http://127.0.0.1:5000/${order?.productId?.image?.filename}`}
              alt={order?.productId?.ProductName}
            />
            <div className="product-info">
              <h4>{order?.productId?.ProductName}</h4>
              <p>Price: ₹{order?.productId?.Price}</p>
              <p>Quantity: {order?.quantity}</p>
              <p>Subtotal: ₹{order?.amount}</p>
            </div>
          </div>
        </div>

        <div className="buttons">
          <Link to="/Myorders">
            <button className="back-btn">← Back to My Orders</button>
          </Link>
        </div>
      </div>
    </div>
  </div>
);

}

export default OrderDetails;

