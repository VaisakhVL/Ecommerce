

import React, { useEffect, useState } from "react";
import axios from "axios";
import "./UserProducts.css";
import { Link, useNavigate } from "react-router-dom";

function UserProduct() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const fetchProducts = () =>{
      axios
      .get("http://127.0.0.1:5000/findproduct")
      .then((res) => {
        console.log(res.data.data);
        setProducts(res.data.data || []); 
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products", err);
        setLoading(false);
      });
  }

  useEffect(() => {
    const userId = localStorage.getItem("id");
    
     if (!userId) {
      navigate("/login");
      return;
    }
    fetchProducts();
  }, []);

  if (loading) {
    return <div className="loading">Loading Products...</div>;
  }

  return (
    <div className="user-products-container">
      <h1 className="page-title">🛍️ Our Products</h1>

      <div className="product-grid">
        {products.length > 0 ? (
          products.map((product) => (
            <div className="product-card" key={product._id}>
              
              <img
                src={
                  product?.image?.filename
                    ? `http://127.0.0.1:5000/${product.image.filename}`
                    : "/no-image.png"   
                }
                alt={product.ProductName}
                className="product-image"
              />

              <div className="product-info">
                <h3 className="product-name">{product.ProductName}</h3>
                <p className="product-price">₹ {product.Price}</p>

                <Link
                  to={`/userproductdetail/${product._id}`}
                  className="view-btn"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </div>
  );
}

export default UserProduct;

