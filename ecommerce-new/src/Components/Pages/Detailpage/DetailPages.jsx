
import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import "./Detailpage.css";
import axios from "axios";
import Sidebarr from "../../Sidebar/Sidebarr"

function DetailPages() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProduct = async () => {
    try {
      const res = await axios.get(
        `http://127.0.0.1:5000/findidproduct/${id}`
      );
      setProduct(res.data.data);
    } catch (err) {
      console.error("Error fetching product:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      await axios.post(`http://127.0.0.1:5000/unavaliable/${id}`);
      alert("Product marked as unavailable!");
      navigate("/admin/products");
    } catch (err) {
      console.error("Error deleting product:", err);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  if (loading) return <p className="loading">Loading...</p>;
  if (!product) return <p>Product not found.</p>;

  return (
    <div className="admin-container">
      {/* ===== Sidebar ===== */}
      <Sidebarr />

      {/* ===== Content ===== */}
      <div className="content">
        <div className="admin-detail-card">
          <div className="admin-detail-header">
            <div>
              <span className="admin-badge-sub">Product Details</span>
              <h2 className="admin-page-title">{product.ProductName || "Product Overview"}</h2>
            </div>
            <button className="btn btn-outline-secondary btn-sm" onClick={() => navigate("/viewproduct")}>
              <i className="bi bi-arrow-left me-1"></i> Back to Products
            </button>
          </div>

          <div className="row g-4 mt-2">
            {/* Left Section - Image & Quick Actions */}
            <div className="col-lg-5">
              <div className="product-image shadow-sm rounded-4 mb-3">
                {product.image ? (
                  <img
                    src={`http://127.0.0.1:5000/${product.image.filename}`}
                    alt={product.ProductName}
                    className="img-fluid"
                  />
                ) : (
                  <div className="no-image-placeholder">
                    <i className="bi bi-image display-4 text-muted"></i>
                  </div>
                )}
              </div>

              <div className="d-flex w-100 gap-2">
                <Link to={`/edit/${product._id}`} className="flex-fill text-decoration-none">
                  <button className="btn btn-primary w-100 py-2 fw-semibold">
                    <i className="bi bi-pencil-square me-2"></i> Edit Product
                  </button>
                </Link>

                <button
                  onClick={handleDelete}
                  className="btn btn-outline-danger flex-fill py-2 fw-semibold"
                >
                  <i className="bi bi-trash3 me-2"></i> Delete
                </button>
              </div>
            </div>

            {/* Right Section - Specs & Details */}
            <div className="col-lg-7">
              <div className="admin-product-specs">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <span className="badge bg-primary-subtle text-primary border border-primary-subtle px-3 py-2 rounded-pill">
                    {product.Category || "Uncategorized"}
                  </span>
                  <span className="badge bg-success-subtle text-success border border-success-subtle px-3 py-2 rounded-pill">
                    <i className="bi bi-check-circle-fill me-1"></i> Available in Store
                  </span>
                </div>

                <div className="price-section d-flex align-items-baseline gap-3 my-3">
                  <h2 className="current-price mb-0">₹{Number(product.Price || 0).toLocaleString('en-IN')}</h2>
                  <span className="text-muted text-decoration-line-through">
                    ₹{Math.round(Number(product.Price || 0) * 1.25).toLocaleString('en-IN')}
                  </span>
                  <span className="badge bg-danger-subtle text-danger">20% Margin</span>
                </div>

                <div className="admin-spec-card p-3 rounded-3 bg-light mb-3">
                  <div className="row g-3">
                    <div className="col-6">
                      <small className="text-muted d-block">Product ID</small>
                      <code className="text-dark fw-bold">{product._id}</code>
                    </div>
                    <div className="col-6">
                      <small className="text-muted d-block">Category</small>
                      <strong className="text-dark">{product.Category || 'General'}</strong>
                    </div>
                  </div>
                </div>

                <div className="admin-desc-box mb-4">
                  <h5 className="fw-bold text-dark mb-2">Description</h5>
                  <p className="text-muted">
                    {product.Description || "No detailed description provided for this product."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetailPages;
