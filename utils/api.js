import axios from "axios";

const API = axios.create({
  // Pulls your backend route from environment configurations, falling back to localhost
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "https://b13a10-server.onrender.com/api",
});

API.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export default API;