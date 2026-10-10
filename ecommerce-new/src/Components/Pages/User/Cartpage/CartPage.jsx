import React,{useEffect,useState} from 'react'
import axios from 'axios'
import './CartPage.css'
import { useNavigate } from 'react-router-dom';


function CartPage() {
  
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
   const userId =localStorage.getItem("id");
  

const fetchCart = () => {
  axios
    .get(`http://localhost:5000/findallcart/${userId}`)
    .then((res) => {
      console.log(res.data.data);
      setCart(res.data.data);  
      setLoading(false);
    })
    .catch((err) => {
      console.log(err);
       setLoading(false);
    });
};

useEffect(() => {
   const userId = localStorage.getItem("id");

    if(!userId){
      navigate("/login");
      return
    }
    fetchCart();
  }, []);

 const deleteItem = (cartId) => {
  axios
    .delete(`http://localhost:5000/deletecart/${cartId}`)
    .then((res) => {
      console.log(res.data.message);
      
      fetchCart(); 
    })
    .catch((err) => {
      console.error(err);
    });
};



const getTotal = () => {
  if (cart.length == 0) return 0;

  return cart.reduce(
    (total, item) =>
      total + (item.productId?.Price || 0) * item.quantity,
    0
  );
};



  if (loading) {
    return (
      <div className="cart-page-wrapper">
        <div className="cart-container">
          <div className="cart-loading">
            <div className="spinner-border text-primary" role="status"></div>
            <p className="mt-3 text-muted">Loading your shopping cart...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page-wrapper">
      <div className="cart-container">
        <div className="cart-header">
          <h1 className="cart-title">
            <i className="bi bi-bag-check me-2 text-primary"></i> Shopping Cart
          </h1>
          <p className="cart-subtitle">
            {cart.length > 0
              ? `You have ${cart.length} item${cart.length > 1 ? 's' : ''} in your cart`
              : 'Review your items and proceed to checkout'}
          </p>
        </div>

        {cart.length === 0 ? (
          <div className="empty-cart-card">
            <div className="empty-icon-wrapper">
              <i className="bi bi-cart-x"></i>
            </div>
            <h3>Your Cart is Currently Empty</h3>
            <p className="empty-subtext">
              Looks like you haven't added any products yet. Discover exciting deals in our catalog!
            </p>
            <button className="start-shopping-btn" onClick={() => navigate('/Userproduct')}>
              <i className="bi bi-bag-fill me-2"></i> Explore Products
            </button>
          </div>
        ) : (
          <div className="cart-grid">
            {/* Left: Items List */}
            <div className="cart-items-column">
              <div className="free-shipping-bar">
                <i className="bi bi-truck text-success me-2 fs-5"></i>
                <span>Yay! You qualify for <strong>FREE Express Delivery</strong> on this order.</span>
              </div>

              {cart.map((item) => {
                const product = item.productId || {};
                const itemTotal = (product.Price || 0) * (item.quantity || 1);

                return (
                  <div key={item._id} className="cart-item-card">
                    <div className="cart-item-thumb">
                      {product.image ? (
                        <img
                          src={`http://localhost:5000/${product.image.filename}`}
                          alt={product.ProductName}
                        />
                      ) : (
                        <div className="no-item-thumb">
                          <i className="bi bi-image text-muted"></i>
                        </div>
                      )}
                    </div>

                    <div className="cart-item-info">
                      <div className="item-meta">
                        <span className="item-category">{product.Category || 'General'}</span>
                      </div>
                      <h4 className="item-name">{product.ProductName || 'Unnamed Product'}</h4>
                      <div className="item-pricing">
                        <span className="unit-price">₹{Number(product.Price || 0).toLocaleString('en-IN')}</span>
                        <span className="multiplier">× {item.quantity || 1}</span>
                        <span className="item-total-badge">Total: ₹{Number(itemTotal).toLocaleString('en-IN')}</span>
                      </div>
                    </div>

                    <div className="cart-item-actions">
                      <button
                        className="checkout-item-btn"
                        onClick={() => navigate(`/buynow/${product._id}`)}
                        title="Checkout this product"
                      >
                        <i className="bi bi-lightning-charge-fill me-1"></i> Buy
                      </button>

                      <button
                        className="remove-item-btn"
                        onClick={() => deleteItem(item._id)}
                        title="Remove from cart"
                      >
                        <i className="bi bi-trash3"></i>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right: Summary Box */}
            <div className="cart-summary-column">
              <div className="summary-card">
                <h3 className="summary-title">Order Summary</h3>

                <div className="summary-row">
                  <span>Subtotal ({cart.length} items)</span>
                  <span className="fw-semibold">₹{Number(getTotal()).toLocaleString('en-IN')}</span>
                </div>

                <div className="summary-row">
                  <span>Estimated Shipping</span>
                  <span className="text-success fw-bold">FREE</span>
                </div>

                <div className="summary-row">
                  <span>GST / Taxes</span>
                  <span className="text-muted">Included</span>
                </div>

                <hr className="summary-divider" />

                <div className="summary-row summary-total">
                  <span>Total Amount</span>
                  <span className="total-amount">₹{Number(getTotal()).toLocaleString('en-IN')}</span>
                </div>

                <p className="summary-hint">
                  <i className="bi bi-shield-check text-success me-1"></i> 100% Safe & Secure Checkout
                </p>

                <div className="summary-perks">
                  <div className="perk">
                    <i className="bi bi-arrow-clockwise"></i> 7 Days Replacement
                  </div>
                  <div className="perk">
                    <i className="bi bi-credit-card"></i> Pay via COD or Card
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CartPage;

