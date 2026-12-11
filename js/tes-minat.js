(function () {
  'use strict';

  // User profile sync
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

  // User menu dropdown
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

  // Mobile drawer
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', function () {
      const hidden = mobileDrawer.hasAttribute('hidden');
      mobileDrawer.toggleAttribute('hidden', !hidden);
      mobileMenuBtn.setAttribute('aria-expanded', String(hidden));
    });
  }

  // Modal
  const modal = document.getElementById('tesModal');
  const modalBadge = document.getElementById('tesModalBadge');
  const modalTitle = document.getElementById('tesModalTitle');
  const modalBody = document.getElementById('tesModalBody');
  const modalClose = document.getElementById('tesModalClose');
  const modalDismiss = document.getElementById('tesModalDismiss');
  const methodologyBtn = document.getElementById('methodologyBtn');

  function openModal(badge, title, html) {
    if (!modal) return;
    modalBadge.textContent = badge;
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modal.removeAttribute('hidden');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.setAttribute('hidden', '');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (methodologyBtn) {
    methodologyBtn.addEventListener('click', function () {
      openModal(
        'Metodologi RIASEC',
        'Bagaimana Asesmen SimpulDiri Bekerja?',
        '<p>Asesmen ini mengadaptasi teori tipologi karier <strong>John L. Holland (RIASEC)</strong> menjadi skenario pilihan situasional yang mudah dipahami.</p>' +
          '<div class="modal-box"><strong>6 Dimensi yang Dipetakan:</strong><ul>' +
          '<li><strong>Realistic &amp; Investigative:</strong> Analitis, logis, eksperimental, dan teknis.</li>' +
          '<li><strong>Artistic &amp; Social:</strong> Kreatif, ekspresif, empatik, dan kolaboratif.</li>' +
          '<li><strong>Enterprising &amp; Conventional:</strong> Kepemimpinan, strategis, dan terstruktur.</li>' +
          '</ul></div>'
      );
    });
  }

  document.querySelectorAll('[data-user-action]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (userDropdown) userDropdown.setAttribute('hidden', '');
      if (userMenuBtn) userMenuBtn.setAttribute('aria-expanded', 'false');
      openModal(
        'Profil Pengguna',
        activeUser.name,
        '<p>Email aktif: <strong>' +
          activeUser.email +
          '</strong></p><div class="modal-box">Klik <strong>Mulai Tes Sekarang</strong> untuk langsung masuk ke lembar soal asesmen interaktif.</div>'
      );
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalDismiss) modalDismiss.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal && !modal.hasAttribute('hidden')) closeModal();
  });
})();
