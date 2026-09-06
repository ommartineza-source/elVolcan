document.addEventListener('DOMContentLoaded', () => {

    // 1. BASE DE DATOS DE PRODUCTOS
    const baseDeDatos = {
        '5kg': {
            pesoCarga: '5 Kg',
            titulo: 'Cilindro de Gas Licuado 5 Kg',
            precio: '$10.500',
            imagen: 'imagenes/cilindro-gas-normal-5-kg-1.jpg',
            descripcion: 'Ideal para cocinillas, camping o consumos menores de alta movilidad.'
        },
        '11kg': {
            pesoCarga: '11 Kg',
            titulo: 'Cilindro de Gas Licuado 11 Kg',
            precio: '$17.500',
            imagen: 'imagenes/cilindro-gas-normal-11-kg.jpg',
            descripcion: 'Formato tradicional para cocinas de uso diario en departamentos y casas.'
        },
        '15kg': {
            pesoCarga: '15 Kg',
            titulo: 'Cilindro de Gas Licuado 15 Kg',
            precio: '$23.000',
            imagen: 'imagenes/cilindro-gas-normal-15-kg.jpg',
            descripcion: 'El formato de 15 Kg es la solución ideal para el consumo del hogar: calefacción de grandes espacios, cocina y agua caliente.'
        }
    };

    // 2. CAPTURA DEL ID Y OBTENCIÓN DEL PRODUCTO ACTIVO
    const parametros = new URLSearchParams(window.location.search);
    let productoId = parametros.get('id') || localStorage.getItem('productoSeleccionado') || '15kg';
    const prod = baseDeDatos[productoId] || baseDeDatos['15kg'];

    // 3. ACTUALIZACIÓN DEL HTML INICIAL
    const imgEl = document.getElementById('productoImg');
    const tituloEl = document.getElementById('productoTitulo');
    const precioUnitarioEl = document.getElementById('productoPrecio');
    const descEl = document.getElementById('productoDescripcion');
    const precioTotalEl = document.getElementById('precioTotal');

    if (imgEl) {
        imgEl.src = prod.imagen;
        imgEl.alt = prod.titulo;
    }
    if (tituloEl) tituloEl.textContent = prod.titulo;
    document.title = `Gas El Volcán | ${prod.titulo}`;
    const pesoCargaEl = document.getElementById('productoPesoCarga');
    if (pesoCargaEl) pesoCargaEl.textContent = prod.pesoCarga;
    if (precioUnitarioEl) precioUnitarioEl.textContent = prod.precio;
    if (descEl) descEl.textContent = prod.descripcion;
    if (precioTotalEl) precioTotalEl.textContent = prod.precio;

    // 4. CONTROL DE CANTIDAD Y CÁLCULO DE PRECIO TOTAL
    const btnRestar = document.getElementById('btnRestar');
    const btnSumar = document.getElementById('btnSumar');
    const cantidadInput = document.getElementById('cantidadInput');

    // Extraer valor numérico limpio del precio (ej: "$27.900" -> 27900)
    const precioUnitario = parseInt(prod.precio.replace(/[^0-9]/g, ''), 10);

    const actualizarPrecioTotal = () => {
        if (!cantidadInput || !precioTotalEl) return;
        const cantidad = parseInt(cantidadInput.value, 10);
        const total = precioUnitario * cantidad;
        precioTotalEl.textContent = `$${total.toLocaleString('es-CL')}`;
    };

    if (btnSumar && cantidadInput) {
        btnSumar.addEventListener('click', () => {
            let cantidad = parseInt(cantidadInput.value, 10);
            if (cantidad < 10) {
                cantidadInput.value = cantidad + 1;
                actualizarPrecioTotal();
            }
        });
    }

    if (btnRestar && cantidadInput) {
        btnRestar.addEventListener('click', () => {
            let cantidad = parseInt(cantidadInput.value, 10);
            if (cantidad > 1) {
                cantidadInput.value = cantidad - 1;
                actualizarPrecioTotal();
            }
        });
    }

    // 5. BOTÓN AÑADIR AL CARRO
    const btnAgregarCarro = document.getElementById('btnAgregarCarro');
    if (btnAgregarCarro) {
        btnAgregarCarro.addEventListener('click', () => {
            btnAgregarCarro.textContent = '✔ ¡Añadido al Carro!';
            btnAgregarCarro.style.backgroundColor = '#1b4d1f';
            
            setTimeout(() => {
                btnAgregarCarro.textContent = '🛒 Añadir al Carro';
                btnAgregarCarro.style.backgroundColor = 'var(--color-primario)';
            }, 2000);
        });
    }

    // 6. SISTEMA DE COMENTARIOS ANONIMOS POR PRODUCTO
    const formComentario = document.getElementById('formComentario');
    const listaComentarios = document.getElementById('listaComentarios');
    const textoComentario = document.getElementById('textoComentario');
    const claveComentarios = `comentarios_${Object.prototype.hasOwnProperty.call(baseDeDatos, productoId) ? productoId : '15kg'}`;
    let comentarios = [];

    try {
        const guardados = JSON.parse(localStorage.getItem(claveComentarios) || '[]');
        if (Array.isArray(guardados)) {
            comentarios = guardados.filter(item => item &&
                typeof item.mensaje === 'string' && item.mensaje.trim() &&
                typeof item.fecha === 'string');
        }
    } catch (error) {
        console.warn('No se pudieron cargar los comentarios guardados.', error);
    }

    function renderizarComentarios() {
        if (!listaComentarios) return;
        listaComentarios.replaceChildren();

        if (comentarios.length === 0) {
            const aviso = document.createElement('p');
            aviso.className = 'sin-comentarios';
            aviso.textContent = 'No hay comentarios aún. ¡Sé el primero en opinar!';
            listaComentarios.appendChild(aviso);
            return;
        }

        comentarios.forEach((item) => {
            const card = document.createElement('div');
            card.className = 'tarjeta-comentario';
            const encabezado = document.createElement('div');
            encabezado.className = 'comentario-header';
            const autor = document.createElement('strong');
            autor.textContent = 'Anónimo';
            const fecha = document.createElement('span');
            fecha.className = 'comentario-fecha';
            fecha.textContent = item.fecha;
            const mensaje = document.createElement('p');
            mensaje.className = 'comentario-texto';
            mensaje.textContent = item.mensaje;
            mensaje.style.whiteSpace = 'pre-wrap';
            encabezado.append(autor, fecha);
            card.append(encabezado, mensaje);
            listaComentarios.appendChild(card);
        });
    }

    if (formComentario && textoComentario && listaComentarios) {
        formComentario.addEventListener('submit', (e) => {
            e.preventDefault();
            const mensaje = textoComentario.value.trim();
            if (!mensaje) {
                textoComentario.setCustomValidity('Escribe un comentario antes de publicarlo.');
                textoComentario.reportValidity();
                return;
            }

            const actualizados = [{
                mensaje,
                fecha: new Date().toLocaleDateString('es-CL')
            }, ...comentarios];

            try {
                localStorage.setItem(claveComentarios, JSON.stringify(actualizados));
            } catch (error) {
                alert('No se pudo guardar el comentario. Revisa que el almacenamiento del navegador esté disponible e inténtalo otra vez.');
                return;
            }

            comentarios = actualizados;
            renderizarComentarios();
            formComentario.reset();
        });
        textoComentario.addEventListener('input', () => textoComentario.setCustomValidity(''));
        renderizarComentarios();
    }
});
