import { describe, it, expect, beforeEach } from 'vitest'
import {
  guardarSesion,
  obtenerSesion,
  obtenerToken,
  eliminarSesion,
} from './storage'

describe('Storage: sesión y token JWT', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('PU-009: guarda el token JWT y los datos del usuario por separado', () => {
    // 1. PREPARACIÓN (ARRANGE)
    const datosLogin = {
      token: 'eyJhbGciOiJIUzI1NiJ9.test.signature',
      id: 1,
      nombre: 'Ana Pérez',
      email: 'ana.pruebas@gmail.com',
      rol: 'CLIENTE',
    }

    // 2. ACCIÓN (ACT)
    guardarSesion(datosLogin)
    const sesion = obtenerSesion()
    const token = obtenerToken()
    const datosGuardados = JSON.parse(localStorage.getItem('usuarioActivo'))

    // 3. RESULTADO ESPERADO (ASSERT)
    expect(token).toBe('eyJhbGciOiJIUzI1NiJ9.test.signature')
    expect(sesion).toEqual({
      id: 1,
      nombre: 'Ana Pérez',
      email: 'ana.pruebas@gmail.com',
      rol: 'CLIENTE',
    })
    expect(datosGuardados).not.toHaveProperty('token')
  })

  it('PU-010: elimina la sesión y el token al cerrar sesión', () => {
    // 1. PREPARACIÓN (ARRANGE)
    guardarSesion({
      token: 'token-de-prueba',
      id: 1,
      nombre: 'Ana Pérez',
      email: 'ana.pruebas@gmail.com',
      rol: 'CLIENTE',
    })

    // 2. ACCIÓN (ACT)
    eliminarSesion()

    // 3. RESULTADO ESPERADO (ASSERT)
    expect(obtenerSesion()).toBeNull()
    expect(obtenerToken()).toBeNull()
  })

  it('PU-011: devuelve null si no hay sesión o si el JSON guardado es inválido', () => {
    // 1. PREPARACIÓN (ARRANGE)
    expect(obtenerSesion()).toBeNull()
    localStorage.setItem('usuarioActivo', '{json-invalido')

    // 2. ACCIÓN (ACT)
    const sesion = obtenerSesion()

    // 3. RESULTADO ESPERADO (ASSERT)
    expect(sesion).toBeNull()
  })
})