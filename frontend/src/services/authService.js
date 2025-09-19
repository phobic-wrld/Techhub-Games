// src/services/authService.js
import axios from "axios";

const API_URL = "http://localhost:5000/api/auth"; // adjust if deployed

// Register
export const register = async (userData) => {
  const res = await axios.post(`${API_URL}/register`, userData);
  if (res.data.token) {
    localStorage.setItem("user", JSON.stringify(res.data));
  }
  return res.data;
};

// Login
export const login = async (userData) => {
  const res = await axios.post(`${API_URL}/login`, userData);
  if (res.data.token) {
    localStorage.setItem("user", JSON.stringify(res.data));
  }
  return res.data;
};

// Logout
export const logout = () => {
  localStorage.removeItem("user");
};
