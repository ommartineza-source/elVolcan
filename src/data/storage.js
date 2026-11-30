export function guardarSesion(datosLogin) {
  const { token, ...usuario } = datosLogin

  if (token) {
    localStorage.setItem('token', token)
  }

  localStorage.setItem('usuarioActivo', JSON.stringify(usuario))
}

export function obtenerSesion() {
  try {
    const sesion = JSON.parse(localStorage.getItem('usuarioActivo') || 'null')
    return sesion
  } catch {
    return null
  }
}

export function obtenerToken() {
  return localStorage.getItem('token')
}

export function eliminarSesion() {
  localStorage.removeItem('usuarioActivo')
  localStorage.removeItem('token')
}