(function () {
  'use strict';

  // Sync user profile from localStorage
  function initUserProfile() {
    let user = { name: 'Arlov Pratama', email: 'arlov.pratama@simpuldiri.id' };
    try {
      const saved = JSON.parse(localStorage.getItem('simpuldiri_user') || 'null');
      if (saved && saved.name) {
        user = saved;
      }
    } catch (e) {
      // Fallback to default
    }

    const parts = user.name.trim().split(/\s+/);
    const initials = parts
      .slice(0, 2)
      .map(function (part) {
        return part.charAt(0).toUpperCase();
      })
      .join('');

    const avatarEl = document.getElementById('userAvatarInitials');
    const nameEl = document.getElementById('userDisplayName');
    const dropNameEl = document.getElementById('dropdownUserName');
    const dropEmailEl = document.getElementById('dropdownUserEmail');

    if (avatarEl) avatarEl.textContent = initials || 'AP';
    if (nameEl) nameEl.textContent = user.name;
    if (dropNameEl) dropNameEl.textContent = user.name;
    if (dropEmailEl) dropEmailEl.textContent = user.email;
  }

  // User dropdown menu
  const userMenuWrap = document.getElementById('userMenuWrap');
  const userMenuBtn = document.getElementById('userMenuBtn');
  const userDropdown = document.getElementById('userDropdown');

  if (userMenuBtn && userDropdown) {
    userMenuBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      const isHidden = userDropdown.hasAttribute('hidden');
      if (isHidden) {
        userDropdown.removeAttribute('hidden');
        userMenuBtn.setAttribute('aria-expanded', 'true');
      } else {
        userDropdown.setAttribute('hidden', '');
        userMenuBtn.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('click', function (e) {
      if (userMenuWrap && !userMenuWrap.contains(e.target)) {
        userDropdown.setAttribute('hidden', '');
        userMenuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Mobile menu
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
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
  }

  // Logout clears session flag if needed
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function () {
      try {
        localStorage.removeItem('simpuldiri_user');
      } catch (e) {
        // Ignore
      }
    });
  }

  // Modal setup
  const modal = document.getElementById('appModal');
  const modalBadge = document.getElementById('appModalBadge');
  const modalTitle = document.getElementById('appModalTitle');
  const modalBody = document.getElementById('appModalBody');
  const modalCta = document.getElementById('appModalCta');
  const modalClose = document.getElementById('appModalClose');
  const modalDismiss = document.getElementById('appModalDismiss');

  const MODAL_ITEMS = {
    uiux: {
      badge: 'Kreatif & Desain',
      title: 'UI/UX Designer',
      body: '<p>Profesi yang berfokus pada perancangan alur interaksi dan antarmuka aplikasi digital yang intuitif dan menyenangkan.</p><div class="modal-info-box"><strong>Keahlian Utama:</strong><ul class="modal-list"><li>User Research, Wireframing &amp; Prototyping (Figma)</li><li>Design System &amp; Aksesibilitas Antarmuka</li><li>Usability Testing &amp; Kolaborasi Produk</li></ul></div>',
      ctaText: 'Eksplorasi di Work',
      ctaHref: 'work.html'
    },
    data: {
      badge: 'Sains & Analitika',
      title: 'Data Analyst',
      body: '<p>Mengubah data operasional menjadi wawasan strategis untuk membantu perusahaan mengambil keputusan bisnis berbasis fakta.</p><div class="modal-info-box"><strong>Keahlian Utama:</strong><ul class="modal-list"><li>SQL, Python/R &amp; Pembersihan Data</li><li>Visualisasi Dashboard (Looker, Tableau, Power BI)</li><li>Analisis Statistik &amp; Business Storytelling</li></ul></div>',
      ctaText: 'Eksplorasi di Work',
      ctaHref: 'work.html'
    },
    pm: {
      badge: 'Bisnis & Manajemen',
      title: 'Product Manager',
      body: '<p>Mengorkestrasi strategi produk digital mulai dari riset pengguna, penyusunan roadmap, hingga koordinasi tim teknik dan desain.</p><div class="modal-info-box"><strong>Keahlian Utama:</strong><ul class="modal-list"><li>Product Discovery &amp; Penyusunan PRD</li><li>Prioritisasi Fitur &amp; Analisis Metrik Produk</li><li>Komunikasi Lintas Fungsi &amp; Agile Delivery</li></ul></div>',
      ctaText: 'Eksplorasi di Work',
      ctaHref: 'work.html'
    },
    prompt: {
      badge: 'Teknologi & AI',
      title: 'AI Prompt Engineer',
      body: '<p>Merancang arsitektur prompt, evaluasi respons model AI generatif, serta integrasi alur kerja cerdas di produk modern.</p><div class="modal-info-box"><strong>Keahlian Utama:</strong><ul class="modal-list"><li>Structured Prompting &amp; Evaluasi Output LLM</li><li>RAG Workflow &amp; Automasi Agen AI</li><li>Etika AI &amp; Pengujian Kualitas Kontekstual</li></ul></div>',
      ctaText: 'Eksplorasi di Work',
      ctaHref: 'work.html'
    },
    mentor: {
      badge: 'LANGKAH 03 • KONSULTASI',
      title: 'Jadwalkan Sesi Mentor 1-on-1',
      body:
        '<p>Pilih topik diskusi bersama praktisi industri untuk membahas hasil tes minat bakat, pemilihan jurusan kuliah, atau persiapan karier. Sesi konsultasi ini dibuka untuk publik sesuai ketersediaan jadwal mentor.</p>' +
        '<div class="modal-info-box" style="background:#F8FAFC;border-radius:14px;padding:16px 18px;">' +
        '<div style="display:flex;flex-direction:column;gap:8px;font-size:13.5px;color:#334155;">' +
        '<div>Link Jadwal Konsultasi: <span style="color: #7C3AED; font-weight: 600;">docs.google.com/spreadsheets/jadwal-konsultasi-simpuldiri</span></div>' +
        '</div>' +
        '</div>',
      ctaText: 'Ikuti Tes Minat Terlebih Dahulu',
      ctaHref: 'tes-minat.html'
    }
  };

  function openModal(data) {
    if (!modal) return;
    modalBadge.textContent = data.badge;
    modalTitle.textContent = data.title;
    modalBody.innerHTML = data.body;
    modalCta.textContent = data.ctaText;
    modalCta.setAttribute('href', data.ctaHref);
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

  document.querySelectorAll('[data-opp-modal]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const key = btn.getAttribute('data-opp-modal');
      if (MODAL_ITEMS[key]) openModal(MODAL_ITEMS[key]);
    });
  });

  document.querySelectorAll('[data-user-action]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const action = btn.getAttribute('data-user-action');
      if (userDropdown) userDropdown.setAttribute('hidden', '');
      if (userMenuBtn) userMenuBtn.setAttribute('aria-expanded', 'false');

      let user = { name: 'Arlov Pratama', email: 'arlov.pratama@simpuldiri.id' };
      try {
        const saved = JSON.parse(localStorage.getItem('simpuldiri_user') || 'null');
        if (saved && saved.name) user = saved;
      } catch (e) {}

      if (action === 'profile') {
        openModal({
          badge: 'Profil Pengguna',
          title: user.name,
          body: '<p>Informasi akun aktif kamu di SimpulDiri.id.</p><div class="modal-info-box"><strong>Email:</strong> ' + user.email + '<br><strong>Status Asesmen:</strong> Siap Mengikuti Tes RIASEC</div>',
          ctaText: 'Buka Tes Minat & Bakat',
          ctaHref: 'tes-minat.html'
        });
      } else if (action === 'privacy') {
        openModal({
          badge: 'Pengaturan Privasi',
          title: 'Kontrol Data & Privasi',
          body: '<p>Data asesmen minat bakatmu disimpan secara privat di browser lokal dan hanya digunakan untuk rekomendasi jurusan serta karier.</p>',
          ctaText: 'Lanjut ke Karier',
          ctaHref: 'karier.html'
        });
      } else {
        openModal({
          badge: 'Pusat Bantuan',
          title: 'Butuh Bantuan Navigasi?',
          body: '<p>Mulai dari <strong>Tes Minat &amp; Bakat</strong> untuk mendapatkan rekomendasi jurusan di halaman <strong>Major</strong> dan profesi di halaman <strong>Work</strong>.</p>',
          ctaText: 'Mulai Tes Sekarang',
          ctaHref: 'tes-minat.html'
        });
      }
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

  initUserProfile();
})();
