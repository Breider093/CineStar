import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Play, Star, Facebook, Instagram, Twitter, Send } from 'lucide-react'
import { useSidebar } from '../../context/SidebarContext'
import Sidebar from '../../components/Sidebar/Sidebar'
import NavbarAdmin from '../../components/NavbarAdmin/NavbarAdmin'
import './Movie.css'

// Importar imágenes
import posterElio from '../../assets/images/poster-elio.jpg'
import backgroundElio from '../../assets/images/background-elio.jpg'
import posterLiloStitch from '../../assets/images/poster-lilo-stitch.jpg'
import backgroundLiloStitch from '../../assets/images/background-lilo-stitch.jpg'
import posterFantasticFour from '../../assets/images/poster-fantastic-four.jpg'
import backgroundFantasticFour from '../../assets/images/background-fantastic-four.jpg'
import posterF1 from '../../assets/images/poster-f1-movie.jpg'
import backgroundF1 from '../../assets/images/background-f1-movie.jpg'
import posterDaddy2 from '../../assets/images/poster-daddy-2.jpg'
import backgroundDaddy2 from '../../assets/images/background-daddy-2.jpg'

function Movie() {
  const { isCollapsed } = useSidebar()
  const { id } = useParams()
  const navigate = useNavigate()
  
  const [peliculaActual, setPeliculaActual] = useState('elio')
  const [idiomaSeleccionado, setIdiomaSeleccionado] = useState('Original')
  const [formatoSeleccionado, setFormatoSeleccionado] = useState('2D - DOB')
  const [horarioSeleccionado, setHorarioSeleccionado] = useState(null)
  const [hoveredFuncion, setHoveredFuncion] = useState(null)

  // Mapeo de IDs de URL a IDs internos
  const movieIdMap = {
    'elio': 'elio',
    'liloStitch': 'liloStitch',
    'fantasticFour': 'fantasticFour',
    'f1Movie': 'elio', // Temporal, usar elio como fallback
    'daddy2': 'elio' // Temporal, usar elio como fallback
  }

  useEffect(() => {
    const mappedId = movieIdMap[id] || 'elio'
    setPeliculaActual(mappedId)
  }, [id])
  
  // Datos de películas disponibles
  const peliculas = {
    elio: {
      titulo: 'Elio',
      año: 2024,
      genero: 'Acción',
      duracion: '2h 38m',
      rating: 7.8,
      sinopsis: 'Elio es un niño de 11 años con una imaginación desbordante y una gran obsesión por los extraterrestres. Cuando, de repente, se ve transportado a una organización interplanetaria, es identificado por error como el embajador galáctico de la Tierra.',
      poster: posterElio,
      background: backgroundElio,
      idiomas: ['Original', 'Subtitulada'],
      formatos: ['2D - DOB', '3D - DOB'],
      horarios: [
        { dia: 'Mie', fecha: '10 Sep', disponible: true },
        { dia: 'Jue', fecha: '14 Sep', disponible: true },
        { dia: 'Vie', fecha: '15 Sep', disponible: true }
      ],
      funciones: [
        { tipo: 'General', formato: '2D - DOB', hora: '1:00 pm', precio: 7000 },
        { tipo: 'General', formato: '3D - DOB', hora: '4:00 pm', precio: 9000 }
      ],
      estadisticas: {
        likes: '4.2/5',
        imdb: '8.8/10',
        rt: '94%',
        votes: '8.8/10'
      }
    },
    liloStitch: {
      titulo: 'Lilo y Stitch',
      año: 2025,
      genero: 'Aventura',
      duracion: '2h 15m',
      rating: 8.5,
      sinopsis: 'Una niña hawaiana solitaria adopta lo que ella cree que es un perro, sin saber que es un peligroso experimento genético fugitivo del espacio exterior.',
      poster: posterLiloStitch,
      background: backgroundLiloStitch,
      idiomas: ['Original', 'Subtitulada'],
      formatos: ['2D - DOB', '3D - DOB'],
      horarios: [
        { dia: 'Mie', fecha: '10 Sep', disponible: true },
        { dia: 'Jue', fecha: '14 Sep', disponible: true },
        { dia: 'Vie', fecha: '15 Sep', disponible: true }
      ],
      funciones: [
        { tipo: 'General', formato: '2D - DOB', hora: '2:00 pm', precio: 7500 },
        { tipo: 'General', formato: '3D - DOB', hora: '5:00 pm', precio: 9500 }
      ],
      estadisticas: {
        likes: '4.5/5',
        imdb: '8.5/10',
        rt: '92%',
        votes: '8.5/10'
      }
    },
    fantasticFour: {
      titulo: 'Los 4 Fantásticos',
      año: 2025,
      genero: 'Acción',
      duracion: '2h 25m',
      rating: 8.2,
      sinopsis: 'Cuatro astronautas ganan poderes sobrenaturales después de un accidente cósmico y deben aprender a trabajar juntos para salvar la Tierra de una amenaza inminente.',
      poster: posterFantasticFour,
      background: backgroundFantasticFour,
      idiomas: ['Original', 'Subtitulada'],
      formatos: ['2D - DOB', '3D - DOB', 'IMAX'],
      horarios: [
        { dia: 'Mie', fecha: '10 Sep', disponible: true },
        { dia: 'Jue', fecha: '14 Sep', disponible: true },
        { dia: 'Vie', fecha: '15 Sep', disponible: true }
      ],
      funciones: [
        { tipo: 'General', formato: '2D - DOB', hora: '3:00 pm', precio: 8000 },
        { tipo: 'General', formato: '3D - DOB', hora: '6:00 pm', precio: 10000 },
        { tipo: 'Premium', formato: 'IMAX', hora: '8:00 pm', precio: 15000 }
      ],
      estadisticas: {
        likes: '4.3/5',
        imdb: '8.2/10',
        rt: '88%',
        votes: '8.2/10'
      }
    }
  }

  const pelicula = peliculas[peliculaActual] || peliculas.elio

  const handleComprarBoletos = (funcion) => {
    // Navegar a la página de venta de boletos con los datos de la función
    navigate('/venta-boletos', {
      state: {
        pelicula: pelicula.titulo,
        funcion: funcion,
        peliculaId: peliculaActual
      }
    })
  }

  return (
    <div className={`page-container ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar />
      <NavbarAdmin />
      
      <main className="movie-content" style={{ backgroundImage: `url(${pelicula.background})` }}>
        <div className="movie-overlay"></div>
        
        <div className="movie-container">
          {/* Poster y Trailer */}
          <motion.div 
            className="movie-poster-section"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="movie-poster-wrapper">
              <img src={pelicula.poster} alt={pelicula.titulo} className="movie-poster" />
              <div className="movie-logo-overlay">
                <h2 className="movie-title-overlay">{pelicula.titulo}</h2>
              </div>
              <button className="play-trailer-btn">
                <Play size={40} fill="white" />
              </button>
            </div>
          </motion.div>

          {/* Información de la Película */}
          <motion.div 
            className="movie-info-section"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Header */}
            <div className="movie-header">
              <h1 className="movie-title">{pelicula.titulo}</h1>
              <div className="movie-rating">
                <Star size={24} fill="#ffd700" color="#ffd700" />
                <span>{pelicula.rating}/10</span>
              </div>
            </div>

            {/* Metadata */}
            <div className="movie-metadata">
              <span>{pelicula.año}</span>
              <span className="separator">•</span>
              <span>{pelicula.genero}</span>
              <span className="separator">•</span>
              <span>{pelicula.duracion}</span>
            </div>

            {/* Sinopsis */}
            <p className="movie-sinopsis">{pelicula.sinopsis}</p>

            {/* Idiomas */}
            <div className="movie-options">
              <div className="option-buttons">
                {pelicula.idiomas.map(idioma => (
                  <button
                    key={idioma}
                    className={`option-btn ${idiomaSeleccionado === idioma ? 'active' : ''}`}
                    onClick={() => setIdiomaSeleccionado(idioma)}
                  >
                    {idioma}
                  </button>
                ))}
              </div>
            </div>

            {/* Horarios */}
            <div className="movie-schedule">
              <div className="schedule-days">
                {pelicula.horarios.map((horario, index) => (
                  <button
                    key={index}
                    className={`schedule-day-btn ${horarioSeleccionado === index ? 'active' : ''}`}
                    onClick={() => setHorarioSeleccionado(index)}
                  >
                    <span className="day-name">{horario.dia}</span>
                    <span className="day-date">{horario.fecha}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Botón de Compra */}
            <div className="movie-actions">
              <button className="btn-todas">Todas</button>
              <button className="btn-comprar" onClick={handleComprarBoletos}>
                2D Doblada
              </button>
            </div>

            {/* Funciones */}
            <div className="movie-funciones">
              {pelicula.funciones.map((funcion, index) => (
                <div 
                  key={index} 
                  className="funcion-card"
                  onMouseEnter={() => setHoveredFuncion(index)}
                  onMouseLeave={() => setHoveredFuncion(null)}
                >
                  {hoveredFuncion === index ? (
                    <button 
                      className="funcion-comprar-btn"
                      onClick={() => handleComprarBoletos(funcion)}
                    >
                      Comprar
                    </button>
                  ) : (
                    <>
                      <div className="funcion-tipo">{funcion.tipo}</div>
                      <div className="funcion-formato">{funcion.formato}</div>
                      <div className="funcion-hora">{funcion.hora}</div>
                      <div className="funcion-precio">${funcion.precio.toLocaleString()}</div>
                    </>
                  )}
                </div>
              ))}
            </div>

            {/* Estadísticas */}
            <div className="movie-stats">
              <div className="stat-item">
                <div className="stat-bar" style={{ width: '84%', backgroundColor: '#e74c3c' }}></div>
                <span className="stat-value">{pelicula.estadisticas.likes}</span>
                <span className="stat-label">Likes</span>
              </div>
              <div className="stat-item">
                <div className="stat-bar" style={{ width: '88%', backgroundColor: '#f39c12' }}></div>
                <span className="stat-value">{pelicula.estadisticas.imdb}</span>
                <span className="stat-label">IMDb</span>
              </div>
              <div className="stat-item">
                <div className="stat-bar" style={{ width: '94%', backgroundColor: '#e74c3c' }}></div>
                <span className="stat-value">{pelicula.estadisticas.rt}</span>
                <span className="stat-label">RT</span>
              </div>
              <div className="stat-item">
                <div className="stat-bar" style={{ width: '88%', backgroundColor: '#f39c12' }}></div>
                <span className="stat-value">{pelicula.estadisticas.votes}</span>
                <span className="stat-label">Votes</span>
              </div>
            </div>

            {/* Social Media */}
            <div className="movie-social">
              <button className="social-btn">
                <Facebook size={24} />
              </button>
              <button className="social-btn">
                <Instagram size={24} />
              </button>
              <button className="social-btn">
                <Twitter size={24} />
              </button>
              <button className="social-btn">
                <Send size={24} />
              </button>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  )
}

export default Movie
