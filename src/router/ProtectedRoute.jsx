import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Componente que protege rutas según el rol
// Si no está logueado → redirige a /login
// Si no tiene el rol requerido → redirige a su dashboard
export function ProtectedRoute({ children, roles }) {
  const { usuario, cargando } = useAuth();

  if (cargando) return null; // espera a que cargue la sesión

  if (!usuario) {
    return <Navigate to="/login" replace />;
  }

  if (roles && !roles.includes(usuario.rol)) {
    // Redirige al dashboard correspondiente al rol
    const dashboards = {
      Administrador: '/admin',
      Docente:       '/docente',
      Tutor:         '/tutor',
    };
    return <Navigate to={dashboards[usuario.rol]} replace />;
  }

  return children;
}