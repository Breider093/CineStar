import { useState } from 'react'
import { Search, Bell, Sun, Moon, Menu } from 'lucide-react'
import './Navbar.css'
import logo from '../../assets/images/logo.png'

function Navbar() {
  const [darkMode, setDarkMode] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = ['Home', 'Pricing', 'Movies', 'Ciudad', 'Collection', 'FAQ']

  return (
    <nav className="navbar">
      <div className="navbar-content">
        {/* Logo and Menu */}
        <div className="navbar-left">
          <button 
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu size={24} />
          </button>
          <img src={logo} alt="CineStar Logo" className="logo" />
        </div>

        {/* Navigation Links */}
        <div className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          {navLinks.map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase()}`} 
              className="nav-link"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Right Icons */}
        <div className="navbar-right">
          <button className="icon-btn">
            <Search size={20} />
          </button>
          <button className="icon-btn">
            <Bell size={20} />
          </button>
          <button className="icon-btn" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
