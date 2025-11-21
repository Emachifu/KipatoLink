import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const passwordToggle = document.getElementById('password-toggle');
    const successMessage = document.getElementById('success-message');

    const auth = window.auth;

    if (!auth) {
        console.error("Firebase auth is not initialized!");
        return;
    }

    // Password toggle
    passwordToggle.addEventListener('click', () => {
        const passwordInput = document.getElementById('password');
        const icon = passwordToggle.querySelector('i');
        if(passwordInput.type === 'password'){ passwordInput.type='text'; icon.classList.replace('fa-eye','fa-eye-slash'); }
        else{ passwordInput.type='password'; icon.classList.replace('fa-eye-slash','fa-eye'); }
    });

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;

        // Reset previous errors
        document.getElementById('email-error').style.display='none';
        document.getElementById('password-error').style.display='none';

        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            successMessage.style.display = 'block';
            successMessage.querySelector('span').textContent = "✅ Login successful! Redirecting...";
            setTimeout(() => window.location.href='dashboard.html', 1500);
        } catch (error) {
            const msg = error.code==='auth/user-not-found' ? "User not found" :
                        error.code==='auth/wrong-password' ? "Incorrect password" :
                        error.message;
            document.getElementById('password-error').textContent = msg;
            document.getElementById('password-error').style.display='flex';
        }
    });
});
