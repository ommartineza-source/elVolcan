import imgCilindro5 from '../assets/img/cilindro-gas-normal-5-kg-1.jpg';
import imgCilindro11 from '../assets/img/cilindro-gas-normal-11-kg.jpg';
import imgCilindro15 from '../assets/img/cilindro-gas-normal-15-kg.jpg';
import imgMonitoGas from '../assets/img/monito_gas_v2.png';

export const imagenMascota = imgMonitoGas;

const imagenesPorPeso = {
  5: imgCilindro5,
  11: imgCilindro11,
  15: imgCilindro15,
};

export function obtenerImagenProducto(producto) {
  if (
    producto?.imagenUrl &&
    (producto.imagenUrl.startsWith('http://') || producto.imagenUrl.startsWith('https://'))
  ) {
    return producto.imagenUrl;
  }

  return imagenesPorPeso[producto?.pesoCarga] || imgMonitoGas;
}

export function obtenerPrecioNumerico(precio) {
  if (typeof precio === 'number') {
    return precio;
  }

  return parseInt(String(precio || '0').replace(/[^0-9]/g, ''), 10) || 0;
}

export function formatearPrecio(precio) {
  const numero = obtenerPrecioNumerico(precio);
  return `$${numero.toLocaleString('es-CL')}`;
}

export function formatearPeso(pesoCarga) {
  if (typeof pesoCarga === 'number') {
    return `${pesoCarga} Kg`;
  }

  return pesoCarga || '';
}