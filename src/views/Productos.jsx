import GaleriaProductos from '../components/GaleriaProductos.jsx';

function Productos({ productos, cargando, error }) {
  return (
    <main>
      <section className="catalogo-header">
        <span className="eyebrow">Energía para cada día</span>
        <h1>Un formato para cada hogar.</h1>
        <p>
          Selecciona el formato ideal para tu hogar o negocio con despacho
          directo en Chillán y comunas aledañas.
        </p>
      </section>

      {cargando && <p style={{ textAlign: 'center', padding: '2rem' }}>Cargando productos...</p>}
      {!cargando && error && <p style={{ textAlign: 'center', padding: '2rem' }}>{error}</p>}
      {!cargando && !error && productos.length === 0 && (
        <p style={{ textAlign: 'center', padding: '2rem' }}>No hay productos disponibles en este momento.</p>
      )}
      {!cargando && !error && productos.length > 0 && (
        <GaleriaProductos productos={productos} />
      )}
    </main>
  );
}

export default Productos;