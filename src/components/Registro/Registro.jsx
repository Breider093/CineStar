import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Registro.css'
import logo from '../../assets/images/logo.png'

function Registro() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [acceptTerms, setAcceptTerms] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!acceptTerms) {
      alert('Please agree to the terms & policy')
      return
    }
    console.log('Register attempt:', { name, email, password })
    // Después del registro, redirigir al login
    navigate('/login')
  }

  return (
    <div className="register-container">
      <div className="background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
      
      <div className="register-card">
        <div className="logo">
          <img src={logo} alt="Cine Star Logo" className="logo-image" />
        </div>

        <h2 className="register-title">Get Started Now</h2>

        <form onSubmit={handleSubmit} className="register-form">
          <div className="input-group">
            <label className="input-label">Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="register-input"
              required
            />
          </div>

          <div className="input-group">
            <label className="input-label">Email address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="register-input"
              required
            />
          </div>

          <div className="input-group">
            <label className="input-label">Password</label>
            <input
              type="password"
              placeholder="••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="register-input"
              required
            />
          </div>

          <div className="checkbox-group">
            <input
              type="checkbox"
              id="terms"
              checked={acceptTerms}
              onChange={(e) => setAcceptTerms(e.target.checked)}
              className="checkbox-input"
            />
            <label htmlFor="terms" className="checkbox-label">
              I agree to the terms & policy
            </label>
          </div>

          <button type="submit" className="register-button">
            Signup
          </button>

          <div className="signin-link">
            Have an account?{' '}
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('/login'); }} className="link">
              Sign In
            </a>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Registro
