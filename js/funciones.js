function cambiarTab(tab) {
    document.querySelectorAll('.tab').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.form-panel').forEach(panel => panel.classList.remove('active'));

    const selectedPanel = document.getElementById(tab);
    selectedPanel.classList.add('active');

    const index = tab === 'registro' ? 0 : 1;
    document.querySelectorAll('.tab')[index].classList.add('active');

    mostrarMensaje('', '');
}

function mostrarMensaje(texto, tipo) {
    const mensaje = document.getElementById('mensaje');
    mensaje.innerText = texto;
    mensaje.className = 'message ' + tipo;
}

function registrar() {
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim().toLowerCase();
    const password = document.getElementById('password').value.trim();

    if (nombre === '' || email === '' || password === '') {
        mostrarMensaje('Todos los campos son obligatorios.', 'error');
        return;
    }

    if (!email.includes('@') || !email.includes('.')) {
        mostrarMensaje('Ingresa un correo válido.', 'error');
        return;
    }

    if (password.length < 4) {
        mostrarMensaje('La contraseña debe tener mínimo 4 caracteres.', 'error');
        return;
    }

    const usuario = { nombre, email, password };
    localStorage.setItem('usuario', JSON.stringify(usuario));
    mostrarMensaje('Registro exitoso. Ahora puedes iniciar sesión.', 'success');
    cambiarTab('login');
    document.getElementById('loginEmail').value = email;
}

function login() {
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value.trim();
    const usuarioGuardado = JSON.parse(localStorage.getItem('usuario'));

    if (!usuarioGuardado) {
        mostrarMensaje('Primero crea una cuenta o entra como invitado.', 'error');
        return;
    }

    if (email === usuarioGuardado.email && password === usuarioGuardado.password) {
        iniciarSesion(usuarioGuardado);
    } else {
        mostrarMensaje('Correo o contraseña incorrectos.', 'error');
    }
}

function entrarInvitado() {
    iniciarSesion({ nombre: 'Invitado', email: 'invitado@demo.com' });
}

function iniciarSesion(usuario) {
    localStorage.setItem('sesionActiva', 'true');
    localStorage.setItem('usuarioActivo', JSON.stringify(usuario));
    window.location.href = 'dashboard.html';
}
