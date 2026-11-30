import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';

// TablaProductos: muestra los productos con acciones de Editar y Eliminar.
function TablaProductos({ productos, onEditar, onEliminar }) {
  if (productos.length === 0) {
    return <p>No hay productos en el catálogo.</p>;
  }

  const formatearPrecio = (precio) => {
    if (typeof precio === 'number') {
      return `$${precio.toLocaleString('es-CL')}`;
    }
    return precio;
  };

  const formatearPeso = (peso) => {
    if (typeof peso === 'number') {
      return `${peso} Kg`;
    }
    return peso;
  };

  return (
    <Table striped bordered hover responsive>
      <thead>
        <tr>
          <th>Imagen</th>
          <th>Nombre</th>
          <th>Precio</th>
          <th>Peso</th>
          <th>Stock</th>
          <th>Acciones</th>
        </tr>
      </thead>

      <tbody>
        {productos.map((producto) => (
          <tr key={producto.id}>
            <td>
              <img
                src={producto.imagen || producto.imagenUrl}
                alt={producto.nombre}
                style={{ width: '50px', height: '50px', objectFit: 'contain' }}
              />
            </td>

            <td>{producto.nombre}</td>
            <td>{formatearPrecio(producto.precio)}</td>
            <td>{formatearPeso(producto.pesoCarga)}</td>
            <td>{producto.stock ?? 0}</td>

            <td>
              <div className="d-flex gap-2">
                <Button
                  variant="warning"
                  size="sm"
                  onClick={() => onEditar(producto)}
                >
                  Editar
                </Button>

                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => {
                    if (window.confirm(`¿Eliminar "${producto.nombre}"?`)) {
                      onEliminar(producto.id);
                    }
                  }}
                >
                  Eliminar
                </Button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

export default TablaProductos;