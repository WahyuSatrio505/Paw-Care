import { Plane, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-section">
              <div className="footer-brand">
                <Plane className="footer-icon" />
                <h3>Garuda Airways</h3>
              </div>
              <p className="footer-desc">
                Maskapai penerbangan terpercaya di Indonesia dengan layanan terbaik 
                dan harga kompetitif. Terbang ke seluruh Nusantara dengan nyaman.
              </p>
              <div className="social-links">
                <a href="#" className="social-link">
                  <Facebook size={20} />
                </a>
                <a href="#" className="social-link">
                  <Instagram size={20} />
                </a>
                <a href="#" className="social-link">
                  <Twitter size={20} />
                </a>
              </div>
            </div>

            <div className="footer-section">
              <h4 className="footer-title">Layanan</h4>
              <ul className="footer-links">
                <li><a href="/search">Cari Penerbangan</a></li>
                <li><a href="/my-bookings">Pemesanan Saya</a></li>
                <li><a href="#">Check-in Online</a></li>
                <li><a href="#">Status Penerbangan</a></li>
                <li><a href="#">Bagasi</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4 className="footer-title">Tentang Kami</h4>
              <ul className="footer-links">
                <li><a href="#">Profil Perusahaan</a></li>
                <li><a href="#">Karir</a></li>
                <li><a href="#">Berita</a></li>
                <li><a href="#">Syarat & Ketentuan</a></li>
                <li><a href="#">Kebijakan Privasi</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4 className="footer-title">Hubungi Kami</h4>
              <div className="contact-info">
                <div className="contact-item">
                  <Phone size={18} />
                  <span>+62 21 5555 0000</span>
                </div>
                <div className="contact-item">
                  <Mail size={18} />
                  <span>info@garudaairways.id</span>
                </div>
                <div className="contact-item">
                  <MapPin size={18} />
                  <span>Jakarta, Indonesia</span>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2025 Garuda Airways. All rights reserved.</p>
            <p>Made with ❤️ for Indonesia</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
