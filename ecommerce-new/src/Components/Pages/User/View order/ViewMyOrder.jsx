import React, { useEffect, useState } from "react";
import "./ViewMyOrder.css";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
function ViewMyOrder() {
  const { id } = useParams();
  const [order,setOrders]= useState();

 
  const findorder = () =>{
    axios.get(`http://127.0.0.1:5000/findoneorder/${id}`)
    .then((res)=>{
      console.log(res.data.data);
      setOrders(res.data.data);
    })
    .catch((err)=>{
      console.error('Error fetching order',err);

    });
  };

  useEffect(() =>{
     const userId = localStorage.getItem("id");

    if(!userId){
      navigate("/login");
      return
    }
    findorder();
  },[id]);
  return (
    <div className="view-order-page">
      <div className="view-order-container">
        <h2>Order Details</h2>

        <div className="order-summary">
          <p><strong>Order ID:</strong>{order?._id} </p>
          <p><strong>Date:</strong> </p>
          <p>
            <strong>Status:</strong>
            <span className="status delivered"></span>
          </p>
          <p><strong>Total:</strong> ₹{order?.amount}</p>
        </div>

        <div className="shipping-info">
          <h3>Shipping Information</h3>
          <p><strong>Name:</strong>{order?.userId?.FullName} </p>
          <p><strong>Email:</strong>{order?.userId?.EmailAddress}</p>
          <p><strong>Phone:</strong>{order?.userId?.PhoneNumber} </p>
          <p><strong>Address:</strong>{order?.userId?.Address} </p>
        </div>

        <div className="product-list">
          <h3>Ordered Products</h3>

          <div className="product-item">
            <img
              src={`http://127.0.0.1:5000/${order?.productId?.image?.filename}`}
              alt={order?.productId?. ProductName}
            />
            <div className="product-info">
              <h4></h4>
              <p>Price: ₹{order?.productId?.Price}</p>
              <p>Quantity:{order?.productId?.stock} </p>
              <p>Subtotal: ₹{order?.amount}</p>
            </div>
          </div>

         
        </div>

        <div className="buttons">
          <Link to="/orderview">
          <button className="back-btn">← Back to My Orders</button></Link>
        </div>
      </div>
    </div>
  );
}

export default ViewMyOrder;
