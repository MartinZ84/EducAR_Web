import React from 'react';
import ReactDOM from 'react-dom/client';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { AuthProvider } from './context/AuthContext';
import AppRouter from './router/AppRouter';
import theme from './theme/theme';

// ThemeProvider: aplica el tema MUI a toda la app
// CssBaseline: resetea los estilos del navegador (como un CSS reset)
// AuthProvider: hace disponible el contexto de autenticación en toda la app
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </ThemeProvider>
  </React.StrictMode>
);