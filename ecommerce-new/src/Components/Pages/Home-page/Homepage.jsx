import React, { useEffect, useState } from 'react';
import './Homepage.css';
import flight from '../../../assets/flip1.webp';
import book from '../../../assets/flip2.webp';
import bed from '../../../assets/flip3.webp';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

function Homepage() {
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const slides = [
    { image: flight, title: "Super Savings Season", subtitle: "Up to 50% off on premium electronics & gadgets" },
    { image: book, title: "Top-Tier Tech Collection", subtitle: "Discover cutting-edge accessories tailored for work & play" },
    { image: bed, title: "Modern Lifestyle Essentials", subtitle: "Upgrade your space with authentic quality brands" }
  ];

  const categories = [
    { name: "All", icon: "✨" },
    { name: "Electronics", icon: "💻" },
    { name: "Fashion", icon: "👕" },
    { name: "Home Appliances", icon: "🏠" },
    { name: "Gadgets", icon: "📱" }
  ];

  // Carousel timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const getProducts = () => {
    axios
      .get("http://127.0.0.1:5000/findproduct")
      .then((res) => {
        setProducts(res.data.data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    const userId = localStorage.getItem("id");
    if (!userId) {
      navigate("/login");
      return;
    }
    getProducts();
  }, []);

  const filteredProducts = activeCategory === 'All'
    ? products
    : products.filter(p => (p.Category || '').toLowerCase() === activeCategory.toLowerCase());

  return (
    <div className="home-container">
      {/* ================= HERO CAROUSEL ================= */}
      <section className="carousel-section">
        <div className="carousel-card">
          <div className="carousel-slides">
            {slides.map((s, idx) => (
              <div
                key={idx}
                className={`carousel-slide ${idx === currentSlide ? 'active-slide' : ''}`}
                style={{ display: idx === currentSlide ? 'block' : 'none' }}
              >
                <img src={s.image} alt={s.title} className="slide-image" />
                <div className="slide-overlay">
                  <span className="slide-pill">Featured Deal</span>
                  <h2>{s.title}</h2>
                  <p>{s.subtitle}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Dots Indicator */}
          <div className="carousel-dots">
            {slides.map((_, idx) => (
              <button
                key={idx}
                className={`dot ${idx === currentSlide ? 'active-dot' : ''}`}
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              ></button>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROMO BANNER ================= */}
      <section className="promo-banner">
        <div className="promo-content">
          <span className="promo-tag">⚡ Limited Time Flash Sale</span>
          <h1>Upgrade Your Lifestyle With ApexMart</h1>
          <p>Unmatched quality, competitive pricing, and 100% verified authentic stock.</p>
          <Link to="/Userproduct" className="btn-promo">
            <span>Explore All Products</span>
            <i className="bi bi-arrow-right"></i>
          </Link>
        </div>
      </section>

      {/* ================= CATEGORIES SECTION ================= */}
      <section className="categories-section">
        <div className="section-header">
          <h2>Shop by Category</h2>
          <p>Browse our curated collection of verified tech and lifestyle essentials</p>
        </div>

        <div className="category-chips">
          {categories.map((cat) => (
            <button
              key={cat.name}
              className={`category-chip ${activeCategory === cat.name ? 'active-chip' : ''}`}
              onClick={() => setActiveCategory(cat.name)}
            >
              <span className="chip-icon">{cat.icon}</span>
              <span className="chip-label">{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* ================= FEATURED PRODUCTS ================= */}
      <section className="featured-products-section">
        <div className="section-header">
          <h2>Featured Products</h2>
          <p>Top picks recommended for you today</p>
        </div>

        {loading ? (
          <div className="products-loading">
            <div className="spinner-border text-primary" role="status"></div>
            <p>Loading curated products...</p>
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="products-grid">
            {filteredProducts.map((item) => (
              <div className="product-card-modern" key={item._id}>
                <div className="product-image-container">
                  <span className="product-stock-tag">
                    {item.Stock > 0 ? 'In Stock' : 'Out of Stock'}
                  </span>
                  <img
                    src={`http://127.0.0.1:5000/${item?.image?.filename}`}
                    alt={item.ProductName}
                    className="modern-card-img"
                  />
                </div>

                <div className="product-card-body">
                  <span className="product-category-tag">{item.Category || 'General'}</span>
                  <h3 className="product-title-text">{item.ProductName}</h3>
                  <div className="product-rating">
                    <span className="stars">★★★★★</span>
                    <span className="rating-val">(4.9)</span>
                  </div>

                  <div className="product-card-footer">
                    <div className="price-tag">
                      <span className="currency">₹</span>
                      <span className="amount">{Number(item.Price).toLocaleString('en-IN')}</span>
                    </div>

                    <Link to={`/userproductdetail/${item._id}`} className="btn-view-product">
                      <span>View</span>
                      <i className="bi bi-arrow-right-short"></i>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-products-state">
            <div className="empty-icon">📦</div>
            <h3>No Products Found</h3>
            <p>No items found under "{activeCategory}". Visit our full catalog or check back shortly!</p>
            <button onClick={() => setActiveCategory('All')} className="btn-reset-filter">
              View All Products
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

export default Homepage;
