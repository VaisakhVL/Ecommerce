import React, { useEffect, useState } from 'react';
import './DetailPageUser.css';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { Link } from 'react-router-dom';

function DetailPageUser() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState([null]);
  const [loading, setLoading] = useState(true);

  const userId = localStorage.getItem("id");

  const findProduct = () => {
    axios
      .get(`http://127.0.0.1:5000/findidproduct/${id}`)
      .then((res) => {
        console.log(res.data.data);
        setProduct(res.data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching product', err);
        setLoading(false);
      });
  };

  const cartProduct = () => {
    axios.post("http://127.0.0.1:5000/savecart", {
      userId: userId,
      productId: product._id,
      price: product.Price,
      quantity: 1,
    })
      .then((res) => {
        console.log(res.data);
        alert(res.data.message);
        navigate("/cart");

      })
      .catch((err) => {
        console.error("Error saving cart", err);

      });
  };

  useEffect(() => {
     const userId = localStorage.getItem("id");

    if(!userId){
      navigate("/login");
      return
    }
    findProduct();

  }, [id]);


  if (loading) {
    return <div className="detail-loading">Loading...</div>;
  }

  if (!product) {
    return <div className="detail-error">Product Not Found</div>;
  }

  return (
    <div className="product-detail-container">
      <button className="back-btn" onClick={() => navigate(-1)}>
        Back
      </button>

      <div className="product-detail-card">
        <div className="product-image-section">
          {/*  Show image if available */}
          {product.image ? (
            <img
              src={`http://127.0.0.1:5000/${product.image.filename}`}
              alt={product.ProductName}
              className="product-detail-image"
            />
          ) : (
            <div className="no-image">No Image Available</div>
          )}
        </div>

        <div className="product-info-section">
          <h1 className="product-title">{product.ProductName}</h1>
          <p className="product-category">Category: {product.Category}</p>
          <p className="product-price">Price: ${product.Price}</p>
          <p className="product-description">
            {product.Description || 'No description available'}
          </p>
          
            <button className="add-to-cart-btn" onClick={() => cartProduct(product._id)}>Add to Cart</button>
          <Link to={`/buynow/${product._id}`}>
            <button className="add-to-buy-now-btn">Buy Now</button></Link>
        </div>
      </div>
    </div>
  );
}

export default DetailPageUser;
