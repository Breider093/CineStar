import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Plus, Star } from 'lucide-react'
import { useSidebar } from '../../context/SidebarContext'
import Sidebar from '../../components/Sidebar/Sidebar'
import Navbar from '../../components/Navbar/Navbar'
import './PeliculasCliente.css'

// Importar imágenes
import posterFantastic from '../../assets/images/poster-fantastic-four.jpg'
import posterF1 from '../../assets/images/poster-f1-movie.jpg'
import posterDaddy from '../../assets/images/poster-daddy-2.jpg'
import posterLilo from '../../assets/images/poster-lilo-stitch.jpg'
import posterElio from '../../assets/images/poster-elio.jpg'

function PeliculasCliente() {
  const { isCollapsed } = useSidebar()
  const navigate = useNavigate()

  const peliculas = [
    { 
      id: 'fantasticFour', 
      image: posterFantastic, 
      title: 'Los 4 Fantásticos',
      rating: 8.2,
      genero: 'Acción',
      duracion: '2h 25m'
    },
    { 
      id: 'f1Movie', 
      image: posterF1, 
      title: 'F1 Movie',
      rating: 7.9,
      genero: 'Deportes',
      duracion: '2h 10m'
    },
    { 
      id: 'daddy2', 
      image: posterDaddy, 
      title: 'Chief Daddy 2',
      rating: 7.5,
      genero: 'Comedia',
      duracion: '2h 5m'
    },
    { 
      id: 'liloStitch', 
      image: posterLilo, 
      title: 'Lilo & Stitch',
      rating: 8.5,
      genero: 'Aventura',
      duracion: '2h 15m'
    },
    { 
      id: 'elio', 
      image: posterElio, 
      title: 'Elio',
      rating: 7.8,
      genero: 'Acción',
      duracion: '2h 38m'
    },
  ]

  const handleMovieClick = (movieId) => {
    navigate(`/movie/${movieId}`)
  }

  return (
    <div className={`peliculas-cliente-container ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar />
      <Navbar />
      
      <main className="peliculas-cliente-content">
        <motion.h1 
          className="peliculas-cliente-title"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Películas Disponibles
        </motion.h1>

        <motion.div 
          className="peliculas-grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {peliculas.map((pelicula, index) => (
            <motion.div
              key={pelicula.id}
              className="pelicula-card"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              onClick={() => handleMovieClick(pelicula.id)}
            >
              <div className="pelicula-card-inner">
                <button 
                  className="add-btn"
                  onClick={(e) => {
                    e.stopPropagation()
                    console.log('Agregar a favoritos:', pelicula.title)
                  }}
                >
                  <Plus size={20} />
                </button>
                
                <img 
                  src={pelicula.image} 
                  alt={pelicula.title} 
                  className="pelicula-poster"
                />

                <div className="pelicula-overlay">
                  <div className="pelicula-info">
                    <h3 className="pelicula-title">{pelicula.title}</h3>
                    <div className="pelicula-meta">
                      <div className="pelicula-rating">
                        <Star size={16} fill="#ffd700" color="#ffd700" />
                        <span>{pelicula.rating}/10</span>
                      </div>
                      <span className="pelicula-genero">{pelicula.genero}</span>
                      <span className="pelicula-duracion">{pelicula.duracion}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </main>
    </div>
  )
}

export default PeliculasCliente
