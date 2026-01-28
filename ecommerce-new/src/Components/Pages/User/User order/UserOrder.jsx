import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import "./UserOrder.css"

function UserOrder() {
    const [orders, setOrders] = useState([]);
    const [loading,setLoading] = useState(true);
    const navigate = useNavigate();

    const userId = localStorage.getItem("id");
    const fetchOrders = async () => {
        try {
            const res = await axios.get(`http://127.0.0.1:5000/userorder/${userId}`);

            if (res.data.status == 200) {
                console.log(res.data.data);
                setOrders(res.data.data);
            }
        } catch (err) {
            console.error("Error fetching orders:", err);
        }finally{
            setLoading(false);
        }
    };

    useEffect(() => {
         const userId = localStorage.getItem("id");

    if(!userId){
      navigate("/login");
      return
    }
        fetchOrders();
    }, []);

    if(loading){
        return <div className='loadings'>Loading your orders...</div>
    }

    if(orders.length == 0){
        return(
            <div className='loading'>
                <h3>You have no orders yet.</h3>
                <button onClick={() => navigate("/home")}>Start Shopping</button>
            </div>
        );
    }
    return (
        <div className='my-orders-page'>
            <div className='my-orders-container'>
                <h2>MY ORDERS</h2>
                {orders.map((order) => (
                    <div className='order-card' key={order?._id}>
                        <div className='order-header'>
                            <p>
                                <strong>Order ID:</strong> {order?._id}
                            </p>
                        </div>

                        <p>
                            <strong>Product Name:</strong>
                            {order?.productId?.ProductName}
                        </p>
                        <p>
                            <strong>Category:</strong>{order?.productId?.Category}
                        </p>
                        <p>
                            <strong>Address:</strong> {order?.userId?.Address}
                        </p>

                        <p>
                            <strong>Total Amount:</strong> ₹{order?.amount}
                        </p>

                        <div className='order-footer'>
                            <button className='view-btn' onClick={() =>navigate(`/vieworders/${order?._id}`)}>
                                View Details
                            </button>
                        </div>
                    </div>

                ))}
            </div>

        </div>

    )
}

export default UserOrder
