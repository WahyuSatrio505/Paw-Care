import { createContext, useContext, useState } from 'react'

const BookingContext = createContext()

export const useBooking = () => {
  const context = useContext(BookingContext)
  if (!context) {
    throw new Error('useBooking must be used within BookingProvider')
  }
  return context
}

export const BookingProvider = ({ children }) => {
  const [searchParams, setSearchParams] = useState({
    from: '',
    to: '',
    departDate: '',
    returnDate: '',
    passengers: 1,
    classType: 'business'
  })

  const [selectedFlight, setSelectedFlight] = useState(null)
  const [selectedSeats, setSelectedSeats] = useState([])
  const [bookings, setBookings] = useState(() => {
    const stored = localStorage.getItem('bookings')
    return stored ? JSON.parse(stored) : []
  })

  const updateSearchParams = (params) => {
    setSearchParams(prev => ({ ...prev, ...params }))
  }

  const selectFlight = (flight) => {
    setSelectedFlight(flight)
  }

  const selectSeat = (seat) => {
    setSelectedSeats(prev => {
      const exists = prev.find(s => s.id === seat.id)
      if (exists) {
        return prev.filter(s => s.id !== seat.id)
      }
      if (prev.length >= searchParams.passengers) {
        return prev
      }
      return [...prev, seat]
    })
  }

  const addBooking = (booking) => {
    const newBooking = {
      ...booking,
      id: Date.now().toString(),
      bookingDate: new Date().toISOString(),
      status: 'confirmed'
    }
    const updatedBookings = [...bookings, newBooking]
    setBookings(updatedBookings)
    localStorage.setItem('bookings', JSON.stringify(updatedBookings))
    return newBooking
  }

  const clearBooking = () => {
    setSelectedFlight(null)
    setSelectedSeats([])
  }

  const value = {
    searchParams,
    updateSearchParams,
    selectedFlight,
    selectFlight,
    selectedSeats,
    selectSeat,
    bookings,
    addBooking,
    clearBooking
  }

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  )
}
