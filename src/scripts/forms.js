/**
 * Voltline Electrical — Form Handling Script
 * Handles asynchronous form submissions via MyFormCapture with clean loading,
 * success, and error feedback states.
 */

document.addEventListener('DOMContentLoaded', () => {
  initAjaxForms();
});

function initAjaxForms() {
  const forms = document.querySelectorAll('form[data-ajax-form]');

  forms.forEach((form) => {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn ? submitBtn.innerHTML : 'Submit';
      const statusContainer = form.querySelector('.form-status');

      // Helper to show message
      const showStatus = (type, message) => {
        if (!statusContainer) return;
        statusContainer.className = `form-status form-status-${type} active`;
        statusContainer.innerHTML = message;
        statusContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      };

      const clearStatus = () => {
        if (!statusContainer) return;
        statusContainer.className = 'form-status';
        statusContainer.innerHTML = '';
      };

      // Set loading state
      clearStatus();
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.setAttribute('aria-disabled', 'true');
        submitBtn.innerHTML = `
          <svg style="animation: spin 1s linear infinite; display: inline-block; width: 1.1em; height: 1.1em; vertical-align: middle; margin-right: 0.4rem;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
            <path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round"></path>
          </svg>
          Sending...
        `;
      }

      const formData = new FormData(form);

      try {
        const response = await fetch(form.action, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'X-Requested-With': 'XMLHttpRequest',
          },
          body: formData,
        });

        if (response.ok) {
          form.reset();
          const customSuccess = form.getAttribute('data-success-message') || 
            '<strong>Thank you!</strong> Your message has been received. Our team will review your request and contact you shortly.';
          showStatus('success', customSuccess);
        } else {
          let errorMsg = 'There was a problem submitting your request. Please check your information or call us directly.';
          try {
            const data = await response.json();
            if (data && (data.error || data.message)) {
              errorMsg = data.error || data.message;
            }
          } catch {
            // fallback error message
          }
          showStatus('error', errorMsg);
        }
      } catch (error) {
        showStatus('error', 'A network error occurred. Please check your internet connection or call our office at (02) 8912 4430.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.removeAttribute('aria-disabled');
          submitBtn.innerHTML = originalBtnText;
        }
      }
    });
  });
}
