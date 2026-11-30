import { Link } from 'react-router-dom';
import { useState } from 'react';
import { formatearPrecio, obtenerPrecioNumerico } from '../data/productos';
import { crearVenta } from '../services/ventaService';
import CompraExitosa from '../components/CompraExitosa.jsx';
import ItemCarrito from '../components/ItemCarrito.jsx';

function Carrito({ usuario, carrito, eliminarDelCarrito, vaciarCarrito }) {
  const [compraFinalizada, setCompraFinalizada] = useState(false);
  const [ventasCreadas, setVentasCreadas] = useState([]);
  const [direccionEntrega, setDireccionEntrega] = useState('');
  const [metodoPago, setMetodoPago] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [errorCompra, setErrorCompra] = useState(null);

  if (compraFinalizada) {
    return (
      <main className="compra-exitosa-main">
        <CompraExitosa ventas={ventasCreadas} />
      </main>
    );
  }

  if (carrito.length === 0) {
    return (
      <main>
        <section className="catalogo-header">
          <h1>Tu Carrito</h1>
        </section>
        <section className="carrito-container">
          <p className="carrito-vacio">Tu carrito está vacío.</p>
          <Link to="/productos" className="btn-volver">
            Ver catálogo
          </Link>
        </section>
      </main>
    );
  }

  const total = carrito.reduce((acc, item) => {
    const precio = obtenerPrecioNumerico(item.precio);
    return acc + precio * item.cantidad;
  }, 0);
  const totalFormateado = formatearPrecio(total);
  const esCliente = usuario?.rol === 'CLIENTE';

  const handleFinalizar = async (e) => {
    e.preventDefault();
    const direccion = direccionEntrega.trim();
    if (!direccion || enviando) return;

    if (!esCliente) {
      setErrorCompra('Solo los clientes con sesión iniciada pueden finalizar una compra.');
      return;
    }

    try {
      setEnviando(true);
      setErrorCompra(null);

      const creadas = [];
      for (const item of carrito) {
        const venta = await crearVenta({
          clienteId: usuario.id,
          productoId: item.id,
          cantidad: item.cantidad,
          direccionEntrega: direccion,
          metodoPago: metodoPago || null,
        });
        creadas.push(venta);
        eliminarDelCarrito(item.id);
      }

      setVentasCreadas(creadas);
      setCompraFinalizada(true);
    } catch (error) {
      const mensaje =
        error.response?.data?.mensaje ||
        error.response?.data?.message ||
        'No se pudo registrar la compra. Verifica los datos o el stock disponible.';
      setErrorCompra(mensaje);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <main>
      <section className="catalogo-header">
        <h1>Tu Carrito</h1>
        <p>Revisa los productos antes de finalizar la compra.</p>
      </section>

      <section className="carrito-container">
        <div className="carrito-lista">
          {carrito.map((item) => (
            <ItemCarrito
              key={item.id}
              item={item}
              onEliminar={eliminarDelCarrito}
            />
          ))}
        </div>

        <div className="carrito-total">
          <p>
            Total: <strong>{totalFormateado}</strong>
          </p>

          {!usuario && (
            <p className="sin-comentarios">
              <Link to="/login">Inicia sesión como cliente</Link> para finalizar tu compra.
            </p>
          )}

          {usuario && !esCliente && (
            <p className="sin-comentarios">
              Solo las cuentas de clientes pueden realizar compras.
            </p>
          )}

          {esCliente && (
            <form onSubmit={handleFinalizar}>
              <div className="campo-grupo">
                <label htmlFor="direccionEntrega">Dirección de entrega</label>
                <input
                  id="direccionEntrega"
                  type="text"
                  maxLength={150}
                  placeholder="Ej: Av. Concha y Toro 1234, Puente Alto"
                  value={direccionEntrega}
                  onChange={(e) => setDireccionEntrega(e.target.value)}
                  disabled={enviando}
                  required
                />
              </div>

              <div className="campo-grupo">
                <label htmlFor="metodoPago">Método de pago (opcional)</label>
                <select
                  id="metodoPago"
                  value={metodoPago}
                  onChange={(e) => setMetodoPago(e.target.value)}
                  disabled={enviando}
                >
                  <option value="">Definir al momento del pago</option>
                  <option value="efectivo">Efectivo</option>
                  <option value="transferencia">Transferencia</option>
                </select>
              </div>

              {errorCompra && <p className="error-mensaje">{errorCompra}</p>}

              <button
                type="submit"
                className="btn-finalizar"
                disabled={enviando}
              >
                {enviando ? 'Procesando compra...' : 'Finalizar compra'}
              </button>
            </form>
          )}

          <button
            type="button"
            className="btn-vaciar"
            onClick={vaciarCarrito}
            disabled={enviando}
          >
            Vaciar carrito
          </button>
        </div>
      </section>
    </main>
  );
}

export default Carrito;