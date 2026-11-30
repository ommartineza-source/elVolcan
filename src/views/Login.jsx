import { Link, useNavigate } from 'react-router-dom'
import FormularioLogin from '../components/FormularioLogin.jsx'
import { guardarSesion, obtenerSesion } from '../data/storage'
import api from '../services/api'

export default function Login({ onIniciarSesion }) {
  const navigate = useNavigate()

  function validarLogin(email, password) {
    if (!email || !password) {
      return 'Completa el correo y la contraseña.'
    }

    return null
  }

  async function iniciarSesion(event) {
    event.preventDefault()

    const datos = new FormData(event.currentTarget)
    const email = datos.get('email').trim().toLowerCase()
    const password = datos.get('password')

    const error = validarLogin(email, password)

    if (error) {
      alert(error)
      return
    }

    try {
      const { data } = await api.post('/auth/login', { email, password })

      guardarSesion(data)
      onIniciarSesion(obtenerSesion())
      navigate('/mi-perfil', { replace: true })
    } catch (err) {
      if (err.response?.status === 401) {
        alert('Correo o contraseña incorrectos.')
      } else if (err.response?.data?.mensaje) {
        alert(err.response.data.mensaje)
      } else {
        alert('No se pudo iniciar sesión. Verifica que el servidor esté encendido e inténtalo nuevamente.')
      }
    }
  }

  return (
    <main className="login-main">
      <section className="login-card">
        <span className="eyebrow">Tu espacio · Gas El Volcán</span>
        <h1>Qué bueno verte.</h1>
        <p className="form-intro">Inicia sesión para acceder a tu cuenta.</p>

        <FormularioLogin onEnviar={iniciarSesion} />

        <div className="login-footer-link">
          <p>
            ¿No tienes cuenta?{' '}
            <Link to="/register" className="link-registro">Crear cuenta</Link>
          </p>
        </div>
      </section>
    </main>
  )
}