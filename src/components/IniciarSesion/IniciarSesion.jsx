import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import './IniciarSesion.css'
import logo from '../../assets/images/logo.png'

function IniciarSesion() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!email || !password) {
      setError('Por favor completa todos los campos')
      return
    }

    const result = login(email, password)
    
    if (result.success) {
      console.log('Login exitoso:', result.user)
      // Redirigir según el rol
      if (result.user.rol === 'Administrador') {
        navigate('/admin')
      } else if (result.user.rol === 'Cajero') {
        navigate('/cajero')
      } else {
        navigate('/home')
      }
    } else {
      setError(result.message)
    }
  }

  return (
    <div className="login-container">
      <div className="background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
      
      <div className="login-card">
        <div className="logo">
          <img src={logo} alt="Cine Star Logo" className="logo-image" />
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <div className="demo-credentials">
            <small>
              <strong>Credenciales de prueba:</strong><br/>
              Cliente: cliente@cinestar.com / cliente123<br/>
              Admin: admin@cinestar.com / admin123<br/>
              Cajero: cajero@cinestar.com / cajero123
            </small>
          </div>

          <div className="input-group">
            <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
            <input
              type="email"
              placeholder="EMAIL"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="login-input"
            />
          </div>

          <div className="input-group">
            <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
            <input
              type="password"
              placeholder="PASSWORD"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="login-input"
            />
          </div>

          <button type="submit" className="login-button">
            LOGIN
          </button>

          <a href="#" className="forgot-password">
            Forgot password?
          </a>

          <div className="register-link">
            Don't have an account?{' '}
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('/registro'); }} className="link">
              Sign Up
            </a>
          </div>
        </form>
      </div>
    </div>
  )
}

export default IniciarSesion
