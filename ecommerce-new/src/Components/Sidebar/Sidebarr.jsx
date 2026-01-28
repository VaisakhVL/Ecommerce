import React from 'react'
import { Link } from 'react-router-dom'
import "./Sidebarr.css"
function Sidebarr() {
  return (
    <div>
         <aside className="sidebar">
        <h2 className="logo">🛍️ ShopAdmin</h2>
        <ul>
           <Link to="/dashboard" ><li>Dashboard</li></Link>
          <Link to="/viewproduct"><li>View all products</li></Link>
          <Link to='/addproduct'><li>Add products</li></Link>
         <Link to="/Userdetails"> <li>View all users</li></Link>
         <Link to = "/Myorders"><li>View all orders</li></Link>
         <Link to ="/admin"><li><button className='btn-btn-danger'>Logout</button></li></Link>
        
        </ul>
      </aside>
    </div>
  )
}

export default Sidebarr
