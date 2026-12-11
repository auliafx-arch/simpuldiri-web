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
  const ownerLabelEl = document.getElementById('profileOwnerLabel');

  if (avatarEl) avatarEl.textContent = initials || 'AP';
  if (nameEl) nameEl.textContent = activeUser.name;
  if (dropNameEl) dropNameEl.textContent = activeUser.name;
  if (dropEmailEl) dropEmailEl.textContent = activeUser.email;
  if (ownerLabelEl) ownerLabelEl.textContent = activeUser.name;

  // Dropdown & mobile drawer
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

  // Majors Data
  const MAJORS = [
    {
      id: 'informatika',
      group: 'recommended',
      title: 'Informatika / Ilmu Komputer',
      category: 'Teknologi & Digital',
      fieldLabel: 'Teknologi & Komputer',
      match: 'Match 96%',
      pastel: 'pastel-blue',
      image: '../assets/karier-informatika.png',
      desc: 'Mempelajari algoritma komputasi, rekayasa perangkat lunak, sistem terdistribusi, dan...',
      fullDesc: 'Mempelajari algoritma komputasi, rekayasa perangkat lunak, sistem terdistribusi, keamanan siber, dan kecerdasan buatan untuk membangun produk teknologi berskala global.',
      tags: ['AI & Machine Learning', 'Software Engineering', 'Cloud Computing'],
      campuses: 'ITB, UI, ITS, UGM',
      syllabus: [
        'Algoritma & Struktur Data, Pemrograman Berorientasi Objek',
        'Sistem Basis Data, Jaringan Komputer & Komputasi Awan',
        'Kecerdasan Buatan, Pembelajaran Mesin & Rekayasa Perangkat Lunak'
      ],
      careers: 'Software Engineer, AI Engineer, Data Scientist, Cloud Architect'
    },
    {
      id: 'dkv',
      group: 'recommended',
      title: 'Desain Komunikasi Visual (DKV)',
      category: 'Kreatif & Desain',
      fieldLabel: 'Seni & Desain',
      match: 'Match 92%',
      pastel: 'pastel-pink',
      image: '../assets/karier-dkv.png',
      desc: 'Mengintegrasikan kreativitas estetika visual, storytelling jenama, ilustrasi, motion graphic, dan...',
      fullDesc: 'Mengintegrasikan kreativitas estetika visual, storytelling jenama, ilustrasi digital, desain antarmuka, serta motion graphic untuk komunikasi modern lintas platform.',
      tags: ['UI/UX Design', 'Brand Identity', 'Motion Animation'],
      campuses: 'ITB, ISI, Binus, UMN',
      syllabus: [
        'Nirmana, Tipografi & Prinsip Desain Grafis',
        'UI/UX Design, Wireframing & Interaksi Digital',
        'Identitas Merek, Ilustrasi Editorial & Motion Animation'
      ],
      careers: 'UX/UI Designer, Brand Strategist, Art Director, 3D Motion Designer'
    },
    {
      id: 'sistem-informasi',
      group: 'recommended',
      title: 'Sistem Informasi',
      category: 'Teknologi & Digital',
      fieldLabel: 'Teknologi & Bisnis',
      match: 'Match 89%',
      pastel: 'pastel-green',
      image: '../assets/karier-sistem-informasi.png',
      desc: 'Menjembatani proses bisnis korporasi dengan solusi teknologi, arsitektur ERP, tata kelola data,...',
      fullDesc: 'Menjembatani proses bisnis korporasi dengan solusi teknologi, arsitektur ERP, manajemen produk digital, serta tata kelola data perusahaan.',
      tags: ['Product Management', 'Business Analysis', 'Enterprise DB'],
      campuses: 'UI, ITS, Binus, UNAIR',
      syllabus: [
        'Pemodelan Proses Bisnis & Rekayasa Kebutuhan Sistem',
        'Enterprise Resource Planning (ERP) & Tata Kelola TI',
        'Manajemen Produk Digital & Analitika Data Korporasi'
      ],
      careers: 'Product Manager, Business Analyst, IT Consultant, Data Analyst'
    },
    {
      id: 'komunikasi',
      group: 'popular',
      title: 'Ilmu Komunikasi & Media',
      category: 'Sosial & Pendidikan',
      keketatan: 'Keketatan 1:39',
      pastel: 'pastel-pink',
      image: '../assets/karier-komunikasi.png',
      desc: 'Strategi hubungan publik korporat, produksi jurnalisme multimedia terintegrasi, dan analitika sentimen...',
      fullDesc: 'Mempelajari strategi hubungan publik korporat, produksi jurnalisme multimedia terintegrasi, komunikasi pemasaran digital, dan analitika sentimen audiens.',
      opportunity: 'Corporate PR & Media',
      duration: 'S1 • 8 Sem',
      campuses: 'UI, UGM, UNPAD, UNAIR',
      syllabus: [
        'Teori Komunikasi Massa & Public Relations Strategis',
        'Produksi Konten Digital, Penyiaran & Jurnalistik Multiplatform',
        'Riset Audiens & Manajemen Krisis Komunikasi Korporat'
      ],
      careers: 'Corporate PR Specialist, Digital Growth Marketer, Media Planner'
    },
    {
      id: 'psikologi',
      group: 'popular',
      title: 'Psikologi',
      category: 'Sosial & Pendidikan',
      keketatan: 'Keketatan 1:32',
      pastel: 'pastel-yellow',
      image: '../assets/karier-psikologi.png',
      desc: 'Dinamika perilaku kognitif manusia, psikometri asesmen, serta people & culture development di era digital...',
      fullDesc: 'Mendalami dinamika perilaku kognitif manusia, psikometri asesmen, riset pengalaman pengguna, serta pengembangan SDM (people & culture) di era digital.',
      opportunity: 'HRD, UX Researcher',
      duration: 'S1 • 8 Sem',
      campuses: 'UI, UGM, UNPAD, UB',
      syllabus: [
        'Psikologi Kognitif, Perkembangan & Kepribadian',
        'Konstruksi Alat Ukur Psikometri & Metode Riset Perilaku',
        'Psikologi Industri Organisasi & Konseling Pendidikan'
      ],
      careers: 'UX Researcher, People & Culture Specialist, Konselor Pendidikan'
    },
    {
      id: 'biomedis',
      group: 'popular',
      title: 'Teknik Biomedis',
      category: 'Kesehatan',
      keketatan: 'Keketatan 1:26',
      pastel: 'pastel-blue',
      image: '../assets/karier-biomedis.png',
      desc: 'Pengembangan sistem instrumentasi robotik bedah, pemrosesan citra medis AI, dan teknologi rekayasa...',
      fullDesc: 'Memadukan ilmu teknik dan kedokteran untuk mengembangkan instrumentasi medis, robotik bedah, pemrosesan citra medis berbasis AI, serta biomaterial.',
      opportunity: 'Biomedical Engineer',
      duration: 'S1 • 8 Sem',
      campuses: 'ITB, UI, ITS, UNAIR',
      syllabus: [
        'Anatomi Fisiologi & Biomekanika Rekayasa',
        'Instrumentasi Medis, Sensor Biologis & Pengolahan Sinyal',
        'Pencitraan Medis Berbasis AI & Biomaterial'
      ],
      careers: 'Biomedical Engineer, Bioinformatics Scientist, Clinical Tech Specialist'
    },
    {
      id: 'bisnis-digital',
      group: 'popular',
      title: 'Manajemen Bisnis Digital',
      category: 'Bisnis & Manajemen',
      keketatan: 'Keketatan 1:44',
      pastel: 'pastel-peach',
      image: '../assets/karier-bisnis.png',
      desc: 'Strategi model bisnis baru, growth hacking, supply chain terintegrasi, dan manajemen investasi modal ventura...',
      fullDesc: 'Mempelajari strategi model bisnis digital, growth hacking, manajemen rantai pasok terintegrasi, serta analisis investasi modal ventura untuk startup dan korporasi.',
      opportunity: 'Brand & Venture Ops',
      duration: 'S1 • 8 Sem',
      campuses: 'UI, ITB (SBM), UGM, UNPAD',
      syllabus: [
        'Inovasi Model Bisnis Digital & Kewirausahaan Teknologi',
        'Pemasaran Berbasis Data, E-Commerce & Growth Strategy',
        'Analisis Keuangan Ventura & Manajemen Operasi Digital'
      ],
      careers: 'Digital Growth Marketing, Product Manager, Venture Analyst'
    }
  ];

  const UNIVERSITIES = [
    {
      name: 'Universitas Indonesia',
      city: 'Depok & Jakarta',
      website: 'ui.ac.id',
      prodiCount: '64 Program Studi Sarjana',
      faculties: '14 Fakultas Unggulan • Akreditasi Unggul',
      abbr: 'UI',
      bg: '#fef9c3',
      color: '#a16207',
      image: '../assets/karier-sistem-informasi.png',
      profileDesc:
        'Universitas riset terkemuka dengan ekosistem multidisiplin yang kuat di bidang teknologi informasi, psikologi, komunikasi, dan manajemen bisnis.',
      logoSvg:
        '<svg width="26" height="26" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="13" fill="#fde047" stroke="#a16207" stroke-width="1.8"/><path d="M16 7c-3 2.5-5 5.5-5 9a5 5 0 0 0 10 0c0-3.5-2-6.5-5-9Z" fill="#a16207" opacity="0.22"/><path d="M16 8v15M11 13c2 1.2 8 1.2 10 0M12 18c2 1 6 1 8 0" stroke="#854d0e" stroke-width="1.6" stroke-linecap="round"/></svg>',
      highlights: [
        'Ilmu Komputer (Fasilkom UI)',
        'Sistem Informasi (Fasilkom UI)',
        'Psikologi (FPsi UI)',
        'Ilmu Komunikasi (FISIP UI)'
      ]
    },
    {
      name: 'Institut Teknologi Bandung',
      city: 'Bandung & Jatinangor',
      website: 'itb.ac.id',
      prodiCount: '52 Program Studi Sarjana',
      faculties: '12 Fakultas & Sekolah • Akreditasi Unggul',
      abbr: 'ITB',
      bg: '#e0f2fe',
      color: '#0369a1',
      image: '../assets/karier-informatika.png',
      profileDesc:
        'Pelopor pendidikan tinggi teknik, sains, seni rupa, dan bisnis di Indonesia dengan jaringan riset industri serta inkubasi startup teknologi yang matang.',
      logoSvg:
        '<svg width="26" height="26" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="13" fill="#bae6fd" stroke="#0369a1" stroke-width="1.8"/><path d="M16 8l6 4v7c0 3.5-2.6 5.8-6 7-3.4-1.2-6-3.5-6-7v-7l6-4Z" fill="#0284c7" opacity="0.22" stroke="#0369a1" stroke-width="1.5"/><path d="M13 15h6M16 12v8" stroke="#0369a1" stroke-width="1.7" stroke-linecap="round"/></svg>',
      highlights: [
        'Teknik Informatika (STEI-K)',
        'Desain Komunikasi Visual (FSRD)',
        'Teknik Biomedis (STEI-R)',
        'Manajemen Bisnis (SBM ITB)'
      ]
    },
    {
      name: 'Universitas Gadjah Mada',
      city: 'Yogyakarta',
      website: 'ugm.ac.id',
      prodiCount: '71 Program Studi Sarjana',
      faculties: '18 Fakultas • Akreditasi Unggul',
      abbr: 'UGM',
      bg: '#fef3c7',
      color: '#92400e',
      image: '../assets/karier-psikologi.png',
      profileDesc:
        'Kampus kerakyatan dan riset bertaraf internasional dengan keunggulan pada ilmu komputer, psikologi, komunikasi sosial, serta kepemimpinan bisnis.',
      logoSvg:
        '<svg width="26" height="26" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="13" fill="#fde68a" stroke="#92400e" stroke-width="1.8"/><circle cx="16" cy="16" r="5" stroke="#92400e" stroke-width="1.6"/><path d="M16 7v3M16 22v3M7 16h3M22 16h3M9.8 9.8l2.1 2.1M20.1 20.1l2.1 2.1M22.2 9.8l-2.1 2.1M11.9 20.1l-2.1 2.1" stroke="#92400e" stroke-width="1.5" stroke-linecap="round"/></svg>',
      highlights: [
        'Ilmu Komputer (FMIPA UGM)',
        'Psikologi (FPsi UGM)',
        'Ilmu Komunikasi (Fisipol UGM)',
        'Manajemen (FEB UGM)'
      ]
    },
    {
      name: 'Universitas Brawijaya',
      city: 'Malang',
      website: 'ub.ac.id',
      prodiCount: '78 Program Studi Sarjana',
      faculties: '16 Fakultas • Akreditasi Unggul',
      abbr: 'UB',
      bg: '#ede9fe',
      color: '#5b21b6',
      image: '../assets/karier-komunikasi.png',
      profileDesc:
        'Perguruan tinggi unggulan di Jawa Timur yang dikenal dengan Fakultas Ilmu Komputer (FILKOM) yang progresif serta ekosistem kewirausahaan mahasiswa.',
      logoSvg:
        '<svg width="26" height="26" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="13" fill="#ddd6fe" stroke="#5b21b6" stroke-width="1.8"/><path d="M10 11h12l-1.5 9.5L16 23l-4.5-2.5L10 11Z" fill="#7c3aed" opacity="0.2" stroke="#5b21b6" stroke-width="1.5"/><path d="M13 15h6M16 12v7" stroke="#5b21b6" stroke-width="1.6" stroke-linecap="round"/></svg>',
      highlights: [
        'Teknik Informatika (FILKOM UB)',
        'Sistem Informasi (FILKOM UB)',
        'Psikologi (FISIP UB)',
        'Ilmu Komunikasi (FISIP UB)'
      ]
    },
    {
      name: 'Universitas Airlangga',
      city: 'Surabaya',
      website: 'unair.ac.id',
      prodiCount: '45 Program Studi Sarjana',
      faculties: '15 Fakultas • Akreditasi Unggul',
      abbr: 'UA',
      bg: '#dbeafe',
      color: '#1e40af',
      image: '../assets/karier-biomedis.png',
      profileDesc:
        'Pusat unggulan riset kesehatan, rekayasa biomedis, sistem informasi, dan ilmu sosial-humaniora dengan kolaborasi rumah sakit pendidikan berstandar global.',
      logoSvg:
        '<svg width="26" height="26" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="13" fill="#bfdbfe" stroke="#1e40af" stroke-width="1.8"/><path d="M11 19c1.5-4 8.5-4 10 0M16 9v13M13 13l3-4 3 4" stroke="#1e40af" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      highlights: [
        'Teknik Biomedis (FST UNAIR)',
        'Sistem Informasi (FST UNAIR)',
        'Psikologi (FPsi UNAIR)',
        'Ilmu Komunikasi (FISIP UNAIR)'
      ]
    },
    {
      name: 'Institut Teknologi Sepuluh Nopember',
      city: 'Surabaya',
      website: 'its.ac.id',
      prodiCount: '41 Program Studi Sarjana',
      faculties: '7 Fakultas • Akreditasi Unggul',
      abbr: 'ITS',
      bg: '#e0ecff',
      color: '#1d4ed8',
      image: '../assets/karier-dkv.png',
      profileDesc:
        'Institut teknologi maritim, rekayasa, komputasi, dan desain produk digital terdepan yang melahirkan talenta rekayasa industri dan teknologi kreatif.',
      logoSvg:
        '<svg width="26" height="26" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="13" fill="#c7d2fe" stroke="#1d4ed8" stroke-width="1.8"/><circle cx="16" cy="16" r="6" stroke="#1d4ed8" stroke-width="1.7" stroke-dasharray="3 2"/><circle cx="16" cy="16" r="2.2" fill="#1d4ed8"/></svg>',
      highlights: [
        'Teknik Informatika (FTEIC ITS)',
        'Sistem Informasi (FTEIC ITS)',
        'Teknik Biomedis (FTEIC ITS)',
        'Desain Komunikasi Visual (CREABIZ ITS)'
      ]
    }
  ];

  let activeCategory = 'all';
  let searchQuery = '';

  const searchInput = document.getElementById('majorSearchInput');
  const filterResetBtn = document.getElementById('filterResetBtn');
  const categoryPills = document.getElementById('majorCategoryPills');
  const showAllMajorsBtn = document.getElementById('showAllMajorsBtn');

  const recSection = document.getElementById('recommendedMajorsSection');
  const recGrid = document.getElementById('recommendedMajorsGrid');
  const popSection = document.getElementById('popularMajorsSection');
  const popGrid = document.getElementById('popularMajorsGrid');
  const emptyState = document.getElementById('majorEmptyState');
  const emptyResetBtn = document.getElementById('majorEmptyResetBtn');
  const universitiesGrid = document.getElementById('universitiesGrid');

  function matchesMajor(item) {
    const catOk = activeCategory === 'all' || item.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return catOk;
    const text = (item.title + ' ' + item.desc + ' ' + item.category + ' ' + (item.campuses || '')).toLowerCase();
    return catOk && text.indexOf(q) !== -1;
  }

  function renderMajors() {
    const recItems = MAJORS.filter(function (m) {
      return m.group === 'recommended' && matchesMajor(m);
    });
    const popItems = MAJORS.filter(function (m) {
      return m.group === 'popular' && matchesMajor(m);
    });

    if (recSection && recGrid) {
      recSection.hidden = recItems.length === 0;
      recGrid.innerHTML = recItems
        .map(function (m) {
          return (
            '<article class="major-card ' +
            m.pastel +
            '">' +
            '<div class="card-media">' +
            '<img src="' +
            m.image +
            '" alt="' +
            m.title +
            '" />' +
            '<span class="badge-left">' +
            m.fieldLabel +
            '</span>' +
            '<span class="badge-right">' +
            m.match +
            '</span>' +
            '</div>' +
            '<div class="major-card-body">' +
            '<h3>' +
            m.title +
            '</h3>' +
            '<p>' +
            m.desc +
            '</p>' +
            '<div class="tag-list">' +
            m.tags
              .map(function (t) {
                return '<span class="tag-pill">' + t + '</span>';
              })
              .join('') +
            '</div>' +
            '<div class="major-meta">' +
            '<span>Kampus Favorit: <strong>' +
            m.campuses +
            '</strong></span>' +
            '</div>' +
            '</div>' +
            '<button type="button" class="white-pill-btn" data-major-id="' +
            m.id +
            '"><span>Lihat Detail &amp; Kurikulum</span><span>&rarr;</span></button>' +
            '</article>'
          );
        })
        .join('');
    }

    if (popGrid && popSection) {
      popGrid.innerHTML = popItems
        .map(function (m) {
          return (
            '<article class="pop-card ' +
            m.pastel +
            '">' +
            '<div class="card-media">' +
            '<img src="' +
            m.image +
            '" alt="' +
            m.title +
            '" />' +
            '<span class="keketatan-pill">' +
            m.keketatan +
            '</span>' +
            '</div>' +
            '<div class="pop-title-row">' +
            '<span class="pop-icon" aria-hidden="true">' +
            '<svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="m12 4 8 4-8 4-8-4 8-4Z" stroke="#1f182d" stroke-width="1.9" stroke-linejoin="round"/><path d="M6 10.5V16c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-5.5" stroke="#1f182d" stroke-width="1.9" stroke-linecap="round"/></svg>' +
            '</span>' +
            '<h3>' +
            m.title +
            '</h3>' +
            '</div>' +
            '<p>' +
            m.desc +
            '</p>' +
            '<div class="pop-meta">' +
            '<span>Peluang: <strong>' +
            m.opportunity +
            '</strong></span>' +
            '<span>' +
            m.duration +
            '</span>' +
            '</div>' +
            '<button type="button" class="white-pill-btn" data-major-id="' +
            m.id +
            '">Eksplorasi Silabus</button>' +
            '</article>'
          );
        })
        .join('');
    }

    if (emptyState) {
      emptyState.hidden = !(recItems.length === 0 && popItems.length === 0);
    }
  }

  function renderUniversities() {
    if (!universitiesGrid) return;
    universitiesGrid.innerHTML = UNIVERSITIES.map(function (u, idx) {
      return (
        '<button type="button" class="uni-card" data-uni-idx="' +
        idx +
        '">' +
        '<div class="uni-left">' +
        '<span class="uni-crest" style="background:' +
        u.bg +
        ';color:' +
        u.color +
        '">' +
        u.logoSvg +
        '</span>' +
        '<div class="uni-info">' +
        '<strong>' +
        u.name +
        '</strong>' +
        '<div class="uni-badges">' +
        '<span class="uni-pill-city">' +
        u.city +
        '</span>' +
        '<span class="uni-pill-akred">Akreditasi Unggul</span>' +
        '</div>' +
        '<span class="uni-prodi">' +
        u.prodiCount +
        '</span>' +
        '</div>' +
        '</div>' +
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="#6c677a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>'
      );
    }).join('');
  }

  function resetFilters() {
    activeCategory = 'all';
    searchQuery = '';
    if (searchInput) searchInput.value = '';
    if (categoryPills) {
      categoryPills.querySelectorAll('.cat-pill').forEach(function (el) {
        el.classList.toggle('is-active', el.getAttribute('data-category') === 'all');
      });
    }
    renderMajors();
  }

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      searchQuery = searchInput.value;
      renderMajors();
    });
  }

  if (categoryPills) {
    categoryPills.addEventListener('click', function (e) {
      const pill = e.target.closest('.cat-pill');
      if (!pill) return;
      categoryPills.querySelectorAll('.cat-pill').forEach(function (el) {
        el.classList.remove('is-active');
      });
      pill.classList.add('is-active');
      activeCategory = pill.getAttribute('data-category');
      renderMajors();
    });
  }

  if (filterResetBtn) filterResetBtn.addEventListener('click', resetFilters);
  if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetFilters);
  if (showAllMajorsBtn) showAllMajorsBtn.addEventListener('click', resetFilters);

  // Modal
  const modal = document.getElementById('majorModal');
  const modalBadge = document.getElementById('majorModalBadge');
  const modalTitle = document.getElementById('majorModalTitle');
  const modalBody = document.getElementById('majorModalBody');
  const modalCta = document.getElementById('majorModalCta');
  const modalClose = document.getElementById('majorModalClose');
  const modalDismiss = document.getElementById('majorModalDismiss');

  function openMajorModal(major) {
    if (!modal || !major) return;
    const dialog = modal.querySelector('.modal-dialog');
    if (dialog) dialog.classList.remove('is-split-modal');

    const splitWrap = document.getElementById('majorSplitWrap');
    if (splitWrap) splitWrap.remove();
    modal.querySelector('.modal-header').hidden = false;
    modalBody.hidden = false;
    modal.querySelector('.modal-footer').hidden = false;

    modalTitle.textContent = major.title;
    modalBody.innerHTML =
      '<p>' +
      (major.fullDesc || major.desc) +
      '</p>' +
      '<div class="modal-box"><strong>Silabus &amp; Mata Kuliah Inti:</strong><ul>' +
      major.syllabus
        .map(function (s) {
          return '<li>' + s + '</li>';
        })
        .join('') +
      '</ul></div>' +
      '<div class="modal-chips">' +
      '<span class="modal-chip">Kampus Unggulan: ' +
      major.campuses +
      '</span>' +
      '<span class="modal-chip">Prospek Karier: ' +
      major.careers +
      '</span>' +
      '</div>';
    modalCta.textContent = 'Lihat Prospek Karier di Work';
    modalCta.setAttribute('href', 'work.html');
    modal.removeAttribute('hidden');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function openUniModal(uni) {
    if (!modal || !uni) return;
    const dialog = modal.querySelector('.modal-dialog');
    if (!dialog) return;
    dialog.classList.add('is-split-modal');

    modal.querySelector('.modal-header').hidden = true;
    modalBody.hidden = true;
    modal.querySelector('.modal-footer').hidden = true;

    const existingSplit = document.getElementById('majorSplitWrap');
    if (existingSplit) existingSplit.remove();

    const splitEl = document.createElement('div');
    splitEl.id = 'majorSplitWrap';
    splitEl.className = 'am-split-layout';
    splitEl.innerHTML =
      '<div class="am-split-media">' +
      '<img src="' +
      uni.image +
      '" alt="Kampus ' +
      uni.name +
      '" />' +
      '</div>' +
      '<div class="am-split-content">' +
      '<div class="modal-header">' +
      '<h3>' +
      uni.name +
      '</h3>' +
      '<button type="button" class="modal-close-btn" id="uniSplitCloseBtn" aria-label="Tutup modal">' +
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
      '</button>' +
      '</div>' +
      '<div class="modal-body">' +
      '<p style="margin:0 0 12px;font-size:13.5px;color:#475569;line-height:1.6;">' +
      uni.profileDesc +
      '</p>' +
      '<div class="modal-box"><strong>Program Studi Rekomendasi SimpulDiri:</strong><ul>' +
      uni.highlights
        .map(function (h) {
          return '<li>' + h + '</li>';
        })
        .join('') +
      '</ul></div>' +
      '<p class="am-split-info-link">Info selengkapnya: <span>' +
      uni.website +
      '</span></p>' +
      '</div>' +
      '<div class="modal-footer">' +
      '<button type="button" class="btn-outline-sm" id="uniSplitDismissBtn">Tutup</button>' +
      '</div>' +
      '</div>';

    dialog.appendChild(splitEl);
    document.getElementById('uniSplitCloseBtn').addEventListener('click', closeModal);
    document.getElementById('uniSplitDismissBtn').addEventListener('click', closeModal);

    modal.removeAttribute('hidden');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    const dialog = modal.querySelector('.modal-dialog');
    if (dialog) dialog.classList.remove('is-split-modal');
    const splitWrap = document.getElementById('majorSplitWrap');
    if (splitWrap) splitWrap.remove();
    modal.querySelector('.modal-header').hidden = false;
    modalBody.hidden = false;
    modal.querySelector('.modal-footer').hidden = false;
    modal.setAttribute('hidden', '');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', function (e) {
    const majorBtn = e.target.closest('[data-major-id]');
    if (majorBtn) {
      const id = majorBtn.getAttribute('data-major-id');
      const found = MAJORS.find(function (m) {
        return m.id === id;
      });
      if (found) openMajorModal(found);
      return;
    }

    const uniBtn = e.target.closest('[data-uni-idx]');
    if (uniBtn) {
      const idx = Number(uniBtn.getAttribute('data-uni-idx'));
      if (UNIVERSITIES[idx]) openUniModal(UNIVERSITIES[idx]);
    }
  });

  document.querySelectorAll('[data-user-action]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (userDropdown) userDropdown.setAttribute('hidden', '');
      if (userMenuBtn) userMenuBtn.setAttribute('aria-expanded', 'false');
      modalBadge.textContent = 'Profil Pengguna';
      modalTitle.textContent = activeUser.name;
      modalBody.innerHTML =
        '<p>Email: <strong>' +
        activeUser.email +
        '</strong></p><div class="modal-box">Rekomendasi jurusan di halaman ini diselaraskan dengan klaster minat RIASEC kamu.</div>';
      modalCta.textContent = 'Perbarui Tes Minat';
      modalCta.setAttribute('href', 'tes-minat.html');
      modal.removeAttribute('hidden');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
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

  renderMajors();
  renderUniversities();
})();
