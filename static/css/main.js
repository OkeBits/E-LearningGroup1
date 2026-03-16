/**
 * Toggles the visibility of a password field.
 */
document.addEventListener('DOMContentLoaded', function() {
    const toggleButtons = document.querySelectorAll('.toggle-password-button');

    toggleButtons.forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('data-target');
            const passwordInput = document.getElementById(targetId);

            if (passwordInput) {
                if (passwordInput.type === 'password') {
                    passwordInput.type = 'text';
                    this.innerHTML = '🙈 <span class="visually-hidden">Hide password</span>';
                } else {
                    passwordInput.type = 'password';
                    this.innerHTML = '👁️ <span class="visually-hidden">Show password</span>';
                }
            }
        });
    });
});