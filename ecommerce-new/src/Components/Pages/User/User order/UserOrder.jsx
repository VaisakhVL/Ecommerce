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

    if (loading) {
        return (
            <div className='my-orders-page'>
                <div className='my-orders-container text-center py-5'>
                    <div className="spinner-border text-primary" role="status"></div>
                    <p className="mt-3 text-muted">Loading your orders...</p>
                </div>
            </div>
        );
    }

    if (orders.length === 0) {
        return (
            <div className='my-orders-page'>
                <div className='my-orders-container'>
                    <div className="empty-orders-card">
                        <div className="empty-order-icon">
                            <i className="bi bi-box2"></i>
                        </div>
                        <h3>No Orders Found</h3>
                        <p>You haven't placed any orders yet. Discover our latest collections!</p>
                        <button className="start-order-btn" onClick={() => navigate("/Userproduct")}>
                            <i className="bi bi-bag-check-fill me-2"></i> Start Shopping
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className='my-orders-page'>
            <div className='my-orders-container'>
                <div className="orders-page-header">
                    <h2>
                        <i className="bi bi-receipt-cutoff me-2 text-primary"></i> Order History
                    </h2>
                    <p className="orders-page-sub">Track, view, and manage your past purchases</p>
                </div>

                <div className="orders-list">
                    {orders.map((order) => {
                        const product = order?.productId || {};
                        return (
                            <div className='order-card' key={order?._id}>
                                <div className='order-header'>
                                    <div className="order-id-group">
                                        <span className="order-id-label">ORDER ID</span>
                                        <span className="order-id-code">#{order?._id?.slice(-8).toUpperCase()}</span>
                                    </div>
                                    <span className="order-status-badge">
                                        <i className="bi bi-patch-check-fill me-1"></i> Confirmed
                                    </span>
                                </div>

                                <div className="order-card-body">
                                    <div className="order-product-info">
                                        {product.image ? (
                                            <img
                                                src={`http://127.0.0.1:5000/${product.image.filename}`}
                                                alt={product.ProductName}
                                                className="order-prod-thumb"
                                            />
                                        ) : (
                                            <div className="order-prod-thumb placeholder">
                                                <i className="bi bi-image text-muted"></i>
                                            </div>
                                        )}

                                        <div className="order-prod-meta">
                                            <span className="badge bg-light text-dark mb-1">{product.Category || 'General'}</span>
                                            <h4 className="order-prod-name">{product.ProductName || 'Product'}</h4>
                                            <p className="order-address-text">
                                                <i className="bi bi-geo-alt me-1 text-muted"></i>
                                                {order?.userId?.Address || 'Standard Delivery Address'}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="order-card-right">
                                        <div className="order-amount-box">
                                            <span className="amount-label">Total Amount</span>
                                            <span className="amount-val">₹{Number(order?.amount || 0).toLocaleString('en-IN')}</span>
                                        </div>

                                        <button
                                            className='view-details-btn'
                                            onClick={() => navigate(`/vieworders/${order?._id}`)}
                                        >
                                            View Details <i className="bi bi-arrow-right ms-1"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

export default UserOrder
