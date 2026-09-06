document.addEventListener('DOMContentLoaded', () => {
    // 1. Intentar obtener la sesión activa
    const sesionGuardada = localStorage.getItem('usuarioActivo');

    if (sesionGuardada) {
        const usuario = JSON.parse(sesionGuardada);

        const userGreeting = document.getElementById('userGreeting');
        const userAction = document.getElementById('userAction');
        const userMenuTrigger = document.getElementById('userMenuTrigger');

        if (userGreeting && userAction) {
            // Mostrar solo el primer nombre
            const primerNombre = usuario.nombre.split(' ')[0];
            
            userGreeting.innerText = `Hola, ${primerNombre}`;
            userAction.innerText = 'Cerrar sesión';

            // Cambiar comportamiento al hacer clic para cerrar sesión
            if (userMenuTrigger) {
                userMenuTrigger.href = '#';
                userMenuTrigger.addEventListener('click', (e) => {
                    e.preventDefault();
                    
                    if (confirm('¿Deseas cerrar sesión?')) {
                        localStorage.removeItem('usuarioActivo');
                        window.location.reload(); // Recargar la página para actualizar el header
                    }
                });
            }
        }
    }
});