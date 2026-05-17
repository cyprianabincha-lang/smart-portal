document.addEventListener('DOMContentLoaded', function() {
    // Password visibility toggle
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    const eyeIcon = document.getElementById('eyeIcon');

    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', function() {
            // Toggle password visibility
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);

            // Update icon based on state
            if (type === 'text') {
                // Show eye-slash icon (password is visible)
                eyeIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />';
            } else {
                // Show eye icon (password is hidden)
                eyeIcon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />';
            }
        });
    }

    // Form submission handler
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault();

            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const messageBox = document.getElementById('messageBox');

            // Validate fields are filled
            if (!email || !password) {
                showMessage(messageBox, 'Please fill in all fields.', 'error');
                return;
            }

            // Get users from localStorage
            let users = JSON.parse(localStorage.getItem('users')) || [];

            // Find user with matching email and password
            const user = users.find(u => u.email === email && u.password === password);

            if (!user) {
                showMessage(messageBox, 'Invalid credentials. Please check your email and password.', 'error');
                return;
            }

            // Generate a 6-digit verification code
            const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();

            // Store verification data in localStorage
            localStorage.setItem('pendingLogin', JSON.stringify({
                email: email,
                code: verificationCode,
                timestamp: Date.now()
            }));

            // Simulate sending verification code via email
            // In a real application, this would send an actual email
            console.log(`Verification code sent to ${email}: ${verificationCode}`);
            
            // Show message that code was sent
            showMessage(messageBox, `Verification code sent to ${email}. Check console for demo code: ${verificationCode}`, 'success');

            // Redirect to verification page after a short delay
            setTimeout(() => {
                window.location.href = 'verify.html';
            }, 1500);
        });
    }
});

// Helper function to show messages
function showMessage(element, message, type) {
    if (!element) return;

    element.textContent = message;
    element.className = type; // 'error' or 'success'
}