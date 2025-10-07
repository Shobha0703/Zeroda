// src/landing_page/dashboard/Dashboard.js
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();

  // Example: check token on mount (optional, handled by ProtectedRoute too)
  useEffect(() => {
    const token = localStorage.getItem('token'); // or sessionStorage
    if (!token) {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token'); // remove JWT token
    navigate('/login');
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Welcome to Your Dashboard</h1>
      <p>You are successfully logged in using JWT authentication!</p>
      <button onClick={handleLogout} style={{ padding: '10px 20px', marginTop: '20px' }}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
