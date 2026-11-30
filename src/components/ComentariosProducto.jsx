import { Link } from 'react-router-dom';
import FormularioComentario from './FormularioComentario.jsx';
import ListaComentarios from './ListaComentarios.jsx';

export default function ComentariosProducto({
  usuario,
  textoComentario,
  setTextoComentario,
  agregarComentario,
  comentarios,
  cargandoComentarios,
  errorComentarios,
  enviandoComentario,
}) {
  const esCliente = usuario?.rol === 'CLIENTE';

  return (
    <section className="seccion-comentarios">
      <h2>Opiniones y Comentarios de Clientes</h2>

      {esCliente && (
        <FormularioComentario
          texto={textoComentario}
          onCambiarTexto={setTextoComentario}
          onEnviar={agregarComentario}
          enviando={enviandoComentario}
        />
      )}

      {!usuario && (
        <p className="sin-comentarios">
          <Link to="/login">Inicia sesión como cliente</Link> para dejar un comentario.
        </p>
      )}

      {usuario && !esCliente && (
        <p className="sin-comentarios">
          Solo las cuentas de clientes pueden publicar comentarios.
        </p>
      )}

      {cargandoComentarios && <p className="sin-comentarios">Cargando comentarios...</p>}
      {!cargandoComentarios && errorComentarios && (
        <p className="sin-comentarios">{errorComentarios}</p>
      )}
      {!cargandoComentarios && !errorComentarios && (
        <ListaComentarios comentarios={comentarios} />
      )}
    </section>
  );
}