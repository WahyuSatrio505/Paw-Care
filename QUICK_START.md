# 🚀 Quick Start Guide

## Langkah Cepat untuk Memulai

### 1. Install Dependencies (sudah dilakukan)
```bash
npm install
```

### 2. Jalankan Development Server
```bash
npm run dev
```

### 3. Buka Browser
```
http://localhost:3000
```

### 4. Login
- Klik tombol **"Masuk"** di navbar
- Gunakan **"Login Demo (Untuk Testing)"** untuk langsung masuk tanpa Google OAuth
- Atau setup Google OAuth jika ingin (lihat README.md)

### 5. Mulai Booking Tiket!
1. Di halaman Home, isi form pencarian:
   - **Dari**: Jakarta (CGK)
   - **Ke**: Bali (DPS)
   - **Tanggal**: Pilih tanggal hari ini atau ke depan
   - **Penumpang**: 1
   - **Kelas**: Business Class
   
2. Klik **"Cari Penerbangan"**

3. Pilih salah satu penerbangan yang tersedia

4. Pilih kursi di seat map (klik kursi hijau)

5. Klik **"Lanjut ke Pembayaran"**

6. Pilih metode pembayaran dan isi form

7. Klik **"Bayar"** atau **"Konfirmasi Pembayaran"**

8. Lihat pemesanan Anda di **"Pemesanan Saya"**

## 🎯 Tips

- **Testing Login**: Gunakan "Login Demo" untuk testing cepat
- **Seat Selection**: Hijau = tersedia, Biru = dipilih, Merah = terisi
- **Payment**: Semua metode pembayaran adalah mock/simulasi
- **Data**: Data disimpan di localStorage browser Anda

## ⚠️ Troubleshooting Cepat

### Port 3000 sudah digunakan?
Edit `vite.config.js`:
```javascript
server: {
  port: 3001
}
```

### Aplikasi tidak jalan?
```bash
# Hapus node_modules dan install ulang
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Browser tidak auto-open?
Manual buka: `http://localhost:3000`

## 📝 Fitur yang Bisa Dicoba

✅ **Animasi GSAP** - Perhatikan animasi smooth di setiap halaman
✅ **Responsive Design** - Resize browser atau buka di mobile
✅ **Seat Selection** - Interaksi kursi pesawat yang smooth
✅ **Mock Payment** - 3 metode pembayaran berbeda
✅ **Booking History** - Lihat semua pemesanan di "Pemesanan Saya"
✅ **Color Palette** - Design colorful & energetic

## 🎨 Kustomisasi Warna

Edit `/src/index.css` untuk mengubah warna:
```css
:root {
  --primary-blue: #00A8E8;      /* Warna utama */
  --secondary-purple: #7B2CBF;  /* Warna sekunder */
  --accent-orange: #FF6B35;     /* Aksen orange */
  --accent-pink: #FF006E;       /* Aksen pink */
  --accent-yellow: #FFBE0B;     /* Aksen kuning */
  --accent-green: #06FFA5;      /* Aksen hijau */
}
```

## 🔥 Build untuk Production

```bash
npm run build
```

Output ada di folder `dist/`

---

**Happy Coding! ✈️**
