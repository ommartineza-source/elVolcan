import TarjetaComentario from './TarjetaComentario.jsx';

function ListaComentarios({ comentarios }) {
  if (comentarios.length === 0) {
    return (
      <div className="lista-comentarios">
        <p className="sin-comentarios">
          No hay comentarios aún. ¡Sé el primero en opinar!
        </p>
      </div>
    );
  }

  return (
    <div className="lista-comentarios">
      {comentarios.map((comentario, index) => (
        <TarjetaComentario
          key={comentario.id ?? index}
          comentario={comentario}
        />
      ))}
    </div>
  );
}

export default ListaComentarios;