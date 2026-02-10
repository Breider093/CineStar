import { Search, Bell, User } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import './NavbarAdmin.css'

function NavbarAdmin() {
  const { user } = useAuth()

  return (
    <nav className="navbar-admin">
      <div className="navbar-admin-content">
        <div className="navbar-admin-actions">
          <button className="navbar-admin-btn" title="Buscar">
            <Search size={22} />
          </button>
          
          <button className="navbar-admin-btn" title="Notificaciones">
            <Bell size={22} />
          </button>
          
          <button className="navbar-admin-btn navbar-admin-user" title="Usuario">
            <User size={22} />
            <span className="navbar-admin-username">{user?.nombre || 'User'}</span>
          </button>
        </div>
      </div>
    </nav>
  )
}

export default NavbarAdmin
