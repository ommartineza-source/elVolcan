import { useEffect, useState } from 'react';
import { formatearPrecio } from '../data/productos';
import { obtenerVentasPorCliente } from '../services/ventaService';

function formatearFechaPedido(fecha) {
  if (!fecha) return '-';
  const fechaObj = new Date(fecha);
  if (Number.isNaN(fechaObj.getTime())) return fecha;

  return fechaObj.toLocaleDateString('es-CL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export default function MisPedidos({ usuario, productos = [] }) {
  const [pedidos, setPedidos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!usuario?.id) return;

    let activo = true;

    async function cargarPedidos() {
      try {
        setCargando(true);
        setError(null);
        const data = await obtenerVentasPorCliente(usuario.id);
        if (activo) {
          setPedidos(data);
        }
      } catch {
        if (activo) {
          setError('No se pudo cargar tu historial de pedidos.');
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    }

    cargarPedidos();

    return () => {
      activo = false;
    };
  }, [usuario?.id]);

  const obtenerNombreProducto = (productoId) => {
    const encontrado = productos.find((p) => String(p.id) === String(productoId));
    return encontrado ? encontrado.nombre : `Producto #${productoId}`;
  };

  return (
    <section className="perfil-card" aria-labelledby="titulo-mis-pedidos">
      <div className="perfil-encabezado">
        <h2 id="titulo-mis-pedidos">Mis pedidos</h2>
      </div>

      {cargando && <p>Cargando pedidos...</p>}
      {!cargando && error && <p>{error}</p>}
      {!cargando && !error && pedidos.length === 0 && (
        <p>Aún no has realizado pedidos.</p>
      )}

      {!cargando && !error && pedidos.length > 0 && (
        <div className="lista-pedidos">
          {pedidos.map((pedido) => (
            <article key={pedido.id} className="tarjeta-comentario">
              <div className="comentario-header">
                <strong>
                  Pedido #{pedido.id} — {obtenerNombreProducto(pedido.productoId)} (x{pedido.cantidad})
                </strong>
                <span className="comentario-fecha">
                  {formatearFechaPedido(pedido.fecha)}
                </span>
              </div>
              <p>Total: <strong>{formatearPrecio(pedido.total)}</strong></p>
              <p>Dirección: {pedido.direccionEntrega}</p>
              <p>
                Estado: <strong>{pedido.estado}</strong> | Pago:{' '}
                <strong>{pedido.estadoPago}</strong> ({pedido.metodoPago || 'por definir'})
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}