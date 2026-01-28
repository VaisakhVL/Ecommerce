import React, { useEffect,useState } from 'react'
import "./Homepage.css"
import flight from '../../../assets/flip1.webp'
import book from '../../../assets/flip2.webp'
import bed from '../../../assets/flip3.webp'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
function Homepage() {

  const [products,setProducts] = useState([]);
  const navigate = useNavigate();

   let index = 0;
    const showSlides = () =>{
      const slides = document.querySelectorAll('.slide');
      slides.forEach((slide) => (slide.style.display = 'none'));
      index++;
      if(index > slides.length) index = 1;
      slides[index - 1].style.display = 'block';
     setTimeout(showSlides,2000);
    };
 

    const getProducts= () =>{
      axios.get("http://127.0.0.1:5000/findproduct")
      .then((res) =>{
        console.log(res.data.data);
        setProducts(res.data.data);
      })
      .catch((err)=> console.log(err))
    };

 
  useEffect(() =>{
    const userId = localStorage.getItem("id");

    if(!userId){
      navigate("/login");
      return
    }
    showSlides();
    getProducts();
  },[]);
  return (
    <div className='home-container'>

      {/* carousel section */}

     <section className='carousel'>
      <div className='sildes'>
        <div className='slide fade'>
          <img src={flight}></img>
        </div>

         <div className='slide fade'>
          <img src={book}></img>
        </div>

         <div className='slide fade'>
          <img src={bed}></img>
        </div>
      </div>
     </section>

      {/* banner section */}

      <section className='banner'>
        <div className='banner-content'>
          <h1>Welcome to Ecommerce</h1>
          <p>Your one-stop destination for smart shopping!</p>
          <Link to="/Userproduct">
          <button>Shop Now </button></Link>
        </div>
      </section>

      {/* categories */}
      <section className='categories'>
        <h2>Shop by Categories</h2>
        <div className='category-list'>
          <div className='category-card'>Electronics</div>
            <div className='category-card'>Fashion</div>
              <div className='category-card'>Home Appliances</div>
                <div className='category-card'>Gadgets</div>
        </div>
      </section>

      {/* featured products */}
      <section className='products'>
  <h2>Featured Products</h2>

  <div className='product-list'>
    {products.map((item) => (
      <div className='product-card' key={item._id}>
        
        <img src={`http://127.0.0.1:5000/${item.image.filename}`} alt={item.ProductName} />

        <h4>{item.ProductName}</h4>

        <p>₹{item.Price}</p>
      <Link to={`/userproductdetail/${item._id}`}>
        <button>View Details</button></Link>
      </div>
    ))}
  </div>
</section>
    </div>
  )
}

export default Homepage
