import React, { useEffect, useState } from 'react'
import './DashBoard.css'
import axios from 'axios';

import Sidebarr from '../../../Sidebar/Sidebarr';

function DashBoard() {

  const [userCount, setUserCount] = useState([]);
  const [productCount, setProductCount] = useState([]);
  const [orderCount, setOrderCount] = useState([]);

  const fetchUser = () => {
    axios.get("http://127.0.0.1:5000/user1")
      .then((res) => {
        console.log(res.data.data);
        setUserCount(res.data.data.length);   
      })
      .catch((err) => {
        console.error('Error fetching user', err);
        alert('Failed to view user');
      });
  };

  const fetchProducts = () => {
    axios.get("http://127.0.0.1:5000/findproduct")
      .then((res) => {
        console.log(res.data.data);
        setProductCount(res.data.data.length);  
      })
      .catch((err) => {
        console.error('Error fetching products', err);
        alert('Failed to view products');
      });
  };

  const fetchOrder = () => {
    axios.get("http://127.0.0.1:5000/findallorder")
      .then((res) => {
        console.log(res.data.data.length);
        setOrderCount(res.data.data.length); 
      })
      .catch((err) => {
        console.error('Error fetching orders', err);
        alert('Failed to view orders');
      });
  };

  useEffect(() => {
    fetchUser();
    fetchProducts();
    fetchOrder();   
  }, []);

  return (
    <div className="dashboard">
      {/* Sidebar */}
     <Sidebarr/>

      {/* Main content */}
      <main className="main-content">
        <header className="dashboard-header">
          <h1>Dashboard</h1>
          <div className="user-info">
            <span>Admin</span>
          </div>
        </header>

        {/* Stats Cards */}
        <section className="stats-section">
          <div className="stat-card">
            <h3>User Count</h3>
            <p>{userCount}</p>
          </div>

          <div className="stat-card">
            <h3>Product Count</h3>
            <p>{productCount}</p>
          </div>

          <div className="stat-card">
            <h3>Order Count</h3>
            <p>{orderCount}</p>
          </div>
        </section>
      </main>
    </div>
  )
}

export default DashBoard;
