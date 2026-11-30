import { formatearPrecio, obtenerPrecioNumerico } from '../data/productos';

function ItemCarrito({ item, onEliminar }) {
  const precioNumerico = obtenerPrecioNumerico(item.precio);
  const subtotal = precioNumerico * item.cantidad;
  const subtotalFormateado = formatearPrecio(subtotal);

  return (
    <div className="item-carrito">
      <img
        src={item.imagen}
        alt={item.nombre}
        className="item-carrito-imagen"
      />

      <div className="item-carrito-info">
        <h3>{item.nombre}</h3>
        <p className="item-carrito-precio">
          {formatearPrecio(precioNumerico)} c/u
        </p>
      </div>

      <div className="item-carrito-cantidad">
        <span>x{item.cantidad}</span>
      </div>

      <div className="item-carrito-subtotal">
        <strong>{subtotalFormateado}</strong>
      </div>

      <button
        type="button"
        className="item-carrito-eliminar"
        onClick={() => onEliminar(item.id)}
      >
        Eliminar
      </button>
    </div>
  );
}

export default ItemCarrito;