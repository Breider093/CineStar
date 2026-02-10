import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Edit, Trash2 } from 'lucide-react'
import { useSidebar } from '../../context/SidebarContext'
import Sidebar from '../../components/Sidebar/Sidebar'
import NavbarAdmin from '../../components/NavbarAdmin/NavbarAdmin'
import './PeliculasAdmin.css'

function PeliculasAdmin() {
  const { isCollapsed } = useSidebar()
  const [peliculas, setPeliculas] = useState([
    {
      id: 1,
      titulo: 'Elio',
      clasificacion: '0-12',
      duracion: '120min',
      tipo: 'Estreno'
    },
    {
      id: 2,
      titulo: 'Lilo y Stitch',
      clasificacion: '0-12',
      duracion: '145mini',
      tipo: 'Preventa'
    },
    {
      id: 3,
      titulo: 'Los 4 Fantasticos',
      clasificacion: '+15',
      duracion: '130mini',
      tipo: 'Proximamente'
    },
    {
      id: 4,
      titulo: 'Jhon wick 4',
      clasificacion: '+18',
      duracion: '125min',
      tipo: 'Estreno'
    }
  ])

  const [formData, setFormData] = useState({
    titulo: '',
    clasificacion: '',
    tipo: ''
  })

  const [editingId, setEditingId] = useState(null)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleCreate = () => {
    if (formData.titulo && formData.clasificacion && formData.tipo) {
      const newPelicula = {
        id: Date.now(),
        ...formData,
        duracion: '0min'
      }
      setPeliculas([...peliculas, newPelicula])
      setFormData({ titulo: '', clasificacion: '', tipo: '' })
    }
  }

  const handleEdit = (pelicula) => {
    setEditingId(pelicula.id)
    setFormData({
      titulo: pelicula.titulo,
      clasificacion: pelicula.clasificacion,
      tipo: pelicula.tipo
    })
  }

  const handleUpdate = (id) => {
    setPeliculas(peliculas.map(p => 
      p.id === id ? { ...p, ...formData } : p
    ))
    setEditingId(null)
    setFormData({ titulo: '', clasificacion: '', tipo: '' })
  }

  const handleDelete = (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta película?')) {
      setPeliculas(peliculas.filter(p => p.id !== id))
    }
  }

  return (
    <div className={`page-container ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar />
      <NavbarAdmin />
      
      <main className="peliculas-content">
        <motion.h1 
          className="peliculas-title"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Peliculas
        </motion.h1>

        {/* Formulario de Entrada */}
        <motion.div 
          className="peliculas-form"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <input
            type="text"
            name="titulo"
            placeholder="Titulo"
            value={formData.titulo}
            onChange={handleInputChange}
            className="form-input"
          />
          <input
            type="text"
            name="clasificacion"
            placeholder="Clasificacion"
            value={formData.clasificacion}
            onChange={handleInputChange}
            className="form-input"
          />
          <input
            type="text"
            name="tipo"
            placeholder="Tipo Estreno/Preventa/proximamente"
            value={formData.tipo}
            onChange={handleInputChange}
            className="form-input"
          />
        </motion.div>

        {/* Tabla de Películas */}
        <motion.div 
          className="peliculas-table-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <table className="peliculas-table">
            <thead>
              <tr>
                <th>Titulo</th>
                <th>Clasificacion</th>
                <th>Duracion</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {peliculas.map((pelicula, index) => (
                <motion.tr
                  key={pelicula.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <td>{pelicula.titulo}</td>
                  <td>{pelicula.clasificacion}</td>
                  <td>{pelicula.duracion}</td>
                  <td className="actions-cell">
                    <button
                      className="action-btn create-btn"
                      onClick={handleCreate}
                      title="Crear"
                    >
                      crear
                    </button>
                    <button
                      className="action-btn edit-btn"
                      onClick={() => handleEdit(pelicula)}
                      title="Editar"
                    >
                      editar
                    </button>
                    <button
                      className="action-btn update-btn"
                      onClick={() => handleUpdate(pelicula.id)}
                      title="Actualizar"
                    >
                      actualizar
                    </button>
                    <button
                      className="action-btn delete-btn"
                      onClick={() => handleDelete(pelicula.id)}
                      title="Eliminar"
                    >
                      eliminar
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </main>
    </div>
  )
}

export default PeliculasAdmin
