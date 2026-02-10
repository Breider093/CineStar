import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Film, DollarSign, BarChart3, Clock, Users } from 'lucide-react'
import { useSidebar } from '../../context/SidebarContext'
import Sidebar from '../Sidebar/Sidebar'
import NavbarAdmin from '../NavbarAdmin/NavbarAdmin'
import './AdministradorHome.css'

function AdministradorHome() {
  const { isCollapsed } = useSidebar()
  const navigate = useNavigate()

  const adminModules = [
    {
      id: 1,
      title: 'Peliculas',
      description: 'Crear, Editar, Eliminar Peliculas',
      icon: Film,
      path: '/peliculas-admin'
    },
    {
      id: 2,
      title: 'Cajeros',
      description: 'Dar de Alta',
      description2: 'Baja a Cajeros',
      icon: DollarSign,
      path: '/admin/cajeros'
    },
    {
      id: 3,
      title: 'Usuarios',
      description: 'Gestionar Usuarios del Sistema',
      icon: Users,
      path: '/admin/usuarios'
    },
    {
      id: 4,
      title: 'Reportes',
      description: 'Ventas   Asistencias   Reservas',
      icon: BarChart3,
      path: '/admin/reportes'
    },
    {
      id: 5,
      title: 'Funciones',
      description: 'Horario   Sala',
      icon: Clock,
      path: '/funciones'
    }
  ]

  return (
    <div className={`admin-home-container ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
      {/* Sidebar */}
      <Sidebar />

      {/* Navbar Admin */}
      <NavbarAdmin />

      {/* Background Gradient */}
      <div className="admin-background">
        <div className="admin-gradient-overlay"></div>
      </div>

      {/* Main Content */}
      <main className="admin-main-content">
        <motion.div
          className="admin-welcome"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="admin-title">Bienvenido Administrador</h1>
        </motion.div>

        <div className="admin-modules-grid">
          {adminModules.map((module, index) => (
            <motion.div
              key={module.id}
              className="admin-module-card"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="module-header">
                <div className="module-icon">
                  <module.icon size={32} />
                </div>
                <h2 className="module-title">{module.title}</h2>
              </div>
              
              <div className="module-description">
                <p>{module.description}</p>
                {module.description2 && <p>{module.description2}</p>}
              </div>

              <motion.button
                className="module-action-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(module.path)}
              >
                Acceder
              </motion.button>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  )
}

export default AdministradorHome
