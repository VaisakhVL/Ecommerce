import React, { useState } from "react";
import "./AddProduct.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Sidebarr from "../../../Sidebar/Sidebarr";

function AddProduct() {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    stock: "",
    category: "",
    image: null,
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    if (e.target.name === "image") {
      setFormData({ ...formData, image: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const validateForm = () => {
    let formErrors = {};
    if (!formData.name) formErrors.name = "Product name is required";
    if (!formData.price) formErrors.price = "Price is required";
    if (!formData.stock) formErrors.stock = "Stock is required";
    if (!formData.category) formErrors.category = "Category is required";
    if (!formData.image) formErrors.image = "Image is required";

    setErrors(formErrors);
    return Object.keys(formErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const data = new FormData();
    data.append("name", formData.name);
    data.append("price", formData.price);
    data.append("stock", formData.stock);
    data.append("category", formData.category);
    data.append("image", formData.image);

    axios
      .post("http://127.0.0.1:5000/saveproduct", data)
      .then((result) => {
        if (result.data.status === 200) {
          alert(result.data.message);
          navigate("/viewproduct");
        }
      })
      .catch(() => {
        alert("Failed to add product");
      });
  };

  return (
    <div className="admin-container">
      {/* Sidebar */}
      <Sidebarr />

      {/* Content */}
      <div className="content">
        <h2 className="admin-title">Add New Product</h2>

        <form className="product-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Product Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <span className="error">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label>Price</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
            />
            {errors.price && <span className="error">{errors.price}</span>}
          </div>

          <div className="form-group">
            <label>Stock</label>
            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
            />
            {errors.stock && <span className="error">{errors.stock}</span>}
          </div>

          <div className="form-group">
            <label>Category</label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
            />
            {errors.category && (
              <span className="error">{errors.category}</span>
            )}
          </div>

          <div className="form-group">
            <label>Image</label>
            <input type="file" name="image" onChange={handleChange} />
            {errors.image && <span className="error">{errors.image}</span>}
          </div>

          <button type="submit" className="submit-btn">
            Add Product
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddProduct;
