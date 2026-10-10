import React, { useEffect, useState } from "react";
import axios from "axios";
import "./UserProducts.css";
import { Link, useNavigate } from "react-router-dom";

function UserProduct() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const navigate = useNavigate();

  const categories = ["All", "Electronics", "Fashion", "Home Appliances", "Gadgets"];

  const fetchProducts = () => {
    axios
      .get("http://127.0.0.1:5000/findproduct")
      .then((res) => {
        setProducts(res.data.data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    const userId = localStorage.getItem("id");
    if (!userId) {
      navigate("/login");
      return;
    }
    fetchProducts();
  }, []);

  // Filter & Sort
  const filteredProducts = products
    .filter((p) => {
      const matchesSearch = (p.ProductName || "").toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCat = selectedCategory === "All" || (p.Category || "").toLowerCase() === selectedCategory.toLowerCase();
      return matchesSearch && matchesCat;
    })
    .sort((a, b) => {
      if (sortBy === "price-low") return Number(a.Price) - Number(b.Price);
      if (sortBy === "price-high") return Number(b.Price) - Number(a.Price);
      return 0;
    });

  if (loading) {
    return (
      <div className="user-products-loading">
        <div className="spinner-border text-primary" role="status"></div>
        <p>Loading curated catalog...</p>
      </div>
    );
  }

  return (
    <div className="user-products-wrapper">
      {/* Page Header */}
      <div className="catalog-header">
        <span className="catalog-badge">Full Inventory</span>
        <h1 className="catalog-title">Explore Our Collection</h1>
        <p className="catalog-subtitle">
          Hand-inspected, authentic electronic and lifestyle gear with fast nationwide dispatch.
        </p>
      </div>

      {/* Control Bar: Search + Category + Sort */}
      <div className="catalog-controls">
        <div className="search-bar-box">
          <i className="bi bi-search search-icon"></i>
          <input
            type="text"
            placeholder="Search products by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="clear-search-btn" onClick={() => setSearchQuery("")}>
              <i className="bi bi-x-circle-fill"></i>
            </button>
          )}
        </div>

        <div className="filter-sort-row">
          <div className="category-tabs">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`category-tab-btn ${selectedCategory === cat ? "active" : ""}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="sort-dropdown-box">
            <label htmlFor="sort-select">Sort by:</label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Results Info */}
      <div className="results-counter">
        <span>Showing <strong>{filteredProducts.length}</strong> products</span>
        {searchQuery && <span className="query-indicator">for "{searchQuery}"</span>}
      </div>

      {/* Product Grid */}
      <div className="product-catalog-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div className="catalog-card" key={product._id}>
              <div className="catalog-image-box">
                <span className="catalog-stock-pill">
                  {product.Stock > 0 ? "In Stock" : "Out of Stock"}
                </span>
                <img
                  src={
                    product?.image?.filename
                      ? `http://127.0.0.1:5000/${product.image.filename}`
                      : "/no-image.png"
                  }
                  alt={product.ProductName}
                  className="catalog-product-img"
                />
              </div>

              <div className="catalog-card-body">
                <span className="catalog-category-tag">{product.Category || "General"}</span>
                <h3 className="catalog-product-title">{product.ProductName}</h3>

                <div className="catalog-rating">
                  <span className="stars">★★★★★</span>
                  <span className="rating-num">(4.9)</span>
                </div>

                <div className="catalog-card-footer">
                  <div className="catalog-price">
                    <span className="currency">₹</span>
                    <span className="value">{Number(product.Price).toLocaleString("en-IN")}</span>
                  </div>

                  <Link to={`/userproductdetail/${product._id}`} className="btn-catalog-view">
                    <span>Details</span>
                    <i className="bi bi-arrow-right"></i>
                  </Link>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="catalog-empty-state">
            <div className="empty-icon">🔍</div>
            <h3>No Products Found</h3>
            <p>We couldn't find any items matching your filters. Try clearing your search.</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="btn-clear-all"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default UserProduct;
