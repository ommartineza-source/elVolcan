import { Link } from 'react-router-dom';
import { formatearPrecio } from '../data/productos';

function TarjetaProducto({ id, imagen, nombre, nombreCatalogo, descripcionCorta, precio }) {
  return (
    <article className="tarjeta-producto">
      <img src={imagen} alt={nombre} />
      <h2>{nombreCatalogo || nombre}</h2>
      <p className="descripcion-corta">{descripcionCorta}</p>
      <p className="precio">{formatearPrecio(precio)}</p>
      <Link to={`/producto/${id}`} className="btn-producto">
        Ver Detalle
      </Link>
    </article>
  );
}

export default TarjetaProducto;
