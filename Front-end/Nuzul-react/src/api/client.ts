// import axios from "axios";
// import type { AxiosInstance, InternalAxiosRequestConfig } from "axios";

// const BACKEND_URL = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL) || "http://localhost:8080";

// const api: AxiosInstance = axios.create({
//   baseURL: `${BACKEND_URL}/api`,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
//   const token = localStorage.getItem("token");
//   if (token) config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });

// export default api;

import axios from "axios";

const api = axios.create({
  baseURL: "/api/v1",
});
 
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  const hotelId = localStorage.getItem("hotelId");
  if (hotelId) {
    config.headers["X-Hotel-Id"] = hotelId;
  }
  return config;
});
 
export default api;
