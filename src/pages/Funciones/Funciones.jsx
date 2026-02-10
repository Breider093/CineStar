import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Edit, Trash2, Eye, ChevronLeft, ChevronRight } from 'lucide-react'
import { useSidebar } from '../../context/SidebarContext'
import Sidebar from '../../components/Sidebar/Sidebar'
import NavbarAdmin from '../../components/NavbarAdmin/NavbarAdmin'
import './Funciones.css'

function Funciones() {
  const { isCollapsed } = useSidebar()
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedFuncion, setSelectedFuncion] = useState(null)

  const [funciones] = useState([
    {
      id: 14321,
      pelicula: 'Capitán América: Brave New World',
      fecha: '14.02.2025',
      hora: '18:30',
      tipoProyeccion: '3D',
      audio: 'DO',
      sala: 3,
      estadoVenta: 'Activa',
      precioBase: 15000
    },
    {
      id: 21345,
      pelicula: 'Thunderbolts',
      fecha: '02.05.2025',
      hora: '20:00',
      tipoProyeccion: 'IMAX',
      audio: 'SUB',
      sala: 1,
      estadoVenta: 'Activa',
      precioBase: 22000
    },
    {
      id: 1894,
      pelicula: 'Los 4 Fantásticos',
      fecha: '25.07.2025',
      hora: '19:15',
      tipoProyeccion: '2D',
      audio: 'DO',
      sala: 5,
      estadoVenta: 'Agotada',
      precioBase: 12000
    },
    {
      id: 135567,
      pelicula: 'Blade',
      fecha: '07.11.2025',
      hora: '21:45',
      tipoProyeccion: '3D',
      audio: 'SUB',
      sala: 2,
      estadoVenta: 'Activa',
      precioBase: 16000
    },
    {
      id: 24589,
      pelicula: 'Elio',
      fecha: '13.06.2025',
      hora: '16:00',
      tipoProyeccion: '2D',
      audio: 'DO',
      sala: 4,
      estadoVenta: 'Activa',
      precioBase: 11000
    },
    {
      id: 78945,
      pelicula: 'Superman',
      fecha: '11.07.2025',
      hora: '19:30',
      tipoProyeccion: 'IMAX',
      audio: 'DO',
      sala: 1,
      estadoVenta: 'Activa',
      precioBase: 23000
    },
    {
      id: 45632,
      pelicula: 'Misión Imposible 8',
      fecha: '23.05.2025',
      hora: '20:15',
      tipoProyeccion: '3D',
      audio: 'SUB',
      sala: 3,
      estadoVenta: 'Agotada',
      precioBase: 17000
    },
    {
      id: 98741,
      pelicula: 'Wicked: Parte 2',
      fecha: '21.11.2025',
      hora: '18:00',
      tipoProyeccion: '2D',
      audio: 'SUB',
      sala: 6,
      estadoVenta: 'Activa',
      precioBase: 13000
    }
  ])

  const itemsPerPage = 4
  const totalPages = Math.ceil(funciones.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const currentFunciones = funciones.slice(startIndex, startIndex + itemsPerPage)

  const handleEdit = (funcion) => {
    setSelectedFuncion(funcion)
    console.log('Editar función:', funcion)
  }

  const handleDelete = (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta función?')) {
      console.log('Eliminar función:', id)
    }
  }

  const handleViewDetails = (funcion) => {
    console.log('Ver detalles:', funcion)
  }

  return (
    <div className={`page-container ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar />
      <NavbarAdmin />
      
      <main className="funciones-content">
        <motion.h1 
          className="funciones-title"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Funciones
        </motion.h1>

        {/* Botón Nueva Función */}
        <motion.div
          className="funciones-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <button className="nueva-funcion-btn">
            <Plus size={20} />
            Nueva Función
          </button>
        </motion.div>

        {/* Tabla de Funciones */}
        <motion.div 
          className="funciones-table-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <table className="funciones-table">
            <thead>
              <tr>
                <th>Película</th>
                <th>Sala</th>
                <th>Fecha</th>
                <th>Hora</th>
                <th>Formato</th>
                <th>Idioma</th>
                <th>Estado</th>
                <th>Precio</th>
                <th>ID</th>
              </tr>
            </thead>
            <tbody>
              {currentFunciones.map((funcion, index) => (
                <motion.tr
                  key={funcion.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <td className="pelicula-cell">{funcion.pelicula}</td>
                  <td>Sala {funcion.sala}</td>
                  <td>{funcion.fecha}</td>
                  <td>{funcion.hora}</td>
                  <td>
                    <span className={`formato-badge formato-${funcion.tipoProyeccion.toLowerCase()}`}>
                      {funcion.tipoProyeccion}
                    </span>
                  </td>
                  <td>
                    <span className="idioma-badge">{funcion.audio}</span>
                  </td>
                  <td>
                    <span className={`estado-badge estado-${funcion.estadoVenta.toLowerCase()}`}>
                      {funcion.estadoVenta}
                    </span>
                  </td>
                  <td className="precio-cell">${funcion.precioBase.toLocaleString()}</td>
                  <td className="id-cell">{funcion.id}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Acciones */}
        <motion.div
          className="funciones-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3>Acciones</h3>
          <div className="actions-buttons">
            <button className="action-btn edit-btn" onClick={() => handleEdit(currentFunciones[0])}>
              <Edit size={18} />
              Editar
            </button>
            <button className="action-btn delete-btn" onClick={() => handleDelete(currentFunciones[0]?.id)}>
              <Trash2 size={18} />
              Eliminar
            </button>
            <button className="action-btn details-btn" onClick={() => handleViewDetails(currentFunciones[0])}>
              <Eye size={18} />
              Ver Detalles
            </button>
          </div>
        </motion.div>

        {/* Paginación */}
        <motion.div
          className="funciones-pagination"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <button 
            className="pagination-btn"
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
          >
            <ChevronLeft size={18} />
            Previous
          </button>
          
          <div className="pagination-numbers">
            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index + 1}
                className={`page-number ${currentPage === index + 1 ? 'active' : ''}`}
                onClick={() => setCurrentPage(index + 1)}
              >
                {index + 1}
              </button>
            ))}
          </div>

          <button 
            className="pagination-btn"
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
          >
            Next
            <ChevronRight size={18} />
          </button>

          <button className="show-all-btn">
            Show all
          </button>
        </motion.div>
      </main>
    </div>
  )
}

export default Funciones
