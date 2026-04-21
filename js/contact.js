/* =====================================================================
   GPC SATNA — CONTACT.JS
   Form validation, inline errors, success toast
   ===================================================================== */

(function () {
  'use strict';

  /* ── Toast helper ────────────────────────────────────────────────── */
  function showToast(type, title, message) {
    const toast = document.getElementById('toast');
    if (!toast) return;

    const icons = { success: '✅', error: '❌' };

    toast.className = 'toast toast-' + type;
    document.getElementById('toastIcon').textContent    = icons[type] || 'ℹ️';
    document.getElementById('toastTitle').textContent   = title;
    document.getElementById('toastMessage').textContent = message;

    toast.classList.add('visible');

    setTimeout(function () {
      toast.classList.remove('visible');
    }, 4500);
  }

  /* ── Field validators ────────────────────────────────────────────── */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  }

  function isValidPhone(phone) {
    return /^\d{10}$/.test(phone.trim().replace(/\s/g, ''));
  }

  /* ── Show / clear field error ────────────────────────────────────── */
  function setError(field, message) {
    field.classList.add('error');
    field.classList.remove('success');
    const errorEl = field.parentElement.querySelector('.form-error');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add('visible');
    }
  }

  function clearError(field) {
    field.classList.remove('error');
    field.classList.add('success');
    const errorEl = field.parentElement.querySelector('.form-error');
    if (errorEl) errorEl.classList.remove('visible');
  }

  function resetField(field) {
    field.classList.remove('error', 'success');
    const errorEl = field.parentElement.querySelector('.form-error');
    if (errorEl) errorEl.classList.remove('visible');
  }

  /* ── Validate single field ───────────────────────────────────────── */
  function validateField(field) {
    const id    = field.id;
    const value = field.value.trim();

    if (!value) {
      setError(field, 'This field is required.');
      return false;
    }

    if (id === 'email' && !isValidEmail(value)) {
      setError(field, 'Please enter a valid email address.');
      return false;
    }

    if (id === 'phone' && !isValidPhone(value)) {
      setError(field, 'Please enter a valid 10-digit phone number.');
      return false;
    }

    clearError(field);
    return true;
  }

  /* ── Form init ───────────────────────────────────────────────────── */
  function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const fields = form.querySelectorAll('.form-control');

    /* Live validation on blur */
    fields.forEach(function (field) {
      field.addEventListener('blur', function () {
        validateField(field);
      });

      field.addEventListener('input', function () {
        if (field.classList.contains('error')) validateField(field);
      });
    });

    /* Submit */
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      let valid = true;
      fields.forEach(function (field) {
        if (!validateField(field)) valid = false;
      });

      if (!valid) {
        showToast('error', 'Please fix the errors', 'Some fields need attention before sending.');
        /* Scroll to first error */
        const firstError = form.querySelector('.form-control.error');
        if (firstError) {
          firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
          firstError.focus();
        }
        return;
      }

      /* Simulate submit */
      const submitBtn = form.querySelector('.form-submit-btn');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending…';
      submitBtn.disabled = true;

      setTimeout(function () {
        form.reset();
        fields.forEach(resetField);
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        showToast('success', 'Message Sent!', 'Thank you for reaching out. We\'ll get back to you shortly.');
      }, 1200);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initContactForm);
  } else {
    initContactForm();
  }

})();
