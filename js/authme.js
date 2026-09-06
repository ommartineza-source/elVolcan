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
    // 1. Intentar obtener la sesión activa
    // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
    // puede modificarse. localStorage.getItem(clave) lee texto persistido para este origen del navegador o
    // devuelve null si la clave no existe.
    const sesionGuardada = localStorage.getItem('usuarioActivo');

    // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera.
    if (sesionGuardada) {
        // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
        // puede modificarse. JSON.parse() convierte texto JSON en un objeto o arreglo y lanza una excepción
        // si el formato es inválido.
        const usuario = JSON.parse(sesionGuardada);

        // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
        // puede modificarse. document.getElementById(id) obtiene el elemento con ese id o null si no
        // existe.
        const userGreeting = document.getElementById('userGreeting');
        // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
        // puede modificarse. document.getElementById(id) obtiene el elemento con ese id o null si no
        // existe.
        const userAction = document.getElementById('userAction');
        // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado sí
        // puede modificarse. document.getElementById(id) obtiene el elemento con ese id o null si no
        // existe.
        const userMenuTrigger = document.getElementById('userMenuTrigger');

        // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera. && exige
        // que ambas partes sean verdaderas y deja de evaluar al encontrar una falsa; comprobar primero un
        // nodo evita acceder a propiedades de null.
        if (userGreeting && userAction) {
            // Mostrar solo el primer nombre
            // Declara una referencia con const: no se puede reasignar, aunque un objeto o nodo referenciado
            // sí puede modificarse. split(separador) divide una cadena en un arreglo; [0] accede a la
            // primera parte.
            const primerNombre = usuario.nombre.split(' ')[0];
            
            // Las comillas invertidas delimitan una plantilla de texto; ${expresión} inserta el resultado
            // de una expresión. innerText actualiza el texto visible del elemento.
            userGreeting.innerText = `Hola, ${primerNombre}`;
            // innerText actualiza el texto visible del elemento.
            userAction.innerText = 'Cerrar sesión';

            // Cambiar comportamiento al hacer clic para cerrar sesión
            // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es verdadera.
            if (userMenuTrigger) {
                // Sustituye el destino de acceso por un ancla del documento; el manejador de clic cancela
                // esa navegación y ofrece cerrar sesión.
                userMenuTrigger.href = '#';
                // Registra la función para el evento click: se dispara al activar el control; el cuerpo se
                // ejecuta en cada activación.
                userMenuTrigger.addEventListener('click', (e) => {
                    // preventDefault() cancela la acción predeterminada del evento, como enviar el
                    // formulario o seguir un enlace.
                    e.preventDefault();
                    
                    // Evalúa la condición entre paréntesis y ejecuta la acción o bloque solo si es
                    // verdadera. confirm() solicita una decisión; devuelve true al aceptar y false al
                    // cancelar.
                    if (confirm('¿Deseas cerrar sesión?')) {
                        // localStorage.removeItem(clave) elimina únicamente esa entrada del almacenamiento local.
                        localStorage.removeItem('usuarioActivo');
                        // reload() recarga la página para volver a construir el encabezado sin la sesión eliminada.
                        window.location.reload(); // Recargar la página para actualizar el header
                    // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
                    }
                // Cierra la función callback con }, termina la llamada que la recibió con ) y finaliza la
                // instrucción con ;.
                });
            // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
            }
        // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
        }
    // Cierra el bloque actual; las instrucciones posteriores continúan fuera de este bloque.
    }
// Cierra la función callback con }, termina la llamada que la recibió con ) y finaliza la instrucción con ;.
});