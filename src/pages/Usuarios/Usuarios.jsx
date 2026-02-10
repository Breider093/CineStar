import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Download, Plus, MoreVertical, Filter } from 'lucide-react'
import { useSidebar } from '../../context/SidebarContext'
import Sidebar from '../../components/Sidebar/Sidebar'
import NavbarAdmin from '../../components/NavbarAdmin/NavbarAdmin'
import './Usuarios.css'

function Usuarios() {
  const { isCollapsed } = useSidebar()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterEstado, setFilterEstado] = useState('')
  const [filterRol, setFilterRol] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  const [usuarios] = useState([
    {
      id: 'USR-00123',
      nombre: 'Nestor Garcia',
      email: 'nestor@cinestar.com',
      rol: 'Administrador',
      estado: 'Activo',
      fechaRegistro: '15/10/2025',
      ultimoAcceso: '14/10/2025 - 22:45',
      avatar: 'https://i.pravatar.cc/150?img=1',
      telefono: '+57 300 123 4567',
      genero: 'Masculino',
      edad: 28,
      sucursal: 'Cine Star Central',
      boletosComprados: null,
      ventasRealizadas: null,
      montoTotal: null,
      puntosFidelidad: null,
      reportes: 'Ver estadísticas'
    },
    {
      id: 'USR-00124',
      nombre: 'Scarlett Johansson',
      email: 'scarlett@cinestar.com',
      rol: 'Cliente',
      estado: 'Activo',
      fechaRegistro: '17/06/2024',
      ultimoAcceso: '15/10/2025 - 18:30',
      avatar: 'https://i.pravatar.cc/150?img=5',
      telefono: '+57 301 234 5678',
      genero: 'Femenino',
      edad: 32,
      sucursal: null,
      boletosComprados: 45,
      ventasRealizadas: null,
      montoTotal: null,
      puntosFidelidad: 1250,
      reportes: null
    },
    {
      id: 'USR-00125',
      nombre: 'Leonardo DiCaprio',
      email: 'leonardo@cinestar.com',
      rol: 'Cajero',
      estado: 'Activo',
      fechaRegistro: '24/11/2024',
      ultimoAcceso: '15/10/2025 - 14:20',
      avatar: 'https://i.pravatar.cc/150?img=12',
      telefono: '+57 302 345 6789',
      genero: 'Masculino',
      edad: 35,
      sucursal: 'Cine Star Norte',
      boletosComprados: null,
      ventasRealizadas: 328,
      montoTotal: '$45,600,000',
      puntosFidelidad: null,
      reportes: null
    },
    {
      id: 'USR-00126',
      nombre: 'Patrick Bateman',
      email: 'patrick@cinestar.com',
      rol: 'Cliente',
      estado: 'Suspendido',
      fechaRegistro: '29/03/2019',
      ultimoAcceso: '10/10/2025 - 09:15',
      avatar: 'https://i.pravatar.cc/150?img=33',
      telefono: '+57 303 456 7890',
      genero: 'Masculino',
      edad: 40,
      sucursal: null,
      boletosComprados: 12,
      ventasRealizadas: null,
      montoTotal: null,
      puntosFidelidad: 320,
      reportes: null
    },
    {
      id: 'USR-00127',
      nombre: 'Tobey Maguire',
      email: 'tobey@cinestar.com',
      rol: 'Cliente',
      estado: 'Activo',
      fechaRegistro: '22/01/2021',
      ultimoAcceso: '15/10/2025 - 20:00',
      avatar: 'https://i.pravatar.cc/150?img=15',
      telefono: '+57 304 567 8901',
      genero: 'Masculino',
      edad: 38,
      sucursal: null,
      boletosComprados: 67,
      ventasRealizadas: null,
      montoTotal: null,
      puntosFidelidad: 2100,
      reportes: null
    },
    {
      id: 'USR-00128',
      nombre: 'Travis Bickle',
      email: 'travis@cinestar.com',
      rol: 'Cajero',
      estado: 'Activo',
      fechaRegistro: '04/02/2021',
      ultimoAcceso: '15/10/2025 - 16:45',
      avatar: 'https://i.pravatar.cc/150?img=13',
      telefono: '+57 305 678 9012',
      genero: 'Masculino',
      edad: 42,
      sucursal: 'Cine Star Sur',
      boletosComprados: null,
      ventasRealizadas: 512,
      montoTotal: '$72,800,000',
      puntosFidelidad: null,
      reportes: null
    },
    {
      id: 'USR-00129',
      nombre: 'Emma Watson',
      email: 'emma@cinestar.com',
      rol: 'Cliente',
      estado: 'Activo',
      fechaRegistro: '10/08/2023',
      ultimoAcceso: '15/10/2025 - 21:15',
      avatar: 'https://i.pravatar.cc/150?img=10',
      telefono: '+57 306 789 0123',
      genero: 'Femenino',
      edad: 29,
      sucursal: null,
      boletosComprados: 89,
      ventasRealizadas: null,
      montoTotal: null,
      puntosFidelidad: 3200,
      reportes: null
    },
    {
      id: 'USR-00130',
      nombre: 'Robert De Niro',
      email: 'robert@cinestar.com',
      rol: 'Cajero',
      estado: 'Inactivo',
      fechaRegistro: '15/05/2020',
      ultimoAcceso: '01/09/2025 - 10:30',
      avatar: 'https://i.pravatar.cc/150?img=52',
      telefono: '+57 307 890 1234',
      genero: 'Masculino',
      edad: 55,
      sucursal: 'Cine Star Este',
      boletosComprados: null,
      ventasRealizadas: 156,
      montoTotal: '$21,400,000',
      puntosFidelidad: null,
      reportes: null
    }
  ])

  const getEstadoColor = (estado) => {
    return estado === 'Activo' ? '#2ecc71' : '#e74c3c'
  }

  const getProgresoColor = (progreso) => {
    if (progreso >= 70) return '#2ecc71'
    if (progreso >= 40) return '#f39c12'
    return '#e74c3c'
  }

  const filteredUsuarios = usuarios.filter(usuario => {
    const matchSearch = usuario.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       usuario.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchEstado = !filterEstado || usuario.estado === filterEstado
    const matchRol = !filterRol || usuario.rol === filterRol
    return matchSearch && matchEstado && matchRol
  })

  return (
    <div className={`page-container ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar />
      <NavbarAdmin />
      
      <main className="usuarios-content">
        <motion.h1 
          className="usuarios-title"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Usuarios
        </motion.h1>

        {/* Barra de Herramientas */}
        <motion.div 
          className="usuarios-toolbar"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="toolbar-left">
            <button 
              className="filter-btn"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter size={18} />
              Search Filters
            </button>

            {showFilters && (
              <motion.div 
                className="filters-dropdown"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <select 
                  value={filterEstado}
                  onChange={(e) => setFilterEstado(e.target.value)}
                  className="filter-select"
                >
                  <option value="">Estado</option>
                  <option value="Activo">Activo</option>
                  <option value="Suspendido">Suspendido</option>
                </select>
                <select 
                  value={filterRol}
                  onChange={(e) => setFilterRol(e.target.value)}
                  className="filter-select"
                >
                  <option value="">Tipo De Usuario</option>
                  <option value="Administrador">Administrador</option>
                  <option value="Cajero">Cajero</option>
                  <option value="Cliente">Cliente</option>
                </select>
              </motion.div>
            )}
          </div>

          <div className="toolbar-right">
            <button className="add-user-btn">
              <Plus size={18} />
              AGREGAR USUARIO
            </button>
            <button className="export-btn">
              <Download size={18} />
              EXPORTAR
            </button>
          </div>
        </motion.div>

        {/* Tabla de Usuarios */}
        <motion.div 
          className="usuarios-table-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="table-scroll">
            <table className="usuarios-table">
              <thead>
                <tr>
                  <th><input type="checkbox" /></th>
                  <th>🆔 ID / CÓDIGO</th>
                  <th>🧍‍♂️ NOMBRE COMPLETO</th>
                  <th>📧 EMAIL</th>
                  <th>🧩 ROL</th>
                  <th>🏢 SUCURSAL</th>
                  <th>📅 FECHA REGISTRO</th>
                  <th>⏰ ÚLTIMO ACCESO</th>
                  <th>⚙️ ESTADO</th>
                  <th>📞 TELÉFONO</th>
                  <th>👥 GÉNERO / EDAD</th>
                  <th>🎫 BOLETOS</th>
                  <th>💰 VENTAS</th>
                  <th>⭐ PUNTOS</th>
                  <th>📊 REPORTES</th>
                  <th>🛠️ ACCIONES</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsuarios.map((usuario, index) => (
                  <motion.tr
                    key={usuario.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <td><input type="checkbox" /></td>
                    <td>
                      <span className="user-id-badge">{usuario.id}</span>
                    </td>
                    <td>
                      <div className="user-info">
                        <img src={usuario.avatar} alt={usuario.nombre} className="user-avatar" />
                        <span className="user-name">{usuario.nombre}</span>
                      </div>
                    </td>
                    <td>
                      <span className="user-email">{usuario.email}</span>
                    </td>
                    <td>
                      <span className={`rol-badge rol-${usuario.rol.toLowerCase()}`}>
                        {usuario.rol}
                      </span>
                    </td>
                    <td className="sucursal-cell">
                      {usuario.sucursal || <span className="no-data">N/A</span>}
                    </td>
                    <td>{usuario.fechaRegistro}</td>
                    <td className="ultimo-acceso-cell">{usuario.ultimoAcceso}</td>
                    <td>
                      <span 
                        className={`estado-badge estado-${usuario.estado.toLowerCase()}`}
                      >
                        {usuario.estado}
                      </span>
                    </td>
                    <td className="telefono-cell">{usuario.telefono}</td>
                    <td>
                      <div className="genero-edad">
                        <span>{usuario.genero}</span>
                        <span className="edad-text">{usuario.edad} años</span>
                      </div>
                    </td>
                    <td className="boletos-cell">
                      {usuario.boletosComprados !== null ? (
                        <span className="data-value">{usuario.boletosComprados} boletos</span>
                      ) : (
                        <span className="no-data">N/A</span>
                      )}
                    </td>
                    <td className="ventas-cell">
                      {usuario.ventasRealizadas !== null ? (
                        <div className="ventas-info">
                          <span className="data-value">{usuario.ventasRealizadas} ventas</span>
                          <span className="monto-text">{usuario.montoTotal}</span>
                        </div>
                      ) : (
                        <span className="no-data">N/A</span>
                      )}
                    </td>
                    <td className="puntos-cell">
                      {usuario.puntosFidelidad !== null ? (
                        <span className="puntos-value">⭐ {usuario.puntosFidelidad}</span>
                      ) : (
                        <span className="no-data">N/A</span>
                      )}
                    </td>
                    <td className="reportes-cell">
                      {usuario.reportes ? (
                        <button className="ver-reportes-btn">{usuario.reportes}</button>
                      ) : (
                        <span className="no-data">N/A</span>
                      )}
                    </td>
                    <td>
                      <div className="actions-dropdown">
                        <button className="more-btn">
                          <MoreVertical size={18} />
                        </button>
                        <div className="dropdown-menu">
                          <button className="dropdown-item edit-item">
                            ✏️ Editar
                          </button>
                          <button className="dropdown-item deactivate-item">
                            ❌ Desactivar
                          </button>
                          <button className="dropdown-item reset-item">
                            🔒 Resetear contraseña
                          </button>
                          <button className="dropdown-item view-item">
                            👁️ Ver detalles
                          </button>
                        </div>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredUsuarios.length > 5 && (
            <div className="table-footer">
              <button className="load-more-btn">MORE</button>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  )
}

export default Usuarios
