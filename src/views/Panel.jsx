import { useState } from 'react';
import Alert from 'react-bootstrap/Alert';
import FormularioProducto from '../components/FormularioProducto.jsx';
import TablaProductos from '../components/TablaProductos.jsx';
import { obtenerImagenProducto } from '../data/productos';
import {
  crearProducto,
  actualizarProducto,
  eliminarProducto as eliminarProductoApi,
} from '../services/productoService';

function extraerMensajeError(error, fallback) {
  const data = error.response?.data;
  if (!data) return fallback;

  if (data.errores && typeof data.errores === 'object') {
    const detalles = Object.values(data.errores).join(' · ');
    if (detalles) {
      return `${data.mensaje}: ${detalles}`;
    }
  }

  return data.mensaje || fallback;
}

// Panel: vista de administracion del catalogo conectada al backend (CRUD completo).
function Panel({ productos, setProductos }) {
  const [productoEditando, setProductoEditando] = useState(null);
  const [guardando, setGuardando] = useState(false);
  const [mensajeError, setMensajeError] = useState(null);
  const [mensajeExito, setMensajeExito] = useState(null);

  const manejarGuardar = async (payload) => {
    try {
      setGuardando(true);
      setMensajeError(null);
      setMensajeExito(null);

      if (productoEditando) {
        const actualizado = await actualizarProducto(productoEditando.id, payload);
        const productoConImagen = {
          ...actualizado,
          imagen: obtenerImagenProducto(actualizado),
        };

        setProductos((actuales) =>
          actuales.map((p) => (p.id === actualizado.id ? productoConImagen : p))
        );
        setProductoEditando(null);
        setMensajeExito(`Producto "${actualizado.nombre}" actualizado correctamente.`);
      } else {
        const creado = await crearProducto(payload);
        const productoConImagen = {
          ...creado,
          imagen: obtenerImagenProducto(creado),
        };

        setProductos((actuales) => [...actuales, productoConImagen]);
        setMensajeExito(`Producto "${creado.nombre}" creado correctamente.`);
      }

      return true;
    } catch (error) {
      setMensajeError(
        extraerMensajeError(
          error,
          'No se pudo guardar el producto. Verifica los datos ingresados.'
        )
      );
      return false;
    } finally {
      setGuardando(false);
    }
  };

  const manejarEditar = (producto) => {
    setMensajeError(null);
    setMensajeExito(null);
    setProductoEditando(producto);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const manejarCancelarEdicion = () => {
    setProductoEditando(null);
    setMensajeError(null);
  };

  const manejarEliminar = async (id) => {
    try {
      setMensajeError(null);
      setMensajeExito(null);
      await eliminarProductoApi(id);

      setProductos((actuales) => actuales.filter((p) => p.id !== id));

      if (productoEditando?.id === id) {
        setProductoEditando(null);
      }

      setMensajeExito('Producto eliminado correctamente.');
    } catch (error) {
      const detalle =
        error.response?.status === 500
          ? 'No se pudo eliminar el producto. Es posible que tenga ventas o comentarios asociados.'
          : extraerMensajeError(error, 'No se pudo eliminar el producto.');
      setMensajeError(detalle);
    }
  };

  return (
    <main>
      <section className="catalogo-header">
        <span className="eyebrow">Administración</span>
        <h1>Panel de Control</h1>
        <p>Administra los productos del catálogo: crea nuevos, edita o elimina los existentes.</p>
      </section>

      {mensajeError && (
        <Alert variant="danger" dismissible onClose={() => setMensajeError(null)}>
          {mensajeError}
        </Alert>
      )}

      {mensajeExito && (
        <Alert variant="success" dismissible onClose={() => setMensajeExito(null)}>
          {mensajeExito}
        </Alert>
      )}

      <FormularioProducto
        onGuardar={manejarGuardar}
        productoEditando={productoEditando}
        onCancelarEdicion={manejarCancelarEdicion}
        guardando={guardando}
      />

      <TablaProductos
        productos={productos}
        onEditar={manejarEditar}
        onEliminar={manejarEliminar}
      />
    </main>
  );
}

export default Panel;