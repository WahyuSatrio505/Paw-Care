import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Plane, User, LogOut, Menu, X, Ticket } from 'lucide-react'
import gsap from 'gsap'
import './Navbar.css'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    gsap.from('.navbar', {
      y: -100,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    })
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <Link to="/" className="navbar-brand">
          <Plane className="brand-icon" />
          <span className="brand-text">
            Garuda <span className="brand-accent">Airways</span>
          </span>
        </Link>

        <button 
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`navbar-menu ${menuOpen ? 'open' : ''}`}>
          <Link to="/" className="nav-link" onClick={() => setMenuOpen(false)}>
            Beranda
          </Link>
          <Link to="/search" className="nav-link" onClick={() => setMenuOpen(false)}>
            Cari Penerbangan
          </Link>
          
          {isAuthenticated ? (
            <>
              <Link to="/my-bookings" className="nav-link" onClick={() => setMenuOpen(false)}>
                <Ticket size={18} />
                Pemesanan Saya
              </Link>
              <div className="user-menu">
                <span className="user-name">
                  <User size={18} />
                  {user?.name || 'User'}
                </span>
                <button onClick={handleLogout} className="btn-logout">
                  <LogOut size={18} />
                  Keluar
                </button>
              </div>
            </>
          ) : (
            <Link to="/login" className="btn btn-primary nav-btn" onClick={() => setMenuOpen(false)}>
              <User size={18} />
              Masuk
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
