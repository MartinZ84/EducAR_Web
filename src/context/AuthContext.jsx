import { createContext, useContext, useState, useEffect } from 'react';

// createContext: crea un "contenedor de estado global"
// que cualquier componente puede leer sin pasar props manualmente
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // useState: hook que guarda estado local del componente
  // Acá guardamos el usuario logueado
  const [usuario, setUsuario] = useState(null);
  const [token, setToken] = useState(null);
  const [cargando, setCargando] = useState(true);

  // useEffect: se ejecuta cuando el componente se monta
  // Acá revisamos si hay sesión guardada en localStorage
  useEffect(() => {
    const tokenGuardado  = localStorage.getItem('token');
    const usuarioGuardado = localStorage.getItem('usuario');

    if (tokenGuardado && usuarioGuardado) {
      setToken(tokenGuardado);
      setUsuario(JSON.parse(usuarioGuardado));
    }
    setCargando(false);
  }, []); // [] = solo se ejecuta una vez al montar

  const login = (datosUsuario, jwtToken) => {
    setUsuario(datosUsuario);
    setToken(jwtToken);
    localStorage.setItem('token', jwtToken);
    localStorage.setItem('usuario', JSON.stringify(datosUsuario));
  };

  const logout = () => {
    setUsuario(null);
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
  };

  // Helpers para verificar el rol del usuario logueado
  const esAdmin   = () => usuario?.rol === 'Administrador';
  const esDocente = () => usuario?.rol === 'Docente';
  const esTutor   = () => usuario?.rol === 'Tutor';

  return (
    // Provider: hace disponible el contexto a todos los componentes hijos
    <AuthContext.Provider value={{
      usuario,
      token,
      cargando,
      login,
      logout,
      esAdmin,
      esDocente,
      esTutor,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook personalizado para consumir el contexto fácilmente
// En vez de escribir useContext(AuthContext) en cada componente,
// escribimos useAuth()
export function useAuth() {
  return useContext(AuthContext);
}