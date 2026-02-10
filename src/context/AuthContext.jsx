import { createContext, useContext, useState, useEffect } from 'react'
import usersData from '../data/users.json'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  // Verificar si hay una sesión guardada al cargar
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
      setIsAuthenticated(true)
    }
    setLoading(false)
  }, [])

  // Función de login
  const login = (email, password) => {
    const foundUser = usersData.users.find(
      (u) => u.email === email && u.password === password
    )

    if (foundUser) {
      // No guardar la contraseña en el estado ni en localStorage
      const userWithoutPassword = {
        id: foundUser.id,
        nombre: foundUser.nombre,
        email: foundUser.email,
        rol: foundUser.rol,
        avatar: foundUser.avatar
      }
      
      setUser(userWithoutPassword)
      setIsAuthenticated(true)
      localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword))
      return { success: true, user: userWithoutPassword }
    }

    return { success: false, message: 'Credenciales incorrectas' }
  }

  // Función de logout
  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem('currentUser')
  }

  // Verificar si el usuario tiene un rol específico
  const hasRole = (role) => {
    if (!user) return false
    return user.rol === role
  }

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    logout,
    hasRole
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthContext
