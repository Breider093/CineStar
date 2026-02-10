import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Home,
  DollarSign,
  Film,
  BarChart3,
  Layers,
  Settings as SettingsIcon,
  Bell,
  HelpCircle,
  LogOut,
  Search,
  Menu,
  ChevronLeft,
  Ticket,
  Users
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useSidebar } from '../../context/SidebarContext'
import './Sidebar.css'
import logo from '../../assets/images/logo.png'
import chatLogo from '../../assets/images/chat-logo.png'

function Sidebar() {
  const [notifications] = useState(12)
  const { user, logout } = useAuth()
  const { isCollapsed, toggleSidebar } = useSidebar()
  const navigate = useNavigate()

  // Definir opciones del menú según el rol
  const getMenuItemsByRole = () => {
    const allItems = [
      { icon: Home, label: 'Inicio', path: user?.rol === 'Administrador' ? '/admin' : user?.rol === 'Cajero' ? '/cajero' : '/home', roles: ['Cliente', 'Cajero', 'Administrador'] },
      { icon: Film, label: 'Peliculas', path: user?.rol === 'Cliente' ? '/peliculas' : '/peliculas-admin', roles: ['Cliente', 'Cajero', 'Administrador'] },
      { icon: Ticket, label: 'Boletos', path: '/boletos', roles: ['Cliente'] },
      { icon: DollarSign, label: 'Ventas', path: '/ventas', roles: ['Cajero'] },
      { icon: Layers, label: 'Funciones', path: '/funciones', roles: ['Cajero', 'Administrador'] },
      { icon: Users, label: 'Usuarios', path: '/admin/usuarios', roles: ['Administrador'] },
      { icon: BarChart3, label: 'Reportes', path: '/admin/reportes', roles: ['Administrador'] },
      { icon: SettingsIcon, label: 'Configuración', path: '/configuracion', roles: ['Administrador'] }
    ]

    // Filtrar items según el rol del usuario
    return allItems.filter(item => item.roles.includes(user?.rol))
  }

  const menuItems = getMenuItemsByRole()

  const bottomItems = [
    { icon: Bell, label: 'Notifications', badge: notifications },
    { icon: HelpCircle, label: 'Suport', path: '/support' },
    { icon: SettingsIcon, label: 'Settings', path: '/settings' }
  ]

  return (
    <motion.aside
      className={`sidebar-container ${isCollapsed ? 'collapsed' : ''}`}
      initial={{ x: 0 }}
      animate={{ width: isCollapsed ? '80px' : '240px' }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="sidebar-header">
        <div className="sidebar-logo-section">
          <AnimatePresence mode="wait">
            {!isCollapsed ? (
              <motion.div
                key="expanded"
                className="logo-expanded"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <img src={logo} alt="CineStar" className="sidebar-logo-img" />
                <span className="sidebar-brand">CineStar</span>
              </motion.div>
            ) : (
              <motion.img
                key="collapsed"
                src={logo}
                alt="CineStar"
                className="sidebar-logo-collapsed"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
              />
            )}
          </AnimatePresence>
        </div>
        
        <button 
          className="sidebar-toggle-btn"
          onClick={toggleSidebar}
        >
          {isCollapsed ? <Menu size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      {/* Search Bar */}
      {!isCollapsed && (
        <motion.div
          className="sidebar-search"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          <Search size={18} className="search-icon" />
          <input type="text" placeholder="Search" />
        </motion.div>
      )}

      {isCollapsed && (
        <motion.button
          className="sidebar-search-collapsed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <Search size={20} />
        </motion.button>
      )}

      {/* Main Navigation */}
      <nav className="sidebar-nav">
        {menuItems.map((item, index) => (
          <Link
            key={index}
            to={item.path}
            className="sidebar-nav-item"
            title={isCollapsed ? item.label : ''}
          >
            <motion.div
              className="nav-item-content"
              whileHover={{ x: isCollapsed ? 0 : 5 }}
            >
              <item.icon size={20} className="nav-icon" />
              {!isCollapsed && <span className="nav-label">{item.label}</span>}
            </motion.div>
          </Link>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="sidebar-bottom">
        {bottomItems.map((item, index) => (
          <motion.button
            key={index}
            className="sidebar-bottom-item"
            whileHover={{ x: isCollapsed ? 0 : 5 }}
            title={isCollapsed ? item.label : ''}
          >
            <div className="bottom-item-content">
              <item.icon size={20} className="nav-icon" />
              {!isCollapsed && <span className="nav-label">{item.label}</span>}
            </div>
            {item.badge && !isCollapsed && (
              <span className="notification-badge">{item.badge}</span>
            )}
            {item.badge && isCollapsed && (
              <span className="notification-dot"></span>
            )}
          </motion.button>
        ))}

        {/* User Profile */}
        <div className="sidebar-user-profile">
          <img src={user?.avatar || chatLogo} alt={user?.nombre} className="user-avatar" />
          {!isCollapsed && (
            <div className="user-info">
              <h4>{user?.nombre || 'Usuario'}</h4>
              <p>{user?.email || 'email@example.com'}</p>
              <span className="user-role-badge">{user?.rol || 'Invitado'}</span>
            </div>
          )}
          {!isCollapsed && (
            <button className="user-menu-btn">
              <svg width="4" height="16" viewBox="0 0 4 16" fill="none">
                <circle cx="2" cy="2" r="2" fill="currentColor"/>
                <circle cx="2" cy="8" r="2" fill="currentColor"/>
                <circle cx="2" cy="14" r="2" fill="currentColor"/>
              </svg>
            </button>
          )}
        </div>

        {/* Logout Button */}
        <motion.button
          className="sidebar-logout-btn"
          whileHover={{ x: isCollapsed ? 0 : 5 }}
          title={isCollapsed ? 'Cerrar Sesión' : ''}
          onClick={() => {
            logout()
            navigate('/login')
          }}
        >
          <LogOut size={20} className="nav-icon" />
          {!isCollapsed && <span className="nav-label">Cerrar Sesion</span>}
        </motion.button>
      </div>
    </motion.aside>
  )
}

export default Sidebar
