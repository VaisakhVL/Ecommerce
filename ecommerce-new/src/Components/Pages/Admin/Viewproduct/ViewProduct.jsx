
import React, { useEffect, useState } from "react";
import "./Viewproduct.css";
import axios from "axios";
import { Link } from "react-router-dom";
import Sidebarr from "../../../Sidebar/Sidebarr";

function ViewProduct() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:5000/findproduct")
      .then((result) => {
        setProducts(result.data.data || []);
      })
      .catch((err) => {
        console.error("Error fetching products", err);
        alert("Failed to view products");
      });
  }, []);

  return (
    <div className="admin-container">
     <div>
     <Sidebarr/>
     </div>
     <div className="content">
  <h2 className="admin-title">Admin - Product List</h2>

  {/* TABLE WRAPPER */}
  <div className="table-wrapper">
    <table className="product-table">
      <thead>
        <tr>
          <th>Image</th>
          <th>Product Name</th>
          <th>Price (₹)</th>
          <th>Stock</th>
          <th>Category</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {products.length > 0 ? (
          products.map((p) => (
            <tr key={p._id}>
              <td>
                {p.image ? (
                  <img
                    src={`http://127.0.0.1:5000/${p.image.filename}`}
                    alt={p.ProductName}
                    className="product-image"
                  />
                ) : (
                  <span>No Image</span>
                )}
              </td>
              <td>{p.ProductName}</td>
              <td>₹{p.Price}</td>
              <td>{p.Stock}</td>
              <td>{p.Category}</td>
              <td>
                <Link to={`/detail/${p._id}`}>
                  <button className="view-btn">View</button>
                </Link>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="6" className="no-data">
              No products found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
</div>

    </div>
  );
}

export default ViewProduct;

