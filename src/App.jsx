import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { SidebarProvider } from './context/SidebarContext'
import ProtectedRoute from './routes/ProtectedRoute'
import PublicRoute from './routes/PublicRoute'

// Auth Components
import IniciarSesion from './components/IniciarSesion/IniciarSesion'
import Registro from './components/Registro/Registro'

// Home Components
import Home from './components/Home/Home'
import AdministradorHome from './components/AdministradorHome/AdministradorHome'
import CajeroHome from './components/CajeroHome/CajeroHome'

// Pages
import PeliculasAdmin from './pages/PeliculasAdmin/PeliculasAdmin'
import PeliculasCliente from './pages/PeliculasCliente/PeliculasCliente'
import Cajeros from './pages/Cajeros/Cajeros'
import Reportes from './pages/Reportes/Reportes'
import Funciones from './pages/Funciones/Funciones'
import Configuracion from './pages/Configuracion/Configuracion'
import Boletos from './pages/Boletos/Boletos'
import Ventas from './pages/Ventas/Ventas'
import Usuarios from './pages/Usuarios/Usuarios'
import Movie from './pages/Movie/Movie'
import VentaBoletos from './pages/VentaBoletos/VentaBoletos'

function AppRoutes() {
  return (
    <Routes>
      {/* Rutas Públicas */}
      <Route path="/login" element={
        <PublicRoute>
          <IniciarSesion />
        </PublicRoute>
      } />
      <Route path="/registro" element={
        <PublicRoute>
          <Registro />
        </PublicRoute>
      } />

      {/* Rutas para Clientes */}
      <Route path="/home" element={
        <ProtectedRoute allowedRoles={['Cliente']}>
          <Home />
        </ProtectedRoute>
      } />
      <Route path="/movie/:id" element={
        <ProtectedRoute allowedRoles={['Cliente']}>
          <Movie />
        </ProtectedRoute>
      } />
      <Route path="/venta-boletos" element={
        <ProtectedRoute allowedRoles={['Cliente']}>
          <VentaBoletos />
        </ProtectedRoute>
      } />
      <Route path="/boletos" element={
        <ProtectedRoute allowedRoles={['Cliente']}>
          <Boletos />
        </ProtectedRoute>
      } />

      {/* Rutas para Cajeros */}
      <Route path="/cajero" element={
        <ProtectedRoute allowedRoles={['Cajero']}>
          <CajeroHome />
        </ProtectedRoute>
      } />
      <Route path="/ventas" element={
        <ProtectedRoute allowedRoles={['Cajero']}>
          <Ventas />
        </ProtectedRoute>
      } />

      {/* Rutas para Administradores */}
      <Route path="/admin" element={
        <ProtectedRoute allowedRoles={['Administrador']}>
          <AdministradorHome />
        </ProtectedRoute>
      } />
      <Route path="/admin/cajeros" element={
        <ProtectedRoute allowedRoles={['Administrador']}>
          <Cajeros />
        </ProtectedRoute>
      } />
      <Route path="/admin/usuarios" element={
        <ProtectedRoute allowedRoles={['Administrador']}>
          <Usuarios />
        </ProtectedRoute>
      } />
      <Route path="/admin/reportes" element={
        <ProtectedRoute allowedRoles={['Administrador']}>
          <Reportes />
        </ProtectedRoute>
      } />
      <Route path="/configuracion" element={
        <ProtectedRoute allowedRoles={['Administrador']}>
          <Configuracion />
        </ProtectedRoute>
      } />

      {/* Rutas de Películas según rol */}
      <Route path="/peliculas" element={
        <ProtectedRoute allowedRoles={['Cliente']}>
          <PeliculasCliente />
        </ProtectedRoute>
      } />
      <Route path="/peliculas-admin" element={
        <ProtectedRoute allowedRoles={['Cajero', 'Administrador']}>
          <PeliculasAdmin />
        </ProtectedRoute>
      } />
      <Route path="/funciones" element={
        <ProtectedRoute allowedRoles={['Cajero', 'Administrador']}>
          <Funciones />
        </ProtectedRoute>
      } />

      {/* Ruta por defecto */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SidebarProvider>
          <AppRoutes />
        </SidebarProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
