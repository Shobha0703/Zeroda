// src/context/AuthContext.jsx
import React, { createContext, useEffect, useState } from 'react';
import api from '../services/api';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(!!token);

  useEffect(() => {
    if (!token) { setUser(null); setLoading(false); return; }
    setLoading(true);
    api.get('/api/auth/profile')
      .then(res => setUser(res.data.user || res.data))
      .catch(() => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, [token]);

  const login = async ({ email, password }) => {
    const res = await api.post('/api/auth/login', { email, password });
    const receivedToken = res.data.token;
    if (!receivedToken) throw new Error('No token returned');
    localStorage.setItem('token', receivedToken);
    setToken(receivedToken);
    // optional: get profile (AuthContext effect above will do it)
    const profile = await api.get('/api/auth/profile');
    setUser(profile.data.user || profile.data);
    return res;
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
