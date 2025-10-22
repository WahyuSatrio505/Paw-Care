import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBooking } from '../context/BookingContext'
import { useAuth } from '../context/AuthContext'
import { generateFlights } from '../data/flights'
import { Plane, Clock, Calendar, DollarSign, Star, Wifi, Coffee, Tv, Zap } from 'lucide-react'
import gsap from 'gsap'
import './Search.css'

const Search = () => {
  const navigate = useNavigate()
  const { searchParams, selectFlight } = useBooking()
  const { isAuthenticated } = useAuth()
  const [flights, setFlights] = useState([])
  const [selectedClass, setSelectedClass] = useState(searchParams.classType)

  useEffect(() => {
    if (!searchParams.from || !searchParams.to || !searchParams.departDate) {
      navigate('/')
      return
    }

    const flightResults = generateFlights(
      searchParams.from,
      searchParams.to,
      searchParams.departDate
    )
    setFlights(flightResults)

    gsap.from('.search-header', {
      opacity: 0,
      y: -30,
      duration: 0.6,
      ease: 'power3.out'
    })

    gsap.from('.flight-card', {
      opacity: 0,
      y: 30,
      stagger: 0.1,
      duration: 0.6,
      delay: 0.3,
      ease: 'power3.out'
    })
  }, [searchParams, navigate])

  const handleSelectFlight = (flight) => {
    if (!isAuthenticated) {
      alert('Silakan login terlebih dahulu untuk melanjutkan pemesanan')
      navigate('/login')
      return
    }

    selectFlight({ ...flight, classType: selectedClass })
    navigate('/seat-selection')
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price)
  }

  return (
    <div className="search-page">
      <div className="container">
        <div className="search-header">
          <div className="search-info">
            <h1 className="search-title">
              {searchParams.from} 
              <Plane className="title-icon" />
              {searchParams.to}
            </h1>
            <div className="search-details">
              <div className="detail-item">
                <Calendar size={18} />
                <span>{new Date(searchParams.departDate).toLocaleDateString('id-ID', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</span>
              </div>
              <div className="detail-item">
                <Star size={18} />
                <span>{searchParams.passengers} Penumpang</span>
              </div>
            </div>
          </div>

          <div className="class-selector">
            <button
              className={`class-btn ${selectedClass === 'business' ? 'active' : ''}`}
              onClick={() => setSelectedClass('business')}
            >
              <Star size={18} />
              Business Class
            </button>
            <button
              className={`class-btn ${selectedClass === 'first' ? 'active' : ''}`}
              onClick={() => setSelectedClass('first')}
            >
              <Star size={18} />
              First Class
            </button>
          </div>
        </div>

        <div className="flights-container">
          {flights.length === 0 ? (
            <div className="no-flights">
              <Plane size={64} />
              <h3>Tidak ada penerbangan tersedia</h3>
              <p>Silakan coba dengan tanggal atau rute lain</p>
            </div>
          ) : (
            <div className="flights-list">
              {flights.map((flight) => (
                <div key={flight.id} className="flight-card">
                  <div className="flight-main">
                    <div className="flight-airline">
                      <div className="airline-logo">
                        <Plane size={32} />
                      </div>
                      <div>
                        <h3>{flight.airline}</h3>
                        <p className="flight-number">{flight.id}</p>
                        <p className="aircraft-type">{flight.aircraft}</p>
                      </div>
                    </div>

                    <div className="flight-route">
                      <div className="route-time">
                        <div className="time-info">
                          <h3 className="time">{flight.departure}</h3>
                          <p className="city">{flight.from.name}</p>
                          <p className="airport">{flight.from.airport}</p>
                        </div>

                        <div className="route-line">
                          <div className="duration">
                            <Clock size={16} />
                            <span>{flight.duration}</span>
                          </div>
                          <div className="line">
                            <div className="dot"></div>
                            <div className="dashed"></div>
                            <div className="dot"></div>
                          </div>
                        </div>

                        <div className="time-info">
                          <h3 className="time">{flight.arrival}</h3>
                          <p className="city">{flight.to.name}</p>
                          <p className="airport">{flight.to.airport}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flight-facilities">
                      <div className="facilities-icons">
                        <div className="facility-icon" title="WiFi">
                          <Wifi size={18} />
                        </div>
                        <div className="facility-icon" title="Meal">
                          <Coffee size={18} />
                        </div>
                        <div className="facility-icon" title="Entertainment">
                          <Tv size={18} />
                        </div>
                        <div className="facility-icon" title="Power">
                          <Zap size={18} />
                        </div>
                      </div>
                      <p className="seats-available">
                        {flight.availableSeats[selectedClass]} kursi tersedia
                      </p>
                    </div>

                    <div className="flight-price">
                      <div className="price-info">
                        <span className="price-label">Harga per orang</span>
                        <h3 className="price">{formatPrice(flight.prices[selectedClass])}</h3>
                        <span className="price-total">
                          Total: {formatPrice(flight.prices[selectedClass] * searchParams.passengers)}
                        </span>
                      </div>
                      <button
                        className="btn btn-primary select-btn"
                        onClick={() => handleSelectFlight(flight)}
                      >
                        Pilih Penerbangan
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Search
