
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
     <Sidebarr/>
    

      {/* ===== Content ===== */}
      <div className="content">
        <div className="detail-container container py-4">
          <div className="row">
            {/* Left Section */}
            <div className="col-md-5 d-flex flex-column align-items-center">
              <div className="product-image shadow-sm rounded mb-3">
                <img
                  src={`http://127.0.0.1:5000/${product.image.filename}`}
                  alt={product.ProductName}
                  className="img-fluid rounded"
                />
              </div>

              <div className="d-flex w-100 gap-3">
                <Link to={`/edit/${product._id}`} className="flex-fill">
                  <button className="btn btn-primary w-100">EDIT</button>
                </Link>

                <button
                  onClick={handleDelete}
                  className="btn btn-warning flex-fill"
                >
                  DELETE
                </button>
              </div>
            </div>

            {/* Right Section */}
            <div className="col-md-7">
              <div className="product-details ms-md-4 mt-4 mt-md-0">
                <h3 className="product-title">
                  {product.ProductName || "No Name"}
                </h3>
                <p className="text-success fw-bold">Special Price</p>

                <div className="price-section d-flex align-items-center">
                  <h2 className="current-price">₹{product.Price || 0}</h2>
                  {product.oldPrice && (
                    <>
                      <del className="old-price ms-3">
                        ₹{product.oldPrice}
                      </del>
                      <span className="discount ms-3">45% Off</span>
                    </>
                  )}
                </div>

                <p className="mt-4">
                  <b>Description:</b>{" "}
                  {product.description || "No description available."}
                </p>

                <p>
                  <b>Rating:</b> ⭐⭐⭐⭐☆ (4.2/5)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetailPages;
