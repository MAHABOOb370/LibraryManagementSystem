import axios from "axios";

const api = axios.create({
  baseURL: "https://libraryms-backend-92l7.onrender.com/api/",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;