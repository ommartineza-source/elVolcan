import InformacionPerfil from '../components/InformacionPerfil.jsx';
import MisPedidos from '../components/MisPedidos.jsx';

export default function MiPerfil({ usuario, onCerrarSesion, productos = [] }) {
  return (
    <main className="perfil-main">
      <div className="perfil-presentacion">
        <h1>Mi perfil</h1>
        <p>Los datos de tu cuenta.</p>
      </div>

      <InformacionPerfil usuario={usuario} onCerrarSesion={onCerrarSesion} />

      {usuario?.rol === 'CLIENTE' && (
        <MisPedidos usuario={usuario} productos={productos} />
      )}
    </main>
  );
}