import api from './axios';

// Llama a POST /api/auth/login
export const login = async (nombreUsuario, contrasena, idEscuela) => {
  const response = await api.post('/auth/login', {
    nombreUsuario,
    contrasena,
    idEscuela,
  });
  return response.data;
};

// Llama a GET /api/usuarios/perfil
export const obtenerPerfil = async () => {
  const response = await api.get('/usuarios/perfil');
  return response.data;
};