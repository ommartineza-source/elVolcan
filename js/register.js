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
        e.preventDefault(); // Previene el envío inmediato para validar
        
        // Limpiar errores previos visualmente
        // Ejecuta la limpieza antes de la nueva validación para no acumular mensajes.
        limpiarErrores();

        // Obtener valores de los campos
        // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
        // puede modificarse. document.getElementById(id) obtiene el elemento con ese id o null si no
        // existe. trim() devuelve el texto sin espacios ni saltos de línea en sus extremos. value lee o
        // escribe el valor actual de un campo; incluso en type=number se maneja como texto al leerlo.
        const nombre = document.getElementById('nombre').value.trim();
        // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
        // puede modificarse. document.getElementById(id) obtiene el elemento con ese id o null si no
        // existe. trim() devuelve el texto sin espacios ni saltos de línea en sus extremos. value lee o
        // escribe el valor actual de un campo; incluso en type=number se maneja como texto al leerlo.
        const apellido = document.getElementById('apellido').value.trim();
        // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
        // puede modificarse. document.getElementById(id) obtiene el elemento con ese id o null si no
        // existe. trim() devuelve el texto sin espacios ni saltos de línea en sus extremos. value lee o
        // escribe el valor actual de un campo; incluso en type=number se maneja como texto al leerlo.
        const email = document.getElementById('email').value.trim();
        // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
        // puede modificarse. document.getElementById(id) obtiene el elemento con ese id o null si no
        // existe. trim() devuelve el texto sin espacios ni saltos de línea en sus extremos. value lee o
        // escribe el valor actual de un campo; incluso en type=number se maneja como texto al leerlo.
        const direccion = document.getElementById('direccion').value.trim();
        // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
        // puede modificarse. document.getElementById(id) obtiene el elemento con ese id o null si no
        // existe. value lee o escribe el valor actual de un campo; incluso en type=number se maneja como
        // texto al leerlo.
        const fechaNacimiento = document.getElementById('fecha_nacimiento').value;
        // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
        // puede modificarse. document.getElementById(id) obtiene el elemento con ese id o null si no
        // existe. value lee o escribe el valor actual de un campo; incluso en type=number se maneja como
        // texto al leerlo.
        const password = document.getElementById('password').value;
        // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
        // puede modificarse. document.getElementById(id) obtiene el elemento con ese id o null si no
        // existe. value lee o escribe el valor actual de un campo; incluso en type=number se maneja como
        // texto al leerlo.
        const confirmPassword = document.getElementById('confirm_password').value;


        // 1. Regex Nombre y Apellido: Solo letras (incluyendo acentos, ñ) y espacio (NotBlank)
        // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
        // puede modificarse. La expresión regular usa ^ y $ para exigir coincidencia completa;
        // [a-zA-ZáéíóúÁÉÍÓÚñÑ]+ acepta una o más letras y el grupo ( espacio + letras )* permite nombres
        // compuestos separados por un solo espacio.
        const regexNombreApellido = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ]+( [a-zA-ZáéíóúÁÉÍÓÚñÑ]+)*$/;
        
        // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera. || elige
        // la primera alternativa verdadera o no vacía; evalúa la siguiente solo si la anterior es falsy,
        // como null o una cadena vacía. === compara valor y tipo sin convertirlos. ! niega el valor lógico;
        // por ejemplo !mensaje detecta una cadena vacía. test() comprueba si el texto cumple el patrón de
        // la expresión regular y devuelve true o false.
        if (nombre === '' || !regexNombreApellido.test(nombre)) {
            // Llama a la función auxiliar con el id del campo y la explicación que verá el usuario.
            mostrarError('nombre', 'El nombre es obligatorio y solo debe contener letras.');
            // Termina inmediatamente esta ejecución de la función, sin devolver un valor explícito; evita
            // continuar con datos inválidos o trabajo innecesario.
            return;
        // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
        }

        // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera. || elige
        // la primera alternativa verdadera o no vacía; evalúa la siguiente solo si la anterior es falsy,
        // como null o una cadena vacía. === compara valor y tipo sin convertirlos. ! niega el valor lógico;
        // por ejemplo !mensaje detecta una cadena vacía. test() comprueba si el texto cumple el patrón de
        // la expresión regular y devuelve true o false.
        if (apellido === '' || !regexNombreApellido.test(apellido)) {
            // Llama a la función auxiliar con el id del campo y la explicación que verá el usuario.
            mostrarError('apellido', 'El apellido es obligatorio y solo debe contener letras.');
            // Termina inmediatamente esta ejecución de la función, sin devolver un valor explícito; evita
            // continuar con datos inválidos o trabajo innecesario.
            return;
        // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
        }

        // 2. Regex Correo: Solo dominios @duocuc.cl, @gmail.com o @hotmail.com
        // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
        // puede modificarse. El patrón exige caracteres permitidos antes de @ y uno de tres dominios; |
        // significa alternativa, el punto escapado es literal, ^ y $ delimitan toda la cadena e i ignora
        // mayúsculas.
        const regexEmail = /^[a-zA-Z0-9._%+-]+@(duocuc\.cl|gmail\.com|hotmail\.com)$/i;
        // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera. ! niega
        // el valor lógico; por ejemplo !mensaje detecta una cadena vacía. test() comprueba si el texto
        // cumple el patrón de la expresión regular y devuelve true o false.
        if (!regexEmail.test(email)) {
            // Llama a la función auxiliar con el id del campo y la explicación que verá el usuario.
            mostrarError('email', 'El correo debe ser @duocuc.cl, @gmail.com o @hotmail.com.');
            // Termina inmediatamente esta ejecución de la función, sin devolver un valor explícito; evita
            // continuar con datos inválidos o trabajo innecesario.
            return;
        // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
        }

        // 3. Dirección: NotBlank
        // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera. ===
        // compara valor y tipo sin convertirlos.
        if (direccion === '') {
            // Llama a la función auxiliar con el id del campo y la explicación que verá el usuario.
            mostrarError('direccion', 'La dirección de despacho es obligatoria.');
            // Termina inmediatamente esta ejecución de la función, sin devolver un valor explícito; evita
            // continuar con datos inválidos o trabajo innecesario.
            return;
        // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
        }

        // 4. Validación Edad: Mayor de 18 años
        // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera. ! niega
        // el valor lógico; por ejemplo !mensaje detecta una cadena vacía.
        if (!fechaNacimiento) {
            // Llama a la función auxiliar con el id del campo y la explicación que verá el usuario.
            mostrarError('fecha_nacimiento', 'La fecha de nacimiento es obligatoria.');
            // Termina inmediatamente esta ejecución de la función, sin devolver un valor explícito; evita
            // continuar con datos inválidos o trabajo innecesario.
            return;
        // Abre la alternativa que se ejecuta únicamente cuando la condición anterior resulta falsa.
        } else {
            // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado
            // sí puede modificarse. new Date() crea una fecha con el instante actual.
            const hoy = new Date();
            // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado
            // sí puede modificarse. split(separador) divide una cadena en un arreglo; [0] accede a la
            // primera parte. map(Number) convierte cada parte de la fecha desde texto a número.
            const [anio, mesNacimiento, dia] = fechaNacimiento.split('-').map(Number);
            // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado
            // sí puede modificarse. Construye una fecha local; mesNacimiento - 1 adapta los meses 1 a 12
            // del formulario a los índices 0 a 11 de JavaScript.
            const nacimiento = new Date(anio, mesNacimiento - 1, dia);
            // Declara una variable con let porque su valor puede reasignarse durante la ejecución.
            // getFullYear() obtiene el año completo de la fecha local.
            let edad = hoy.getFullYear() - nacimiento.getFullYear();
            // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado
            // sí puede modificarse. getMonth() obtiene el mes local entre 0 (enero) y 11 (diciembre).
            const mes = hoy.getMonth() - nacimiento.getMonth();

            // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera. &&
            // exige que ambas partes sean verdaderas y deja de evaluar al encontrar una falsa; comprobar
            // primero un nodo evita acceder a propiedades de null. || elige la primera alternativa
            // verdadera o no vacía; evalúa la siguiente solo si la anterior es falsy, como null o una
            // cadena vacía. === compara valor y tipo sin convertirlos. getDate() obtiene el día del mes
            // local.
            if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
                // Resta un año a la diferencia de años porque todavía no ocurrió el cumpleaños de este año.
                edad--;
            // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
            }

            // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera.
            // Rechaza edades menores que 18; el código sí admite una persona que ya cumplió exactamente 18
            // años.
            if (edad < 18) {
                // Llama a la función auxiliar con el id del campo y la explicación que verá el usuario.
                mostrarError('fecha_nacimiento', 'Debes ser mayor de 18 años para registrarte.');
                // Termina inmediatamente esta ejecución de la función, sin devolver un valor explícito;
                // evita continuar con datos inválidos o trabajo innecesario.
                return;
            // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
            }
        // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
        }

        // 5. Contraseña y Confirmar Contraseña (Largo + Mayúscula + Símbolo + Coincidencia)
        // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
        // puede modificarse. /[A-Z]/ busca al menos una letra mayúscula latina de A a Z en cualquier
        // posición.
        const regexMayuscula = /[A-Z]/;
        // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
        // puede modificarse. La clase entre corchetes busca al menos uno de los símbolos enumerados; las
        // barras inversas hacen literales caracteres especiales como guion, corchetes, barra y barra
        // inversa.
        const regexSimbolo = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/;

        // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera. length
        // mide unidades de código UTF-16; aquí se usa para exigir una longitud mínima de seis.
        if (password.length < 6) {
            // Llama a la función auxiliar con el id del campo y la explicación que verá el usuario.
            mostrarError('password', 'La contraseña debe tener al menos 6 caracteres.');
            // Termina inmediatamente esta ejecución de la función, sin devolver un valor explícito; evita
            // continuar con datos inválidos o trabajo innecesario.
            return;
        // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
        }

        // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera. ! niega
        // el valor lógico; por ejemplo !mensaje detecta una cadena vacía. test() comprueba si el texto
        // cumple el patrón de la expresión regular y devuelve true o false.
        if (!regexMayuscula.test(password)) {
            // Llama a la función auxiliar con el id del campo y la explicación que verá el usuario.
            mostrarError('password', 'La contraseña debe incluir al menos una letra mayúscula.');
            // Termina inmediatamente esta ejecución de la función, sin devolver un valor explícito; evita
            // continuar con datos inválidos o trabajo innecesario.
            return;
        // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
        }

        // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera. ! niega
        // el valor lógico; por ejemplo !mensaje detecta una cadena vacía. test() comprueba si el texto
        // cumple el patrón de la expresión regular y devuelve true o false.
        if (!regexSimbolo.test(password)) {
            // Llama a la función auxiliar con el id del campo y la explicación que verá el usuario.
            mostrarError('password', 'La contraseña debe incluir al menos un símbolo (ej: @, #, $, !).');
            // Termina inmediatamente esta ejecución de la función, sin devolver un valor explícito; evita
            // continuar con datos inválidos o trabajo innecesario.
            return;
        // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
        }

        // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera. || elige
        // la primera alternativa verdadera o no vacía; evalúa la siguiente solo si la anterior es falsy,
        // como null o una cadena vacía. === compara valor y tipo sin convertirlos. !== comprueba
        // desigualdad estricta, sin conversiones automáticas.
        if (password !== confirmPassword || confirmPassword === '') {
            // Llama a la función auxiliar con el id del campo y la explicación que verá el usuario.
            mostrarError('confirm_password', 'Las contraseñas no coinciden.');
            // Termina inmediatamente esta ejecución de la función, sin devolver un valor explícito; evita
            // continuar con datos inválidos o trabajo innecesario.
            return;
        // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
        }
        // --- GUARDAR DATOS EN JSON ---
        // 1. Creamos el objeto con la información validada
        // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
        // puede modificarse.
        const nuevoUsuario = {
            // Define la propiedad nombre del objeto: a la izquierda está la clave y a la derecha su valor;
            // la coma separa propiedades.
            nombre: nombre,
            // Define la propiedad apellido del objeto: a la izquierda está la clave y a la derecha su
            // valor; la coma separa propiedades.
            apellido: apellido,
            // Define la propiedad email del objeto: a la izquierda está la clave y a la derecha su valor;
            // la coma separa propiedades.
            email: email,
            // Define la propiedad direccion del objeto: a la izquierda está la clave y a la derecha su
            // valor; la coma separa propiedades.
            direccion: direccion,
            // Define la propiedad fechaNacimiento del objeto: a la izquierda está la clave y a la derecha
            // su valor; la coma separa propiedades.
            fechaNacimiento: fechaNacimiento,
            // Copia la contraseña sin cifrar al objeto de esta demostración local; JSON solo serializa y no
            // protege contraseñas. En un servicio real se verificaría en servidor mediante un hash
            // apropiado.
            password: password, // En un sistema real se almacenaría un hash de contraseña adecuado en el servidor.
            // new Date() crea una fecha con el instante actual. Guarda el momento de creación de la cuenta.
            // toISOString() devuelve fecha y hora en formato ISO 8601 y zona UTC.
            fechaRegistro: new Date().toISOString()
        // Cierra el objeto o cuerpo de función asignado y termina su declaración con punto y coma.
        };

        // 2. Convertimos el objeto a una cadena en formato JSON y lo guardamos
        // JSON.stringify() convierte el objeto o arreglo a texto JSON para poder almacenarlo.
        // localStorage.setItem(clave, texto) guarda o reemplaza el dato localmente; persiste al cerrar la
        // página y puede fallar si se deniega el almacenamiento o se agota la cuota.
        localStorage.setItem('usuarioRegistrado', JSON.stringify(nuevoUsuario));

        

        // Si todo pasa la validación
        // alert() abre un cuadro de aviso y espera a que el usuario lo cierre.
        alert('¡Registro exitoso! Tus datos han sido guardados. Redirigiendo al inicio de sesión...');
        // Asignar window.location.href navega a la página indicada.
        window.location.href = 'login.html';

        // El bloque siguiente es una alternativa de registro de múltiples usuarios DESACTIVADA: se explica
        // para estudiarla, pero no se ejecuta.
        /*
        // --- VALIDAR SI EL CORREO YA EXISTE ---
        // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
        // puede modificarse. || elige la primera alternativa verdadera o no vacía; evalúa la siguiente solo
        // si la anterior es falsy, como null o una cadena vacía. JSON.parse() convierte texto JSON en un
        // objeto o arreglo y lanza una excepción si el formato es inválido. localStorage.getItem(clave) lee
        // texto persistido para este origen del navegador o devuelve null si la clave no existe.
        const usuariosExistentes = JSON.parse(localStorage.getItem('usuariosRegistrados')) || [];

        // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
        // puede modificarse. === compara valor y tipo sin convertirlos. some() devuelve true si al menos un
        // elemento satisface la condición. toLowerCase() convierte a minúsculas para comparar correos sin
        // distinguir mayúsculas.
        const correoDuplicado = usuariosExistentes.some(u => u.email.toLowerCase() === email.toLowerCase());
        // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera.
        if (correoDuplicado) {
            // Llama a la función auxiliar con el id del campo y la explicación que verá el usuario.
            mostrarError('email', 'Este correo ya se encuentra registrado. Intenta iniciar sesión.');
            // Termina inmediatamente esta ejecución de la función, sin devolver un valor explícito; evita
            // continuar con datos inválidos o trabajo innecesario.
            return;
        // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
        }

        // --- CREAR NUEVO USUARIO CON ID ÚNICO Y GUARDAR EN JSON ---
        // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
        // puede modificarse.
        const nuevoUsuario = {
            // El operador ternario condición ? opciónA : opciónB usa un UUID si la función está disponible
            // o Date.now() como alternativa temporal; esta última no garantiza unicidad.
            id: crypto.randomUUID ? crypto.randomUUID() : Date.now(), // ID Único universal
            // Define la propiedad nombre del objeto: a la izquierda está la clave y a la derecha su valor;
            // la coma separa propiedades.
            nombre: nombre,
            // Define la propiedad apellido del objeto: a la izquierda está la clave y a la derecha su
            // valor; la coma separa propiedades.
            apellido: apellido,
            // Define la propiedad email del objeto: a la izquierda está la clave y a la derecha su valor;
            // la coma separa propiedades.
            email: email,
            // Define la propiedad direccion del objeto: a la izquierda está la clave y a la derecha su
            // valor; la coma separa propiedades.
            direccion: direccion,
            // Define la propiedad fechaNacimiento del objeto: a la izquierda está la clave y a la derecha
            // su valor; la coma separa propiedades.
            fechaNacimiento: fechaNacimiento,
            // Copia la contraseña sin cifrar al objeto de esta demostración local; JSON solo serializa y no
            // protege contraseñas. En un servicio real se verificaría en servidor mediante un hash
            // apropiado.
            password: password,
            // new Date() crea una fecha con el instante actual. Guarda el momento de creación de la cuenta.
            // toISOString() devuelve fecha y hora en formato ISO 8601 y zona UTC.
            fechaRegistro: new Date().toISOString()
        // Cierra el objeto o cuerpo de función asignado y termina su declaración con punto y coma.
        };

        // Agregar al arreglo existente
        // push() agrega el elemento al final del arreglo existente.
        usuariosExistentes.push(nuevoUsuario);

        // Guardar la lista actualizada en localStorage
        // JSON.stringify() convierte el objeto o arreglo a texto JSON para poder almacenarlo.
        // localStorage.setItem(clave, texto) guarda o reemplaza el dato localmente; persiste al cerrar la
        // página y puede fallar si se deniega el almacenamiento o se agota la cuota.
        localStorage.setItem('usuariosRegistrados', JSON.stringify(usuariosExistentes));

        // Las comillas invertidas delimitan una plantilla de texto; ${expresión} inserta el resultado de
        // una expresión. alert() abre un cuadro de aviso y espera a que el usuario lo cierre.
        alert(`¡Registro exitoso! Tu ID de cliente es: ${nuevoUsuario.id}`);
        // Asignar window.location.href navega a la página indicada.
        window.location.href = 'login.html';
        */

        
    // Cierra la función callback con }, termina la llamada que la recibió con ) y finaliza la instrucción con ;.
    });

    // Función auxiliar para mostrar mensaje de error bajo el campo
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

    // Función auxiliar para limpiar mensajes anteriores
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
