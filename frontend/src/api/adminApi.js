import axios from "axios";

const API_BASE =
  import.meta.env.VITE_API_URL || "https://art-gallery-portfolio-634e.vercel.app";

export const adminApi = axios.create({
  baseURL: API_BASE,
});

adminApi.interceptors.request.use((config) => {
  const token = localStorage.getItem("adminToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

adminApi.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    if (status === 401 || status === 403) {
      localStorage.removeItem("adminToken");
      if (window.location.pathname !== "/admin-login") {
        window.location.replace("/admin-login");
      }
    }
    return Promise.reject(error);
  }
);