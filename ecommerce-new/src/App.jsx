import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landingpage from "./Components/Landingpage/Landingpage";
import Registerpage from "./Components/Register-page/Registerpage";
import Loginpage from "./Components/Login-page/Loginpage";
import Homepage from "./Components/Pages/Home-page/Homepage";
import Adminlogin from "./Components/Pages/Admin/Adminlogin";
import AddProduct from "./Components/Pages/Admin/Addproduct/AddProduct";
import Navbar from "./Components/Navbar/Navbar";
import Footer from "./Components/Footer/Footer";
import DetailPages from "./Components/Pages/Detailpage/DetailPages";
import ViewProduct from "./Components/Pages/Admin/Viewproduct/ViewProduct";
import EditPage from "./Components/Pages/Admin/Edit page/EditPage";
import UserPage from "./Components/Pages/User/Userpage/UserPage";

import DashBoard from "./Components/Pages/Admin/Dashboard/DashBoard";
import UserProduct from "./Components/Pages/User/View product/UserProduct";
import UserDetail from "./Components/Pages/Admin/UserDetails/UserDetail";
import DetailPageUser from "./Components/Pages/User/Detailpage/DetailPageUser";
import BuyNow from "./Components/Pages/User/Buy now page/BuyNow";
import OrderSuccess from "./Components/Pages/User/order success/OrderSuccess";
import ViewMyOrder from "./Components/Pages/User/View order/ViewMyOrder";
import MyOrders from "./Components/Pages/User/My orders/MyOrders";
import AboutPage from "./Components/Pages/Aboutpage/AboutPage";
import ContactPage from "./Components/Pages/ContactPage/ContactPage";
import CartPage from "./Components/Pages/User/Cartpage/CartPage";
import UserOrder from "./Components/Pages/User/User order/UserOrder";
import OrderDetails from "./Components/Pages/Admin/Orderview/OrderDetails";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <>
        
                <Landingpage />
             
              </>
            }
          />
          <Route
            path="/register"
            element={
              <>
          
                <Registerpage />
              
          
              </>
            } />
          <Route
            path="/login"
            element={
              <>
                <Loginpage />
              
              </>
            }
          />
          <Route path="/home"
           element={
            <>
            <Navbar/>
            <Homepage/>
            <Footer/>
            </>
            } />

         

          <Route path="/about"
          element={
          <>
          <Navbar/>
          <AboutPage/>
          <Footer/>
          </>
          }></Route>

          <Route path="/Contact"
          element={
            <>
            <Navbar/>
            <ContactPage/>
            </>
          }></Route>

          {/* admin */}

          
          <Route
            path="/admin"
            element={
              <>
               
                <Adminlogin/>
              </>
            }
          />
          <Route 
          path="/addproduct"
          element={
            <>
    
            <AddProduct/>
            </>
          }></Route>
         
          <Route
           path="/viewproduct" 
           element={
            <>

         <ViewProduct/>
            </>
           }></Route>
            <Route 
          path="/detail/:id" 
          element={
            <>
      
          <DetailPages/>
          </>
          }></Route>

           <Route
           path='/edit/:id'
           element={
            <>
         
          <EditPage/>
            </>
           }></Route>

          
          <Route
          path="/Dashboard"
          element={
            <>
       
            <DashBoard/>
            </>
          }></Route>

          <Route
          path="/Userdetails"
          element={
            <>
           
            <UserDetail/>
            </>
          }></Route>

          <Route
           path="/Myorders"
           element={
            <>
           
            <MyOrders/>
          
            </>
           }></Route>

          <Route
          path="/Adminorder/:id"
          element={
            <>
            <OrderDetails/>
            </>
          }></Route>

         

          {/* user */}

           <Route
           path="/User/:id"
           element={
            <>
            <Navbar/>
            <UserPage/>
            <Footer/>
            </>
           }></Route>

           <Route
           path="/Userproduct"
           element={
            <>
            <Navbar/>
            <UserProduct/>
            <Footer/>
            </>
           }></Route>

           <Route
           path="/userproductdetail/:id"
           element={
            <>
            <Navbar/>
            <DetailPageUser/>
            <Footer/>
            </>
           }></Route>

           <Route
           path="/buynow/:id"
           element={
            <>
            <Navbar/>
            <BuyNow/>
            <Footer/>
            </>
           }></Route>

           <Route
           path='/ordersuccess'
           element={
            <>
            <Navbar/>
            <OrderSuccess/>
            <Footer/>
            </>
           }></Route>

         
           <Route
           path="/orderview"
           element={
            <>
            <Navbar/>
            <UserOrder/>
            <Footer/>
           
            </>
           }></Route>

              <Route
           path="/vieworders/:id"
           element={
            <>
            <Navbar/>
            <ViewMyOrder/>
            <Footer/>
            </>
           }></Route>
          
           

           <Route
           path="/cart"
           element={
            <>
            <Navbar/>
            <CartPage/>
            </>
           }></Route>

        </Routes>
      </BrowserRouter>

    </>
  );
}

export default App