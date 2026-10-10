
import React, { useEffect, useState } from "react";
import "./ViewProduct.css";
import axios from "axios";
import { Link } from "react-router-dom";
import Sidebarr from "../../../Sidebar/Sidebarr";

function ViewProduct() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:5000/findproduct")
      .then((result) => {
        setProducts(result.data.data || []);
      })
      .catch((err) => {
        console.error("Error fetching products", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const categories = ["all", ...new Set(products.map((p) => p.Category).filter(Boolean))];

  const filteredProducts = products.filter((p) => {
    const matchesSearch = (p.ProductName || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (p.Category || "").toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || p.Category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="admin-container">
      <Sidebarr />
      <div className="content">
        <div className="admin-inventory-header">
          <div>
            <span className="admin-subtitle">Catalog Management</span>
            <h2 className="admin-title">Product Inventory</h2>
          </div>
          <Link to="/addproduct">
            <button className="btn-add-product">
              <i className="bi bi-plus-lg me-1"></i> Add New Product
            </button>
          </Link>
        </div>

        {/* Toolbar */}
        <div className="admin-toolbar-card">
          <div className="search-bar-wrap">
            <i className="bi bi-search search-icon"></i>
            <input
              type="text"
              placeholder="Search products by name or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="admin-search-input"
            />
          </div>

          <div className="filter-wrap">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="admin-filter-select"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c === "all" ? "All Categories" : c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* TABLE WRAPPER */}
        <div className="table-wrapper">
          <table className="product-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock Status</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="text-center py-5 text-muted">
                    <div className="spinner-border spinner-border-sm me-2" role="status"></div>
                    Loading inventory...
                  </td>
                </tr>
              ) : filteredProducts.length > 0 ? (
                filteredProducts.map((p) => (
                  <tr key={p._id}>
                    <td>
                      <div className="table-product-cell">
                        <div className="table-thumb">
                          {p.image ? (
                            <img
                              src={`http://127.0.0.1:5000/${p.image.filename}`}
                              alt={p.ProductName}
                            />
                          ) : (
                            <i className="bi bi-image text-muted"></i>
                          )}
                        </div>
                        <div>
                          <strong className="product-cell-name">{p.ProductName}</strong>
                          <small className="text-muted d-block">ID: {p._id?.slice(-6)}</small>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="table-category-pill">{p.Category || "General"}</span>
                    </td>
                    <td>
                      <span className="table-price">₹{Number(p.Price || 0).toLocaleString("en-IN")}</span>
                    </td>
                    <td>
                      <span className={`stock-badge ${Number(p.Stock || 10) > 0 ? "in-stock" : "out-of-stock"}`}>
                        <i className={`bi ${Number(p.Stock || 10) > 0 ? "bi-check-circle-fill" : "bi-x-circle-fill"} me-1`}></i>
                        {p.Stock || 10} Units
                      </span>
                    </td>
                    <td className="text-end">
                      <div className="table-action-buttons">
                        <Link to={`/detail/${p._id}`}>
                          <button className="table-action-btn view" title="View Details">
                            <i className="bi bi-eye"></i>
                          </button>
                        </Link>
                        <Link to={`/edit/${p._id}`}>
                          <button className="table-action-btn edit" title="Edit Product">
                            <i className="bi bi-pencil"></i>
                          </button>
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="no-data py-5 text-center text-muted">
                    <i className="bi bi-inbox display-6 d-block mb-2 text-secondary"></i>
                    No products matching your search criteria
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

