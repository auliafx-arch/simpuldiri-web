(function () {
  'use strict';

  const registerForm = document.getElementById('registerForm');
  const nameInput = document.getElementById('regName');
  const emailInput = document.getElementById('regEmail');
  const passwordInput = document.getElementById('regPassword');
  const confirmInput = document.getElementById('regConfirmPassword');
  const termsCheckbox = document.getElementById('regTerms');

  const nameError = document.getElementById('regNameError');
  const emailError = document.getElementById('regEmailError');
  const passwordError = document.getElementById('regPasswordError');
  const confirmError = document.getElementById('regConfirmError');
  const termsError = document.getElementById('regTermsError');
  const registerAlert = document.getElementById('registerAlert');
  const googleRegisterBtn = document.getElementById('googleRegisterBtn');

  // Toggle visibility for both password inputs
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

  [
    [nameInput, nameError],
    [emailInput, emailError],
    [passwordInput, passwordError],
    [confirmInput, confirmError]
  ].forEach(function (pair) {
    if (pair[0]) {
      pair[0].addEventListener('input', function () {
        clearFieldError(pair[0], pair[1]);
      });
    }
  });

  if (termsCheckbox) {
    termsCheckbox.addEventListener('change', function () {
      if (termsError) termsError.textContent = '';
    });
  }

  function saveUserAndRedirect(nameValue, emailValue) {
    try {
      localStorage.setItem(
        'simpuldiri_user',
        JSON.stringify({
          name: nameValue || 'Arlov Pratama',
          email: emailValue || 'arlov.pratama@simpuldiri.id',
          kelas: 'XII RPL',
          kota: 'Bandung'
        })
      );
    } catch (e) {
      // Ignore storage errors
    }
    window.location.href = 'dashboard.html';
  }

  if (googleRegisterBtn) {
    googleRegisterBtn.addEventListener('click', function () {
      saveUserAndRedirect('Arlov Pratama', 'arlov.pratama@gmail.com');
    });
  }

  if (registerForm) {
    registerForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const nameVal = nameInput ? nameInput.value.trim() : '';
      const emailVal = emailInput ? emailInput.value.trim() : '';
      const passVal = passwordInput ? passwordInput.value : '';
      const confirmVal = confirmInput ? confirmInput.value : '';
      const termsChecked = termsCheckbox ? termsCheckbox.checked : false;

      let isValid = true;

      if (!nameVal || nameVal.length < 2) {
        setFieldError(nameInput, nameError, 'Nama lengkap wajib diisi.');
        isValid = false;
      }

      if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setFieldError(emailInput, emailError, 'Masukkan format email yang valid.');
        isValid = false;
      }

      if (!passVal || passVal.length < 8) {
        setFieldError(passwordInput, passwordError, 'Minimal 8 karakter.');
        isValid = false;
      }

      if (!confirmVal || confirmVal !== passVal) {
        setFieldError(confirmInput, confirmError, 'Konfirmasi password belum cocok.');
        isValid = false;
      }

      if (!termsChecked) {
        if (termsError) termsError.textContent = 'Harap setujui syarat & ketentuan untuk melanjutkan.';
        isValid = false;
      }

      if (!isValid) {
        if (registerAlert) {
          registerAlert.textContent = 'Mohon lengkapi seluruh kolom yang bertanda wajib.';
          registerAlert.removeAttribute('hidden');
        }
        return;
      }

      if (registerAlert) registerAlert.setAttribute('hidden', '');
      saveUserAndRedirect(nameVal, emailVal);
    });
  }
})();
