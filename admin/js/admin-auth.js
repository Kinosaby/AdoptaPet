document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    
    // Validaciones básicas
    if (!email || !password) {
        alert('Por favor completa todos los campos');
        return;
    }
    
    if (!email.includes('@')) {
        alert('Por favor ingresa un correo válido');
        return;
    }
    
    if (password.length < 6) {
        alert('La contraseña debe tener al menos 6 caracteres');
        return;
    }
    
    // Credenciales de demostración (en producción usar backend)
    const validCredentials = {
        email: 'admin@adoptapet.com',
        password: 'admin123'
    };
    
    if (email === validCredentials.email && password === validCredentials.password) {
        // Guardar sesión en sessionStorage (solo mientras esté la pestaña abierta)
        sessionStorage.setItem('admin-logged-in', 'true');
        sessionStorage.setItem('admin-email', email);
        window.location.href = 'dashboard.html';
    } else {
        alert('Credenciales incorrectas.\nPrueba:\nEmail: admin@adoptapet.com\nContraseña: admin123');
    }
});

