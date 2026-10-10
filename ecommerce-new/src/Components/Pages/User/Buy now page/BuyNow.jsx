import axios from 'axios';
import React, { useEffect, useState } from 'react';
import {  useNavigate, useParams } from 'react-router-dom';
import './BuyNow.css';

function BuyNow() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    FullName: '',
    Address: '',
    PhoneNumber: '',
    paymentMethod: 'COD',
    quantity: 1, 
  });

  

  //  Fetch product details
  useEffect(() => {
     const userId = localStorage.getItem("id");

    if(!userId){
      navigate("/login");
      return
    }
    axios
      .get(`http://127.0.0.1:5000/findidproduct/${id}`)
      .then((res) => {
        console.log(res.data.data)
        setProduct(res.data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching product', err);
        setLoading(false);
      });
  }, [id]);

  //  Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleIncrease = () => {
    setFormData((prev) => ({
      ...prev,
      quantity: prev.quantity + 1,
    }));
  };

 
  const handleDecrease = () => {
    setFormData((prev) => ({
      ...prev,
      quantity: prev.quantity > 1 ? prev.quantity - 1 : 1,
    }));
  };

  //  Handle place order
  const handlePlaceOrder = () => {
    if (!formData.FullName.trim() || !formData.Address.trim() || !formData.PhoneNumber.trim()) {
      alert('Please fill in all shipping details before placing order.');
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.PhoneNumber.trim())) {
      alert('Please enter a valid 10-digit phone number.');
      return;
    }

    const orderData = {
      userId: localStorage.getItem("id"),
      productId: id,
      amount: totalPrice,
      paymentMethod: formData.paymentMethod,
      shippingDetails: {
        name: formData.FullName,
        address: formData.Address,
        phone: formData.PhoneNumber
      }
    };

    axios.post("http://127.0.0.1:5000/saveorder", orderData)
      .then((res) => {
        console.log("Order saved:", res.data);
        navigate('/ordersuccess');
      })
      .catch((err) => {
        console.error('Error saving order', err);
        alert('Could not process order. Please try again.');
      });
  };

  if (loading) {
    return (
      <div className="buy-page-wrapper">
        <div className="buy-page-container text-center py-5">
          <div className="spinner-border text-primary" role="status"></div>
          <p className="mt-3 text-muted">Preparing secure checkout...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="buy-page-wrapper">
        <div className="buy-page-container text-center py-5">
          <i className="bi bi-exclamation-triangle text-warning display-4"></i>
          <h3 className="mt-3">Product Not Found</h3>
          <button className="btn btn-primary mt-2" onClick={() => navigate('/Userproduct')}>
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  const totalPrice = (product.Price || 0) * formData.quantity;

  return (
    <div className="buy-page-wrapper">
      <div className="buy-page-container">
        {/* Header */}
        <div className="checkout-header">
          <button className="checkout-back-link" onClick={() => navigate(-1)}>
            <i className="bi bi-arrow-left me-1"></i> Back
          </button>
          <div className="checkout-header-title">
            <h2>
              <i className="bi bi-shield-lock-fill text-primary me-2"></i> Express Checkout
            </h2>
            <p>Complete your purchase quickly and securely</p>
          </div>
        </div>

        <div className="buy-page-content">
          {/* Left: Product & Summary */}
          <div className="buy-product-summary">
            <span className="summary-section-label">Order Items</span>

            <div className="checkout-item-preview">
              <div className="checkout-img-wrap">
                {product.image ? (
                  <img
                    src={`http://127.0.0.1:5000/${product.image.filename}`}
                    alt={product.ProductName}
                    className="buy-product-image"
                  />
                ) : (
                  <div className="no-image-preview">
                    <i className="bi bi-image text-muted"></i>
                  </div>
                )}
              </div>

              <div className="checkout-item-details">
                <span className="badge bg-light text-dark mb-1">{product.Category || 'Product'}</span>
                <h4 className="buy-product-name">{product.ProductName}</h4>
                <div className="buy-product-price">₹{Number(product.Price || 0).toLocaleString('en-IN')} each</div>
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="quantity-card">
              <span className="quantity-label">Quantity</span>
              <div className="quantity-selector">
                <button
                  type="button"
                  onClick={handleDecrease}
                  className="quantity-btn"
                  title="Decrease"
                >
                  <i className="bi bi-dash"></i>
                </button>
                <span className="quantity-value">{formData.quantity}</span>
                <button
                  type="button"
                  onClick={handleIncrease}
                  className="quantity-btn"
                  title="Increase"
                >
                  <i className="bi bi-plus"></i>
                </button>
              </div>
            </div>

            {/* Receipt Summary */}
            <div className="checkout-breakdown">
              <div className="breakdown-row">
                <span>Item Subtotal ({formData.quantity}x)</span>
                <span>₹{Number(totalPrice).toLocaleString('en-IN')}</span>
              </div>
              <div className="breakdown-row">
                <span>Shipping Fee</span>
                <span className="text-success fw-bold">FREE</span>
              </div>
              <div className="breakdown-row">
                <span>Estimated Tax</span>
                <span className="text-muted">₹0 (Included)</span>
              </div>
              <hr className="my-2" />
              <div className="breakdown-row total-row">
                <span>Amount Due</span>
                <span className="final-total">₹{Number(totalPrice).toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          {/* Right: Shipping & Payment Form */}
          <div className="buy-form">
            <span className="summary-section-label">1. Shipping Address</span>

            <div className="checkout-field-group">
              <label>Full Name</label>
              <input
                type="text"
                name="FullName"
                placeholder="e.g. John Doe"
                value={formData.FullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="checkout-field-group">
              <label>Phone Number (10 digits)</label>
              <input
                type="tel"
                name="PhoneNumber"
                placeholder="e.g. 9876543210"
                value={formData.PhoneNumber}
                onChange={handleChange}
                required
              />
            </div>

            <div className="checkout-field-group">
              <label>Complete Delivery Address</label>
              <textarea
                name="Address"
                rows="3"
                placeholder="Street address, apartment, city, state and PIN code"
                value={formData.Address}
                onChange={handleChange}
                required
              />
            </div>

            <span className="summary-section-label mt-3">2. Payment Method</span>
            <div className="payment-options-grid">
              <label className={`payment-card ${formData.paymentMethod === 'COD' ? 'active' : ''}`}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="COD"
                  checked={formData.paymentMethod === 'COD'}
                  onChange={handleChange}
                />
                <div className="payment-card-body">
                  <div className="payment-icon">
                    <i className="bi bi-cash-stack"></i>
                  </div>
                  <div>
                    <strong>Cash on Delivery (COD)</strong>
                    <p>Pay with cash upon receipt</p>
                  </div>
                </div>
              </label>

              <label className={`payment-card ${formData.paymentMethod === 'Card' ? 'active' : ''}`}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="Card"
                  checked={formData.paymentMethod === 'Card'}
                  onChange={handleChange}
                />
                <div className="payment-card-body">
                  <div className="payment-icon">
                    <i className="bi bi-credit-card-2-front"></i>
                  </div>
                  <div>
                    <strong>Credit / Debit Card / UPI</strong>
                    <p>Instant secure online payment</p>
                  </div>
                </div>
              </label>
            </div>

            <button className="place-order-btn" onClick={handlePlaceOrder}>
              <i className="bi bi-check2-circle me-2"></i> Confirm & Place Order • ₹{Number(totalPrice).toLocaleString('en-IN')}
            </button>

            <p className="checkout-security-notice">
              <i className="bi bi-shield-check text-success me-1"></i>
              Your personal information is encrypted and securely processed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BuyNow;
