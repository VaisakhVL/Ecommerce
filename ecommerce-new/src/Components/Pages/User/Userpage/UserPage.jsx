import React, { useEffect, useState } from 'react';
import './Userpage.css';
import axios from 'axios';
import { useParams } from 'react-router-dom';

function UserPage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    FullName: '',
    EmailAddress: '',
    PhoneNumber: '',
    Address: ''
  });
  const [message, setMessage] = useState('');

  const { id } = useParams();

  useEffect(() => {
     const userId = localStorage.getItem("id");

    if(!userId){
      navigate("/login");
      return
    }
    axios
      .get(`http://127.0.0.1:5000/user3/${id}`)
      .then((res) => {
        console.log(res.data.data);
         setUser(res.data.data);
         setFormData(res.data.data);
         setLoading(false);
      })
      .catch((err) => {
        console.log('Error fetching user', err);
        setLoading(false);
      });
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    setUser(formData);
    setEditing(false);
    setMessage(' Profile updated successfully!');
    setTimeout(() => setMessage(''), 3000);
     axios.put(`http://127.0.0.1:5000/user2/${id}`, formData)
  };

  if (loading) {
    return <div className="loading">Loading profile...</div>;
  }

  if (!user) {
    return <div className="loading">User not found</div>;
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-left">
          {/* <img src={} alt="Profile" /> */}
          <h2>{user.name}</h2>
          <p>{user.email}</p>
          <button
            className="edit-btn"
            onClick={() => setEditing(!editing)}
          >
            {editing ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>

        {message && <p className="message">{message}</p>}

        <div className="profile-right">
          <h3>Personal Information</h3>

          <div className="form-group">
            <label>Name</label>
            {editing ? (
              <input
                type="text"
                name="FullName"
                placeholder={formData.FullName || ''}
                onChange={handleChange}
              />
            ) : (
              <p>{formData.FullName}</p>
            )}
          </div>

          <div className="form-group">
            <label>Email</label>
            {editing ? (
              <input
                type="email"
                name="EmailAddress"
                placeholder={formData.EmailAddress || ''}
                onChange={handleChange}
              />
            ) : (
              <p>{user.EmailAddress}</p>
            )}
          </div>

          <div className="form-group">
            <label>Phone</label>
            {editing ? (
              <input
                type="text"
                name="PhoneNumber"
                placeholder={formData.PhoneNumber || ''}
                onChange={handleChange}
              />
            ) : (
              <p>{user.PhoneNumber}</p>
            )}
          </div>

          <div className="form-group">
            <label>Address</label>
            {editing ? (
              <textarea
                name="Address"
                placeholder={formData.Address || ''}
                onChange={handleChange}
              />
            ) : (
              <p>{user.Address}</p>
            )}
          </div>

          {editing && (
            <button className="save-btn" onClick={handleSave}>
              Save Changes
            </button>
          )}

          <div className="orders-section">
            <h3>My Orders</h3>
            <ul className="order-list">
              {/* You can map user.orders here if your backend returns orders */}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserPage;
