import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBooking } from '../context/BookingContext'
import { useAuth } from '../context/AuthContext'
import { CreditCard, Check, Plane, Calendar, Users, MapPin, Clock } from 'lucide-react'
import gsap from 'gsap'
import './Payment.css'

const Payment = () => {
  const navigate = useNavigate()
  const { selectedFlight, selectedSeats, searchParams, addBooking, clearBooking } = useBooking()
  const { user } = useAuth()
  const [paymentMethod, setPaymentMethod] = useState('credit')
  const [processing, setProcessing] = useState(false)
  const [formData, setFormData] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: ''
  })

  useEffect(() => {
    if (!selectedFlight || selectedSeats.length === 0) {
      navigate('/search')
      return
    }

    gsap.from('.payment-card', {
      opacity: 0,
      y: 30,
      stagger: 0.2,
      duration: 0.6,
      ease: 'power3.out'
    })
  }, [selectedFlight, selectedSeats, navigate])

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price)
  }

  const totalPrice = selectedFlight?.prices[selectedFlight?.classType] * searchParams.passengers

  const handleSubmit = async (e) => {
    e.preventDefault()
    setProcessing(true)

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000))

    const booking = {
      flight: selectedFlight,
      seats: selectedSeats,
      passengers: searchParams.passengers,
      totalPrice: totalPrice,
      paymentMethod: paymentMethod,
      user: user
    }

    addBooking(booking)
    clearBooking()

    gsap.to('.payment-container', {
      opacity: 0,
      y: -30,
      duration: 0.5,
      onComplete: () => {
        navigate('/my-bookings')
      }
    })
  }

  return (
    <div className="payment-page">
      <div className="container payment-container">
        <h1 className="page-title">
          <CreditCard size={32} />
          Pembayaran
        </h1>

        <div className="payment-grid">
          <div className="payment-form-section">
            <div className="payment-card">
              <h2 className="section-title">Metode Pembayaran</h2>
              
              <div className="payment-methods">
                <button
                  className={`payment-method-btn ${paymentMethod === 'credit' ? 'active' : ''}`}
                  onClick={() => setPaymentMethod('credit')}
                >
                  <CreditCard size={24} />
                  <div>
                    <h4>Kartu Kredit/Debit</h4>
                    <p>Visa, Mastercard, JCB</p>
                  </div>
                </button>

                <button
                  className={`payment-method-btn ${paymentMethod === 'transfer' ? 'active' : ''}`}
                  onClick={() => setPaymentMethod('transfer')}
                >
                  <div className="bank-icon">🏦</div>
                  <div>
                    <h4>Transfer Bank</h4>
                    <p>BCA, Mandiri, BNI, BRI</p>
                  </div>
                </button>

                <button
                  className={`payment-method-btn ${paymentMethod === 'ewallet' ? 'active' : ''}`}
                  onClick={() => setPaymentMethod('ewallet')}
                >
                  <div className="wallet-icon">💳</div>
                  <div>
                    <h4>E-Wallet</h4>
                    <p>GoPay, OVO, DANA</p>
                  </div>
                </button>
              </div>
            </div>

            {paymentMethod === 'credit' && (
              <div className="payment-card">
                <h2 className="section-title">Detail Kartu</h2>
                <form onSubmit={handleSubmit} className="card-form">
                  <div className="form-group">
                    <label>Nomor Kartu</label>
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      value={formData.cardNumber}
                      onChange={(e) => setFormData({...formData, cardNumber: e.target.value})}
                      maxLength="19"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Nama di Kartu</label>
                    <input
                      type="text"
                      placeholder="JOHN DOE"
                      value={formData.cardName}
                      onChange={(e) => setFormData({...formData, cardName: e.target.value.toUpperCase()})}
                      required
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Tanggal Kadaluarsa</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        value={formData.expiryDate}
                        onChange={(e) => setFormData({...formData, expiryDate: e.target.value})}
                        maxLength="5"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>CVV</label>
                      <input
                        type="text"
                        placeholder="123"
                        value={formData.cvv}
                        onChange={(e) => setFormData({...formData, cvv: e.target.value})}
                        maxLength="3"
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary pay-btn"
                    disabled={processing}
                  >
                    {processing ? (
                      <>
                        <div className="spinner"></div>
                        Memproses...
                      </>
                    ) : (
                      <>
                        <Check size={20} />
                        Bayar {formatPrice(totalPrice)}
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}

            {paymentMethod === 'transfer' && (
              <div className="payment-card">
                <h2 className="section-title">Instruksi Transfer</h2>
                <div className="transfer-info">
                  <p className="info-note">Transfer ke salah satu rekening berikut:</p>
                  <div className="bank-accounts">
                    <div className="bank-account">
                      <h4>BCA</h4>
                      <p>1234567890</p>
                      <p>PT Garuda Airways</p>
                    </div>
                    <div className="bank-account">
                      <h4>Mandiri</h4>
                      <p>0987654321</p>
                      <p>PT Garuda Airways</p>
                    </div>
                  </div>
                  <button
                    onClick={handleSubmit}
                    className="btn btn-primary pay-btn"
                    disabled={processing}
                  >
                    {processing ? 'Memproses...' : 'Konfirmasi Pembayaran'}
                  </button>
                </div>
              </div>
            )}

            {paymentMethod === 'ewallet' && (
              <div className="payment-card">
                <h2 className="section-title">E-Wallet</h2>
                <div className="ewallet-info">
                  <p className="info-note">Scan QR Code untuk membayar:</p>
                  <div className="qr-placeholder">
                    <div className="qr-code">QR CODE</div>
                    <p>Scan dengan aplikasi e-wallet Anda</p>
                  </div>
                  <button
                    onClick={handleSubmit}
                    className="btn btn-primary pay-btn"
                    disabled={processing}
                  >
                    {processing ? 'Memproses...' : 'Konfirmasi Pembayaran'}
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="booking-summary-section">
            <div className="payment-card summary-card">
              <h2 className="section-title">Ringkasan Pemesanan</h2>
              
              <div className="flight-summary">
                <div className="summary-item">
                  <Plane className="summary-icon" />
                  <div>
                    <h4>{selectedFlight?.airline}</h4>
                    <p>{selectedFlight?.id} - {selectedFlight?.aircraft}</p>
                  </div>
                </div>

                <div className="summary-item">
                  <MapPin className="summary-icon" />
                  <div>
                    <h4>Rute</h4>
                    <p>{selectedFlight?.from.name} → {selectedFlight?.to.name}</p>
                  </div>
                </div>

                <div className="summary-item">
                  <Calendar className="summary-icon" />
                  <div>
                    <h4>Tanggal</h4>
                    <p>{new Date(selectedFlight?.date).toLocaleDateString('id-ID', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}</p>
                  </div>
                </div>

                <div className="summary-item">
                  <Clock className="summary-icon" />
                  <div>
                    <h4>Waktu</h4>
                    <p>{selectedFlight?.departure} - {selectedFlight?.arrival}</p>
                  </div>
                </div>

                <div className="summary-item">
                  <Users className="summary-icon" />
                  <div>
                    <h4>Penumpang</h4>
                    <p>{searchParams.passengers} orang</p>
                  </div>
                </div>
              </div>

              <div className="seats-summary">
                <h4>Kursi Dipilih:</h4>
                <div className="seats-list">
                  {selectedSeats.map(seat => (
                    <span key={seat.id} className="seat-badge">{seat.id}</span>
                  ))}
                </div>
              </div>

              <div className="price-summary">
                <div className="price-row">
                  <span>Kelas</span>
                  <span>{selectedFlight?.classType === 'business' ? 'Business' : 'First'} Class</span>
                </div>
                <div className="price-row">
                  <span>Harga per tiket</span>
                  <span>{formatPrice(selectedFlight?.prices[selectedFlight?.classType])}</span>
                </div>
                <div className="price-row">
                  <span>Jumlah penumpang</span>
                  <span>x{searchParams.passengers}</span>
                </div>
                <div className="price-total">
                  <span>Total Pembayaran</span>
                  <span className="total-price">{formatPrice(totalPrice)}</span>
                </div>
              </div>

              <div className="security-note">
                <Check size={16} />
                <span>Pembayaran aman dan terenkripsi</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Payment
