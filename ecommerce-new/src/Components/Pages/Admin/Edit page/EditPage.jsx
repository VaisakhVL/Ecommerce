
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate, Link } from "react-router-dom";
import "./Editpage.css";
import Sidebarr from "../../../Sidebar/Sidebarr";

function EditPage() {
  const [formData, setFormData] = useState({
    ProductName: "",
    Price: "",
    Stock: "",
    Category: "",
    image: null,
  });

  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const navigate = useNavigate();

  // Fetch product
  const fetchProduct = () => {
    axios
      .get(`http://127.0.0.1:5000/findidproduct/${id}`)
      .then((res) => {
        setFormData(res.data.data);
      })
      .catch(() => {
        alert("Failed to fetch product details");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  // Input change
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setFormData({ ...formData, image: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("ProductName", formData.ProductName);
    data.append("Price", formData.Price);
    data.append("Stock", formData.Stock);
    data.append("Category", formData.Category);
    if (formData.image) data.append("image", formData.image);

    try {
      const res = await axios.put(
        `http://127.0.0.1:5000/update/${id}`,
        data
      );
      alert(res.data.message);
      navigate("/viewproduct");
    } catch {
      alert("Error updating product");
    }
  };

  if (loading) return <p className="loading">Loading product...</p>;

  return (
    <div className="admin-container">
      <Sidebarr/>
   
    

      {/* ===== Content ===== */}
      <main className="content">
        <div className="admin-edit-container">
          <h2>Edit Product</h2>

          <form className="edit-form" onSubmit={handleSubmit}>
            <label>Product Name</label>
            <input
              type="text"
              name="ProductName"
              value={formData.ProductName}
              onChange={handleChange}
              required
            />

            <label>Price</label>
            <input
              type="text"
              name="Price"
              value={formData.Price}
              onChange={handleChange}
              required
            />

            <label>Stock</label>
            <input
              type="text"
              name="Stock"
              value={formData.Stock}
              onChange={handleChange}
              required
            />

            <label>Category</label>
            <input
              type="text"
              name="Category"
              value={formData.Category}
              onChange={handleChange}
              required
            />

            <label>Image</label>
            <input type="file" name="image" onChange={handleChange} />

            <button type="submit" className="update-btn">
              Update Product
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default EditPage;


