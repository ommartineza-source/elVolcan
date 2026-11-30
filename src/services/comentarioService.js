import api from './api'

export async function obtenerComentariosPorProducto(productoId) {
  const response = await api.get(`/comentarios/producto/${productoId}`)

  // Si el producto no tiene comentarios, el backend responde 204 No Content
  if (response.status === 204 || !Array.isArray(response.data)) {
    return []
  }

  return response.data
}

export async function crearComentario({ productoId, clienteId = null, autor, mensaje }) {
  const { data } = await api.post('/comentarios', {
    productoId: Number(productoId),
    clienteId,
    autor,
    mensaje,
  })

  return data
}