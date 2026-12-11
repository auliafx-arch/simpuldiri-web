(function () {
  'use strict';

  let activeUser = { name: 'Arlov Pratama', email: 'arlov.pratama@simpuldiri.id' };
  try {
    const saved = JSON.parse(localStorage.getItem('simpuldiri_user') || 'null');
    if (saved && saved.name) activeUser = saved;
  } catch (e) {}

  const initials = activeUser.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(function (p) {
      return p.charAt(0).toUpperCase();
    })
    .join('');

  const avatarEl = document.getElementById('userAvatarInitials');
  const nameEl = document.getElementById('userDisplayName');
  const dropNameEl = document.getElementById('dropdownUserName');
  const dropEmailEl = document.getElementById('dropdownUserEmail');
  if (avatarEl) avatarEl.textContent = initials || 'AP';
  if (nameEl) nameEl.textContent = activeUser.name;
  if (dropNameEl) dropNameEl.textContent = activeUser.name;
  if (dropEmailEl) dropEmailEl.textContent = activeUser.email;

  const userMenuWrap = document.getElementById('userMenuWrap');
  const userMenuBtn = document.getElementById('userMenuBtn');
  const userDropdown = document.getElementById('userDropdown');
  if (userMenuBtn && userDropdown) {
    userMenuBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      const hidden = userDropdown.hasAttribute('hidden');
      userDropdown.toggleAttribute('hidden', !hidden);
      userMenuBtn.setAttribute('aria-expanded', String(hidden));
    });
    document.addEventListener('click', function (e) {
      if (userMenuWrap && !userMenuWrap.contains(e.target)) {
        userDropdown.setAttribute('hidden', '');
        userMenuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', function () {
      const hidden = mobileDrawer.hasAttribute('hidden');
      mobileDrawer.toggleAttribute('hidden', !hidden);
      mobileMenuBtn.setAttribute('aria-expanded', String(hidden));
    });
  }

  const methodologyBtn = document.getElementById('methodologyBtn');

  if (methodologyBtn) {
    methodologyBtn.addEventListener('click', function () {
      if (!window.SimpulDiriModal) return;
      window.SimpulDiriModal.openDetailModal({
        badge: 'Metodologi RIASEC',
        title: 'Bagaimana Asesmen SimpulDiri Bekerja?',
        body:
          '<p>Asesmen ini mengadaptasi teori tipologi karier <strong>John L. Holland (RIASEC)</strong> menjadi skenario pilihan situasional yang mudah dipahami.</p>' +
          '<div class="modal-box"><strong>6 Dimensi yang Dipetakan:</strong><ul>' +
          '<li><strong>Realistic &amp; Investigative:</strong> Analitis, logis, eksperimental, dan teknis.</li>' +
          '<li><strong>Artistic &amp; Social:</strong> Kreatif, ekspresif, empatik, dan kolaboratif.</li>' +
          '<li><strong>Enterprising &amp; Conventional:</strong> Kepemimpinan, strategis, dan terstruktur.</li>' +
          '</ul></div>',
        ctaText: 'Mulai Tes Sekarang',
        ctaHref: 'soal-tes.html'
      });
    });
  }
})();
