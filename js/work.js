(function () {
  'use strict';

  let activeUser = { name: 'Arlov Pratama', email: 'arlov.pratama@simpuldiri.id' };
  try {
    const saved = JSON.parse(localStorage.getItem('simpuldiri_user') || 'null');
    if (saved && saved.name) activeUser = saved;
  } catch (e) { }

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

  const CAREERS = [
    {
      id: 'uxui',
      section: 'recommended',
      title: 'UX/UI Designer',
      category: 'Kreatif & Desain',
      pastel: 'pastel-pink',
      badgeClass: 'badge-pink',
      image: '../assets/work-uxui.png',
      desc: 'Merancang pengalaman digital intuitif dan prototipe aplikasi yang menyelesaikan masalah nyata...',
      edu: 'Min. S1 DKV/TI',
      salary: 'Rp 8–22 Jt/bln',
      salaryNum: 15,
      popularity: 98,
      skills: ['Figma & Design System', 'User Research & Wireframing', 'Usability Testing'],
      majors: 'Desain Komunikasi Visual, Sistem Informasi, Informatika'
    },
    {
      id: 'data-analyst',
      section: 'recommended',
      title: 'Data Analyst',
      category: 'Sains & Analitika',
      pastel: 'pastel-blue',
      badgeClass: 'badge-blue',
      image: '../assets/work-data-analyst.png',
      desc: 'Menganalisis pola data kuantitatif untuk merumuskan keputusan bisnis strategis berbasis...',
      edu: 'Min. S1 Statistika/TI',
      salary: 'Rp 9–24 Jt/bln',
      salaryNum: 16,
      popularity: 96,
      skills: ['SQL & Python', 'Tableau / Power BI', 'Analisis Statistik & A/B Testing'],
      majors: 'Statistika, Informatika, Matematika, Sistem Informasi'
    },
    {
      id: 'product-manager',
      section: 'recommended',
      title: 'Product Manager',
      category: 'Bisnis & Manajemen',
      pastel: 'pastel-green',
      badgeClass: 'badge-green',
      image: '../assets/work-product-manager.png',
      desc: 'Memimpin visi dan siklus hidup produk digital mulai dari riset kebutuhan pasar hingga peluncuran.',
      edu: 'Min. S1 Manajemen/SI',
      salary: 'Rp 12–30 Jt/bln',
      salaryNum: 21,
      popularity: 95,
      skills: ['Product Roadmap & PRD', 'Stakeholder Alignment', 'Product Analytics'],
      majors: 'Sistem Informasi, Manajemen Bisnis Digital, Teknik Industri'
    },
    {
      id: 'renewable-engineer',
      section: 'emerging',
      title: 'Renewable Energy Engineer',
      category: 'Teknik & Rekayasa',
      pastel: 'pastel-green',
      badgeClass: 'badge-green',
      image: '../assets/work-renewable.png',
      desc: 'Perancangan efisiensi sistem energi terbarukan dan audit emisi industri ramah lingkungan.',
      edu: 'Min. S1 Teknik Elektro/Energi',
      salary: 'Rp 10–25 Jt/bln',
      salaryNum: 17,
      popularity: 88,
      skills: ['Desain PLTS & Smart Grid', 'Audit Energi Industri', 'Simulasi Sistem Daya'],
      majors: 'Teknik Elektro, Teknik Fisika, Teknik Lingkungan'
    },
    {
      id: 'ai-prompt',
      section: 'emerging',
      title: 'AI Prompt Engineer & LLM Specialist',
      category: 'Teknologi & Digital',
      pastel: 'pastel-yellow',
      badgeClass: 'badge-amber',
      image: '../assets/karier-informatika.png',
      desc: 'Optimalisasi interaksi model generatif AI & automasi alur kerja cerdas korporat.',
      edu: 'Min. S1 Informatika/Linguistik',
      salary: 'Rp 12–28 Jt/bln',
      salaryNum: 20,
      popularity: 94,
      skills: ['Prompt Engineering & RAG', 'Evaluasi Model LLM', 'Python & API Integration'],
      majors: 'Informatika, Ilmu Komputer, Sains Data'
    },
    {
      id: 'growth-marketing',
      section: 'emerging',
      title: 'Digital Growth Marketing Specialist',
      category: 'Bisnis & Manajemen',
      pastel: 'pastel-pink',
      badgeClass: 'badge-pink',
      image: '../assets/work-growth.png',
      desc: 'Strategi akuisisi audiens omnichannel melalui eksperimen data dan performa kampanye terukur.',
      edu: 'Min. S1 Komunikasi/Bisnis',
      salary: 'Rp 8–19 Jt/bln',
      salaryNum: 13,
      popularity: 89,
      skills: ['Performance Ads & SEO', 'Conversion Rate Optimization', 'Marketing Analytics'],
      majors: 'Manajemen Bisnis Digital, Ilmu Komunikasi, Pemasaran'
    },
    {
      id: 'cybersecurity',
      section: 'emerging',
      title: 'Cybersecurity Specialist',
      category: 'Teknologi & Digital',
      pastel: 'pastel-peach',
      badgeClass: 'badge-orange',
      image: '../assets/karier-sistem-informasi.png',
      desc: 'Melindungi infrastruktur data sensitif & mitigasi celah keamanan siber sistem perbankan/cloud.',
      edu: 'Min. S1 TI/Keamanan Siber',
      salary: 'Rp 11–29 Jt/bln',
      salaryNum: 20,
      popularity: 92,
      skills: ['Penetration Testing', 'Network & Cloud Security', 'Incident Response & SIEM'],
      majors: 'Informatika, Rekayasa Keamanan Siber, Teknik Komputer'
    },
    {
      id: 'frontend-dev',
      section: 'database',
      title: 'Frontend Developer',
      category: 'Teknologi & Digital',
      badgeClass: 'badge-blue',
      image: '../assets/karier-informatika.png',
      desc: 'Membangun tampilan web responsif performa tinggi memakai React dan arsitektur UI modern.',
      edu: 'Min. S1/D4',
      salary: 'Rp 8–21 Jt/bln',
      salaryNum: 15,
      popularity: 93,
      skills: ['HTML, CSS, JavaScript ES6+', 'React / TypeScript', 'Web Performance & Accessibility'],
      majors: 'Informatika, Rekayasa Perangkat Lunak, Sistem Informasi'
    },
    {
      id: 'konselor-pendidikan',
      section: 'database',
      title: 'Konselor Pendidikan',
      category: 'Sosial & Pendidikan',
      badgeClass: 'badge-pink',
      image: '../assets/karier-psikologi.png',
      desc: 'Membimbing siswa dalam pengembangan karakter akademik dan pemetaan kesiapan studi lanjut.',
      edu: 'Min. S1 Psikologi',
      salary: 'Rp 6–14 Jt/bln',
      salaryNum: 10,
      popularity: 82,
      skills: ['Asesmen Psikologi Pendidikan', 'Konseling Remaja', 'Perencanaan Kurikulum Karier'],
      majors: 'Psikologi, Bimbingan dan Konseling'
    },
    {
      id: 'financial-risk',
      section: 'database',
      title: 'Financial Risk Analyst',
      category: 'Bisnis & Manajemen',
      badgeClass: 'badge-amber',
      image: '../assets/karier-bisnis.png',
      desc: 'Mengukur profil risiko portofolio investasi korporat dan mitigasi volatilitas pasar.',
      edu: 'Min. S1 Akuntansi',
      salary: 'Rp 10–24 Jt/bln',
      salaryNum: 17,
      popularity: 86,
      skills: ['Financial Modeling', 'Manajemen Risiko Kredit', 'Regulasi Perbankan'],
      majors: 'Akuntansi, Manajemen Keuangan, Ilmu Ekonomi'
    },
    {
      id: 'epidemiologist',
      section: 'database',
      title: 'Epidemiologist',
      category: 'Kesehatan',
      badgeClass: 'badge-green',
      image: '../assets/karier-biomedis.png',
      desc: 'Mempelajari pola penyebaran penyakit dan merancang kebijakan intervensi kesehatan masyarakat.',
      edu: 'Min. S1 Kesmas',
      salary: 'Rp 8–18 Jt/bln',
      salaryNum: 13,
      popularity: 80,
      skills: ['Biostatistik', 'Surveilans Kesehatan', 'Riset Kebijakan Publik'],
      majors: 'Kesehatan Masyarakat, Kedokteran, Biostatistik'
    },
    {
      id: 'sustainable-architect',
      section: 'database',
      title: 'Sustainable Architect',
      category: 'Teknik & Rekayasa',
      badgeClass: 'badge-orange',
      image: '../assets/work-renewable.png',
      desc: 'Perancangan struktur bangunan hemat energi berstandar green building dan ramah iklim.',
      edu: 'Min. S1 Arsitektur',
      salary: 'Rp 9–22 Jt/bln',
      salaryNum: 15,
      popularity: 84,
      skills: ['BIM & AutoCAD', 'Desain Pasif Tropis', 'Sertifikasi Green Building'],
      majors: 'Arsitektur, Teknik Sipil, Desain Interior'
    },
    {
      id: 'motion-3d',
      section: 'database',
      title: '3D Motion Designer',
      category: 'Kreatif & Desain',
      badgeClass: 'badge-pink',
      image: '../assets/karier-dkv.png',
      desc: 'Kreasi animasi visual 3D untuk iklan sinematik, game development, dan aset interaktif.',
      edu: 'Min. D3/S1 DKV',
      salary: 'Rp 7–19 Jt/bln',
      salaryNum: 13,
      popularity: 87,
      skills: ['Blender / Cinema 4D', 'Lighting & Rendering', 'Motion Compositing'],
      majors: 'Desain Komunikasi Visual, Animasi, Teknologi Game'
    },
    {
      id: 'legal-counsel',
      section: 'database',
      title: 'Corporate Legal Counsel',
      category: 'Sosial & Pendidikan',
      badgeClass: 'badge-purple',
      image: '../assets/work-product-manager.png',
      desc: 'Kepatuhan regulasi merger/akuisisi serta perlindungan hak kekayaan intelektual bisnis.',
      edu: 'Min. S1 Ilmu Hukum',
      salary: 'Rp 11–26 Jt/bln',
      salaryNum: 18,
      popularity: 85,
      skills: ['Contract Drafting', 'Corporate Compliance', 'Hukum Bisnis & HKI'],
      majors: 'Ilmu Hukum, Hukum Bisnis'
    },
    {
      id: 'bioinformatics',
      section: 'database',
      title: 'Bioinformatics Scientist',
      category: 'Sains & Analitika',
      badgeClass: 'badge-green',
      image: '../assets/karier-biomedis.png',
      desc: 'Mengolah data sekuensing genomik menggunakan algoritma komputasi dan pembelajaran mesin.',
      edu: 'Min. S1 Biologi/IT',
      salary: 'Rp 10–25 Jt/bln',
      salaryNum: 17,
      popularity: 83,
      skills: ['Python / R Genomics', 'Analisis Sekuens Biologis', 'Statistika Komputasional'],
      majors: 'Bioteknologi, Teknik Biomedis, Ilmu Komputer'
    },
    {
      id: 'cloud-architect',
      section: 'database',
      title: 'Cloud Solutions Architect',
      category: 'Teknologi & Digital',
      badgeClass: 'badge-blue',
      image: '../assets/karier-sistem-informasi.png',
      desc: 'Merancang infrastruktur cloud berskala tinggi yang aman, hemat biaya, dan andal.',
      edu: 'Min. S1 Informatika',
      salary: 'Rp 14–32 Jt/bln',
      salaryNum: 23,
      popularity: 91,
      skills: ['AWS / GCP / Azure', 'Kubernetes & Terraform', 'Arsitektur Microservices'],
      majors: 'Informatika, Teknik Komputer, Sistem Informasi'
    }
  ];

  const COMPANIES = [
    {
      name: 'Bank Mandiri',
      sector: 'Perbankan & Layanan Keuangan',
      careerUrl: 'mandiricareer.net',
      abbr: 'BM',
      bg: '#ffffff',
      color: '#003d79',
      image: '../assets/work-data-analyst.png',
      companyDesc:
        'Bank BUMN terbesar di Indonesia yang aktif merekrut talenta muda digital, analis data, dan calon pemimpin perbankan melalui jalur akselerasi karier.',
      logoSvg:
        '<img src="../assets/logo-mandiri.png" alt="Logo Bank Mandiri" style="width: 36px; height: 36px; object-fit: contain;" />',
  roles: [
    'Officer Development Program (ODP)',
    'Data Analyst & Credit Risk',
    'IT Digital Banking Engineer',
    'Wealth Management Associate'
  ]
},
{
  name: 'BCA',
  sector: 'Perbankan & Teknologi Finansial',
  careerUrl: 'karir.bca.co.id',
  abbr: 'BCA',
  bg: '#005baa',
  color: '#ffffff',
  image: '../assets/work-uxui.png',
  companyDesc:
    'Institusi perbankan swasta terkemuka dengan ekosistem transaksi digital modern, membuka program pelatihan intensif bagi lulusan teknologi, desain, dan bisnis.',
  logoSvg:
    '<img src="../assets/logo-bca.png" alt="Logo Bank BCA" style="width: 36px; height: 36px; object-fit: contain;" />',
  roles: [
    'IT Trainee Program (BCA IT)',
    'UX/UI Designer & Researcher',
    'Cybersecurity Analyst',
    'Management Development Program (MDP)'
  ]
},
{
  name: 'Telkom Indonesia',
  sector: 'Telekomunikasi & Infrastruktur Digital',
  careerUrl: 'rekrutmen.telkom.co.id',
  abbr: 'TLK',
  bg: '#ffffff',
  color: '#e11d48',
  image: '../assets/karier-informatika.png',
  companyDesc:
    'Perusahaan telekomunikasi digital milik negara yang membangun konektivitas, cloud, dan solusi AI nasional dengan budaya kerja kolaboratif.',
  logoSvg:
     '<img src="../assets/logo-telkom.png" alt="Logo Telkom Indonesia" style="width: 36px; height: 36px; object-fit: contain;" />',
  roles: [
    'Great People Trainee Program (GPTP)',
    'Digital Product Manager',
    'AI & Cloud Solutions Engineer',
    'Network Infrastructure Specialist'
  ]
},
{
  name: 'Pertamina',
  sector: 'Energi & Transisi Berkelanjutan',
  careerUrl: 'recruitment.pertamina.com',
  abbr: 'PTM',
  bg: '#ffffff',
  color: '#059669',
  image: '../assets/work-renewable.png',
  companyDesc:
    'Perusahaan energi nasional yang tengah bertransformasi menuju energi baru terbarukan, dekarbonisasi industri, dan teknologi keberlanjutan.',
  logoSvg:
     '<img src="../assets/logo-pertamina.png" alt="Logo Pertama" style="width: 36px; height: 36px; object-fit: contain;" />',
  roles: [
    'Bimbingan Profesi Sarjana (BPS)',
    'Renewable Energy Engineer',
    'Health, Safety & Environment (HSE) Specialist',
    'Process & Chemical Engineer'
  ]
},
{
  name: 'Tokopedia',
  sector: 'E-Commerce & Ekosistem Digital',
  careerUrl: 'tokopedia.com/careers',
  abbr: 'TKP',
  bg: '#ffffff',
  color: '#ffffff',
  image: '../assets/work-growth.png',
  companyDesc:
    'Perusahaan teknologi perdagangan digital yang memberdayakan jutaan UMKM di Indonesia melalui rekayasa perangkat lunak, analitik data, dan inovasi produk.',
  logoSvg:
    '<img src="../assets/logo-tokped.png" alt="Logo Tokopedia" style="width: 36px; height: 36px; object-fit: contain;" />',
  roles: [
    'Frontend & Mobile Software Engineer',
    'Product Designer (UI/UX)',
    'Business Intelligence & Data Analyst',
    'Digital Growth Marketing Specialist'
  ]
},
{
  name: 'Gojek',
  sector: 'Teknologi On-Demand & Mobilitas',
  careerUrl: 'career.gojek.com',
  abbr: 'GJK',
  bg: '#ffffff',
  color: '#ffffff',
  image: '../assets/work-product-manager.png',
  companyDesc:
    'Platform teknologi on-demand terdepan di Asia Tenggara yang menggabungkan rekayasa sistem skala tinggi, machine learning, dan desain produk yang berdampak sosial.',
  logoSvg:
    '<img src="../assets/logo-gojek.png" alt="Logo Gojek" style="width: 36px; height: 36px; object-fit: contain;" />',
  roles: [
    'Software Engineer (Backend / Mobile)',
    'Data Scientist & ML Engineer',
    'Associate Product Manager',
    'UX Researcher'
  ]
}
  ];

let activeCategory = 'all';
let searchQuery = '';
let sortMode = 'popular';
let currentPage = 1;
const pageSize = 8;

const searchInput = document.getElementById('workSearchInput');
const filterResetBtn = document.getElementById('filterResetBtn');
const categoryPills = document.getElementById('categoryPills');
const sortSelect = document.getElementById('workSortSelect');

const recommendedSection = document.getElementById('recommendedSection');
const emergingSection = document.getElementById('emergingSection');
const recommendedGrid = document.getElementById('recommendedGrid');
const emergingGrid = document.getElementById('emergingGrid');
const companiesGrid = document.getElementById('companiesGrid');
const databaseGrid = document.getElementById('databaseGrid');
const emptyState = document.getElementById('workEmptyState');
const emptyResetBtn = document.getElementById('emptyResetBtn');
const paginationRow = document.getElementById('paginationRow');
const paginationInfo = document.getElementById('paginationInfo');
const paginationControls = document.getElementById('paginationControls');

function getBadgeSvg(id) {
  if (id === 'uxui' || id === 'motion-3d') {
    return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M14.5 4.5 19.5 9.5M4 20l4.5-1 10-10-3.5-3.5-10 10L4 20Z" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }
  if (id === 'data-analyst' || id === 'financial-risk') {
    return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M4 18h16M6 14l4-4 3 3 5-6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }
  if (id === 'product-manager') {
    return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" stroke-width="1.9"/><path d="M4 10h16M10 10v10" stroke="currentColor" stroke-width="1.9"/></svg>';
  }
  if (id === 'renewable-engineer' || id === 'sustainable-architect') {
    return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M5 19C5 11 11 5 19 5c0 8-6 14-14 14Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M5 19l7-7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';
  }
  if (id === 'ai-prompt' || id === 'frontend-dev' || id === 'cloud-architect') {
    return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="m8 9-3 3 3 3M16 9l3 3-3 3M13 7l-2 10" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }
  if (id === 'cybersecurity' || id === 'epidemiologist') {
    return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M12 3 5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6l-7-3Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>';
  }
  if (id === 'growth-marketing') {
    return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M4 14v-4l12-4v12L4 14Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M7 15v4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';
  }
  return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="3.5" stroke="currentColor" stroke-width="1.9"/><path d="M5 20a7 7 0 0 1 14 0" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';
}

function matchesFilter(item) {
  const catMatch = activeCategory === 'all' || item.category === activeCategory;
  const q = searchQuery.trim().toLowerCase();
  if (!q) return catMatch;
  const text = (item.title + ' ' + item.desc + ' ' + item.category + ' ' + item.skills.join(' ')).toLowerCase();
  return catMatch && text.indexOf(q) !== -1;
}

function renderCompanies() {
  if (!companiesGrid) return;
  companiesGrid.innerHTML = COMPANIES.map(function (c, idx) {
    return (
      '<button type="button" class="company-card" data-company-idx="' +
      idx +
      '">' +
      '<div class="company-left">' +
      '<span class="company-logo-box" style="background:' +
      c.bg +
      ';color:' +
      c.color +
      '">' +
      c.logoSvg +
      '</span>' +
      '<div class="company-info"><strong>' +
      c.name +
      '</strong><span>' +
      c.sector +
      '</span></div>' +
      '</div>' +
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="#6c677a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      '</button>'
    );
  }).join('');
}

function renderWorkSections() {
  const recItems = CAREERS.filter(function (c) {
    return c.section === 'recommended' && matchesFilter(c);
  });
  const emgItems = CAREERS.filter(function (c) {
    return c.section === 'emerging' && matchesFilter(c);
  });

  if (recommendedGrid && recommendedSection) {
    recommendedSection.hidden = recItems.length === 0;
    recommendedGrid.innerHTML = recItems
      .map(function (item) {
        return (
          '<article class="featured-card ' +
          item.pastel +
          '">' +
          '<div class="card-thumb">' +
          '<img src="' +
          item.image +
          '" alt="' +
          item.title +
          '" />' +
          '<span class="card-icon-badge ' +
          item.badgeClass +
          '" aria-hidden="true">' +
          getBadgeSvg(item.id) +
          '</span>' +
          '</div>' +
          '<h3>' +
          item.title +
          '</h3>' +
          '<p>' +
          item.desc +
          '</p>' +
          '<button type="button" class="white-pill-btn" data-career-id="' +
          item.id +
          '"><span>Lihat Detail Karier</span><span>&rarr;</span></button>' +
          '</article>'
        );
      })
      .join('');
  }

  if (emergingGrid && emergingSection) {
    emergingSection.hidden = emgItems.length === 0;
    emergingGrid.innerHTML = emgItems
      .map(function (item) {
        return (
          '<article class="emerging-card ' +
          item.pastel +
          '">' +
          '<div class="card-thumb">' +
          '<img src="' +
          item.image +
          '" alt="' +
          item.title +
          '" />' +
          '<span class="card-icon-badge ' +
          item.badgeClass +
          '" aria-hidden="true">' +
          getBadgeSvg(item.id) +
          '</span>' +
          '</div>' +
          '<h3>' +
          item.title +
          '</h3>' +
          '<p>' +
          item.desc +
          '</p>' +
          '<button type="button" class="white-pill-btn" data-career-id="' +
          item.id +
          '"><span>Lihat Detail</span><span>&rarr;</span></button>' +
          '</article>'
        );
      })
      .join('');
  }

  const isFiltering = activeCategory !== 'all' || searchQuery.trim() !== '';
  let dbPool = isFiltering
    ? CAREERS.filter(matchesFilter)
    : CAREERS.filter(function (c) {
      return c.section === 'database';
    });

  dbPool = dbPool.slice().sort(function (a, b) {
    if (sortMode === 'salary') return b.salaryNum - a.salaryNum;
    if (sortMode === 'az') return a.title.localeCompare(b.title);
    return b.popularity - a.popularity;
  });

  const totalItems = dbPool.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  if (currentPage > totalPages) currentPage = totalPages;

  const startIdx = (currentPage - 1) * pageSize;
  const visibleItems = dbPool.slice(startIdx, startIdx + pageSize);

  if (databaseGrid) {
    databaseGrid.innerHTML = visibleItems
      .map(function (item) {
        return (
          '<article class="db-card">' +
          '<div class="card-thumb">' +
          '<img src="' +
          item.image +
          '" alt="' +
          item.title +
          '" />' +
          '<span class="card-icon-badge ' +
          item.badgeClass +
          '" aria-hidden="true">' +
          getBadgeSvg(item.id) +
          '</span>' +
          '</div>' +
          '<h3>' +
          item.title +
          '</h3>' +
          '<p>' +
          item.desc +
          '</p>' +
          '<div class="db-card-footer">' +
          '<span class="db-edu">' +
          item.edu +
          '</span>' +
          '<button type="button" class="db-detail-link" data-career-id="' +
          item.id +
          '">Detail &rarr;</button>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  if (emptyState && paginationRow) {
    const noMatches = totalItems === 0 && recItems.length === 0 && emgItems.length === 0;
    emptyState.hidden = !noMatches;
    paginationRow.hidden = totalItems === 0;
  }

  if (paginationInfo && paginationControls && totalItems > 0) {
    paginationInfo.textContent =
      'Menampilkan ' +
      visibleItems.length +
      ' dari ' +
      totalItems +
      ' profesi terdaftar (Halaman ' +
      currentPage +
      ' dari ' +
      totalPages +
      ')';

    let btnsHtml =
      '<button type="button" class="page-btn" data-page="' +
      (currentPage - 1) +
      '" ' +
      (currentPage === 1 ? 'disabled' : '') +
      '>&lsaquo; Sebelumnya</button>';

    for (let p = 1; p <= totalPages; p++) {
      btnsHtml +=
        '<button type="button" class="page-btn ' +
        (p === currentPage ? 'is-active' : '') +
        '" data-page="' +
        p +
        '">' +
        p +
        '</button>';
    }

    btnsHtml +=
      '<button type="button" class="page-btn" data-page="' +
      (currentPage + 1) +
      '" ' +
      (currentPage === totalPages ? 'disabled' : '') +
      '>Selanjutnya &rsaquo;</button>';

    paginationControls.innerHTML = btnsHtml;
  }
}

if (searchInput) {
  searchInput.addEventListener('input', function () {
    searchQuery = searchInput.value;
    currentPage = 1;
    renderWorkSections();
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
    currentPage = 1;
    renderWorkSections();
  });
}

if (sortSelect) {
  sortSelect.addEventListener('change', function () {
    sortMode = sortSelect.value;
    currentPage = 1;
    renderWorkSections();
  });
}

function resetAllFilters() {
  activeCategory = 'all';
  searchQuery = '';
  currentPage = 1;
  if (searchInput) searchInput.value = '';
  if (categoryPills) {
    categoryPills.querySelectorAll('.cat-pill').forEach(function (el) {
      el.classList.toggle('is-active', el.getAttribute('data-category') === 'all');
    });
  }
  renderWorkSections();
}

if (filterResetBtn) filterResetBtn.addEventListener('click', resetAllFilters);
if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetAllFilters);

if (paginationControls) {
  paginationControls.addEventListener('click', function (e) {
    const btn = e.target.closest('[data-page]');
    if (!btn || btn.disabled) return;
    currentPage = Number(btn.getAttribute('data-page')) || 1;
    renderWorkSections();
  });
}

document.addEventListener('click', function (e) {
  const careerBtn = e.target.closest('[data-career-id]');
  if (careerBtn) {
    const id = careerBtn.getAttribute('data-career-id');
    const found = CAREERS.find(function (c) {
      return c.id === id;
    });
    if (found && window.SimpulDiriModal) window.SimpulDiriModal.openWorkModal(found);
    return;
  }

  const companyBtn = e.target.closest('[data-company-idx]');
  if (companyBtn) {
    const idx = Number(companyBtn.getAttribute('data-company-idx'));
    if (COMPANIES[idx] && window.SimpulDiriModal) {
      window.SimpulDiriModal.openCompanyModal(COMPANIES[idx]);
    }
  }
});

renderCompanies();
renderWorkSections();
}) ();
