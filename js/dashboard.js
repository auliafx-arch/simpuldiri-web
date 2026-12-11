(function () {
  'use strict';

  function initUserProfile() {
    let user = { name: 'Arlov Pratama', email: 'arlov.pratama@simpuldiri.id' };
    try {
      const saved = JSON.parse(localStorage.getItem('simpuldiri_user') || 'null');
      if (saved && saved.name) {
        user = saved;
      }
    } catch (e) {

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

  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function () {
      try {
        localStorage.removeItem('simpuldiri_user');
      } catch (e) {

      }
    });
  }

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
    }
  };

  document.querySelectorAll('[data-opp-modal]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const key = btn.getAttribute('data-opp-modal');
      if (!window.SimpulDiriModal) return;
      if (key === 'mentor') {
        window.SimpulDiriModal.openMentorModal();
      } else if (MODAL_ITEMS[key]) {
        window.SimpulDiriModal.openDetailModal(MODAL_ITEMS[key]);
      }
    });
  });

  initUserProfile();
})();
