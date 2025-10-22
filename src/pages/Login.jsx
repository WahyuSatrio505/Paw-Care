import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGoogleLogin } from '@react-oauth/google'
import { useAuth } from '../context/AuthContext'
import { Plane, LogIn } from 'lucide-react'
import gsap from 'gsap'
import './Login.css'

const Login = () => {
  const navigate = useNavigate()
  const { login, isAuthenticated } = useAuth()

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/')
    }

    gsap.from('.login-card', {
      opacity: 0,
      y: 50,
      duration: 0.8,
      ease: 'power3.out'
    })

    gsap.from('.login-illustration', {
      opacity: 0,
      x: -50,
      duration: 1,
      delay: 0.3,
      ease: 'power3.out'
    })
  }, [isAuthenticated, navigate])

  const handleGoogleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        // Get user info from Google
        const userInfoResponse = await fetch(
          'https://www.googleapis.com/oauth2/v3/userinfo',
          {
            headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
          }
        )
        const userInfo = await userInfoResponse.json()

        // Save user data
        login({
          name: userInfo.name,
          email: userInfo.email,
          picture: userInfo.picture
        })

        navigate('/')
      } catch (error) {
        console.error('Login error:', error)
        alert('Login gagal. Silakan coba lagi.')
      }
    },
    onError: () => {
      alert('Login gagal. Silakan coba lagi.')
    }
  })

  // Mock login untuk testing tanpa Google OAuth
  const handleMockLogin = () => {
    login({
      name: 'Test User',
      email: 'test@garudaairways.id',
      picture: null
    })
    navigate('/')
  }

  return (
    <div className="login-page">
      <div className="login-bg">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      <div className="container login-container">
        <div className="login-illustration">
          <Plane className="login-plane" size={200} />
          <h2 className="illustration-title">
            Selamat Datang di <br />
            <span className="gradient-text">Garuda Airways</span>
          </h2>
          <p className="illustration-subtitle">
            Mulai perjalanan Anda bersama kami
          </p>
        </div>

        <div className="login-card">
          <div className="login-header">
            <h1 className="login-title">Masuk ke Akun Anda</h1>
            <p className="login-subtitle">
              Masuk untuk melanjutkan pemesanan tiket
            </p>
          </div>

          <div className="login-methods">
            <button 
              onClick={handleGoogleLogin}
              className="btn-google"
            >
              <svg viewBox="0 0 24 24" width="20" height="20">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Masuk dengan Google
            </button>

            <div className="divider">
              <span>atau</span>
            </div>

            <button 
              onClick={handleMockLogin}
              className="btn btn-primary btn-full"
            >
              <LogIn size={20} />
              Login Demo (Untuk Testing)
            </button>

            <p className="login-note">
              * Untuk testing, Anda bisa menggunakan Login Demo. <br />
              Untuk produksi, silakan setup Google OAuth Client ID di src/main.jsx
            </p>
          </div>

          <div className="login-footer">
            <p>Belum punya akun? Daftar otomatis saat login dengan Google</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
