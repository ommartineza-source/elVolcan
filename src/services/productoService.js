import api from './api'

export async function obtenerProductos() {
  const response = await api.get('/productos')

  if (response.status === 204 || !Array.isArray(response.data)) {
    return []
  }

  return response.data
}

export async function obtenerProductoPorId(id) {
  const { data } = await api.get(`/productos/id/${id}`)
  return data
}

export async function crearProducto(producto) {
  const { data } = await api.post('/productos', producto)
  return data
}

export async function actualizarProducto(id, producto) {
  const { data } = await api.put(`/productos/${id}`, producto)
  return data
}

export async function eliminarProducto(id) {
  await api.delete(`/productos/${id}`)
}