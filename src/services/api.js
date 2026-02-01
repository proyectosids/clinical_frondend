// Aquí puedes poner servicios de API en JS
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3001/api", // aquí está tu backend
});

// Interceptor para agregar el token JWT a cada petición si existe
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
