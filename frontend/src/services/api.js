// src/services/api.js
import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:3002',
  // withCredentials: true, // enable if you switch to httpOnly cookies
});

API.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
}, err => Promise.reject(err));

API.interceptors.response.use(res => res, err => {
  // optional global handling for 401
  if (err.response?.status === 401) {
    localStorage.removeItem('token');
    // you can also redirect to /login here if you want
  }
  return Promise.reject(err);
});

export default API;
