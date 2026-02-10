import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function ProtectedRoute({ children, allowedRoles }) {
  const { isAuthenticated, user, loading } = useAuth()

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: '#0a0a0a',
        color: 'white'
      }}>
        Cargando...
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  // Si se especifican roles permitidos, verificar que el usuario tenga uno de ellos
  if (allowedRoles && !allowedRoles.includes(user?.rol)) {
    // Redirigir según el rol del usuario
    if (user?.rol === 'Administrador') {
      return <Navigate to="/admin" replace />
    } else if (user?.rol === 'Cajero') {
      return <Navigate to="/cajero" replace />
    } else {
      return <Navigate to="/home" replace />
    }
  }

  return children
}

export default ProtectedRoute
