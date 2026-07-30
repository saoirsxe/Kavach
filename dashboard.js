import { 
  auth, 
  onAuthStateChanged,
  signOut
} from './firebase.js';

document.addEventListener('DOMContentLoaded', () => {
  const userNameEl = document.getElementById('userName');
  const userEmailEl = document.getElementById('userEmail');
  const userInitialsEl = document.getElementById('userInitials');
  const welcomeUserNameEl = document.getElementById('welcomeUserName');
  const userReportsListEl = document.getElementById('userReportsList');

  onAuthStateChanged(auth, (user) => {
    if (!user) {
      // If not logged in, redirect to login page (auth screen)
      window.location.href = 'login.html';
      return;
    }

    // Populate user details from Auth state
    const userEmail = user.email || 'User';
    const emailPrefix = userEmail.split('@')[0];
    const displayName = user.displayName || emailPrefix;

    if (userEmailEl) userEmailEl.textContent = userEmail;
    if (userNameEl) userNameEl.textContent = displayName;
    if (welcomeUserNameEl) welcomeUserNameEl.textContent = displayName;

    // Avatar Initials
    if (userInitialsEl) {
      const initial = displayName.charAt(0).toUpperCase() || 'U';
      userInitialsEl.textContent = initial;
    }

    if (userReportsListEl) {
      userReportsListEl.innerHTML = `
        <tr>
          <td colspan="5" style="text-align: center; padding: 24px; color: var(--text-muted);">
            No incident reports recorded for <strong>${escapeHtml(userEmail)}</strong>.
            <br>
            <a href="report.html" class="btn-nav btn-outline" style="margin-top: 12px; display: inline-flex;">Report an Incident</a>
          </td>
        </tr>
      `;
    }
  });

  // Attach logout handler for any sign out buttons on the page
  document.querySelectorAll('.logout-btn').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      try {
        await signOut(auth);
      } finally {
        window.location.href = 'login.html';
      }
    });
  });
});

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

