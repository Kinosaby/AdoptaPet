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

    // Form submission
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value.trim();
            const password = this.querySelector('input[type="password"]').value;
            
            // Validaciones usando FormValidator
            if (!FormValidator.validateRequired(email)) {
                alert('Por favor ingresa tu correo electrónico');
                return;
            }

            if (!FormValidator.validateEmail(email)) {
                alert(FormValidator.getErrorMessage('email'));
                return;
            }

            if (!FormValidator.validateRequired(password)) {
                alert('Por favor ingresa tu contraseña');
                return;
            }

            // Aquí iría la lógica de autenticación contra un backend
            console.log('Iniciando sesión con:', { email: FormValidator.escapeHtml(email) });
            
            alert('¡Bienvenido!');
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