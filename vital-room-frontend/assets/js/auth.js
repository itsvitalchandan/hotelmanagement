const API_BASE_URL = 'http://localhost:8080/api';

// Utility to show alerts
function showAlert(elementId, message, isSuccess) {
    const alertEl = document.getElementById(elementId);
    if (!alertEl) return;
    
    alertEl.textContent = message;
    alertEl.className = `alert alert-${isSuccess ? 'success' : 'danger'}`;
    alertEl.classList.remove('d-none');
}

// Handle Login
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const loginBtn = document.getElementById('loginBtn');
        const loginSpinner = document.getElementById('loginSpinner');
        
        loginBtn.disabled = true;
        loginSpinner.classList.remove('d-none');
        document.getElementById('loginAlert').classList.add('d-none');
        
        try {
            const response = await fetch(`${API_BASE_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });
            
            const data = await response.json();
            
            if (response.ok) {
                localStorage.setItem('token', data.accessToken);
                localStorage.setItem('user', JSON.stringify(data.user));
                
                showAlert('loginAlert', 'Login successful! Redirecting...', true);
                
                setTimeout(() => {
                    window.location.href = '../index.html';
                }, 1000);
            } else {
                showAlert('loginAlert', data.message || 'Invalid credentials. Please try again.', false);
            }
        } catch (error) {
            showAlert('loginAlert', 'An error occurred connecting to the server.', false);
        } finally {
            loginBtn.disabled = false;
            loginSpinner.classList.add('d-none');
        }
    });
}

// Handle Registration
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const fullName = document.getElementById('fullName').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        
        if (password !== confirmPassword) {
            showAlert('registerAlert', 'Passwords do not match!', false);
            return;
        }
        
        const registerBtn = document.getElementById('registerBtn');
        const registerSpinner = document.getElementById('registerSpinner');
        
        registerBtn.disabled = true;
        registerSpinner.classList.remove('d-none');
        document.getElementById('registerAlert').classList.add('d-none');
        
        try {
            const response = await fetch(`${API_BASE_URL}/auth/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ fullName, email, phone, password })
            });
            
            const data = await response.json();
            
            if (response.ok) {
                showAlert('registerAlert', 'Registration successful! You can now login.', true);
                registerForm.reset();
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 2000);
            } else {
                showAlert('registerAlert', data.message || 'Registration failed. Please try again.', false);
            }
        } catch (error) {
            showAlert('registerAlert', 'An error occurred connecting to the server.', false);
        } finally {
            registerBtn.disabled = false;
            registerSpinner.classList.add('d-none');
        }
    });
}

// Utility to get current user
function getCurrentUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
}

// Utility to handle logout
function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = 'login.html';
}
