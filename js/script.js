/*
   Guía de lectura: los comentarios explican el código y no se ejecutan. DOM es el árbol de elementos HTML.
   Los objetos agrupan propiedades clave: valor; los arreglos agrupan elementos ordenados. Las llaves
   delimitan objetos o bloques según el contexto. Este proyecto usa almacenamiento del navegador, sin
   conexión a una base de datos remota.
*/
// Espera a que el navegador termine de analizar el HTML antes de buscar sus elementos. addEventListener
// registra una función callback; () => { es una función flecha sin parámetros, ejecutada al ocurrir
// DOMContentLoaded, no al registrarla. No espera necesariamente a imágenes o videos.
document.addEventListener('DOMContentLoaded', () => {

    // 1. BASE DE DATOS DE PRODUCTOS
    // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
    // puede modificarse.
    const baseDeDatos = {
        // Define la propiedad '5kg' del objeto: a la izquierda está la clave y a la derecha su valor; la
        // coma separa propiedades.
        '5kg': {
            // Define la propiedad pesoCarga del objeto: a la izquierda está la clave y a la derecha su
            // valor; la coma separa propiedades.
            pesoCarga: '5 Kg',
            // Define la propiedad titulo del objeto: a la izquierda está la clave y a la derecha su valor;
            // la coma separa propiedades.
            titulo: 'Cilindro de Gas Licuado 5 Kg',
            // Define la propiedad precio del objeto: a la izquierda está la clave y a la derecha su valor;
            // la coma separa propiedades.
            precio: '$10.500',
            // Define la propiedad imagen del objeto: a la izquierda está la clave y a la derecha su valor;
            // la coma separa propiedades.
            imagen: 'imagenes/cilindro-gas-normal-5-kg-1.jpg',
            // Define la propiedad descripcion del objeto: a la izquierda está la clave y a la derecha su
            // valor; la coma separa propiedades.
            descripcion: 'Ideal para cocinillas, camping o consumos menores de alta movilidad.'
        // Cierra este objeto y la coma separa la siguiente propiedad del objeto contenedor.
        },
        // Define la propiedad '11kg' del objeto: a la izquierda está la clave y a la derecha su valor; la
        // coma separa propiedades.
        '11kg': {
            // Define la propiedad pesoCarga del objeto: a la izquierda está la clave y a la derecha su
            // valor; la coma separa propiedades.
            pesoCarga: '11 Kg',
            // Define la propiedad titulo del objeto: a la izquierda está la clave y a la derecha su valor;
            // la coma separa propiedades.
            titulo: 'Cilindro de Gas Licuado 11 Kg',
            // Define la propiedad precio del objeto: a la izquierda está la clave y a la derecha su valor;
            // la coma separa propiedades.
            precio: '$17.500',
            // Define la propiedad imagen del objeto: a la izquierda está la clave y a la derecha su valor;
            // la coma separa propiedades.
            imagen: 'imagenes/cilindro-gas-normal-11-kg.jpg',
            // Define la propiedad descripcion del objeto: a la izquierda está la clave y a la derecha su
            // valor; la coma separa propiedades.
            descripcion: 'Formato tradicional para cocinas de uso diario en departamentos y casas.'
        // Cierra este objeto y la coma separa la siguiente propiedad del objeto contenedor.
        },
        // Define la propiedad '15kg' del objeto: a la izquierda está la clave y a la derecha su valor; la
        // coma separa propiedades.
        '15kg': {
            // Define la propiedad pesoCarga del objeto: a la izquierda está la clave y a la derecha su
            // valor; la coma separa propiedades.
            pesoCarga: '15 Kg',
            // Define la propiedad titulo del objeto: a la izquierda está la clave y a la derecha su valor;
            // la coma separa propiedades.
            titulo: 'Cilindro de Gas Licuado 15 Kg',
            // Define la propiedad precio del objeto: a la izquierda está la clave y a la derecha su valor;
            // la coma separa propiedades.
            precio: '$23.000',
            // Define la propiedad imagen del objeto: a la izquierda está la clave y a la derecha su valor;
            // la coma separa propiedades.
            imagen: 'imagenes/cilindro-gas-normal-15-kg.jpg',
            // Define la propiedad descripcion del objeto: a la izquierda está la clave y a la derecha su
            // valor; la coma separa propiedades.
            descripcion: 'El formato de 15 Kg es la solución ideal para el consumo del hogar: calefacción de grandes espacios, cocina y agua caliente.'
        // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
        }
    // Cierra el objeto o cuerpo de función asignado y termina su declaración con punto y coma.
    };

    // 2. CAPTURA DEL ID Y OBTENCIÓN DEL PRODUCTO ACTIVO
    // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
    // puede modificarse. URLSearchParams interpreta window.location.search, la parte de la URL que empieza
    // con ?; permite obtener id sin separar manualmente la cadena.
    const parametros = new URLSearchParams(window.location.search);
    // Declara una variable con let porque su valor puede reasignarse durante la ejecución. || elige la
    // primera alternativa verdadera o no vacía; evalúa la siguiente solo si la anterior es falsy, como null
    // o una cadena vacía. get("id") lee el producto solicitado; se intenta luego productoSeleccionado en
    // localStorage y finalmente 15kg como valor predeterminado. localStorage.getItem(clave) lee texto
    // persistido para este origen del navegador o devuelve null si la clave no existe.
    let productoId = parametros.get('id') || localStorage.getItem('productoSeleccionado') || '15kg';
    // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
    // puede modificarse. || elige la primera alternativa verdadera o no vacía; evalúa la siguiente solo si
    // la anterior es falsy, como null o una cadena vacía. Accede al producto por su clave entre corchetes;
    // si no hay un valor verdadero usa los datos de 15kg.
    const prod = baseDeDatos[productoId] || baseDeDatos['15kg'];

    // 3. ACTUALIZACIÓN DEL HTML INICIAL
    // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
    // puede modificarse. document.getElementById(id) obtiene el elemento con ese id o null si no existe.
    const imgEl = document.getElementById('productoImg');
    // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
    // puede modificarse. document.getElementById(id) obtiene el elemento con ese id o null si no existe.
    const tituloEl = document.getElementById('productoTitulo');
    // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
    // puede modificarse. document.getElementById(id) obtiene el elemento con ese id o null si no existe.
    const precioUnitarioEl = document.getElementById('productoPrecio');
    // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
    // puede modificarse. document.getElementById(id) obtiene el elemento con ese id o null si no existe.
    const descEl = document.getElementById('productoDescripcion');
    // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
    // puede modificarse. document.getElementById(id) obtiene el elemento con ese id o null si no existe.
    const precioTotalEl = document.getElementById('precioTotal');

    // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera.
    if (imgEl) {
        // Cambia la ruta de la imagen al archivo del producto activo.
        imgEl.src = prod.imagen;
        // Cambia la descripción alternativa de la imagen para que corresponda al producto activo.
        imgEl.alt = prod.titulo;
    // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
    }
    // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera. textContent
    // escribe texto sin interpretarlo como HTML, por lo que los comentarios del usuario no se ejecutan como
    // etiquetas o scripts.
    if (tituloEl) tituloEl.textContent = prod.titulo;
    // Actualiza el título de la pestaña con el producto seleccionado. Las comillas invertidas delimitan una
    // plantilla de texto; ${expresión} inserta el resultado de una expresión.
    document.title = `Gas El Volcán | ${prod.titulo}`;
    // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
    // puede modificarse. document.getElementById(id) obtiene el elemento con ese id o null si no existe.
    const pesoCargaEl = document.getElementById('productoPesoCarga');
    // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera. textContent
    // escribe texto sin interpretarlo como HTML, por lo que los comentarios del usuario no se ejecutan como
    // etiquetas o scripts.
    if (pesoCargaEl) pesoCargaEl.textContent = prod.pesoCarga;
    // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera. textContent
    // escribe texto sin interpretarlo como HTML, por lo que los comentarios del usuario no se ejecutan como
    // etiquetas o scripts.
    if (precioUnitarioEl) precioUnitarioEl.textContent = prod.precio;
    // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera. textContent
    // escribe texto sin interpretarlo como HTML, por lo que los comentarios del usuario no se ejecutan como
    // etiquetas o scripts.
    if (descEl) descEl.textContent = prod.descripcion;
    // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera. textContent
    // escribe texto sin interpretarlo como HTML, por lo que los comentarios del usuario no se ejecutan como
    // etiquetas o scripts.
    if (precioTotalEl) precioTotalEl.textContent = prod.precio;

    // 4. CONTROL DE CANTIDAD Y CÁLCULO DE PRECIO TOTAL
    // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
    // puede modificarse. document.getElementById(id) obtiene el elemento con ese id o null si no existe.
    const btnRestar = document.getElementById('btnRestar');
    // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
    // puede modificarse. document.getElementById(id) obtiene el elemento con ese id o null si no existe.
    const btnSumar = document.getElementById('btnSumar');
    // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
    // puede modificarse. document.getElementById(id) obtiene el elemento con ese id o null si no existe.
    const cantidadInput = document.getElementById('cantidadInput');

    // Extraer valor numérico limpio del precio (ej: "$27.900" -> 27900)
    // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
    // puede modificarse. parseInt(valor, 10) interpreta el texto como entero decimal; 10 indica la base
    // numérica. replace(/[^0-9]/g, "") elimina globalmente todos los caracteres que no sean dígitos:
    // convierte por ejemplo "$23.000" en "23000".
    const precioUnitario = parseInt(prod.precio.replace(/[^0-9]/g, ''), 10);

    // Define actualizarPrecioTotal como función flecha sin parámetros: lee la cantidad, multiplica por el
    // precio unitario y actualiza el total visible; usa variables del ámbito exterior.
    const actualizarPrecioTotal = () => {
        // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera. || elige
        // la primera alternativa verdadera o no vacía; evalúa la siguiente solo si la anterior es falsy,
        // como null o una cadena vacía. ! niega el valor lógico; por ejemplo !mensaje detecta una cadena
        // vacía.
        if (!cantidadInput || !precioTotalEl) return;
        // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
        // puede modificarse. value lee o escribe el valor actual de un campo; incluso en type=number se
        // maneja como texto al leerlo. parseInt(valor, 10) interpreta el texto como entero decimal; 10
        // indica la base numérica.
        const cantidad = parseInt(cantidadInput.value, 10);
        // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
        // puede modificarse. El operador * multiplica el precio de un cilindro por el número de unidades.
        const total = precioUnitario * cantidad;
        // Las comillas invertidas delimitan una plantilla de texto; ${expresión} inserta el resultado de
        // una expresión. toLocaleString("es-CL") formatea el número con los separadores usados en Chile.
        // textContent escribe texto sin interpretarlo como HTML, por lo que los comentarios del usuario no
        // se ejecutan como etiquetas o scripts.
        precioTotalEl.textContent = `$${total.toLocaleString('es-CL')}`;
    // Cierra el objeto o cuerpo de función asignado y termina su declaración con punto y coma.
    };

    // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera. && exige que
    // ambas partes sean verdaderas y deja de evaluar al encontrar una falsa; comprobar primero un nodo
    // evita acceder a propiedades de null.
    if (btnSumar && cantidadInput) {
        // Registra la función para el evento click: se dispara al activar el control; el cuerpo se ejecuta
        // en cada activación.
        btnSumar.addEventListener('click', () => {
            // Declara una variable con let porque su valor puede reasignarse durante la ejecución. value
            // lee o escribe el valor actual de un campo; incluso en type=number se maneja como texto al
            // leerlo. parseInt(valor, 10) interpreta el texto como entero decimal; 10 indica la base
            // numérica.
            let cantidad = parseInt(cantidadInput.value, 10);
            // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera.
            // Permite aumentar solo hasta diez cilindros.
            if (cantidad < 10) {
                // Suma una unidad a la cantidad actual. value lee o escribe el valor actual de un campo;
                // incluso en type=number se maneja como texto al leerlo.
                cantidadInput.value = cantidad + 1;
                // Recalcula y presenta el total después del cambio de cantidad.
                actualizarPrecioTotal();
            // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
            }
        // Cierra la función callback con }, termina la llamada que la recibió con ) y finaliza la instrucción con ;.
        });
    // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
    }

    // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera. && exige que
    // ambas partes sean verdaderas y deja de evaluar al encontrar una falsa; comprobar primero un nodo
    // evita acceder a propiedades de null.
    if (btnRestar && cantidadInput) {
        // Registra la función para el evento click: se dispara al activar el control; el cuerpo se ejecuta
        // en cada activación.
        btnRestar.addEventListener('click', () => {
            // Declara una variable con let porque su valor puede reasignarse durante la ejecución. value
            // lee o escribe el valor actual de un campo; incluso en type=number se maneja como texto al
            // leerlo. parseInt(valor, 10) interpreta el texto como entero decimal; 10 indica la base
            // numérica.
            let cantidad = parseInt(cantidadInput.value, 10);
            // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera.
            // Permite disminuir sin bajar de un cilindro.
            if (cantidad > 1) {
                // Resta una unidad a la cantidad actual. value lee o escribe el valor actual de un campo;
                // incluso en type=number se maneja como texto al leerlo.
                cantidadInput.value = cantidad - 1;
                // Recalcula y presenta el total después del cambio de cantidad.
                actualizarPrecioTotal();
            // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
            }
        // Cierra la función callback con }, termina la llamada que la recibió con ) y finaliza la instrucción con ;.
        });
    // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
    }

    // 5. BOTÓN AÑADIR AL CARRO Simula una confirmación visual; no crea ni guarda un carrito de compras.
    // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
    // puede modificarse. document.getElementById(id) obtiene el elemento con ese id o null si no existe.
    const btnAgregarCarro = document.getElementById('btnAgregarCarro');
    // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera.
    if (btnAgregarCarro) {
        // Registra la función para el evento click: se dispara al activar el control; el cuerpo se ejecuta
        // en cada activación.
        btnAgregarCarro.addEventListener('click', () => {
            // textContent escribe texto sin interpretarlo como HTML, por lo que los comentarios del usuario
            // no se ejecutan como etiquetas o scripts.
            btnAgregarCarro.textContent = '✔ ¡Añadido al Carro!';
            // style modifica un estilo en línea del elemento; los nombres compuestos se escriben en
            // camelCase, por ejemplo backgroundColor equivale a background-color.
            btnAgregarCarro.style.backgroundColor = '#1b4d1f';
            
            // Programa un callback para restaurar el botón tras el plazo indicado más abajo; no bloquea la página.
            setTimeout(() => {
                // textContent escribe texto sin interpretarlo como HTML, por lo que los comentarios del
                // usuario no se ejecutan como etiquetas o scripts.
                btnAgregarCarro.textContent = '🛒 Añadir al Carro';
                // style modifica un estilo en línea del elemento; los nombres compuestos se escriben en
                // camelCase, por ejemplo backgroundColor equivale a background-color.
                btnAgregarCarro.style.backgroundColor = 'var(--color-primario)';
            // Cierra el callback y fija el retraso mínimo en 2000 milisegundos (2 segundos); el navegador
            // puede ejecutarlo más tarde si está ocupado.
            }, 2000);
        // Cierra la función callback con }, termina la llamada que la recibió con ) y finaliza la instrucción con ;.
        });
    // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
    }

    // 6. SISTEMA DE COMENTARIOS ANONIMOS POR PRODUCTO
    // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
    // puede modificarse. document.getElementById(id) obtiene el elemento con ese id o null si no existe.
    const formComentario = document.getElementById('formComentario');
    // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
    // puede modificarse. document.getElementById(id) obtiene el elemento con ese id o null si no existe.
    const listaComentarios = document.getElementById('listaComentarios');
    // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
    // puede modificarse. document.getElementById(id) obtiene el elemento con ese id o null si no existe.
    const textoComentario = document.getElementById('textoComentario');
    // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
    // puede modificarse. Las comillas invertidas delimitan una plantilla de texto; ${expresión} inserta el
    // resultado de una expresión. hasOwnProperty.call(baseDeDatos, productoId) verifica que el
    // identificador sea una propiedad propia del catálogo antes de construir la clave de comentarios.
    const claveComentarios = `comentarios_${Object.prototype.hasOwnProperty.call(baseDeDatos, productoId) ? productoId : '15kg'}`;
    // Declara una variable con let porque su valor puede reasignarse durante la ejecución.
    let comentarios = [];

    // Inicia una operación protegida: si una instrucción lanza una excepción, la ejecución pasa a catch.
    try {
        // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
        // puede modificarse. || elige la primera alternativa verdadera o no vacía; evalúa la siguiente solo
        // si la anterior es falsy, como null o una cadena vacía. JSON.parse() convierte texto JSON en un
        // objeto o arreglo y lanza una excepción si el formato es inválido. localStorage.getItem(clave) lee
        // texto persistido para este origen del navegador o devuelve null si la clave no existe.
        const guardados = JSON.parse(localStorage.getItem(claveComentarios) || '[]');
        // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera.
        // Array.isArray() comprueba que el dato recuperado sea realmente un arreglo.
        if (Array.isArray(guardados)) {
            // && exige que ambas partes sean verdaderas y deja de evaluar al encontrar una falsa; comprobar
            // primero un nodo evita acceder a propiedades de null. Descarta entradas corruptas; las dos
            // líneas siguientes completan las comprobaciones de mensaje y fecha. filter() construye un
            // nuevo arreglo solo con los elementos que cumplen la condición.
            comentarios = guardados.filter(item => item &&
                // && exige que ambas partes sean verdaderas y deja de evaluar al encontrar una falsa;
                // comprobar primero un nodo evita acceder a propiedades de null. === compara valor y tipo
                // sin convertirlos. trim() devuelve el texto sin espacios ni saltos de línea en sus
                // extremos. typeof verifica el tipo del valor; aquí exige cadenas para los datos del
                // comentario.
                typeof item.mensaje === 'string' && item.mensaje.trim() &&
                // === compara valor y tipo sin convertirlos. typeof verifica el tipo del valor; aquí exige
                // cadenas para los datos del comentario.
                typeof item.fecha === 'string');
        // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
        }
    // Captura en error la excepción producida dentro de try para tratar el fallo de lectura o escritura sin
    // seguir por la ruta de éxito.
    } catch (error) {
        // console.warn() registra una advertencia y el error en las herramientas de desarrollo.
        console.warn('No se pudieron cargar los comentarios guardados.', error);
    // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
    }

    // Define renderizarComentarios(): reconstruye la lista desde el arreglo comentarios, muestra un aviso
    // si está vacío y crea nodos con texto seguro si hay opiniones; no recibe argumentos ni devuelve un
    // valor explícito.
    function renderizarComentarios() {
        // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera. ! niega
        // el valor lógico; por ejemplo !mensaje detecta una cadena vacía.
        if (!listaComentarios) return;
        // replaceChildren() sin argumentos elimina todos los hijos antes de reconstruir la lista.
        listaComentarios.replaceChildren();

        // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera. ===
        // compara valor y tipo sin convertirlos.
        if (comentarios.length === 0) {
            // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado
            // sí puede modificarse. createElement(etiqueta) crea un nodo HTML en memoria; todavía no
            // aparece hasta insertarlo en el documento.
            const aviso = document.createElement('p');
            // className asigna las clases CSS al elemento.
            aviso.className = 'sin-comentarios';
            // textContent escribe texto sin interpretarlo como HTML, por lo que los comentarios del usuario
            // no se ejecutan como etiquetas o scripts.
            aviso.textContent = 'No hay comentarios aún. ¡Sé el primero en opinar!';
            // appendChild(nodo) incorpora ese nodo al final del contenedor.
            listaComentarios.appendChild(aviso);
            // Termina inmediatamente esta ejecución de la función, sin devolver un valor explícito; evita
            // continuar con datos inválidos o trabajo innecesario.
            return;
        // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
        }

        // forEach() ejecuta la función indicada una vez por cada elemento; no crea un nuevo arreglo.
        comentarios.forEach((item) => {
            // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado
            // sí puede modificarse. createElement(etiqueta) crea un nodo HTML en memoria; todavía no
            // aparece hasta insertarlo en el documento.
            const card = document.createElement('div');
            // className asigna las clases CSS al elemento.
            card.className = 'tarjeta-comentario';
            // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado
            // sí puede modificarse. createElement(etiqueta) crea un nodo HTML en memoria; todavía no
            // aparece hasta insertarlo en el documento.
            const encabezado = document.createElement('div');
            // className asigna las clases CSS al elemento.
            encabezado.className = 'comentario-header';
            // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado
            // sí puede modificarse. createElement(etiqueta) crea un nodo HTML en memoria; todavía no
            // aparece hasta insertarlo en el documento.
            const autor = document.createElement('strong');
            // textContent escribe texto sin interpretarlo como HTML, por lo que los comentarios del usuario
            // no se ejecutan como etiquetas o scripts.
            autor.textContent = 'Anónimo';
            // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado
            // sí puede modificarse. createElement(etiqueta) crea un nodo HTML en memoria; todavía no
            // aparece hasta insertarlo en el documento.
            const fecha = document.createElement('span');
            // className asigna las clases CSS al elemento.
            fecha.className = 'comentario-fecha';
            // textContent escribe texto sin interpretarlo como HTML, por lo que los comentarios del usuario
            // no se ejecutan como etiquetas o scripts.
            fecha.textContent = item.fecha;
            // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado
            // sí puede modificarse. createElement(etiqueta) crea un nodo HTML en memoria; todavía no
            // aparece hasta insertarlo en el documento.
            const mensaje = document.createElement('p');
            // className asigna las clases CSS al elemento.
            mensaje.className = 'comentario-texto';
            // textContent escribe texto sin interpretarlo como HTML, por lo que los comentarios del usuario
            // no se ejecutan como etiquetas o scripts.
            mensaje.textContent = item.mensaje;
            // style modifica un estilo en línea del elemento; los nombres compuestos se escriben en
            // camelCase, por ejemplo backgroundColor equivale a background-color. white-space: pre-wrap
            // conserva espacios y saltos de línea del comentario y permite ajustar las líneas al ancho
            // disponible.
            mensaje.style.whiteSpace = 'pre-wrap';
            // append() inserta varios nodos en el orden de los argumentos.
            encabezado.append(autor, fecha);
            // append() inserta varios nodos en el orden de los argumentos.
            card.append(encabezado, mensaje);
            // appendChild(nodo) incorpora ese nodo al final del contenedor.
            listaComentarios.appendChild(card);
        // Cierra la función callback con }, termina la llamada que la recibió con ) y finaliza la instrucción con ;.
        });
    // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
    }

    // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera. && exige que
    // ambas partes sean verdaderas y deja de evaluar al encontrar una falsa; comprobar primero un nodo
    // evita acceder a propiedades de null.
    if (formComentario && textoComentario && listaComentarios) {
        // Registra la función para el evento submit: se dispara al intentar enviar el formulario; e
        // representa ese evento.
        formComentario.addEventListener('submit', (e) => {
            // preventDefault() cancela la acción predeterminada del evento, como enviar el formulario o
            // seguir un enlace.
            e.preventDefault();
            // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado
            // sí puede modificarse. trim() devuelve el texto sin espacios ni saltos de línea en sus
            // extremos. value lee o escribe el valor actual de un campo; incluso en type=number se maneja
            // como texto al leerlo.
            const mensaje = textoComentario.value.trim();
            // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera. !
            // niega el valor lógico; por ejemplo !mensaje detecta una cadena vacía.
            if (!mensaje) {
                // setCustomValidity(mensaje) marca el campo como inválido; una cadena vacía borra ese error
                // personalizado.
                textoComentario.setCustomValidity('Escribe un comentario antes de publicarlo.');
                // reportValidity() solicita al navegador que muestre el mensaje de validación.
                textoComentario.reportValidity();
                // Termina inmediatamente esta ejecución de la función, sin devolver un valor explícito;
                // evita continuar con datos inválidos o trabajo innecesario.
                return;
            // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
            }

            // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado
            // sí puede modificarse.
            const actualizados = [{
                // Propiedad abreviada: mensaje, equivale a mensaje: mensaje, dentro del objeto.
                mensaje,
                // new Date() crea una fecha con el instante actual. toLocaleDateString("es-CL") presenta la
                // fecha siguiendo la configuración regional chilena.
                fecha: new Date().toLocaleDateString('es-CL')
            // El operador spread ... incorpora los comentarios anteriores después del nuevo objeto, de modo
            // que el más reciente queda primero.
            }, ...comentarios];

            // Inicia una operación protegida: si una instrucción lanza una excepción, la ejecución pasa a catch.
            try {
                // JSON.stringify() convierte el objeto o arreglo a texto JSON para poder almacenarlo.
                // localStorage.setItem(clave, texto) guarda o reemplaza el dato localmente; persiste al
                // cerrar la página y puede fallar si se deniega el almacenamiento o se agota la cuota.
                localStorage.setItem(claveComentarios, JSON.stringify(actualizados));
            // Captura en error la excepción producida dentro de try para tratar el fallo de lectura o
            // escritura sin seguir por la ruta de éxito.
            } catch (error) {
                // alert() abre un cuadro de aviso y espera a que el usuario lo cierre.
                alert('No se pudo guardar el comentario. Revisa que el almacenamiento del navegador esté disponible e inténtalo otra vez.');
                // Termina inmediatamente esta ejecución de la función, sin devolver un valor explícito;
                // evita continuar con datos inválidos o trabajo innecesario.
                return;
            // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
            }

            // Reemplaza la lista en memoria solo después de que el guardado local haya tenido éxito.
            comentarios = actualizados;
            // Ejecuta la reconstrucción del listado para mostrar el estado actual del arreglo.
            renderizarComentarios();
            // reset() devuelve los campos del formulario a sus valores iniciales.
            formComentario.reset();
        // Cierra la función callback con }, termina la llamada que la recibió con ) y finaliza la instrucción con ;.
        });
        // Registra la función para el evento input: se dispara al editar el campo; aquí elimina el error
        // personalizado previo. setCustomValidity(mensaje) marca el campo como inválido; una cadena vacía
        // borra ese error personalizado.
        textoComentario.addEventListener('input', () => textoComentario.setCustomValidity(''));
        // Ejecuta la reconstrucción del listado para mostrar el estado actual del arreglo.
        renderizarComentarios();
    // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
    }
// Cierra la función callback con }, termina la llamada que la recibió con ) y finaliza la instrucción con ;.
});
