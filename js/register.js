document.addEventListener('DOMContentLoaded', () => {
    // Toggle password visibility
    const togglePasswordButtons = document.querySelectorAll('.toggle-password');
    togglePasswordButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const input = this.parentElement.querySelector('input');
            const icon = this.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });

    // Validación del campo de teléfono - solo números
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            // Elimina cualquier carácter que no sea un número
            this.value = this.value.replace(/[^0-9]/g, '');
        });
    }

    // Password strength checker
    const passwordInput = document.getElementById('password');
    const strengthBar = document.querySelector('.strength-bar');
    const strengthText = document.querySelector('.strength-text');

    if (passwordInput) {
        passwordInput.addEventListener('input', function() {
            const password = this.value;
            let strength = 0;
            let message = '';

            // Longitud mínima
            if (password.length >= 8) strength += 1;
            // Contiene números
            if (/\d/.test(password)) strength += 1;
            // Contiene letras mayúsculas y minúsculas
            if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength += 1;
            // Contiene caracteres especiales
            if (/[^A-Za-z0-9]/.test(password)) strength += 1;

            strengthBar.className = 'strength-bar';
            if (password === '') {
                message = 'Fuerza de la contraseña';
            } else if (strength <= 2) {
                strengthBar.classList.add('weak');
                message = 'Débil';
            } else if (strength === 3) {
                strengthBar.classList.add('medium');
                message = 'Media';
            } else {
                strengthBar.classList.add('strong');
                message = 'Fuerte';
            }

            strengthText.textContent = message;
        });
    }

    // Form validation
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const password = document.getElementById('password').value;
            const confirmPassword = this.querySelector('input[type="password"]:nth-of-type(2)').value;
            const terms = this.querySelector('.form-terms input[type="checkbox"]').checked;

            // Validaciones
            if (password === '') {
                alert('Por favor ingresa una contraseña');
                return;
            }

            if (password !== confirmPassword) {
                alert('Las contraseñas no coinciden');
                return;
            }

            if (password.length < 8) {
                alert('La contraseña debe tener al menos 8 caracteres');
                return;
            }

            if (!terms) {
                alert('Debes aceptar los términos y condiciones');
                return;
            }

            // Aquí iría la lógica de registro
            console.log('Registro exitoso');
            
            // Redirigir al index o mostrar mensaje de éxito
            alert('¡Registro exitoso! Te hemos enviado un correo de confirmación.');
            window.location.href = 'index.html';
        });
    }

    // Input focus effects
    const inputs = document.querySelectorAll('.input-icon-wrapper input');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.style.borderColor = 'var(--primary-color)';
        });
        
        input.addEventListener('blur', () => {
            input.parentElement.style.borderColor = '';
        });
    });
});