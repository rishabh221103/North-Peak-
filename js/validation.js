/* ==========================================================================
   NorthPeak Digital - Contact Form Client-Side Validation
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('agencyContactForm');
  if (!contactForm) return;

  const fields = {
    fullName: {
      input: document.getElementById('fullName'),
      error: document.getElementById('fullNameError'),
      validate: (val) => val.trim().length >= 3 ? '' : 'Please enter your full name (at least 3 characters).'
    },
    email: {
      input: document.getElementById('email'),
      error: document.getElementById('emailError'),
      validate: (val) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!val.trim()) return 'Email address is required.';
        if (!emailRegex.test(val.trim())) return 'Please enter a valid email address.';
        return '';
      }
    },
    service: {
      input: document.getElementById('serviceSelect'),
      error: document.getElementById('serviceError'),
      validate: (val) => val ? '' : 'Please select a service interest.'
    },
    message: {
      input: document.getElementById('message'),
      error: document.getElementById('messageError'),
      validate: (val) => val.trim().length >= 10 ? '' : 'Message must be at least 10 characters long.'
    }
  };

  // Real-time live validation on input & blur events
  Object.keys(fields).forEach(key => {
    const field = fields[key];
    if (!field.input) return;

    const validateField = () => {
      const errorMsg = field.validate(field.input.value);
      if (errorMsg) {
        field.input.classList.add('error');
        if (field.error) field.error.textContent = errorMsg;
        return false;
      } else {
        field.input.classList.remove('error');
        if (field.error) field.error.textContent = '';
        return true;
      }
    };

    field.input.addEventListener('blur', validateField);
    field.input.addEventListener('input', () => {
      if (field.input.classList.contains('error')) {
        validateField();
      }
    });
  });

  // Form Submit Handler
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    // Validate all fields
    Object.keys(fields).forEach(key => {
      const field = fields[key];
      const errorMsg = field.validate(field.input.value);
      if (errorMsg) {
        field.input.classList.add('error');
        if (field.error) field.error.textContent = errorMsg;
        isValid = false;
      } else {
        field.input.classList.remove('error');
        if (field.error) field.error.textContent = '';
      }
    });

    if (isValid) {
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      // Disable button & show spinner
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg style="animation: spin 1s linear infinite; width: 18px; height: 18px;" fill="none" viewBox="0 0 24 24">
          <circle style="opacity: 0.25;" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path style="opacity: 0.75;" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg> Sending Inquiry...
      `;

      // Add CSS spin rule dynamically if missing
      if (!document.getElementById('spinStyle')) {
        const style = document.createElement('style');
        style.id = 'spinStyle';
        style.innerHTML = `@keyframes spin { 100% { transform: rotate(360deg); } }`;
        document.head.appendChild(style);
      }

      // Simulate API call
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        contactForm.reset();
        
        // Show Toast Notification
        showToast('Inquiry Received! Our engineering team will reach out within 24 hours.');
      }, 1200);
    }
  });

  function showToast(message) {
    const toast = document.getElementById('toastNotification');
    const toastMessage = document.getElementById('toastMessage');
    if (!toast || !toastMessage) return;

    toastMessage.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 4500);
  }
});
