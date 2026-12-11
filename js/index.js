(function () {
  'use strict';

  const header = document.getElementById('siteHeader');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  window.addEventListener(
    'scroll',
    function () {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    },
    { passive: true }
  );

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', function () {
      const isHidden = mobileDrawer.hasAttribute('hidden');
      if (isHidden) {
        mobileDrawer.removeAttribute('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
      } else {
        mobileDrawer.setAttribute('hidden', '');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
    });

    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileDrawer.setAttribute('hidden', '');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  document.querySelectorAll('[data-open-modal], [data-modal-id], [data-mentor-trigger]').forEach(function (el) {
    el.style.cursor = 'pointer';
    el.addEventListener('click', function (e) {
      e.preventDefault();
      window.location.href = 'login.html';
    });
  });
})();
