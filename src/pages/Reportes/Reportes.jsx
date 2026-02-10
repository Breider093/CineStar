import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar } from 'lucide-react'
import { useSidebar } from '../../context/SidebarContext'
import Sidebar from '../../components/Sidebar/Sidebar'
import NavbarAdmin from '../../components/NavbarAdmin/NavbarAdmin'
import './Reportes.css'

function Reportes() {
  const { isCollapsed } = useSidebar()
  
  const [filters, setFilters] = useState({
    sala: 'Al',
    tipoUsuario: 'Al',
    cajero: 'Al',
    metodoPago: 'Othe',
    pelicula: 'Othe',
    startDate: '',
    finishDate: '',
    capacity: 'external'
  })

  const salas = ['Al', 'Sala 1', 'Sala 2', 'Sala 3', 'Sala 4', 'Sala 5', 'Sala 6']
  const tiposUsuario = ['Al', 'Cliente', 'Cajero', 'Administrador']
  const cajeros = ['Al', 'Leonardo DiCaprio', 'Travis Bickle', 'Robert De Niro']
  const metodosPago = ['Othe', 'Efectivo', 'Tarjeta', 'Transferencia', 'QR']
  const peliculas = [
    'Othe',
    'Capitán América: Brave New World',
    'Thunderbolts',
    'Los 4 Fantásticos',
    'Blade',
    'Elio',
    'Superman',
    'Misión Imposible 8',
    'Wicked: Parte 2'
  ]

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleGenerate = () => {
    console.log('Generando reporte con filtros:', filters)
    // Aquí iría la lógica para generar el reporte
  }

  const handleClear = () => {
    setFilters({
      sala: 'Al',
      tipoUsuario: 'Al',
      cajero: 'Al',
      metodoPago: 'Othe',
      pelicula: 'Othe',
      startDate: '',
      finishDate: '',
      capacity: 'external'
    })
  }

  return (
    <div className={`page-container ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar />
      <NavbarAdmin />
      
      <main className="reportes-content">
        <motion.h1 
          className="reportes-title"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Reportes
        </motion.h1>

        {/* Filtros */}
        <motion.div 
          className="reportes-filter-container"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="filter-title">Filter</h2>

          {/* Primera fila de filtros */}
          <div className="filter-row">
            <div className="filter-group">
              <label>Sala o Sede</label>
              <select 
                value={filters.sala}
                onChange={(e) => handleFilterChange('sala', e.target.value)}
                className="filter-select"
              >
                {salas.map(sala => (
                  <option key={sala} value={sala}>{sala}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Tipo de Usuario</label>
              <select 
                value={filters.tipoUsuario}
                onChange={(e) => handleFilterChange('tipoUsuario', e.target.value)}
                className="filter-select"
              >
                {tiposUsuario.map(tipo => (
                  <option key={tipo} value={tipo}>{tipo}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Cajero / Cliente</label>
              <select 
                value={filters.cajero}
                onChange={(e) => handleFilterChange('cajero', e.target.value)}
                className="filter-select"
              >
                {cajeros.map(cajero => (
                  <option key={cajero} value={cajero}>{cajero}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Método de Pago</label>
              <select 
                value={filters.metodoPago}
                onChange={(e) => handleFilterChange('metodoPago', e.target.value)}
                className="filter-select"
              >
                {metodosPago.map(metodo => (
                  <option key={metodo} value={metodo}>{metodo}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Película</label>
              <select 
                value={filters.pelicula}
                onChange={(e) => handleFilterChange('pelicula', e.target.value)}
                className="filter-select"
              >
                {peliculas.map(pelicula => (
                  <option key={pelicula} value={pelicula}>{pelicula}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Segunda fila - Fechas */}
          <div className="filter-row">
            <div className="filter-group">
              <label>Start date</label>
              <div className="date-input-wrapper">
                <input 
                  type="date"
                  value={filters.startDate}
                  onChange={(e) => handleFilterChange('startDate', e.target.value)}
                  className="filter-date"
                  placeholder="Select"
                />
                <Calendar size={18} className="calendar-icon" />
              </div>
            </div>

            <div className="filter-group">
              <label>Finish date</label>
              <div className="date-input-wrapper">
                <input 
                  type="date"
                  value={filters.finishDate}
                  onChange={(e) => handleFilterChange('finishDate', e.target.value)}
                  className="filter-date"
                  placeholder="Select"
                />
                <Calendar size={18} className="calendar-icon" />
              </div>
            </div>
          </div>

          {/* Capacity */}
          <div className="filter-row">
            <div className="filter-group capacity-group">
              <label>Capacity</label>
              <div className="radio-group">
                <label className="radio-label">
                  <input 
                    type="radio"
                    name="capacity"
                    value="external"
                    checked={filters.capacity === 'external'}
                    onChange={(e) => handleFilterChange('capacity', e.target.value)}
                  />
                  <span className="radio-text">External</span>
                </label>
                <label className="radio-label">
                  <input 
                    type="radio"
                    name="capacity"
                    value="internal"
                    checked={filters.capacity === 'internal'}
                    onChange={(e) => handleFilterChange('capacity', e.target.value)}
                  />
                  <span className="radio-text">Internal</span>
                </label>
              </div>
            </div>
          </div>

          {/* Nota */}
          <p className="filter-note">
            Nota: No es necesario llenar todos los campos, puede combinar los filtros según el reporte que desee.
          </p>

          {/* Botones */}
          <div className="filter-actions">
            <button className="clear-btn" onClick={handleClear}>
              Clear
            </button>
            <button className="generate-btn" onClick={handleGenerate}>
              Generate
            </button>
          </div>
        </motion.div>
      </main>
    </div>
  )
}

export default Reportes
