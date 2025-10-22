export const indonesianCities = [
  { id: 'CGK', name: 'Jakarta', airport: 'Soekarno-Hatta' },
  { id: 'SUB', name: 'Surabaya', airport: 'Juanda' },
  { id: 'DPS', name: 'Bali', airport: 'Ngurah Rai' },
  { id: 'UPG', name: 'Makassar', airport: 'Sultan Hasanuddin' },
  { id: 'KNO', name: 'Medan', airport: 'Kualanamu' },
  { id: 'BDO', name: 'Bandung', airport: 'Husein Sastranegara' },
  { id: 'SRG', name: 'Semarang', airport: 'Ahmad Yani' },
  { id: 'JOG', name: 'Yogyakarta', airport: 'Adisucipto' },
  { id: 'SOC', name: 'Solo', airport: 'Adi Sumarmo' },
  { id: 'PLM', name: 'Palembang', airport: 'Sultan Mahmud Badaruddin II' },
  { id: 'BTH', name: 'Batam', airport: 'Hang Nadim' },
  { id: 'PKU', name: 'Pekanbaru', airport: 'Sultan Syarif Kasim II' },
  { id: 'BPN', name: 'Balikpapan', airport: 'Sepinggan' },
  { id: 'MDC', name: 'Manado', airport: 'Sam Ratulangi' },
  { id: 'AMQ', name: 'Ambon', airport: 'Pattimura' }
]

// Boeing 747 has approximately 416 seats in typical configuration
// We'll create 2 classes: Business (50 seats) and First (150 seats for this demo)
export const boeing747Seats = {
  business: {
    rows: 10,
    seatsPerRow: ['A', 'B', 'C', 'D', 'E', 'F'],
    price: 5000000 // Base price in IDR
  },
  first: {
    rows: 25,
    seatsPerRow: ['A', 'B', 'C', 'D', 'E', 'F'],
    price: 3000000 // Base price in IDR
  }
}

export const generateFlights = (from, to, date) => {
  if (!from || !to || from === to) return []

  const fromCity = indonesianCities.find(c => c.id === from)
  const toCity = indonesianCities.find(c => c.id === to)

  const times = [
    { departure: '06:00', arrival: '08:30', duration: '2h 30m' },
    { departure: '09:00', arrival: '11:30', duration: '2h 30m' },
    { departure: '12:00', arrival: '14:30', duration: '2h 30m' },
    { departure: '15:00', arrival: '17:30', duration: '2h 30m' },
    { departure: '18:00', arrival: '20:30', duration: '2h 30m' },
    { departure: '21:00', arrival: '23:30', duration: '2h 30m' }
  ]

  return times.map((time, index) => ({
    id: `GA${index + 100}`,
    airline: 'Garuda Airways',
    aircraft: 'Boeing 747-400',
    from: fromCity,
    to: toCity,
    date: date,
    departure: time.departure,
    arrival: time.arrival,
    duration: time.duration,
    prices: {
      business: boeing747Seats.business.price + (index * 200000),
      first: boeing747Seats.first.price + (index * 100000)
    },
    availableSeats: {
      business: 60,
      first: 150
    },
    facilities: ['WiFi', 'Meal', 'Entertainment', 'Power Outlet', 'Extra Legroom']
  }))
}

export const generateSeats = (classType) => {
  const config = boeing747Seats[classType]
  const seats = []
  
  for (let row = 1; row <= config.rows; row++) {
    for (let seatLetter of config.seatsPerRow) {
      const seatId = `${row}${seatLetter}`
      // Randomly make some seats occupied for realism
      const isOccupied = Math.random() < 0.3
      
      seats.push({
        id: seatId,
        row: row,
        letter: seatLetter,
        occupied: isOccupied,
        type: classType,
        price: config.price
      })
    }
  }
  
  return seats
}
