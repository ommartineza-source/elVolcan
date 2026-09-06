document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.form-login');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        limpiarErrores();

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;

        // 1. Obtener los usuarios registrados desde localStorage
        const usuarioGuardado = localStorage.getItem('usuarioRegistrado'); // Un solo usuario o array
        const usuariosGuardados = localStorage.getItem('usuariosRegistrados'); // Array de usuarios

        let listaUsuarios = [];

        if (usuariosGuardados) {
            listaUsuarios = JSON.parse(usuariosGuardados);
        } else if (usuarioGuardado) {
            // Compatibilidad por si tenías guardado solo un usuario anteriormente
            listaUsuarios.push(JSON.parse(usuarioGuardado));
        }


        // 2. Buscar si existe el correo ingresado
        const usuarioEncontrado = listaUsuarios.find(u => u.email.toLowerCase() === email.toLowerCase());

        if (!usuarioEncontrado) {
            mostrarError('email', 'El correo no está registrado.');
            return;
        }

        // 3. Validar si la contraseña coincide
        if (usuarioEncontrado.password !== password) {
            mostrarError('password', 'La contraseña es incorrecta.');
            return;
        }

        // 4. Iniciar sesión: Guardar el estado activo para la navegación
        const sesionActiva = {
            nombre: `${usuarioEncontrado.nombre} ${usuarioEncontrado.apellido}`,
            email: usuarioEncontrado.email,
            direccion: usuarioEncontrado.direccion,
            logueado: true
        };

        localStorage.setItem('usuarioActivo', JSON.stringify(sesionActiva));

        alert(`¡Bienvenido de nuevo, ${usuarioEncontrado.nombre}!`);
        window.location.href = 'index.html';
    });

    function mostrarError(idCampo, mensaje) {
        const campo = document.getElementById(idCampo);
        campo.style.borderColor = '#e53e3e';
        
        const mensajeError = document.createElement('span');
        mensajeError.className = 'mensaje-error';
        mensajeError.style.color = '#e53e3e';
        mensajeError.style.fontSize = '0.8rem';
        mensajeError.style.marginTop = '4px';
        mensajeError.innerText = mensaje;
        
        campo.parentElement.appendChild(mensajeError);
    }

    function limpiarErrores() {
        document.querySelectorAll('.mensaje-error').forEach(el => el.remove());
        document.querySelectorAll('.campo-grupo input').forEach(input => {
            input.style.borderColor = '#ccc';
        });
    }
});