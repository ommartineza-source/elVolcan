import DatoPerfil from './DatoPerfil.jsx'

export default function InformacionPerfil({ usuario, onCerrarSesion }) {
  return (
    <section className="perfil-card" aria-labelledby="titulo-perfil">
      <div className="perfil-encabezado">
        <h2 id="titulo-perfil">Información personal</h2>
        <span className="perfil-tipo">{usuario.rol}</span>
      </div>

      <dl className="perfil-datos">
        <DatoPerfil etiqueta="Nombre">{usuario.nombre}</DatoPerfil>
        <DatoPerfil etiqueta="Correo electrónico">{usuario.email}</DatoPerfil>
        <DatoPerfil etiqueta="Tipo de cuenta">{usuario.rol}</DatoPerfil>
      </dl>

      <div className="perfil-acciones">
        <button type="button" className="perfil-cerrar-sesion" onClick={onCerrarSesion}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M9 5H4v14h5M13 8l4 4-4 4M8 12h13" />
          </svg>
          Cerrar sesión
        </button>
      </div>
    </section>
  )
}