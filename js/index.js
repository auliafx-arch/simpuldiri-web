(function () {
  'use strict';

  const header = document.getElementById('siteHeader');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  const modal = document.getElementById('detailModal');
  const modalBadge = document.getElementById('modalBadge');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalActionLink = document.getElementById('modalActionLink');
  const modalActionLabel = document.getElementById('modalActionLabel');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalDismissBtn = document.getElementById('modalDismissBtn');

  // Sticky header subtle border/shadow on scroll
  window.addEventListener(
    'scroll',
    function () {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    },
    { passive: true }
  );

  // Mobile navigation toggle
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

  // Rich preview data for major, career, and mentor modals
  const DETAIL_DATA = {
    'major-informatika': {
      badge: 'Teknologi & Komputer • Match 96%',
      title: 'Informatika / Ilmu Komputer',
      description:
        'Mempelajari algoritma komputasi, rekayasa perangkat lunak, sistem terdistribusi, kecerdasan buatan, dan arsitektur cloud untuk membangun produk digital berskala besar.',
      boxTitle: 'Fokus Kurikulum Utama',
      bullets: [
        'Struktur Data, Algoritma & Pemrograman Berorientasi Objek',
        'AI, Machine Learning & Pengolahan Data Skala Besar',
        'Rekayasa Perangkat Lunak & Komputasi Awan (Cloud Computing)'
      ],
      meta: ['Kampus Favorit: ITB, UI, ITS, UGM', 'Proyeksi Gaji Awal: Rp 9–22 Jt/bln'],
      ctaLabel: 'Eksplorasi di Halaman Karier',
      ctaHref: 'karier.html'
    },
    'major-dkv': {
      badge: 'Seni & Desain • Match 92%',
      title: 'Desain Komunikasi Visual (DKV)',
      description:
        'Mengintegrasikan kreativitas estetika visual, storytelling jenama, ilustrasi, desain antarmuka digital, serta motion graphic untuk komunikasi modern.',
      boxTitle: 'Fokus Kurikulum Utama',
      bullets: [
        'Tipografi, Tata Letak & Identitas Visual Brand',
        'UI/UX Design, Wireframing & Prototyping Produk Digital',
        'Ilustrasi Digital & Motion Animation'
      ],
      meta: ['Kampus Favorit: ITB, ISI, Binus, UMN', 'Proyeksi Gaji Awal: Rp 7–18 Jt/bln'],
      ctaLabel: 'Eksplorasi di Halaman Karier',
      ctaHref: 'karier.html'
    },
    'major-si': {
      badge: 'Teknologi & Bisnis • Match 89%',
      title: 'Sistem Informasi',
      description:
        'Menjembatani proses bisnis korporasi dengan solusi teknologi, arsitektur ERP, manajemen produk digital, serta tata kelola data dan informasi perusahaan.',
      boxTitle: 'Fokus Kurikulum Utama',
      bullets: [
        'Analisis Proses Bisnis & Rekayasa Kebutuhan Sistem',
        'Enterprise Database & Sistem Informasi Manajemen (ERP)',
        'Product Management & Strategi Transformasi Digital'
      ],
      meta: ['Kampus Favorit: UI, ITS, Binus, UNAIR', 'Proyeksi Gaji Awal: Rp 8–20 Jt/bln'],
      ctaLabel: 'Eksplorasi di Halaman Karier',
      ctaHref: 'karier.html'
    },
    'work-uxui': {
      badge: 'Karier Digital & Desain',
      title: 'UX/UI Designer',
      description:
        'Merancang pengalaman digital yang intuitif, mudah dipahami, dan estetis—mulai dari riset pengguna, information architecture, hingga prototipe interaktif.',
      boxTitle: 'Tanggung Jawab & Keahlian Inti',
      bullets: [
        'Melakukan user research, usability testing, dan pemetaan user journey',
        'Merancang wireframe, design system, dan high-fidelity prototype di Figma',
        'Berkolaborasi erat dengan Product Manager dan Frontend Engineer'
      ],
      meta: ['Bidang: Tech, Agency, Startup', 'Estimasi Kompensasi: Rp 8–22 Jt/bln'],
      ctaLabel: 'Lihat Daftar Profesi di Work',
      ctaHref: 'work.html'
    },
    'work-data': {
      badge: 'Karier Data & Analitik',
      title: 'Data Analyst',
      description:
        'Mengolah dan menganalisis data kuantitatif menjadi insight strategis yang membantu perusahaan mengambil keputusan bisnis berbasis bukti.',
      boxTitle: 'Tanggung Jawab & Keahlian Inti',
      bullets: [
        'Membersihkan dan menganalisis dataset menggunakan SQL, Python, atau R',
        'Membangun dashboard visualisasi KPI interaktif (Tableau, Looker, Power BI)',
        'Menyampaikan temuan berbasis data kepada tim bisnis dan pimpinan produk'
      ],
      meta: ['Bidang: Fintech, E-Commerce, Konsultan', 'Estimasi Kompensasi: Rp 9–24 Jt/bln'],
      ctaLabel: 'Lihat Daftar Profesi di Work',
      ctaHref: 'work.html'
    },
    'work-pm': {
      badge: 'Karier Produk & Strategi',
      title: 'Product Manager',
      description:
        'Memimpin visi, strategi, dan siklus hidup produk digital mulai dari penemuan kebutuhan pengguna, prioritas fitur, hingga peluncuran dan evaluasi dampak.',
      boxTitle: 'Tanggung Jawab & Keahlian Inti',
      bullets: [
        'Menyusun product roadmap dan PRD sesuai tujuan bisnis dan kebutuhan pengguna',
        'Memimpin koordinasi lintas fungsi (Design, Engineering, QA, Marketing)',
        'Menganalisis metrik produk dan eksperimen untuk iterasi berkelanjutan'
      ],
      meta: ['Bidang: SaaS, Startup, Korporasi Digital', 'Estimasi Kompensasi: Rp 12–30 Jt/bln'],
      ctaLabel: 'Lihat Daftar Profesi di Work',
      ctaHref: 'work.html'
    },
    'mentor-session': {
      badge: 'LANGKAH 03 • KONSULTASI MENTOR',
      title: 'Konsultasi Mentor Profesional',
      description:
        'Terhubung langsung dengan praktisi industri berpengalaman untuk membahas hasil asesmen RIASEC, pilihan jurusan kuliah, maupun kesiapan berkarier.',
      boxTitle: 'Yang Akan Kamu Dapatkan',
      bullets: [
        'Sesi diskusi 1-on-1 berdurasi 45 menit sesuai bidang minatmu',
        'Review peta potensi diri dan rekomendasi langkah konkret 3–6 bulan',
        'Panduan portofolio, kampus tujuan, dan persiapan masuk dunia kerja'
      ],
      meta: ['Akses melalui Dashboard Pengguna', 'Tersedia setelah Masuk / Daftar'],
      ctaLabel: 'Buka Dashboard',
      ctaHref: 'dashboard.html'
    }
  };

  function openDetailModal(key) {
    const item = DETAIL_DATA[key];
    if (!item || !modal) return;

    modalBadge.textContent = item.badge;
    modalTitle.textContent = item.title;

    const bulletsHtml = item.bullets
      .map(function (b) {
        return '<li>' + b + '</li>';
      })
      .join('');

    const metaHtml = item.meta
      .map(function (m) {
        return '<span class="modal-meta-chip">' + m + '</span>';
      })
      .join('');

    modalBody.innerHTML =
      '<p>' +
      item.description +
      '</p>' +
      '<div class="modal-info-box">' +
      '<strong>' +
      item.boxTitle +
      '</strong>' +
      '<ul class="modal-bullets">' +
      bulletsHtml +
      '</ul>' +
      '</div>' +
      '<div class="modal-meta-row">' +
      metaHtml +
      '</div>';

    modalActionLabel.textContent = item.ctaLabel;
    modalActionLink.setAttribute('href', item.ctaHref);

    modal.removeAttribute('hidden');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDetailModal() {
    if (!modal) return;
    modal.setAttribute('hidden', '');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-modal], [data-modal-id], [data-mentor-trigger]').forEach(function (el) {
    el.style.cursor = 'pointer';
    el.addEventListener('click', function (e) {
      e.preventDefault();
      window.location.href = 'login.html';
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeDetailModal);
  if (modalDismissBtn) modalDismissBtn.addEventListener('click', closeDetailModal);

  if (modal) {
    modal.addEventListener('click', function (event) {
      if (event.target === modal) {
        closeDetailModal();
      }
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && modal && !modal.hasAttribute('hidden')) {
      closeDetailModal();
    }
  });
})();
