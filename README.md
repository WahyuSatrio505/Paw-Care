# 🛫 Garuda Airways - Website Pemesanan Tiket Pesawat

Website pemesanan tiket pesawat modern berbasis React dengan animasi GSAP, Google OAuth login, sistem pemilihan kursi interaktif, dan mock payment gateway.

## ✨ Fitur Utama

### 🎨 Design & UI
- **Colorful & Energetic Design** - Palet warna cerah dan modern
- **GSAP Animations** - Animasi smooth di seluruh aplikasi
- **Responsive Design** - Optimal di semua ukuran layar
- **Modern UI Components** - Komponen yang clean dan intuitif

### 🔐 Authentication
- **Google OAuth Login** - Login menggunakan akun Google
- **Demo Login** - Testing tanpa Google OAuth setup
- **Protected Routes** - Halaman yang memerlukan autentikasi

### ✈️ Fitur Pemesanan
- **Pencarian Penerbangan** - Cari penerbangan antar kota di Indonesia
- **15+ Destinasi** - Jakarta, Bali, Surabaya, Medan, dll
- **2 Kelas Tersedia**:
  - Business Class (60 kursi)
  - First Class (150 kursi)
- **Boeing 747-400** - Pesawat dengan konfigurasi kursi realistis

### 💺 Pemilihan Kursi
- **Interactive Seat Map** - Visualisasi kursi pesawat yang interaktif
- **Real-time Selection** - Pilih kursi dengan animasi
- **Seat Status** - Tersedia, Dipilih, Terisi
- **Aisle Separation** - Lorong pesawat di tengah

### 💳 Payment System
- **Mock Payment Gateway** - Simulasi pembayaran
- **3 Metode Pembayaran**:
  - Kartu Kredit/Debit
  - Transfer Bank
  - E-Wallet (GoPay, OVO, DANA)
- **Secure Payment** - UI yang aman dan user-friendly

### 📋 Manajemen Booking
- **Riwayat Pemesanan** - Lihat semua booking
- **E-Ticket** - Download tiket elektronik (coming soon)
- **Booking Details** - Detail lengkap setiap pemesanan

## 🚀 Instalasi

### Prerequisites
- Node.js (v14 atau lebih baru)
- npm atau yarn

### Langkah-langkah

1. **Clone atau extract project ini**
   ```bash
   cd /workspace
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup Google OAuth (Opsional)**
   
   Untuk mengaktifkan Google Login:
   
   a. Buka [Google Cloud Console](https://console.cloud.google.com/)
   
   b. Buat project baru atau pilih yang sudah ada
   
   c. Enable Google+ API
   
   d. Buat OAuth 2.0 Client ID:
      - Application type: Web application
      - Authorized JavaScript origins: `http://localhost:3000`
      - Authorized redirect URIs: `http://localhost:3000`
   
   e. Copy Client ID
   
   f. Edit file `src/main.jsx`, ganti:
      ```javascript
      const GOOGLE_CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID_HERE'
      ```
      dengan Client ID Anda.

   **Catatan**: Jika tidak setup Google OAuth, gunakan tombol "Login Demo" untuk testing.

4. **Jalankan development server**
   ```bash
   npm run dev
   ```

5. **Buka browser**
   ```
   http://localhost:3000
   ```

## 📁 Struktur Project

```
/workspace
├── src/
│   ├── components/          # Komponen reusable
│   │   ├── Navbar.jsx
│   │   ├── Navbar.css
│   │   ├── Footer.jsx
│   │   └── Footer.css
│   ├── pages/              # Halaman utama
│   │   ├── Home.jsx        # Landing page
│   │   ├── Login.jsx       # Halaman login
│   │   ├── Search.jsx      # Pencarian penerbangan
│   │   ├── SeatSelection.jsx  # Pemilihan kursi
│   │   ├── Payment.jsx     # Pembayaran
│   │   └── MyBookings.jsx  # Riwayat pemesanan
│   ├── context/            # State management
│   │   ├── AuthContext.jsx
│   │   └── BookingContext.jsx
│   ├── data/               # Data & utilities
│   │   └── flights.js      # Data penerbangan & kursi
│   ├── App.jsx             # Main app component
│   ├── main.jsx           # Entry point
│   ├── index.css          # Global styles
│   └── App.css            # App styles
├── index.html             # HTML template
├── package.json           # Dependencies
├── vite.config.js        # Vite configuration
└── README.md             # Documentation
```

## 🎯 Cara Menggunakan

### 1. Registrasi/Login
- Klik tombol "Masuk" di navbar
- Pilih "Masuk dengan Google" atau "Login Demo"

### 2. Cari Penerbangan
- Pilih kota asal dan tujuan
- Tentukan tanggal keberangkatan
- Pilih jumlah penumpang
- Pilih kelas (Business/First)
- Klik "Cari Penerbangan"

### 3. Pilih Penerbangan
- Browse penerbangan yang tersedia
- Lihat detail: waktu, harga, fasilitas
- Klik "Pilih Penerbangan"

### 4. Pilih Kursi
- Lihat layout kursi Boeing 747
- Klik kursi yang diinginkan (hijau = tersedia)
- Pilih sesuai jumlah penumpang
- Klik "Lanjut ke Pembayaran"

### 5. Pembayaran
- Pilih metode pembayaran
- Isi detail pembayaran (mock)
- Klik tombol bayar
- Konfirmasi pemesanan

### 6. Lihat Pemesanan
- Klik "Pemesanan Saya" di navbar
- Lihat detail semua booking
- Download e-ticket (coming soon)

## 🎨 Teknologi yang Digunakan

- **React 18** - UI Library
- **Vite** - Build tool & dev server
- **React Router** - Routing
- **GSAP** - Animasi
- **Google OAuth** - Authentication
- **Lucide React** - Icon library
- **Context API** - State management
- **LocalStorage** - Data persistence

## 🌈 Palet Warna

```css
Primary Blue:    #00A8E8
Secondary Purple: #7B2CBF
Accent Orange:   #FF6B35
Accent Pink:     #FF006E
Accent Yellow:   #FFBE0B
Accent Green:    #06FFA5
```

## 🔧 Build untuk Production

```bash
npm run build
```

File production akan ada di folder `dist/`

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🎓 Untuk Pengembangan

### Menambah Rute Baru
Edit `src/data/flights.js`:
```javascript
export const indonesianCities = [
  // Tambahkan kota baru di sini
  { id: 'XXX', name: 'Nama Kota', airport: 'Nama Bandara' }
]
```

### Mengubah Konfigurasi Kursi
Edit `src/data/flights.js`:
```javascript
export const boeing747Seats = {
  business: {
    rows: 10,        // Ubah jumlah baris
    seatsPerRow: ['A', 'B', 'C', 'D', 'E', 'F'],
    price: 5000000
  }
}
```

### Menambah Animasi GSAP
```javascript
import gsap from 'gsap'

gsap.from('.element', {
  opacity: 0,
  y: 50,
  duration: 1,
  ease: 'power3.out'
})
```

## 🐛 Troubleshooting

### Port sudah digunakan
Edit `vite.config.js`:
```javascript
server: {
  port: 3001  // Ganti port
}
```

### GSAP animation tidak bekerja
Pastikan sudah import dan register:
```javascript
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
```

## 📝 Catatan Penting

1. **Google OAuth**: Untuk production, pastikan setup Google OAuth dengan benar
2. **Payment Gateway**: Ini adalah mock payment, untuk production perlu integrasi dengan gateway sebenarnya (Midtrans, Xendit, dll)
3. **Database**: Data disimpan di localStorage, untuk production gunakan backend API dan database
4. **Security**: Untuk production, implementasi proper authentication dan authorization

## 👨‍💻 Developer

Project ini dibuat untuk keperluan tugas semester 3.

## 📄 License

Bebas digunakan untuk keperluan pembelajaran.

## 🙏 Credits

- Icons: [Lucide Icons](https://lucide.dev/)
- Fonts: [Google Fonts - Poppins](https://fonts.google.com/)
- Animation: [GSAP](https://greensock.com/gsap/)

---

**Selamat Menggunakan! Terbang dengan Garuda Airways! 🛫**
