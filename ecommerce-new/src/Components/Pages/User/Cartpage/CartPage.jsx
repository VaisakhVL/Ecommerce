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



     if (loading) return <h2 className="loading">Loading Cart...</h2>;



  return (
    
       <div className="cart-container">
      <h1>Your Cart</h1>

      {cart.length == 0 ? (
        <h2 className="empty">Your cart is empty</h2>
      ) : (
        <div className="cart-box">
          {cart.map((item) => (
            <div key={item._id} className="cart-item">
              <img
                src={`http://localhost:5000/${item.productId.image.filename}`}
                alt={item.productId.ProductName}
              />

              <div className="info">
                <h3>{item.productId.ProductName}</h3>
                <p>Price: ₹{item.productId.Price}</p>
                <p>Quantity: {item.quantity}</p>
              </div>

              <button
                className="remove-btn"
                onClick={() => deleteItem(item._id)}
              >
                Remove
              </button>
            </div>
          ))}

          <div className="cart-summary">
            <h2>Total: ₹{getTotal()}</h2>
           
          </div>
        </div>
      )}
    </div>
  )
}

export default CartPage

