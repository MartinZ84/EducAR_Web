import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ProtectedRoute } from './ProtectedRoute';

// Páginas (las vamos creando de a poco)
import Login from '../pages/Login/Login';
import AdminLayout   from '../pages/Admin/AdminLayout';
import DocenteLayout from '../pages/Docente/DocenteLayout';
import TutorLayout   from '../pages/Tutor/TutorLayout';

export default function AppRouter() {
  const { usuario } = useAuth();

  return (
    // BrowserRouter: habilita la navegación por URL en React
    <BrowserRouter>
      <Routes>
        {/* Ruta pública */}
        <Route path="/login" element={<Login />} />

        {/* Redirige la raíz según el rol */}
        <Route
          path="/"
          element={
            usuario
              ? <Navigate to={`/${usuario.rol.toLowerCase()}`} replace />
              : <Navigate to="/login" replace />
          }
        />

        {/* Rutas de Admin */}
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute roles={['Administrador']}>
              <AdminLayout />
            </ProtectedRoute>
          }
        />

        {/* Rutas de Docente */}
        <Route
          path="/docente/*"
          element={
            <ProtectedRoute roles={['Docente']}>
              <DocenteLayout />
            </ProtectedRoute>
          }
        />

        {/* Rutas de Tutor */}
        <Route
          path="/tutor/*"
          element={
            <ProtectedRoute roles={['Tutor']}>
              <TutorLayout />
            </ProtectedRoute>
          }
        />

        {/* Cualquier ruta no encontrada → login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}