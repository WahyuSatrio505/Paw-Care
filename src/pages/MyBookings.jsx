import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBooking } from '../context/BookingContext'
import { useAuth } from '../context/AuthContext'
import { Ticket, Plane, Calendar, Clock, MapPin, Users, Check, Download } from 'lucide-react'
import gsap from 'gsap'
import './MyBookings.css'

const MyBookings = () => {
  const navigate = useNavigate()
  const { bookings } = useBooking()
  const { isAuthenticated, user } = useAuth()

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }

    gsap.from('.my-bookings-header', {
      opacity: 0,
      y: -30,
      duration: 0.6,
      ease: 'power3.out'
    })

    gsap.from('.booking-card', {
      opacity: 0,
      y: 30,
      stagger: 0.15,
      duration: 0.6,
      delay: 0.3,
      ease: 'power3.out'
    })
  }, [isAuthenticated, navigate])

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price)
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('id-ID', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  const handleDownloadTicket = (booking) => {
    alert('Fitur download tiket akan tersedia segera. Booking ID: ' + booking.id)
  }

  return (
    <div className="my-bookings-page">
      <div className="container">
        <div className="my-bookings-header">
          <div className="header-content">
            <h1 className="page-title">
              <Ticket size={36} />
              Pemesanan Saya
            </h1>
            <p className="page-subtitle">
              Kelola dan lihat semua pemesanan tiket Anda
            </p>
          </div>
          <div className="user-info">
            {user?.picture && (
              <img src={user.picture} alt={user.name} className="user-avatar" />
            )}
            <div>
              <h3>{user?.name}</h3>
              <p>{user?.email}</p>
            </div>
          </div>
        </div>

        {bookings.length === 0 ? (
          <div className="no-bookings">
            <div className="no-bookings-content">
              <Ticket size={80} />
              <h2>Belum Ada Pemesanan</h2>
              <p>Anda belum memiliki pemesanan tiket. Mulai pesan tiket sekarang!</p>
              <button 
                className="btn btn-primary"
                onClick={() => navigate('/search')}
              >
                <Plane size={20} />
                Cari Penerbangan
              </button>
            </div>
          </div>
        ) : (
          <div className="bookings-grid">
            {bookings.map((booking) => (
              <div key={booking.id} className="booking-card">
                <div className="booking-header">
                  <div className="booking-status">
                    <Check size={16} />
                    <span>Dikonfirmasi</span>
                  </div>
                  <div className="booking-id">
                    <span>Booking ID: {booking.id}</span>
                  </div>
                </div>

                <div className="booking-content">
                  <div className="flight-info">
                    <div className="airline-section">
                      <div className="airline-logo">
                        <Plane size={28} />
                      </div>
                      <div>
                        <h3>{booking.flight.airline}</h3>
                        <p className="flight-number">{booking.flight.id}</p>
                        <p className="aircraft">{booking.flight.aircraft}</p>
                      </div>
                    </div>

                    <div className="route-section">
                      <div className="route-info">
                        <div className="city-info">
                          <h3>{booking.flight.departure}</h3>
                          <p className="city-name">{booking.flight.from.name}</p>
                          <p className="airport-name">{booking.flight.from.airport}</p>
                        </div>

                        <div className="route-visual">
                          <div className="route-line">
                            <div className="dot"></div>
                            <div className="dashed-line"></div>
                            <Plane className="route-plane" size={20} />
                            <div className="dashed-line"></div>
                            <div className="dot"></div>
                          </div>
                          <p className="duration">{booking.flight.duration}</p>
                        </div>

                        <div className="city-info">
                          <h3>{booking.flight.arrival}</h3>
                          <p className="city-name">{booking.flight.to.name}</p>
                          <p className="airport-name">{booking.flight.to.airport}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="booking-details">
                    <div className="detail-item">
                      <Calendar size={18} />
                      <div>
                        <span className="detail-label">Tanggal</span>
                        <span className="detail-value">{formatDate(booking.flight.date)}</span>
                      </div>
                    </div>

                    <div className="detail-item">
                      <Users size={18} />
                      <div>
                        <span className="detail-label">Penumpang</span>
                        <span className="detail-value">{booking.passengers} orang</span>
                      </div>
                    </div>

                    <div className="detail-item">
                      <Ticket size={18} />
                      <div>
                        <span className="detail-label">Kelas</span>
                        <span className="detail-value">
                          {booking.flight.classType === 'business' ? 'Business' : 'First'} Class
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="seats-section">
                    <h4>Kursi:</h4>
                    <div className="seats-badges">
                      {booking.seats.map(seat => (
                        <span key={seat.id} className="seat-badge">{seat.id}</span>
                      ))}
                    </div>
                  </div>

                  <div className="booking-footer">
                    <div className="price-section">
                      <span className="price-label">Total Pembayaran</span>
                      <span className="price-value">{formatPrice(booking.totalPrice)}</span>
                    </div>
                    <button 
                      className="btn btn-secondary download-btn"
                      onClick={() => handleDownloadTicket(booking)}
                    >
                      <Download size={18} />
                      Download E-Tiket
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default MyBookings
