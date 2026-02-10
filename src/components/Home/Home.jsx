import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  ThumbsUp, 
  ThumbsDown, 
  Bookmark,
  Plus
} from 'lucide-react'
import { useSidebar } from '../../context/SidebarContext'
import Navbar from '../Navbar/Navbar'
import AsistenteVirtual from '../Asistente_virtual/Asistente_virtual'
import Sidebar from '../Sidebar/Sidebar'
import './Home.css'

// Importar imágenes
import backgroundMain from '../../assets/images/background-main1.jpg'
import bannerKraken from '../../assets/images/banner-teenage-kraken.jpg'
import posterFantastic from '../../assets/images/poster-fantastic-four.jpg'
import posterF1 from '../../assets/images/poster-f1-movie.jpg'
import posterDaddy from '../../assets/images/poster-daddy-2.jpg'
import posterLilo from '../../assets/images/poster-lilo-stitch.jpg'
import posterElio from '../../assets/images/poster-elio.jpg'

function Home() {
  const { isCollapsed } = useSidebar()
  const navigate = useNavigate()
  
  const suggestions = [
    { id: 'fantasticFour', image: posterFantastic, title: 'Fantastic Four' },
    { id: 'f1Movie', image: posterF1, title: 'F1 Movie' },
    { id: 'daddy2', image: posterDaddy, title: 'Daddy 2' },
    { id: 'liloStitch', image: posterLilo, title: 'Lilo & Stitch' },
    { id: 'elio', image: posterElio, title: 'Elio' },
  ]

  const handleMovieClick = (movieId) => {
    navigate(`/movie/${movieId}`)
  }

  return (
    <div className={`home-container ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
      {/* Sidebar */}
      <Sidebar />

      {/* Background with overlay */}
      <div className="background-wrapper">
        <img src={backgroundMain} alt="Background" className="background-image" />
        <div className="background-overlay"></div>
      </div>

      {/* Navigation Bar */}
      <Navbar />

      {/* Main Content */}
      <main className="main-content">
        {/* Featured Banner */}
        <motion.section 
          className="featured-banner"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="banner-background">
            <img src={bannerKraken} alt="Teenage Kraken" className="banner-image" />
            <div className="banner-gradient"></div>
          </div>

          <div className="banner-content">
            <div className="banner-info">
              {/* Movie Details */}
              <div className="movie-meta">
                <span className="movie-duration">1h 31m</span>
                <span className="separator">-</span>
                <span className="movie-year">2023</span>
                <span className="separator">-</span>
                <span className="movie-country">Russia</span>
              </div>

              {/* Rating */}
              <div className="movie-rating">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="star">⭐</span>
                ))}
              </div>

              {/* Title */}
              <h1 className="movie-title">Teenage Kraken</h1>

              {/* Action Buttons */}
              <div className="action-buttons">
                <button className="btn-primary">
                  Watch Trailer
                </button>

                <div className="icon-buttons">
                  <button className="icon-btn-round">
                    <Bookmark size={20} />
                  </button>
                  <button className="icon-btn-round">
                    <ThumbsUp size={20} />
                  </button>
                  <button className="icon-btn-round">
                    <ThumbsDown size={20} />
                  </button>
                </div>
              </div>

              {/* Genre Tags */}
              <div className="genre-tags">
                <span className="tag tag-comedy">Comedy</span>
                <span className="tag tag-action">Action</span>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Suggestions Section */}
        <section className="suggestions-section">
          <h2 className="section-title">Suggestion</h2>
          
          <div className="suggestions-grid">
            {suggestions.map((movie, index) => (
              <motion.div
                key={movie.id}
                className="movie-card"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                onClick={() => handleMovieClick(movie.id)}
              >
                <div className="movie-card-inner">
                  <button 
                    className="add-btn"
                    onClick={(e) => {
                      e.stopPropagation()
                      console.log('Agregar a favoritos:', movie.title)
                    }}
                  >
                    <Plus size={20} />
                  </button>
                  <img 
                    src={movie.image} 
                    alt={movie.title} 
                    className="movie-poster"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      {/* Asistente Virtual */}
      <AsistenteVirtual />
    </div>
  )
}

export default Home
