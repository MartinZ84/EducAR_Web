import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Card, CardContent, TextField, Button,
  Typography, InputAdornment, IconButton,
  CircularProgress, Alert, MenuItem
} from '@mui/material';
import {
  Person, Lock, Visibility, VisibilityOff,
  School
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { login as loginApi } from '../../api/auth';

export default function Login() {
  // useState: cada campo del formulario tiene su propio estado
  const [form, setForm] = useState({
    nombreUsuario: '',
    contrasena:    '',
    idEscuela:     1,
  });
  const [mostrarPass, setMostrarPass]   = useState(false);
  const [cargando, setCargando]         = useState(false);
  const [error, setError]               = useState('');

  // useNavigate: hook para redirigir programáticamente
  const navigate  = useNavigate();
  const { login } = useAuth();

  // Maneja cambios en los inputs del formulario
  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // evita que el form recargue la página
    if (!form.nombreUsuario || !form.contrasena) {
      setError('Completá todos los campos.');
      return;
    }

    setCargando(true);
    try {
      const datos = await loginApi(
        form.nombreUsuario,
        form.contrasena,
        Number(form.idEscuela)
      );

      // Guardamos en el contexto global
      login({
        idUsuario:     datos.idUsuario,
        nombreUsuario: datos.nombreUsuario,
        nombreCompleto: datos.nombreCompleto,
        rol:           datos.rol,
        idEscuela:     datos.idEscuela,
      }, datos.token);

      // Redirigimos según el rol
      const destinos = {
        Administrador: '/admin',
        Docente:       '/docente',
        Tutor:         '/tutor',
      };
      navigate(destinos[datos.rol] || '/');

    } catch (err) {
      setError(err.response?.data?.mensaje || 'Usuario o contraseña incorrectos.');
    } finally {
      setCargando(false);
    }
  };

  return (
    // Box: componente contenedor de MUI con soporte para sx (estilos inline)
    <Box
      sx={{
        minHeight:       '100vh',
        display:         'flex',
        alignItems:      'center',
        justifyContent:  'center',
        background:      'linear-gradient(135deg, #0D47A1 0%, #1976D2 50%, #42A5F5 100%)',
        p: 2,
      }}
    >
      <Card sx={{ width: '100%', maxWidth: 420 }}>
        <CardContent sx={{ p: 4 }}>

          {/* Logo y título */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Box
              sx={{
                width:  80,
                height: 80,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #1565C0, #42A5F5)',
                display:        'flex',
                alignItems:     'center',
                justifyContent: 'center',
                mx:     'auto',
                mb:     2,
                boxShadow: '0 4px 20px rgba(21,101,192,0.4)',
              }}
            >
              <School sx={{ fontSize: 40, color: 'white' }} />
            </Box>
            <Typography variant="h5" color="primary" fontWeight={700}>
              EducAR Gestión
            </Typography>
            <Typography variant="body2" color="text.secondary" mt={0.5}>
              Sistema de Administración Académica
            </Typography>
          </Box>

          {/* Formulario */}
          <Box component="form" onSubmit={handleSubmit}>
            <Typography variant="body2" color="text.secondary" mb={2}>
              Iniciá sesión para acceder al portal académico.
            </Typography>

            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            <TextField
              name="nombreUsuario"
              label="Nombre de usuario"
              value={form.nombreUsuario}
              onChange={handleChange}
              sx={{ mb: 2 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Person color="action" />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              name="contrasena"
              label="Contraseña"
              type={mostrarPass ? 'text' : 'password'}
              value={form.contrasena}
              onChange={handleChange}
              sx={{ mb: 2 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock color="action" />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setMostrarPass(!mostrarPass)}>
                      {mostrarPass ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              select
              name="idEscuela"
              label="Escuela"
              value={form.idEscuela}
              onChange={handleChange}
              sx={{ mb: 3 }}
            >
              <MenuItem value={1}>Escuela N° 1</MenuItem>
            </TextField>

            <Button
              type="submit"
              variant="contained"
              fullWidth
              size="large"
              disabled={cargando}
              sx={{ mb: 2 }}
            >
              {cargando
                ? <CircularProgress size={24} color="inherit" />
                : 'Ingresar'
              }
            </Button>

          </Box>

          <Typography
            variant="caption"
            color="text.secondary"
            display="block"
            textAlign="center"
            mt={2}
          >
            © 2026 EducAR Gestión. Sistema de Administración Académica.
          </Typography>

        </CardContent>
      </Card>
    </Box>
  );
}