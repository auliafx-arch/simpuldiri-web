(function () {
  'use strict';

  const loginForm = document.getElementById('loginForm');
  const emailInput = document.getElementById('loginEmail');
  const passwordInput = document.getElementById('loginPassword');
  const emailError = document.getElementById('loginEmailError');
  const passwordError = document.getElementById('loginPasswordError');
  const loginAlert = document.getElementById('loginAlert');
  const forgotPasswordBtn = document.getElementById('forgotPasswordBtn');
  const googleLoginBtn = document.getElementById('googleLoginBtn');

  // Toggle visibility for password inputs
  document.querySelectorAll('[data-toggle-target]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const targetId = btn.getAttribute('data-toggle-target');
      const input = document.getElementById(targetId);
      if (!input) return;

      const isPassword = input.getAttribute('type') === 'password';
      input.setAttribute('type', isPassword ? 'text' : 'password');
      btn.setAttribute('aria-pressed', String(isPassword));
      btn.setAttribute('aria-label', isPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi');

      const eyeOff = btn.querySelector('.icon-eye-off');
      const eyeOn = btn.querySelector('.icon-eye-on');
      if (eyeOff && eyeOn) {
        if (isPassword) {
          eyeOff.setAttribute('hidden', '');
          eyeOn.removeAttribute('hidden');
        } else {
          eyeOn.setAttribute('hidden', '');
          eyeOff.removeAttribute('hidden');
        }
      }
    });
  });

  function showAlert(message, isError) {
    if (!loginAlert) return;
    loginAlert.textContent = message;
    loginAlert.classList.toggle('is-error', Boolean(isError));
    loginAlert.removeAttribute('hidden');
  }

  function clearFieldError(input, errorEl) {
    if (errorEl) errorEl.textContent = '';
    if (input && input.closest('.input-box')) {
      input.closest('.input-box').classList.remove('is-invalid');
    }
  }

  function setFieldError(input, errorEl, msg) {
    if (errorEl) errorEl.textContent = msg;
    if (input && input.closest('.input-box')) {
      input.closest('.input-box').classList.add('is-invalid');
    }
  }

  if (emailInput) {
    emailInput.addEventListener('input', function () {
      clearFieldError(emailInput, emailError);
    });
  }

  if (passwordInput) {
    passwordInput.addEventListener('input', function () {
      clearFieldError(passwordInput, passwordError);
    });
  }

  if (forgotPasswordBtn) {
    forgotPasswordBtn.addEventListener('click', function () {
      const emailVal = emailInput ? emailInput.value.trim() : '';
      if (emailVal) {
        showAlert('Tautan reset kata sandi simulasi telah dikirim ke ' + emailVal + '.', false);
      } else {
        showAlert('Masukkan alamat email terlebih dahulu untuk simulasi reset kata sandi.', false);
      }
    });
  }

  function saveSessionAndRedirect(emailValue) {
    try {
      const existing = JSON.parse(localStorage.getItem('simpuldiri_user') || '{}');
      const fallbackName = emailValue
        ? emailValue
            .split('@')[0]
            .replace(/[._-]+/g, ' ')
            .replace(/\b\w/g, function (c) {
              return c.toUpperCase();
            })
        : 'Arlov Pratama';

      const userProfile = {
        name: existing.name || fallbackName || 'Arlov Pratama',
        email: emailValue || existing.email || 'arlov.pratama@simpuldiri.id',
        kelas: existing.kelas || 'XII RPL',
        kota: existing.kota || 'Bandung'
      };
      localStorage.setItem('simpuldiri_user', JSON.stringify(userProfile));
    } catch (e) {
      // Ignore storage failures in restricted contexts
    }
    window.location.href = 'dashboard.html';
  }

  if (googleLoginBtn) {
    googleLoginBtn.addEventListener('click', function () {
      saveSessionAndRedirect('arlov.pratama@gmail.com');
    });
  }

  if (loginForm) {
    loginForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const emailVal = emailInput ? emailInput.value.trim() : '';
      const passVal = passwordInput ? passwordInput.value : '';
      let isValid = true;

      if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setFieldError(emailInput, emailError, 'Masukkan format email yang valid.');
        isValid = false;
      }

      if (!passVal || passVal.length < 8) {
        setFieldError(passwordInput, passwordError, 'Kata sandi minimal terdiri dari 8 karakter.');
        isValid = false;
      }

      if (!isValid) {
        showAlert('Periksa kembali email dan kata sandi kamu.', true);
        return;
      }

      saveSessionAndRedirect(emailVal);
    });
  }
})();
