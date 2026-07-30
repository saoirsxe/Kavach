import { 
  auth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from './firebase.js';

// Show Alert Message
export function showAlert(elementId, message, type = 'danger') {
  const alertEl = document.getElementById(elementId);
  if (!alertEl) return;
  alertEl.textContent = message;
  alertEl.className = `alert alert-${type}`;
  alertEl.style.display = 'block';
  
  setTimeout(() => {
    if (alertEl) alertEl.style.display = 'none';
  }, 5000);
}

// Handle User Registration
export async function handleRegister(e) {
  e.preventDefault();
  
  const email = document.getElementById('email')?.value.trim();
  const password = document.getElementById('password')?.value;
  const confirmPassword = document.getElementById('confirmPassword')?.value;
  const submitBtn = document.getElementById('registerSubmitBtn');

  if (!email || !password) {
    showAlert('authAlert', 'Email or password is incorrect', 'danger');
    return;
  }

  if (confirmPassword !== undefined && password !== confirmPassword) {
    showAlert('authAlert', 'Passwords do not match.', 'danger');
    return;
  }

  try {
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Creating Account...';
    }

    // Authenticate user only - do NOT save user profile data
    await createUserWithEmailAndPassword(auth, email, password);

    // Redirect directly to dashboard on successful sign-up
    window.location.href = 'dashboard.html';

  } catch (error) {
    console.error('Registration Error:', error);
    if (error.code === 'auth/email-already-in-use') {
      showAlert('authAlert', 'User already exists. Please sign in', 'danger');
    } else {
      showAlert('authAlert', 'Email or password is incorrect', 'danger');
    }
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Create Account';
    }
  }
}

// Handle User Login
export async function handleLogin(e) {
  e.preventDefault();

  const email = document.getElementById('email')?.value.trim();
  const password = document.getElementById('password')?.value;
  const submitBtn = document.getElementById('loginSubmitBtn');

  if (!email || !password) {
    showAlert('authAlert', 'Email or password is incorrect', 'danger');
    return;
  }

  try {
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Signing In...';
    }

    await signInWithEmailAndPassword(auth, email, password);
    
    // Redirect directly to dashboard on successful sign-in
    window.location.href = 'dashboard.html';

  } catch (error) {
    console.error('Login Error:', error);
    showAlert('authAlert', 'Email or password is incorrect', 'danger');
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Sign In';
    }
  }
}

// Handle Logout
export async function handleLogout() {
  try {
    await signOut(auth);
    window.location.href = 'login.html';
  } catch (error) {
    console.error('Logout Error:', error);
    window.location.href = 'login.html';
  }
}

// Check Auth State on Page Load
export function initAuthListeners() {
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', handleRegister);
  }

  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }

  document.querySelectorAll('.logout-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      handleLogout();
    });
  });

  // Dynamic Navigation bar state based on Auth
  onAuthStateChanged(auth, (user) => {
    const navAuthContainer = document.getElementById('navAuthButtons');
    if (navAuthContainer) {
      if (user) {
        navAuthContainer.innerHTML = `
          <a href="dashboard.html" class="nav-link">Dashboard</a>
          <a href="report.html" class="btn-nav btn-outline">Report Incident</a>
          <a href="#" class="btn-nav btn-danger logout-btn">Logout</a>
        `;
        navAuthContainer.querySelector('.logout-btn')?.addEventListener('click', (e) => {
          e.preventDefault();
          handleLogout();
        });
      } else {
        navAuthContainer.innerHTML = `
          <a href="login.html" class="nav-link">Login</a>
          <a href="register.html" class="btn-nav btn-primary">Register</a>
        `;
      }
    }
  });
}

// Initialize listeners when DOM loads
document.addEventListener('DOMContentLoaded', () => {
  initAuthListeners();
});

