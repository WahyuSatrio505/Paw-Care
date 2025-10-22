import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBooking } from '../context/BookingContext'
import { indonesianCities } from '../data/flights'
import { Plane, Calendar, Users, MapPin, Star, Shield, Clock, Zap } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Home.css'

gsap.registerPlugin(ScrollTrigger)

const Home = () => {
  const navigate = useNavigate()
  const { updateSearchParams } = useBooking()
  const heroRef = useRef(null)
  const featuresRef = useRef(null)

  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    departDate: '',
    passengers: 1,
    classType: 'business'
  })

  useEffect(() => {
    // Hero animations
    gsap.from('.hero-title', {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: 'power3.out'
    })

    gsap.from('.hero-subtitle', {
      opacity: 0,
      y: 30,
      duration: 1,
      delay: 0.3,
      ease: 'power3.out'
    })

    gsap.from('.search-card', {
      opacity: 0,
      y: 50,
      duration: 1,
      delay: 0.5,
      ease: 'power3.out'
    })

    gsap.from('.hero-plane', {
      opacity: 0,
      x: -100,
      rotation: -10,
      duration: 1.5,
      delay: 0.8,
      ease: 'power3.out'
    })

    // Features animation
    gsap.from('.feature-card', {
      scrollTrigger: {
        trigger: '.features-section',
        start: 'top 80%'
      },
      opacity: 0,
      y: 50,
      stagger: 0.2,
      duration: 0.8,
      ease: 'power3.out'
    })

    // Stats animation
    gsap.from('.stat-card', {
      scrollTrigger: {
        trigger: '.stats-section',
        start: 'top 80%'
      },
      opacity: 0,
      scale: 0.8,
      stagger: 0.15,
      duration: 0.8,
      ease: 'back.out(1.7)'
    })
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchData.from && searchData.to && searchData.departDate) {
      updateSearchParams(searchData)
      navigate('/search')
    }
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero" ref={heroRef}>
        <div className="hero-bg">
          <div className="gradient-orb orb-1"></div>
          <div className="gradient-orb orb-2"></div>
          <div className="gradient-orb orb-3"></div>
        </div>
        
        <div className="container hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Terbang ke Seluruh <span className="gradient-text">Nusantara</span>
            </h1>
            <p className="hero-subtitle">
              Nikmati perjalanan yang nyaman dan aman dengan Garuda Airways. 
              Jelajahi keindahan Indonesia dari Sabang sampai Merauke!
            </p>

            <div className="search-card">
              <h3 className="search-title">Cari Penerbangan</h3>
              <form onSubmit={handleSearch} className="search-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>
                      <MapPin size={18} />
                      Dari
                    </label>
                    <select
                      value={searchData.from}
                      onChange={(e) => setSearchData({...searchData, from: e.target.value})}
                      required
                    >
                      <option value="">Pilih Kota</option>
                      {indonesianCities.map(city => (
                        <option key={city.id} value={city.id}>
                          {city.name} ({city.id})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>
                      <MapPin size={18} />
                      Ke
                    </label>
                    <select
                      value={searchData.to}
                      onChange={(e) => setSearchData({...searchData, to: e.target.value})}
                      required
                    >
                      <option value="">Pilih Kota</option>
                      {indonesianCities.map(city => (
                        <option key={city.id} value={city.id}>
                          {city.name} ({city.id})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>
                      <Calendar size={18} />
                      Tanggal Berangkat
                    </label>
                    <input
                      type="date"
                      value={searchData.departDate}
                      onChange={(e) => setSearchData({...searchData, departDate: e.target.value})}
                      min={today}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>
                      <Users size={18} />
                      Penumpang
                    </label>
                    <input
                      type="number"
                      value={searchData.passengers}
                      onChange={(e) => setSearchData({...searchData, passengers: parseInt(e.target.value)})}
                      min="1"
                      max="9"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>
                      <Star size={18} />
                      Kelas
                    </label>
                    <select
                      value={searchData.classType}
                      onChange={(e) => setSearchData({...searchData, classType: e.target.value})}
                    >
                      <option value="business">Business Class</option>
                      <option value="first">First Class</option>
                    </select>
                  </div>
                </div>

                <button type="submit" className="btn btn-primary search-btn">
                  <Plane size={20} />
                  Cari Penerbangan
                </button>
              </form>
            </div>
          </div>

          <div className="hero-illustration">
            <Plane className="hero-plane" size={300} />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section" ref={featuresRef}>
        <div className="container">
          <h2 className="section-title">Mengapa Pilih Kami?</h2>
          <p className="section-subtitle">
            Pengalaman terbang terbaik dengan layanan premium
          </p>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon gradient-1">
                <Zap size={32} />
              </div>
              <h3>Booking Cepat</h3>
              <p>Proses pemesanan yang mudah dan cepat hanya dalam hitungan menit</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon gradient-2">
                <Shield size={32} />
              </div>
              <h3>Aman & Terpercaya</h3>
              <p>Keamanan data dan transaksi Anda adalah prioritas utama kami</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon gradient-3">
                <Star size={32} />
              </div>
              <h3>Layanan Premium</h3>
              <p>Fasilitas Business dan First Class dengan kenyamanan maksimal</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon gradient-4">
                <Clock size={32} />
              </div>
              <h3>Tepat Waktu</h3>
              <p>Jadwal penerbangan yang akurat dan on-time performance terbaik</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <h3 className="stat-number">15+</h3>
              <p className="stat-label">Kota Tujuan</p>
            </div>
            <div className="stat-card">
              <h3 className="stat-number">1000+</h3>
              <p className="stat-label">Penerbangan/Bulan</p>
            </div>
            <div className="stat-card">
              <h3 className="stat-number">50K+</h3>
              <p className="stat-label">Penumpang Puas</p>
            </div>
            <div className="stat-card">
              <h3 className="stat-number">98%</h3>
              <p className="stat-label">On-Time Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="routes-section">
        <div className="container">
          <h2 className="section-title">Rute Populer</h2>
          <p className="section-subtitle">Destinasi favorit pelanggan kami</p>

          <div className="routes-grid">
            {[
              { from: 'Jakarta', to: 'Bali', price: 'Rp 1.500.000' },
              { from: 'Surabaya', to: 'Makassar', price: 'Rp 1.200.000' },
              { from: 'Jakarta', to: 'Medan', price: 'Rp 1.800.000' },
              { from: 'Bali', to: 'Manado', price: 'Rp 2.000.000' },
              { from: 'Jakarta', to: 'Yogyakarta', price: 'Rp 900.000' },
              { from: 'Surabaya', to: 'Bali', price: 'Rp 800.000' }
            ].map((route, index) => (
              <div key={index} className="route-card">
                <div className="route-cities">
                  <span className="route-city">{route.from}</span>
                  <Plane className="route-icon" size={20} />
                  <span className="route-city">{route.to}</span>
                </div>
                <p className="route-price">Mulai dari {route.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
