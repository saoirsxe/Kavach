import { 
  auth, 
  onAuthStateChanged 
} from './firebase.js';

let allReports = [];

document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('searchReportsInput');
  const filterTypeSelect = document.getElementById('filterTypeSelect');

  // Verify Admin Access
  onAuthStateChanged(auth, async (user) => {
    if (!user) {
      window.location.href = 'login.html';
      return;
    }

    renderReportsTable(allReports);
  });

  if (searchInput) {
    searchInput.addEventListener('input', filterReports);
  }

  if (filterTypeSelect) {
    filterTypeSelect.addEventListener('change', filterReports);
  }
});

function renderReportsTable(reports) {
  const tableBody = document.getElementById('adminReportsTableBody');
  if (!tableBody) return;

  if (reports.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="8" style="text-align: center; padding: 30px; color: var(--text-muted);">No incident reports recorded yet.</td></tr>`;
    return;
  }
}

function filterReports() {
  renderReportsTable(allReports);
}

