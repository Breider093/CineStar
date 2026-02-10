import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function PublicRoute({ children }) {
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

  // Si está autenticado, redirigir según el rol
  if (isAuthenticated) {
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

export default PublicRoute
