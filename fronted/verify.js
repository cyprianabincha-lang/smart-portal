document.addEventListener('DOMContentLoaded', function() {
    const codeInputs = document.querySelectorAll('.code-input');
    const verifyForm = document.getElementById('verifyForm');
    const messageBox = document.getElementById('messageBox');
    const userEmailSpan = document.getElementById('userEmail');
    const resendLink = document.getElementById('resendLink');
    const resendTimer = document.getElementById('resendTimer');
    const timerCount = document.getElementById('timerCount');

    // Get pending login data
    let pendingLogin = JSON.parse(localStorage.getItem('pendingLogin'));

    // If no pending login, redirect to login page
    if (!pendingLogin) {
        showMessage(messageBox, 'No verification pending. Please login first.', 'error');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1500);
        return;
    }

    // Display user's email
    userEmailSpan.textContent = pendingLogin.email;

    // Auto-focus first input
    if (codeInputs.length > 0) {
        codeInputs[0].focus();
    }

    // Handle input for verification code
    codeInputs.forEach((input, index) => {
        // Handle typing
        input.addEventListener('input', function(e) {
            const value = e.target.value;
            
            // Only allow numbers
            e.target.value = value.replace(/[^0-9]/g, '');

            // Auto-advance to next input
            if (value && index < codeInputs.length - 1) {
                codeInputs[index + 1].focus();
            }
        });

        // Handle backspace
        input.addEventListener('keydown', function(e) {
            if (e.key === 'Backspace' && !e.target.value && index > 0) {
                codeInputs[index - 1].focus();
            }
        });

        // Handle paste
        input.addEventListener('paste', function(e) {
            e.preventDefault();
            const pasteData = e.clipboardData.getData('text').replace(/[^0-9]/g, '');
            
            // Fill in the inputs with pasted data
            for (let i = 0; i < Math.min(pasteData.length, codeInputs.length); i++) {
                codeInputs[i].value = pasteData[i];
            }
            
            // Focus the last filled input or the next empty one
            const focusIndex = Math.min(pasteData.length, codeInputs.length - 1);
            codeInputs[focusIndex].focus();
        });
    });

    // Handle form submission
    if (verifyForm) {
        verifyForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get the entered code
            let enteredCode = '';
            codeInputs.forEach(input => {
                enteredCode += input.value;
            });

            // Validate code length
            if (enteredCode.length !== 6) {
                showMessage(messageBox, 'Please enter all 6 digits of the verification code.', 'error');
                return;
            }

            // Check if code matches
            if (enteredCode === pendingLogin.code) {
                // Check if code is still valid (5 minutes expiry)
                const codeAge = Date.now() - pendingLogin.timestamp;
                const maxAge = 5 * 60 * 1000; // 5 minutes

                if (codeAge > maxAge) {
                    showMessage(messageBox, 'Verification code has expired. Please try again.', 'error');
                    setTimeout(() => {
                        window.location.href = 'login.html';
                    }, 1500);
                    return;
                }

                // Get user data
                let users = JSON.parse(localStorage.getItem('users')) || [];
                const user = users.find(u => u.email === pendingLogin.email);

                if (!user) {
                    showMessage(messageBox, 'User not found. Please signup first.', 'error');
                    setTimeout(() => {
                        window.location.href = 'signup.html';
                    }, 1500);
                    return;
                }

                // Store login state and current user
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('currentUser', JSON.stringify(user));
                
                // Clear pending login
                localStorage.removeItem('pendingLogin');

                // Show success message
                showMessage(messageBox, 'Verification successful! Redirecting to dashboard...', 'success');

                // Redirect to dashboard
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1500);
            } else {
                showMessage(messageBox, 'Invalid verification code. Please try again.', 'error');
                // Clear the inputs
                codeInputs.forEach(input => {
                    input.value = '';
                });
                codeInputs[0].focus();
            }
        });
    }

    // Handle resend code
    if (resendLink) {
        resendLink.addEventListener('click', function(e) {
            e.preventDefault();

            // Generate new verification code
            const newCode = Math.floor(100000 + Math.random() * 900000).toString();

            // Update pending login with new code
            pendingLogin.code = newCode;
            pendingLogin.timestamp = Date.now();
            localStorage.setItem('pendingLogin', JSON.stringify(pendingLogin));

            // Show success message
            showMessage(messageBox, `New verification code sent to ${pendingLogin.email}. Check console: ${newCode}`, 'success');

            // Clear the inputs
            codeInputs.forEach(input => {
                input.value = '';
            });
            codeInputs[0].focus();

            // Start resend timer
            startResendTimer();
        });
    }

    // Start resend timer
    function startResendTimer() {
        let seconds = 30;
        resendLink.classList.add('disabled');
        resendLink.style.display = 'none';
        resendTimer.style.display = 'block';
        timerCount.textContent = seconds;

        const timer = setInterval(function() {
            seconds--;
            timerCount.textContent = seconds;

            if (seconds <= 0) {
                clearInterval(timer);
                resendLink.classList.remove('disabled');
                resendLink.style.display = 'inline';
                resendTimer.style.display = 'none';
            }
        }, 1000);
    }

    // Initialize resend timer state
    startResendTimer();
});

// Helper function to show messages
function showMessage(element, message, type) {
    if (!element) return;

    element.textContent = message;
    element.className = type; // 'error' or 'success'
}