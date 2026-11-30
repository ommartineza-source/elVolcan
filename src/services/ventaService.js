import api from './api'

export async function crearVenta({
  clienteId,
  productoId,
  cantidad,
  direccionEntrega,
  metodoPago,
}) {
  const { data } = await api.post('/ventas', {
    clienteId: Number(clienteId),
    productoId: Number(productoId),
    cantidad: Number(cantidad),
    direccionEntrega: direccionEntrega.trim(),
    metodoPago: metodoPago || null,
  })

  return data
}

export async function obtenerVentasPorCliente(clienteId) {
  const response = await api.get(`/ventas/cliente/${clienteId}`)

  if (response.status === 204 || !Array.isArray(response.data)) {
    return []
  }

  return response.data
}