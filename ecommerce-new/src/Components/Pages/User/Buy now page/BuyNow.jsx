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
  const handlePlaceOrder =  () => {
    if (!formData.FullName || !formData.Address || !formData.PhoneNumber) {
      alert('Please fill in all required fields');
    }else {
      navigate('/ordersuccess')

    }

    const orderData = {
      userId:localStorage.getItem("id"),
      productId:id,
      amount:totalPrice
    }
    console.log(orderData);
   
    axios.post("http://127.0.0.1:5000/saveorder",orderData)
    .then((res) =>{
      console.log(res.data)
   
      
    })
    .catch((err)=>{
      console.error('Error saved product',err);
    })
   
 
  };

  if (loading) return <div className="buy-loading">Loading...</div>;
  if (!product) return <div className="buy-error">Product not found</div>;

  const totalPrice = product.Price * formData.quantity;
  return (
    <div className="buy-page-container">
      <h2 className="buy-page-title">Buy Now</h2>

      <div className="buy-page-content">
        {/* Left: Product Summary */}
        <div className="buy-product-summary">
          <img
            src={`http://127.0.0.1:5000/${product.image.filename}`}
            alt={product.ProductName}
            className="buy-product-image"
          />
          <h3 className="buy-product-name">{product.ProductName}</h3>
          <p className="buy-product-price">Price: ${product.Price}</p>
          <p className='buy-product-total-price'>Total price: ${totalPrice}</p>
          <p className="buy-product-category">Category: {product.Category}</p>

         <div className='quantity'>
          <div className="quantity-selector">
            <button onClick={handleDecrease} className="quantity-btn">−</button>
            <span className="quantity-value">{formData.quantity}</span>
            <button onClick={handleIncrease} className="quantity-btn">+</button>
          </div>
          </div>
        </div>

        {/* Right: Checkout Form */}
        <div className="buy-form">
          <h3>Shipping Details</h3>
          <input
            type="text"
            name="FullName"
            placeholder="Full Name"
            value={formData.FullName}
            onChange={handleChange}
          />
          <textarea
            name="Address"
            placeholder="Full Address"
            value={formData.Address}
            onChange={handleChange}
          />
          <input
            type="text"
            name="PhoneNumber"
            placeholder="Phone Number"
            value={formData.PhoneNumber}
            onChange={handleChange}
          />

          <h3>Payment Method</h3>
          <div className="payment-options">
            <label>
              <input
                type="radio"
                name="paymentMethod"
                value="COD"
                checked={formData.paymentMethod === 'COD'}
                onChange={handleChange}
              />
              Cash on Delivery
            </label>
            <label>
              <input
                type="radio"
                name="paymentMethod"
                value="Card"
                checked={formData.paymentMethod === 'Card'}
                onChange={handleChange}
              />
              Credit/Debit Card
            </label>
          </div>
        
          <button className="place-order-btn" onClick={handlePlaceOrder}>
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}

export default BuyNow;
