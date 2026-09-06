document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.form-login');

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Previene el envío inmediato para validar
        
        // Limpiar errores previos visualmente
        limpiarErrores();

        // Obtener valores de los campos
        const nombre = document.getElementById('nombre').value.trim();
        const apellido = document.getElementById('apellido').value.trim();
        const email = document.getElementById('email').value.trim();
        const direccion = document.getElementById('direccion').value.trim();
        const fechaNacimiento = document.getElementById('fecha_nacimiento').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirm_password').value;


        // 1. Regex Nombre y Apellido: Solo letras (incluyendo acentos, ñ) y espacio (NotBlank)
        const regexNombreApellido = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ]+( [a-zA-ZáéíóúÁÉÍÓÚñÑ]+)*$/;
        
        if (nombre === '' || !regexNombreApellido.test(nombre)) {
            mostrarError('nombre', 'El nombre es obligatorio y solo debe contener letras.');
            return;
        }

        if (apellido === '' || !regexNombreApellido.test(apellido)) {
            mostrarError('apellido', 'El apellido es obligatorio y solo debe contener letras.');
            return;
        }

        // 2. Regex Correo: Solo dominios @duocuc.cl, @gmail.com o @hotmail.com
        const regexEmail = /^[a-zA-Z0-9._%+-]+@(duocuc\.cl|gmail\.com|hotmail\.com)$/i;
        if (!regexEmail.test(email)) {
            mostrarError('email', 'El correo debe ser @duocuc.cl, @gmail.com o @hotmail.com.');
            return;
        }

        // 3. Dirección: NotBlank
        if (direccion === '') {
            mostrarError('direccion', 'La dirección de despacho es obligatoria.');
            return;
        }

        // 4. Validación Edad: Mayor de 18 años
        if (!fechaNacimiento) {
            mostrarError('fecha_nacimiento', 'La fecha de nacimiento es obligatoria.');
            return;
        } else {
            const hoy = new Date();
            const [anio, mesNacimiento, dia] = fechaNacimiento.split('-').map(Number);
            const nacimiento = new Date(anio, mesNacimiento - 1, dia);
            let edad = hoy.getFullYear() - nacimiento.getFullYear();
            const mes = hoy.getMonth() - nacimiento.getMonth();

            if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
                edad--;
            }

            if (edad < 18) {
                mostrarError('fecha_nacimiento', 'Debes ser mayor de 18 años para registrarte.');
                return;
            }
        }

        // 5. Contraseña y Confirmar Contraseña (Largo + Mayúscula + Símbolo + Coincidencia)
        const regexMayuscula = /[A-Z]/;
        const regexSimbolo = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/;

        if (password.length < 6) {
            mostrarError('password', 'La contraseña debe tener al menos 6 caracteres.');
            return;
        }

        if (!regexMayuscula.test(password)) {
            mostrarError('password', 'La contraseña debe incluir al menos una letra mayúscula.');
            return;
        }

        if (!regexSimbolo.test(password)) {
            mostrarError('password', 'La contraseña debe incluir al menos un símbolo (ej: @, #, $, !).');
            return;
        }

        if (password !== confirmPassword || confirmPassword === '') {
            mostrarError('confirm_password', 'Las contraseñas no coinciden.');
            return;
        }
        // --- GUARDAR DATOS EN JSON ---
        // 1. Creamos el objeto con la información validada
        const nuevoUsuario = {
            nombre: nombre,
            apellido: apellido,
            email: email,
            direccion: direccion,
            fechaNacimiento: fechaNacimiento,
            password: password, // En un sistema real se encriptaría en el backend Kotlin
            fechaRegistro: new Date().toISOString()
        };

        // 2. Convertimos el objeto a una cadena en formato JSON y lo guardamos
        localStorage.setItem('usuarioRegistrado', JSON.stringify(nuevoUsuario));

        

        // Si todo pasa la validación
        alert('¡Registro exitoso! Tus datos han sido guardados. Redirigiendo al inicio de sesión...');
        window.location.href = 'login.html';

        /*
        // --- VALIDAR SI EL CORREO YA EXISTE ---
        const usuariosExistentes = JSON.parse(localStorage.getItem('usuariosRegistrados')) || [];

        const correoDuplicado = usuariosExistentes.some(u => u.email.toLowerCase() === email.toLowerCase());
        if (correoDuplicado) {
            mostrarError('email', 'Este correo ya se encuentra registrado. Intenta iniciar sesión.');
            return;
        }

        // --- CREAR NUEVO USUARIO CON ID ÚNICO Y GUARDAR EN JSON ---
        const nuevoUsuario = {
            id: crypto.randomUUID ? crypto.randomUUID() : Date.now(), // ID Único universal
            nombre: nombre,
            apellido: apellido,
            email: email,
            direccion: direccion,
            fechaNacimiento: fechaNacimiento,
            password: password,
            fechaRegistro: new Date().toISOString()
        };

        // Agregar al arreglo existente
        usuariosExistentes.push(nuevoUsuario);

        // Guardar la lista actualizada en localStorage
        localStorage.setItem('usuariosRegistrados', JSON.stringify(usuariosExistentes));

        alert(`¡Registro exitoso! Tu ID de cliente es: ${nuevoUsuario.id}`);
        window.location.href = 'login.html';
        */

        
    });

    // Función auxiliar para mostrar mensaje de error bajo el campo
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

    // Función auxiliar para limpiar mensajes anteriores
    function limpiarErrores() {
        document.querySelectorAll('.mensaje-error').forEach(el => el.remove());
        document.querySelectorAll('.campo-grupo input').forEach(input => {
            input.style.borderColor = '#ccc';
        });
    }
});
