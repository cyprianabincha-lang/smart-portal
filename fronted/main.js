document.querySelector('#login-btn').addEventListener('click', () => { window.location.href = 'login.html'; });
document.querySelectorAll('.signup-btn').forEach(btn => {
    btn.addEventListener('click', () => { window.location.href = 'signup.html'; });
});
