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
    // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
    // puede modificarse. querySelector(selector) obtiene la primera coincidencia de un selector CSS o null.
    const form = document.querySelector('.form-login');

    // Registra la función para el evento submit: se dispara al intentar enviar el formulario; e representa ese evento.
    form.addEventListener('submit', (e) => {
        // preventDefault() cancela la acción predeterminada del evento, como enviar el formulario o seguir un enlace.
        e.preventDefault();
        // Ejecuta la limpieza antes de la nueva validación para no acumular mensajes.
        limpiarErrores();

        // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
        // puede modificarse. document.getElementById(id) obtiene el elemento con ese id o null si no
        // existe. trim() devuelve el texto sin espacios ni saltos de línea en sus extremos. value lee o
        // escribe el valor actual de un campo; incluso en type=number se maneja como texto al leerlo.
        const email = document.getElementById('email').value.trim();
        // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
        // puede modificarse. document.getElementById(id) obtiene el elemento con ese id o null si no
        // existe. value lee o escribe el valor actual de un campo; incluso en type=number se maneja como
        // texto al leerlo.
        const password = document.getElementById('password').value;

        // 1. Obtener los usuarios registrados desde localStorage
        // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
        // puede modificarse. localStorage.getItem(clave) lee texto persistido para este origen del
        // navegador o devuelve null si la clave no existe.
        const usuarioGuardado = localStorage.getItem('usuarioRegistrado'); // Objeto de un único usuario serializado como JSON.
        // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
        // puede modificarse. localStorage.getItem(clave) lee texto persistido para este origen del
        // navegador o devuelve null si la clave no existe.
        const usuariosGuardados = localStorage.getItem('usuariosRegistrados'); // Array de usuarios

        // Declara una variable con let porque su valor puede reasignarse durante la ejecución.
        let listaUsuarios = [];

        // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera.
        if (usuariosGuardados) {
            // JSON.parse() convierte texto JSON en un objeto o arreglo y lanza una excepción si el formato es inválido.
            listaUsuarios = JSON.parse(usuariosGuardados);
        // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera.
        } else if (usuarioGuardado) {
            // Compatibilidad por si tenías guardado solo un usuario anteriormente
            // JSON.parse() convierte texto JSON en un objeto o arreglo y lanza una excepción si el formato
            // es inválido. push() agrega el elemento al final del arreglo existente.
            listaUsuarios.push(JSON.parse(usuarioGuardado));
        // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
        }


        // 2. Buscar si existe el correo ingresado
        // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
        // puede modificarse. === compara valor y tipo sin convertirlos. find() devuelve el primer usuario
        // para el que la función de búsqueda retorna true, o undefined si ninguno coincide. toLowerCase()
        // convierte a minúsculas para comparar correos sin distinguir mayúsculas.
        const usuarioEncontrado = listaUsuarios.find(u => u.email.toLowerCase() === email.toLowerCase());

        // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera. ! niega
        // el valor lógico; por ejemplo !mensaje detecta una cadena vacía.
        if (!usuarioEncontrado) {
            // Llama a la función auxiliar con el id del campo y la explicación que verá el usuario.
            mostrarError('email', 'El correo no está registrado.');
            // Termina inmediatamente esta ejecución de la función, sin devolver un valor explícito; evita
            // continuar con datos inválidos o trabajo innecesario.
            return;
        // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
        }

        // 3. Validar si la contraseña coincide
        // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera. !==
        // comprueba desigualdad estricta, sin conversiones automáticas.
        if (usuarioEncontrado.password !== password) {
            // Llama a la función auxiliar con el id del campo y la explicación que verá el usuario.
            mostrarError('password', 'La contraseña es incorrecta.');
            // Termina inmediatamente esta ejecución de la función, sin devolver un valor explícito; evita
            // continuar con datos inválidos o trabajo innecesario.
            return;
        // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
        }

        // 4. Iniciar sesión: Guardar el estado activo para la navegación
        // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
        // puede modificarse.
        const sesionActiva = {
            // Las comillas invertidas delimitan una plantilla de texto; ${expresión} inserta el resultado
            // de una expresión.
            nombre: `${usuarioEncontrado.nombre} ${usuarioEncontrado.apellido}`,
            // Define la propiedad email del objeto: a la izquierda está la clave y a la derecha su valor;
            // la coma separa propiedades.
            email: usuarioEncontrado.email,
            // Define la propiedad direccion del objeto: a la izquierda está la clave y a la derecha su
            // valor; la coma separa propiedades.
            direccion: usuarioEncontrado.direccion,
            // Marca la sesión local como activa con el booleano true; este objeto por sí solo no autentica
            // ante un servidor.
            logueado: true
        // Cierra el objeto o cuerpo de función asignado y termina su declaración con punto y coma.
        };

        // JSON.stringify() convierte el objeto o arreglo a texto JSON para poder almacenarlo.
        // localStorage.setItem(clave, texto) guarda o reemplaza el dato localmente; persiste al cerrar la
        // página y puede fallar si se deniega el almacenamiento o se agota la cuota.
        localStorage.setItem('usuarioActivo', JSON.stringify(sesionActiva));

        // Las comillas invertidas delimitan una plantilla de texto; ${expresión} inserta el resultado de
        // una expresión. alert() abre un cuadro de aviso y espera a que el usuario lo cierre.
        alert(`¡Bienvenido de nuevo, ${usuarioEncontrado.nombre}!`);
        // Asignar window.location.href navega a la página indicada.
        window.location.href = 'index.html';
    // Cierra la función callback con }, termina la llamada que la recibió con ) y finaliza la instrucción con ;.
    });

    // Define mostrarError(idCampo, mensaje): recibe el id del campo y el texto del error, colorea su borde
    // y agrega un span debajo; modifica el DOM y no devuelve un resultado explícito.
    function mostrarError(idCampo, mensaje) {
        // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
        // puede modificarse. document.getElementById(id) obtiene el elemento con ese id o null si no
        // existe.
        const campo = document.getElementById(idCampo);
        // style modifica un estilo en línea del elemento; los nombres compuestos se escriben en camelCase,
        // por ejemplo backgroundColor equivale a background-color.
        campo.style.borderColor = '#e53e3e';
        
        // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
        // puede modificarse. createElement(etiqueta) crea un nodo HTML en memoria; todavía no aparece hasta
        // insertarlo en el documento.
        const mensajeError = document.createElement('span');
        // className asigna las clases CSS al elemento.
        mensajeError.className = 'mensaje-error';
        // style modifica un estilo en línea del elemento; los nombres compuestos se escriben en camelCase,
        // por ejemplo backgroundColor equivale a background-color.
        mensajeError.style.color = '#e53e3e';
        // style modifica un estilo en línea del elemento; los nombres compuestos se escriben en camelCase,
        // por ejemplo backgroundColor equivale a background-color.
        mensajeError.style.fontSize = '0.8rem';
        // style modifica un estilo en línea del elemento; los nombres compuestos se escriben en camelCase,
        // por ejemplo backgroundColor equivale a background-color.
        mensajeError.style.marginTop = '4px';
        // innerText actualiza el texto visible del elemento.
        mensajeError.innerText = mensaje;
        
        // appendChild(nodo) incorpora ese nodo al final del contenedor. parentElement obtiene el contenedor
        // padre del campo para colocar el error junto a él.
        campo.parentElement.appendChild(mensajeError);
    // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
    }

    // Define limpiarErrores(): sin parámetros, elimina los mensajes anteriores y restablece el borde de
    // todos los inputs; se llama antes de validar de nuevo.
    function limpiarErrores() {
        // querySelectorAll(selector) obtiene todos los elementos coincidentes en una NodeList. forEach()
        // ejecuta la función indicada una vez por cada elemento; no crea un nuevo arreglo. remove() retira
        // ese elemento del documento.
        document.querySelectorAll('.mensaje-error').forEach(el => el.remove());
        // querySelectorAll(selector) obtiene todos los elementos coincidentes en una NodeList. forEach()
        // ejecuta la función indicada una vez por cada elemento; no crea un nuevo arreglo.
        document.querySelectorAll('.campo-grupo input').forEach(input => {
            // style modifica un estilo en línea del elemento; los nombres compuestos se escriben en
            // camelCase, por ejemplo backgroundColor equivale a background-color.
            input.style.borderColor = '#ccc';
        // Cierra la función callback con }, termina la llamada que la recibió con ) y finaliza la instrucción con ;.
        });
    // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
    }
// Cierra la función callback con }, termina la llamada que la recibió con ) y finaliza la instrucción con ;.
});