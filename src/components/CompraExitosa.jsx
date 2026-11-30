import { Link } from 'react-router-dom';

export default function CompraExitosa({ ventas = [] }) {
  return (
    <section className="compra-exitosa-card" aria-labelledby="titulo-compra-exitosa">
      <svg className="compra-exitosa-icono" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="29" fill="currentColor" opacity=".12" />
        <path d="m19 32 9 9 17-18" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div role="status">
        <h1 id="titulo-compra-exitosa">¡Compra exitosa!</h1>
        <p>
          {ventas.length > 1
            ? `Se registraron ${ventas.length} pedidos correctamente.`
            : 'Gracias por tu pedido.'}
        </p>
      </div>
      <div className="compra-exitosa-acciones">
        <Link to="/mi-perfil" className="btn">Ver mis pedidos</Link>
        <Link to="/" className="btn-volver">Volver al inicio</Link>
      </div>
    </section>
  );
}