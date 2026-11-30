function FormularioComentario({ texto, onCambiarTexto, onEnviar, enviando = false }) {
  return (
    <form className="form-comentario" onSubmit={onEnviar}>
      <div className="campo-grupo">
        <label htmlFor="textoComentario">Escribe tu comentario</label>
        <textarea
          id="textoComentario"
          rows="3"
          maxLength={1000}
          placeholder="¿Qué te pareció el servicio o el producto?"
          value={texto}
          onChange={(e) => onCambiarTexto(e.target.value)}
          disabled={enviando}
          required
        />
      </div>

      <button type="submit" className="btn-ingresar" disabled={enviando}>
        {enviando ? 'Publicando...' : 'Publicar Comentario'}
      </button>
    </form>
  );
}

export default FormularioComentario;