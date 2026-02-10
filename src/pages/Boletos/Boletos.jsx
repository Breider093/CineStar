import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useSidebar } from '../../context/SidebarContext'
import Sidebar from '../../components/Sidebar/Sidebar'
import Navbar from '../../components/Navbar/Navbar'
import './Boletos.css'

// Importar posters
import posterElio from '../../assets/images/poster-elio.jpg'
import posterLiloStitch from '../../assets/images/poster-lilo-stitch.jpg'
import posterFantasticFour from '../../assets/images/poster-fantastic-four.jpg'
import posterF1 from '../../assets/images/poster-f1-movie.jpg'
import posterDaddy2 from '../../assets/images/poster-daddy-2.jpg'

function Boletos() {
  const { isCollapsed } = useSidebar()
  const [activeTab, setActiveTab] = useState('recent')
  const [currentIndex, setCurrentIndex] = useState(0)

  // Datos de boletos simulados con diferentes películas
  const boletos = [
    {
      id: 1,
      pelicula: 'Elio',
      subtitulo: 'Disney Pixar',
      duracion: '2h 38m',
      poster: posterElio,
      customerName: 'Drake',
      ticketId: 'DC127843',
      phoneNo: '09039459108',
      date: '15/10/2025',
      time: '2:00 PM',
      snack: '1 Popcorn (M), 1 Soft Drink (M)',
      seat: 'A5, A6',
      cinema: 'Cine Star Sala 1 (Centro Comercial Victoria)',
      total: '$7.000'
    },
    {
      id: 2,
      pelicula: 'Lilo y Stitch',
      subtitulo: 'Live Action',
      duracion: '2h 15m',
      poster: posterLiloStitch,
      customerName: 'Nestor Garcia',
      ticketId: 'DC128954',
      phoneNo: '09039459108',
      date: '16/10/2025',
      time: '5:00 PM',
      snack: '2 Popcorn (L), 2 Soft Drinks (L)',
      seat: 'B12, B13',
      cinema: 'Cine Star Sala 2 (Centro Comercial Victoria)',
      total: '$9.500'
    },
    {
      id: 3,
      pelicula: 'Los 4 Fantásticos',
      subtitulo: 'Marvel Studios',
      duracion: '2h 25m',
      poster: posterFantasticFour,
      customerName: 'Akinola Elijah',
      ticketId: 'DC129876',
      phoneNo: '09039459108',
      date: '17/10/2025',
      time: '8:00 PM',
      snack: '3 Popcorn (S), 3 Soft Drinks (S)',
      seat: 'C8, C9, C10',
      cinema: 'Cine Star Sala 3 (Centro Comercial Victoria)',
      total: '$12.000'
    },
    {
      id: 4,
      pelicula: 'F1 Movie',
      subtitulo: 'The Racing Story',
      duracion: '2h 10m',
      poster: posterF1,
      customerName: 'Leonardo DiCaprio',
      ticketId: 'DC130567',
      phoneNo: '09039459108',
      date: '18/10/2025',
      time: '4:30 PM',
      snack: '2 Popcorn (M), 2 Soft Drinks (M)',
      seat: 'D15, D16',
      cinema: 'Cine Star Sala 4 (Centro Comercial Victoria)',
      total: '$8.500'
    },
    {
      id: 5,
      pelicula: 'Chief Daddy 2',
      subtitulo: 'Going for Broke',
      duracion: '2h 05m',
      poster: posterDaddy2,
      customerName: 'Travis Bickle',
      ticketId: 'DC131234',
      phoneNo: '09039459108',
      date: '19/10/2025',
      time: '7:00 PM',
      snack: '1 Popcorn (L), 1 Soft Drink (L)',
      seat: 'A20, A21',
      cinema: 'Cine Star Sala 5 (Centro Comercial Victoria)',
      total: '$7.500'
    }
  ]

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : boletos.length - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < boletos.length - 1 ? prev + 1 : 0))
  }

  const handleConfirmar = () => {
    alert('Boleto confirmado y entregado')
  }

  const handleCancelar = () => {
    if (window.confirm('¿Estás seguro de cancelar esta reserva?')) {
      alert('Reserva cancelada')
    }
  }

  // Calcular los boletos visibles (3 a la vez)
  const getVisibleTickets = () => {
    const visible = []
    for (let i = 0; i < 3; i++) {
      const index = (currentIndex + i) % boletos.length
      visible.push(boletos[index])
    }
    return visible
  }

  const visibleTickets = getVisibleTickets()

  return (
    <div className={`boletos-container ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar />
      <Navbar />
      
      <main className="boletos-content">
        <motion.h1 
          className="boletos-title"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Reservas Pendientes
        </motion.h1>

        {/* Tabs */}
        <div className="boletos-tabs">
          <button 
            className={`tab-btn ${activeTab === 'recent' ? 'active' : ''}`}
            onClick={() => setActiveTab('recent')}
          >
            Recent Ticket
          </button>
          <button 
            className={`tab-btn ${activeTab === 'past' ? 'active' : ''}`}
            onClick={() => setActiveTab('past')}
          >
            Past Ticket
          </button>
        </div>

        {/* Carousel Container */}
        <div className="carousel-container">
          <button className="carousel-btn prev" onClick={handlePrevious}>
            <ChevronLeft size={32} />
          </button>

          <div className="tickets-wrapper">
            {visibleTickets.map((boleto, index) => (
              <motion.div
                key={`${boleto.id}-${index}`}
                className="ticket-card"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                {/* Header con poster */}
                <div className="ticket-header">
                  <img src={boleto.poster} alt={boleto.pelicula} className="ticket-poster" />
                  <div className="ticket-movie-info">
                    <h3 className="ticket-movie-title">{boleto.pelicula}</h3>
                    <p className="ticket-movie-subtitle">{boleto.subtitulo}</p>
                    <p className="ticket-movie-duration">{boleto.duracion}</p>
                  </div>
                </div>

                {/* Información del cliente */}
                <div className="ticket-section">
                  <div className="ticket-row">
                    <div className="ticket-field">
                      <span className="field-label">Customer name</span>
                      <span className="field-value">{boleto.customerName}</span>
                    </div>
                    <div className="ticket-field">
                      <span className="field-label">Ticket ID:</span>
                      <span className="field-value">{boleto.ticketId}</span>
                    </div>
                  </div>
                  <div className="ticket-row">
                    <div className="ticket-field full-width">
                      <span className="field-label">Phone No:</span>
                      <span className="field-value">{boleto.phoneNo}</span>
                    </div>
                  </div>
                </div>

                {/* Línea divisoria */}
                <div className="ticket-divider"></div>

                {/* Detalles de la función */}
                <div className="ticket-section">
                  <div className="ticket-row">
                    <div className="ticket-field">
                      <span className="field-label">Date:</span>
                      <span className="field-value">{boleto.date}</span>
                    </div>
                    <div className="ticket-field">
                      <span className="field-label">Time:</span>
                      <span className="field-value">{boleto.time}</span>
                    </div>
                  </div>
                  <div className="ticket-row">
                    <div className="ticket-field">
                      <span className="field-label">Snack</span>
                      <span className="field-value">{boleto.snack}</span>
                    </div>
                    <div className="ticket-field">
                      <span className="field-label">Seat:</span>
                      <span className="field-value">{boleto.seat}</span>
                    </div>
                  </div>
                  <div className="ticket-row">
                    <div className="ticket-field">
                      <span className="field-label">Cinema:</span>
                      <span className="field-value">{boleto.cinema}</span>
                    </div>
                    <div className="ticket-field">
                      <span className="field-label">Total:</span>
                      <span className="field-value">{boleto.total}</span>
                    </div>
                  </div>
                </div>

                {/* Código de barras */}
                <div className="ticket-barcode">
                  <svg viewBox="0 0 200 50" className="barcode-svg">
                    {/* Generar barras */}
                    {Array.from({ length: 40 }).map((_, i) => (
                      <rect
                        key={i}
                        x={i * 5}
                        y="0"
                        width={Math.random() > 0.5 ? 2 : 1}
                        height="50"
                        fill="#000"
                      />
                    ))}
                  </svg>
                </div>

                {/* Círculos decorativos */}
                <div className="ticket-circle left"></div>
                <div className="ticket-circle right"></div>
              </motion.div>
            ))}
          </div>

          <button className="carousel-btn next" onClick={handleNext}>
            <ChevronRight size={32} />
          </button>
        </div>

        {/* Botones de acción */}
        <div className="boletos-actions">
          <button className="action-btn confirmar" onClick={handleConfirmar}>
            Confirmar y entregar
          </button>
          <button className="action-btn cancelar" onClick={handleCancelar}>
            Cancelar
          </button>
        </div>
      </main>
    </div>
  )
}

export default Boletos
