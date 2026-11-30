function formatearFechaComentario(fecha) {
  if (!fecha) return '';

  const fechaObj = new Date(fecha);
  if (Number.isNaN(fechaObj.getTime())) {
    return fecha;
  }

  return fechaObj.toLocaleDateString('es-CL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export default function TarjetaComentario({ comentario }) {
  return (
    <div className="tarjeta-comentario">
      {/* Encabezado: autor y fecha */}
      <div className="comentario-header">
        <strong>{comentario.autor}</strong>
        <span className="comentario-fecha">
          {formatearFechaComentario(comentario.fecha)}
        </span>
      </div>

      {/* Mensaje del comentario */}
      <p className="comentario-texto" style={{ whiteSpace: 'pre-wrap' }}>
        {comentario.mensaje}
      </p>
    </div>
  );
}