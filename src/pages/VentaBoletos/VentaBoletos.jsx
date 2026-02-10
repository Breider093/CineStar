import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronDown, ArrowLeft } from 'lucide-react'
import { useSidebar } from '../../context/SidebarContext'
import Sidebar from '../../components/Sidebar/Sidebar'
import Navbar from '../../components/Navbar/Navbar'
import './VentaBoletos.css'

function VentaBoletos() {
  const { isCollapsed } = useSidebar()
  const location = useLocation()
  const navigate = useNavigate()
  
  const { pelicula, funcion, peliculaId } = location.state || {}
  
  const [asientosSeleccionados, setAsientosSeleccionados] = useState([])
  const [showSeatSelector, setShowSeatSelector] = useState(false)
  const [aceptaTerminos, setAceptaTerminos] = useState(false)

  // Generar asientos de la sala
  const filas = ['A', 'B', 'C', 'D']
  const asientosPorFila = 10
  
  // Asientos reservados (simulados)
  const asientosReservados = ['A3', 'A4', 'B5', 'B6', 'C3', 'C7', 'D1', 'D8']
  
  // Asientos VIP (primera fila y última)
  const asientosVIP = ['A1', 'A2', 'A9', 'A10', 'D1', 'D2', 'D9', 'D10']

  const generarAsientos = () => {
    const asientos = []
    
    filas.forEach((fila, filaIndex) => {
      const asientosFila = []
      
      for (let i = 1; i <= asientosPorFila; i++) {
        const asientoId = `${fila}${i}`
        const isReservado = asientosReservados.includes(asientoId)
        const isVIP = asientosVIP.includes(asientoId)
        const isSeleccionado = asientosSeleccionados.includes(asientoId)
        
        asientosFila.push({
          id: asientoId,
          fila,
          numero: i,
          reservado: isReservado,
          vip: isVIP,
          seleccionado: isSeleccionado
        })
      }
      
      asientos.push({
        fila,
        asientos: asientosFila
      })
    })
    
    return asientos
  }

  const asientos = generarAsientos()

  const handleAsientoClick = (asientoId, reservado) => {
    if (reservado) return
    
    setAsientosSeleccionados(prev => {
      if (prev.includes(asientoId)) {
        return prev.filter(id => id !== asientoId)
      } else {
        return [...prev, asientoId]
      }
    })
  }

  const calcularTotal = () => {
    const precioBase = funcion?.precio || 7000
    return asientosSeleccionados.length * precioBase
  }

  const handlePagar = () => {
    if (asientosSeleccionados.length === 0) {
      alert('Por favor selecciona al menos un asiento')
      return
    }
    if (!aceptaTerminos) {
      alert('Debes aceptar los términos y condiciones')
      return
    }
    
    console.log('Procesando pago...', {
      pelicula,
      funcion,
      asientos: asientosSeleccionados,
      total: calcularTotal()
    })
    
    alert('¡Compra realizada con éxito!')
    navigate('/home')
  }

  const handleAbandonar = () => {
    if (window.confirm('¿Estás seguro de abandonar la compra?')) {
      navigate(-1)
    }
  }

  if (!funcion) {
    return (
      <div className="venta-boletos-container">
        <div className="error-message">
          <h2>No se encontró información de la función</h2>
          <button onClick={() => navigate('/home')}>Volver al inicio</button>
        </div>
      </div>
    )
  }

  return (
    <div className={`venta-boletos-container ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar />
      <Navbar />
      
      <main className="venta-boletos-content">
        <button className="btn-volver" onClick={() => navigate(-1)}>
          <ArrowLeft size={20} />
          Volver
        </button>

        <motion.h1 
          className="venta-title"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Venta de Boletas
        </motion.h1>

        {/* Selector de Asientos */}
        <motion.div 
          className="seat-selector-container"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div 
            className="seat-selector-header"
            onClick={() => setShowSeatSelector(!showSeatSelector)}
          >
            <span>Select Seat(s)</span>
            <ChevronDown 
              size={24} 
              className={`chevron ${showSeatSelector ? 'rotated' : ''}`}
            />
          </div>

          {showSeatSelector && (
            <motion.div 
              className="seat-selector-content"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {/* Pantalla */}
              <div className="screen-container">
                <div className="screen">Screen</div>
              </div>

              {/* Asientos */}
              <div className="seats-grid">
                {asientos.map((filaData, filaIndex) => (
                  <div key={filaData.fila} className="seat-row">
                    <span className="row-label">{filaData.fila}</span>
                    <div className="seats">
                      {filaData.asientos.map((asiento) => (
                        <motion.button
                          key={asiento.id}
                          className={`seat ${
                            asiento.reservado ? 'reserved' : 
                            asiento.seleccionado ? 'selected' : 
                            'available'
                          }`}
                          onClick={() => handleAsientoClick(asiento.id, asiento.reservado)}
                          disabled={asiento.reservado}
                          whileHover={!asiento.reservado ? { scale: 1.1 } : {}}
                          whileTap={!asiento.reservado ? { scale: 0.95 } : {}}
                        >
                          <div className="seat-icon">
                            <div className="seat-back"></div>
                            <div className="seat-cushion"></div>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Leyenda */}
              <div className="seat-legend">
                <div className="legend-item">
                  <div className="seat-sample available">
                    <div className="seat-icon">
                      <div className="seat-back"></div>
                      <div className="seat-cushion"></div>
                    </div>
                  </div>
                  <span>Available</span>
                </div>
                <div className="legend-item">
                  <div className="seat-sample reserved">
                    <div className="seat-icon">
                      <div className="seat-back"></div>
                      <div className="seat-cushion"></div>
                    </div>
                  </div>
                  <span>Reserved</span>
                </div>
                <div className="legend-item">
                  <div className="seat-sample selected">
                    <div className="seat-icon">
                      <div className="seat-back"></div>
                      <div className="seat-cushion"></div>
                    </div>
                  </div>
                  <span>Selected</span>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Resumen */}
        <motion.div 
          className="resumen-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="resumen-title">Asientos Seleccionados</h2>
          
          <div className="resumen-content">
            <div className="resumen-item">
              <span className="resumen-label">
                {asientosSeleccionados.length > 0 
                  ? asientosSeleccionados.join(', ') 
                  : 'Ninguno'}
              </span>
              <span className="resumen-precio">Precio</span>
            </div>
            
            <div className="resumen-total">
              <span className="total-label">Total a pagar</span>
              <span className="total-precio">${calcularTotal().toLocaleString()}</span>
            </div>
          </div>

          {/* Términos y Condiciones */}
          <div className="terminos-container">
            <label className="terminos-label">
              <input 
                type="checkbox"
                checked={aceptaTerminos}
                onChange={(e) => setAceptaTerminos(e.target.checked)}
                className="terminos-checkbox"
              />
              <span>Acepto los Términos y Condiciones compra de boletas</span>
            </label>
          </div>

          {/* Botones */}
          <div className="actions-container">
            <button 
              className="btn-pagar"
              onClick={handlePagar}
              disabled={asientosSeleccionados.length === 0 || !aceptaTerminos}
            >
              Pagar
            </button>
            <button 
              className="btn-abandonar"
              onClick={handleAbandonar}
            >
              Abandonar
            </button>
          </div>
        </motion.div>
      </main>
    </div>
  )
}

export default VentaBoletos
