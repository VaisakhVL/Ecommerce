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
    return (
      <div className="product-detail-container">
        <div className="detail-loading-state">
          <div className="spinner-border text-primary" role="status"></div>
          <p className="mt-3 text-muted">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-detail-container">
        <div className="detail-error-state">
          <i className="bi bi-exclamation-circle text-warning display-4"></i>
          <h3 className="mt-3">Product Not Found</h3>
          <p className="text-muted">The product you're looking for doesn't exist or has been removed.</p>
          <button className="back-btn mt-3" onClick={() => navigate('/Userproduct')}>
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  const discountPrice = Math.round((product.Price || 0) * 1.25);

  return (
    <div className="product-detail-wrapper">
      <div className="product-detail-container">
        {/* Navigation Bar */}
        <div className="detail-top-bar">
          <button className="back-btn" onClick={() => navigate(-1)}>
            <i className="bi bi-arrow-left me-2"></i> Back
          </button>
          <div className="detail-breadcrumb">
            <Link to="/home">Home</Link>
            <span className="separator">/</span>
            <Link to="/Userproduct">Products</Link>
            <span className="separator">/</span>
            <span className="current-crumb">{product.ProductName}</span>
          </div>
        </div>

        <div className="product-detail-card">
          {/* Image Showcase */}
          <div className="product-image-section">
            <div className="image-wrapper-glow">
              {product.image ? (
                <img
                  src={`http://127.0.0.1:5000/${product.image.filename}`}
                  alt={product.ProductName}
                  className="product-detail-image"
                />
              ) : (
                <div className="no-image">
                  <i className="bi bi-image text-muted display-4"></i>
                  <span>No image preview available</span>
                </div>
              )}
            </div>
            <div className="product-guarantee-badge">
              <i className="bi bi-patch-check-fill text-primary me-2"></i> Verified Authentic Product
            </div>
          </div>

          {/* Info Section */}
          <div className="product-info-section">
            <div className="product-meta-tags">
              <span className="category-tag">{product.Category || 'General'}</span>
              <span className="stock-tag in-stock">
                <i className="bi bi-check-circle-fill me-1"></i> In Stock
              </span>
            </div>

            <h1 className="product-title">{product.ProductName}</h1>

            <div className="product-rating-row">
              <div className="rating-stars">
                <i className="bi bi-star-fill text-warning"></i>
                <i className="bi bi-star-fill text-warning"></i>
                <i className="bi bi-star-fill text-warning"></i>
                <i className="bi bi-star-fill text-warning"></i>
                <i className="bi bi-star-half text-warning"></i>
                <span className="rating-score">4.7</span>
              </div>
              <span className="rating-divider">•</span>
              <span className="rating-count">128 Verified Ratings</span>
            </div>

            <div className="product-price-box">
              <div className="price-main">
                <span className="currency-symbol">₹</span>
                <span className="current-price-val">{Number(product.Price || 0).toLocaleString('en-IN')}</span>
              </div>
              <div className="price-old-wrap">
                <span className="old-price-val">₹{Number(discountPrice).toLocaleString('en-IN')}</span>
                <span className="discount-pill">20% OFF</span>
              </div>
            </div>

            <div className="description-container">
              <h4 className="section-subtitle">Product Overview</h4>
              <p className="product-description">
                {product.Description || 'Experience outstanding quality with this premium item, crafted to perfection and guaranteed to meet high performance standards.'}
              </p>
            </div>

            {/* Quick Benefits list */}
            <div className="product-perks-grid">
              <div className="perk-item">
                <i className="bi bi-truck text-primary"></i>
                <div>
                  <strong>Free Delivery</strong>
                  <span>On orders above ₹499</span>
                </div>
              </div>
              <div className="perk-item">
                <i className="bi bi-arrow-repeat text-primary"></i>
                <div>
                  <strong>7 Days Return</strong>
                  <span>Hassle-free guarantee</span>
                </div>
              </div>
              <div className="perk-item">
                <i className="bi bi-shield-lock-fill text-primary"></i>
                <div>
                  <strong>Secure Checkout</strong>
                  <span>256-bit encrypted</span>
                </div>
              </div>
            </div>

            {/* Call To Actions */}
            <div className="detail-actions">
              <button className="add-to-cart-btn" onClick={() => cartProduct(product._id)}>
                <i className="bi bi-cart-plus me-2"></i> Add to Cart
              </button>
              <Link to={`/buynow/${product._id}`} className="buy-now-link">
                <button className="add-to-buy-now-btn">
                  <i className="bi bi-lightning-charge-fill me-2"></i> Buy Now
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetailPageUser;
