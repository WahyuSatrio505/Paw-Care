import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBooking } from '../context/BookingContext'
import { generateSeats } from '../data/flights'
import { Plane, Check, X, User } from 'lucide-react'
import gsap from 'gsap'
import './SeatSelection.css'

const SeatSelection = () => {
  const navigate = useNavigate()
  const { selectedFlight, searchParams, selectedSeats, selectSeat } = useBooking()
  const [seats, setSeats] = useState([])

  useEffect(() => {
    if (!selectedFlight) {
      navigate('/search')
      return
    }

    const seatMap = generateSeats(selectedFlight.classType)
    setSeats(seatMap)

    gsap.from('.seat-header', {
      opacity: 0,
      y: -30,
      duration: 0.6,
      ease: 'power3.out'
    })

    gsap.from('.seat', {
      opacity: 0,
      scale: 0,
      stagger: {
        amount: 1,
        from: 'start',
        grid: 'auto'
      },
      duration: 0.4,
      delay: 0.3,
      ease: 'back.out(1.7)'
    })
  }, [selectedFlight, navigate])

  const handleSeatClick = (seat) => {
    if (seat.occupied) return

    selectSeat(seat)

    gsap.to(`#seat-${seat.id}`, {
      scale: 1.2,
      duration: 0.2,
      yoyo: true,
      repeat: 1,
      ease: 'power2.inOut'
    })
  }

  const handleContinue = () => {
    if (selectedSeats.length !== searchParams.passengers) {
      alert(`Silakan pilih ${searchParams.passengers} kursi`)
      return
    }
    navigate('/payment')
  }

  const isSeatSelected = (seatId) => {
    return selectedSeats.some(s => s.id === seatId)
  }

  const getSeatClass = (seat) => {
    if (seat.occupied) return 'seat occupied'
    if (isSeatSelected(seat.id)) return 'seat selected'
    return 'seat available'
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price)
  }

  const totalPrice = selectedSeats.reduce((sum, seat) => sum + seat.price, 0)

  // Group seats by row
  const seatRows = {}
  seats.forEach(seat => {
    if (!seatRows[seat.row]) {
      seatRows[seat.row] = []
    }
    seatRows[seat.row].push(seat)
  })

  return (
    <div className="seat-selection-page">
      <div className="container">
        <div className="seat-header">
          <div className="flight-info-card">
            <h1 className="page-title">Pilih Kursi Anda</h1>
            <div className="flight-details">
              <div className="detail-row">
                <span className="label">Penerbangan:</span>
                <span className="value">{selectedFlight?.id} - {selectedFlight?.airline}</span>
              </div>
              <div className="detail-row">
                <span className="label">Pesawat:</span>
                <span className="value">{selectedFlight?.aircraft}</span>
              </div>
              <div className="detail-row">
                <span className="label">Rute:</span>
                <span className="value">
                  {selectedFlight?.from.name} → {selectedFlight?.to.name}
                </span>
              </div>
              <div className="detail-row">
                <span className="label">Kelas:</span>
                <span className="value">{selectedFlight?.classType === 'business' ? 'Business Class' : 'First Class'}</span>
              </div>
              <div className="detail-row">
                <span className="label">Penumpang:</span>
                <span className="value">{searchParams.passengers} orang</span>
              </div>
            </div>
          </div>
        </div>

        <div className="seat-selection-container">
          <div className="airplane-container">
            <div className="airplane-header">
              <Plane size={24} />
              <span>Boeing 747-400 - {selectedFlight?.classType === 'business' ? 'Business Class' : 'First Class'}</span>
            </div>

            <div className="seat-legend">
              <div className="legend-item">
                <div className="seat-demo available"></div>
                <span>Tersedia</span>
              </div>
              <div className="legend-item">
                <div className="seat-demo selected"></div>
                <span>Dipilih</span>
              </div>
              <div className="legend-item">
                <div className="seat-demo occupied"></div>
                <span>Terisi</span>
              </div>
            </div>

            <div className="seats-map">
              <div className="seat-labels">
                {['A', 'B', 'C', '', 'D', 'E', 'F'].map((letter, idx) => (
                  <div key={idx} className="label">{letter}</div>
                ))}
              </div>

              {Object.keys(seatRows).map((rowNum) => (
                <div key={rowNum} className="seat-row">
                  <div className="row-number">{rowNum}</div>
                  <div className="seats-grid">
                    {seatRows[rowNum].map((seat, idx) => (
                      <>
                        {idx === 3 && <div className="aisle"></div>}
                        <button
                          key={seat.id}
                          id={`seat-${seat.id}`}
                          className={getSeatClass(seat)}
                          onClick={() => handleSeatClick(seat)}
                          disabled={seat.occupied}
                          title={`Kursi ${seat.id}`}
                        >
                          {isSeatSelected(seat.id) ? (
                            <Check size={16} />
                          ) : seat.occupied ? (
                            <X size={16} />
                          ) : (
                            <User size={16} />
                          )}
                        </button>
                      </>
                    ))}
                  </div>
                  <div className="row-number">{rowNum}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="selection-summary">
            <h3 className="summary-title">Ringkasan Pemilihan</h3>
            
            <div className="selected-seats-list">
              <h4>Kursi Dipilih ({selectedSeats.length}/{searchParams.passengers})</h4>
              {selectedSeats.length === 0 ? (
                <p className="empty-message">Belum ada kursi dipilih</p>
              ) : (
                <div className="seats-tags">
                  {selectedSeats.map(seat => (
                    <div key={seat.id} className="seat-tag">
                      <span>{seat.id}</span>
                      <button onClick={() => handleSeatClick(seat)}>
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="price-breakdown">
              <h4>Rincian Harga</h4>
              <div className="price-row">
                <span>Harga Tiket ({searchParams.passengers}x)</span>
                <span>{formatPrice(selectedFlight?.prices[selectedFlight?.classType] * searchParams.passengers)}</span>
              </div>
              {selectedSeats.length > 0 && (
                <div className="price-row">
                  <span>Kursi ({selectedSeats.length}x)</span>
                  <span>Termasuk</span>
                </div>
              )}
              <div className="price-total">
                <span>Total</span>
                <span className="total-amount">{formatPrice(selectedFlight?.prices[selectedFlight?.classType] * searchParams.passengers)}</span>
              </div>
            </div>

            <button
              className="btn btn-primary continue-btn"
              onClick={handleContinue}
              disabled={selectedSeats.length !== searchParams.passengers}
            >
              {selectedSeats.length === searchParams.passengers ? (
                <>
                  <Check size={20} />
                  Lanjut ke Pembayaran
                </>
              ) : (
                `Pilih ${searchParams.passengers - selectedSeats.length} kursi lagi`
              )}
            </button>

            <button
              className="btn btn-outline back-btn"
              onClick={() => navigate('/search')}
            >
              Kembali ke Pencarian
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SeatSelection
