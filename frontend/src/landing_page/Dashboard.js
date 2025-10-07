// src/pages/Dashboard.jsx
import React, { useEffect, useState, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

export default function Dashboard(){
  const [holdings, setHoldings] = useState([]);
  const { logout } = useContext(AuthContext);

  useEffect(() => {
    api.get('/allHoldings')
      .then(res => setHoldings(res.data))
      .catch(err => {
        console.error(err);
        if (err.response?.status === 401) {
          alert('Session expired, please login again');
          logout();
        }
      });
  }, []);

  const createOrder = async () => {
    try {
      const newOrder = { name: 'TEST', qty: 1, price: 100, mode: 'buy' };
      const res = await api.post('/newOrder', newOrder);
      alert('Order created: ' + res.data.order._id);
    } catch (err) {
      alert(err.response?.data?.error || 'Order failed');
    }
  };

  return (
    <div>
      <h1>Dashboard</h1>
      <button onClick={logout}>Logout</button>
      <button onClick={createOrder}>Create sample order</button>
      <ul>
        {holdings.map(h => <li key={h._id}>{h.name} — {h.qty} — {h.price}</li>)}
      </ul>
    </div>
  );
}
