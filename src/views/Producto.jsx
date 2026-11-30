import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { formatearPrecio, obtenerPrecioNumerico } from '../data/productos';
import {
  obtenerComentariosPorProducto,
  crearComentario,
} from '../services/comentarioService';

import DetalleProducto from '../components/DetalleProducto.jsx';
import ComentariosProducto from '../components/ComentariosProducto.jsx';

function Producto({ productos, cargando, usuario, agregarAlCarrito }) {
  const { id } = useParams();

  return (
    <ContenidoProducto
      key={id}
      id={id}
      productos={productos}
      cargando={cargando}
      usuario={usuario}
      onAgregarAlCarrito={agregarAlCarrito}
    />
  );
}

function ContenidoProducto({ id, productos, cargando, usuario, onAgregarAlCarrito }) {
  const producto = productos.find((p) => String(p.id) === String(id));

  const [cantidad, setCantidad] = useState(1);
  const [agregado, setAgregado] = useState(false);
  const [comentarios, setComentarios] = useState([]);
  const [cargandoComentarios, setCargandoComentarios] = useState(false);
  const [errorComentarios, setErrorComentarios] = useState(null);
  const [enviandoComentario, setEnviandoComentario] = useState(false);
  const [textoComentario, setTextoComentario] = useState('');

  useEffect(() => {
    if (!producto?.id) return;

    let activo = true;

    async function cargarComentarios() {
      try {
        setCargandoComentarios(true);
        setErrorComentarios(null);
        const data = await obtenerComentariosPorProducto(producto.id);
        if (activo) {
          setComentarios(data);
        }
      } catch {
        if (activo) {
          setErrorComentarios('No se pudieron cargar los comentarios.');
        }
      } finally {
        if (activo) {
          setCargandoComentarios(false);
        }
      }
    }

    cargarComentarios();

    return () => {
      activo = false;
    };
  }, [producto?.id]);

  if (cargando) {
    return (
      <div className="pagina-producto">
        <main>
          <section className="detalle-producto-container">
            <p>Cargando producto...</p>
          </section>
        </main>
      </div>
    );
  }

  if (!producto) {
    return (
      <div className="pagina-producto">
        <main>
          <section className="detalle-producto-container">
            <p>Producto no encontrado.</p>
            <Link to="/productos" className="btn-volver">
              Volver al catálogo
            </Link>
          </section>
        </main>
      </div>
    );
  }

  const incrementar = () => {
    if (cantidad < 10) setCantidad(cantidad + 1);
  };

  const decrementar = () => {
    if (cantidad > 1) setCantidad(cantidad - 1);
  };

  const precioNumerico = obtenerPrecioNumerico(producto.precio);
  const total = precioNumerico * cantidad;
  const totalFormateado = formatearPrecio(total);

  const agregarAlCarrito = () => {
    onAgregarAlCarrito(producto, cantidad);
    setAgregado(true);
    setTimeout(() => setAgregado(false), 2000);
  };

  const agregarComentario = async (e) => {
    e.preventDefault();
    const mensaje = textoComentario.trim();
    if (!mensaje || enviandoComentario) return;

    if (usuario?.rol !== 'CLIENTE') {
      window.alert('Solo los clientes con sesión iniciada pueden publicar comentarios.');
      return;
    }

    try {
      setEnviandoComentario(true);
      const comentarioCreado = await crearComentario({
        productoId: producto.id,
        clienteId: usuario.id,
        autor: usuario.nombre,
        mensaje,
      });
      setComentarios((actuales) => [comentarioCreado, ...actuales]);
      setTextoComentario('');
    } catch (error) {
      const mensajeError =
        error.response?.data?.mensaje ||
        'No se pudo publicar el comentario. Inténtalo nuevamente.';
      window.alert(mensajeError);
    } finally {
      setEnviandoComentario(false);
    }
  };

  return (
    <div className="pagina-producto">
      <main>
        <div className="navegacion-volver">
          <Link to="/productos" className="btn-volver">
            ← Volver al Catálogo
          </Link>
        </div>

        <DetalleProducto
          producto={producto}
          cantidad={cantidad}
          incrementar={incrementar}
          decrementar={decrementar}
          totalFormateado={totalFormateado}
          agregado={agregado}
          agregarAlCarrito={agregarAlCarrito}
        />

        <ComentariosProducto
          usuario={usuario}
          textoComentario={textoComentario}
          setTextoComentario={setTextoComentario}
          agregarComentario={agregarComentario}
          comentarios={comentarios}
          cargandoComentarios={cargandoComentarios}
          errorComentarios={errorComentarios}
          enviandoComentario={enviandoComentario}
        />
      </main>
    </div>
  );
}

export default Producto;