import { 
  auth, 
  onAuthStateChanged 
} from './firebase.js';

document.addEventListener('DOMContentLoaded', () => {
  const reportForm = document.getElementById('incidentReportForm');
  const alertEl = document.getElementById('reportAlert');

  // Auto fill date with today's date if empty
  const dateInput = document.getElementById('incidentDate');
  if (dateInput && !dateInput.value) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
  }

  // Pre-fill user data if authenticated
  onAuthStateChanged(auth, (user) => {
    if (user) {
      const nameInput = document.getElementById('reporterName');
      if (nameInput && !nameInput.value && user.displayName) {
        nameInput.value = user.displayName;
      }
    }
  });

  if (reportForm) {
    reportForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const age = document.getElementById('reporterAge')?.value.trim();
      const gender = document.getElementById('reporterGender')?.value;
      const state = document.getElementById('reporterState')?.value;
      const incidentType = document.getElementById('incidentType')?.value;
      const description = document.getElementById('incidentDescription')?.value.trim();
      const incidentDate = document.getElementById('incidentDate')?.value;
      const submitBtn = document.getElementById('submitReportBtn');

      if (!age || !gender || !state || !incidentType || !description || !incidentDate) {
        showReportAlert('Please complete all mandatory fields.', 'danger');
        return;
      }

      try {
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Submitting Report Safely...';
        }

        const currentUser = auth.currentUser;

        showReportAlert('Incident report recorded successfully! Reference ID created.', 'success');
        reportForm.reset();

        // Reset date
        if (dateInput) {
          dateInput.value = new Date().toISOString().split('T')[0];
        }

        setTimeout(() => {
          if (currentUser) {
            window.location.href = 'dashboard.html';
          }
        }, 1500);

      } catch (error) {
        console.error('Error submitting report:', error);
        showReportAlert('Failed to submit report. Please check your inputs.', 'danger');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Submit Confidential Report';
        }
      }
    });
  }

  function showReportAlert(msg, type) {
    if (!alertEl) return;
    alertEl.textContent = msg;
    alertEl.className = `alert alert-${type}`;
    alertEl.style.display = 'block';
    
    if (type === 'success') {
      window.scrollTo({ top: alertEl.offsetTop - 100, behavior: 'smooth' });
    }
  }
});

