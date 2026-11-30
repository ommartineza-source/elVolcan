import { useState, useEffect } from 'react';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';

const ESTADO_INICIAL = {
  nombre: '',
  precio: '',
  descripcionCorta: '',
  descripcionLarga: '',
  pesoCarga: '',
  stock: '0',
};

// FormularioProducto: crea o edita un producto en el Panel de Administración.
function FormularioProducto({
  onGuardar,
  productoEditando = null,
  onCancelarEdicion,
  guardando = false,
}) {
  const [datos, setDatos] = useState(ESTADO_INICIAL);

  useEffect(() => {
    if (productoEditando) {
      setDatos({
        nombre: productoEditando.nombre ?? '',
        precio: productoEditando.precio != null ? String(productoEditando.precio) : '',
        descripcionCorta: productoEditando.descripcionCorta ?? '',
        descripcionLarga: productoEditando.descripcionLarga ?? '',
        pesoCarga: productoEditando.pesoCarga != null ? String(productoEditando.pesoCarga) : '',
        stock: productoEditando.stock != null ? String(productoEditando.stock) : '0',
      });
    } else {
      setDatos(ESTADO_INICIAL);
    }
  }, [productoEditando]);

  const cambiarCampo = (campo, valor) => {
    setDatos((prev) => ({
      ...prev,
      [campo]: valor,
    }));
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();

    if (
      !datos.nombre.trim() ||
      !datos.precio.trim() ||
      !datos.descripcionCorta.trim() ||
      !datos.descripcionLarga.trim() ||
      !datos.pesoCarga.trim() ||
      datos.stock === ''
    ) {
      return;
    }

    const payload = {
      nombre: datos.nombre.trim(),
      descripcionCorta: datos.descripcionCorta.trim(),
      descripcionLarga: datos.descripcionLarga.trim(),
      precio: Number(datos.precio),
      pesoCarga: parseInt(datos.pesoCarga, 10),
      stock: parseInt(datos.stock, 10),
    };

    if (productoEditando) {
      if (productoEditando.nombreCatalogo) {
        payload.nombreCatalogo = productoEditando.nombreCatalogo;
      }
      if (productoEditando.imagenUrl) {
        payload.imagenUrl = productoEditando.imagenUrl;
      }
    }

    const ok = await onGuardar(payload);

    if (ok !== false && !productoEditando) {
      setDatos(ESTADO_INICIAL);
    }
  };

  return (
    <Form onSubmit={manejarEnvio}>
      <Form.Group className="mb-3" controlId="prodNombre">
        <Form.Label>Nombre del producto</Form.Label>
        <Form.Control
          type="text"
          placeholder="Ej: Cilindro de Gas Licuado 45 Kg"
          value={datos.nombre}
          onChange={(e) => cambiarCampo('nombre', e.target.value)}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="prodPrecio">
        <Form.Label>Precio</Form.Label>
        <Form.Control
          type="number"
          min="1"
          step="any"
          placeholder="Ej: 50000"
          value={datos.precio}
          onChange={(e) => cambiarCampo('precio', e.target.value)}
          required
        />
        <Form.Text className="text-muted">
          Ingresa solo números mayores a 0 (ej: 10500 → $10.500).
        </Form.Text>
      </Form.Group>

      <Form.Group className="mb-3" controlId="prodDescripcionCorta">
        <Form.Label>Descripción corta (catálogo)</Form.Label>
        <Form.Control
          as="textarea"
          rows={2}
          placeholder="Descripción breve para el catálogo..."
          value={datos.descripcionCorta}
          onChange={(e) => cambiarCampo('descripcionCorta', e.target.value)}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="prodDescripcionLarga">
        <Form.Label>Descripción larga (detalle)</Form.Label>
        <Form.Control
          as="textarea"
          rows={4}
          placeholder="Descripción completa para el detalle del producto..."
          value={datos.descripcionLarga}
          onChange={(e) => cambiarCampo('descripcionLarga', e.target.value)}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="prodPeso">
        <Form.Label>Peso de la carga en Kg</Form.Label>
        <Form.Control
          type="number"
          min="1"
          placeholder="Ej: 45"
          value={datos.pesoCarga}
          onChange={(e) => cambiarCampo('pesoCarga', e.target.value)}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="prodStock">
        <Form.Label>Stock disponible</Form.Label>
        <Form.Control
          type="number"
          min="0"
          placeholder="Ej: 50"
          value={datos.stock}
          onChange={(e) => cambiarCampo('stock', e.target.value)}
          required
        />
      </Form.Group>

      <div className="d-flex gap-2">
        <Button variant="primary" type="submit" disabled={guardando}>
          {guardando
            ? 'Guardando...'
            : productoEditando
              ? 'Guardar cambios'
              : 'Agregar producto'}
        </Button>

        {productoEditando && (
          <Button
            variant="secondary"
            type="button"
            onClick={onCancelarEdicion}
            disabled={guardando}
          >
            Cancelar
          </Button>
        )}
      </div>
    </Form>
  );
}

export default FormularioProducto;