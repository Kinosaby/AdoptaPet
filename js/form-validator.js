/**
 * Utilidades de validación para formularios
 * Proporciona funciones reutilizables de validación
 */

class FormValidator {
    /**
     * Valida un correo electrónico
     */
    static validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email.trim());
    }

    /**
     * Valida una contraseña
     */
    static validatePassword(password) {
        if (password.length < 8) return false;
        // Al menos 1 número, 1 mayúscula, 1 minúscula
        return /\d/.test(password) && /[a-z]/.test(password) && /[A-Z]/.test(password);
    }

    /**
     * Valida un teléfono (solo números)
     */
    static validatePhone(phone) {
        const phoneRegex = /^[0-9]{7,15}$/;
        return phoneRegex.test(phone.trim());
    }

    /**
     * Valida nombre completo
     */
    static validateName(name) {
        const nameRegex = /^[a-záéíóúñ\s]{3,}$/i;
        return nameRegex.test(name.trim());
    }

    /**
     * Valida que no esté vacío
     */
    static validateRequired(value) {
        return value && value.trim().length > 0;
    }

    /**
     * Valida longitud mínima
     */
    static validateMinLength(value, minLength) {
        return value && value.trim().length >= minLength;
    }

    /**
     * Valida longitud máxima
     */
    static validateMaxLength(value, maxLength) {
        return value && value.trim().length <= maxLength;
    }

    /**
     * Escapa HTML para evitar XSS
     */
    static escapeHtml(str = '') {
        return String(str)
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;")
            .replaceAll("'", "&#039;");
    }

    /**
     * Obtiene mensajes de error en español
     */
    static getErrorMessage(fieldType, fieldName = '') {
        const messages = {
            email: 'Por favor ingresa un correo válido',
            password: 'La contraseña debe tener al menos 8 caracteres, 1 mayúscula, 1 minúscula y 1 número',
            phone: 'El teléfono debe tener entre 7 y 15 dígitos',
            name: 'El nombre debe tener al menos 3 caracteres',
            required: `Por favor ingresa ${fieldName}`,
            minLength: `Este campo debe tener al menos el mínimo de caracteres`,
            maxLength: `Este campo excede el máximo de caracteres`
        };
        return messages[fieldType] || 'Campo inválido';
    }
}

// Ejemplo de uso:
/*
FormValidator.validateEmail('user@example.com'); // true
FormValidator.validatePassword('SecurePass123'); // true
FormValidator.validatePhone('1234567890'); // true
FormValidator.escapeHtml('<script>alert("xss")</script>'); // &lt;script&gt;...
*/
