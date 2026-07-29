import axios from 'axios';

// Instancia de axios configurada con la URL base de tu API
const api = axios.create({
  baseURL: 'http://localhost:5213/api', // ajustá el puerto de tu API
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor de REQUEST: se ejecuta antes de cada llamada
// Agrega automáticamente el token JWT al header Authorization
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor de RESPONSE: se ejecuta cuando llega la respuesta
// Si la API devuelve 401 (token vencido), limpia la sesión y redirige al login
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('usuario');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;