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
      popularity: 99,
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
      popularity: 98,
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
      popularity: 97,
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
      popularity: 96,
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
      popularity: 95,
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
      popularity: 94,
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
      popularity: 93,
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
      popularity: 92,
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
      popularity: 90,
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
    if (id === 'uxui') {
      return `<svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6.23333 8.20417L8.20417 6.21042L6.92083 4.90417L5.9125 5.9125L4.62917 4.62917L5.61458 3.62083L4.58333 2.58958L2.58958 4.58333L6.23333 8.20417V8.20417M13.75 15.7437L15.7437 13.75L14.7125 12.7188L13.7042 13.7042L12.4208 12.4208L13.4062 11.4125L12.1 10.1292L10.1292 12.1L13.75 15.7437V15.7437M14.3 2.75L15.6062 4.05625V4.05625L14.3 2.75V2.75V2.75M4.8125 17.4167H0.916667V13.5208L4.92708 9.51042L0 4.58333L4.58333 0L9.53333 4.95L12.9937 1.46667C13.1771 1.28333 13.3833 1.14583 13.6125 1.05417C13.8417 0.9625 14.0785 0.916667 14.3229 0.916667C14.5674 0.916667 14.8042 0.9625 15.0333 1.05417C15.2625 1.14583 15.4688 1.28333 15.6521 1.46667L16.8667 2.70417C17.05 2.8875 17.1875 3.09375 17.2792 3.32292C17.3708 3.55208 17.4167 3.78889 17.4167 4.03333C17.4167 4.27778 17.3708 4.51076 17.2792 4.73229C17.1875 4.95382 17.05 5.15625 16.8667 5.33958L13.4062 8.82292L18.3333 13.75L13.75 18.3333L8.82292 13.4062L4.8125 17.4167V17.4167M2.75 15.5833H4.03333L13.0167 6.62292L11.7104 5.31667L2.75 14.3V15.5833V15.5833M12.375 5.98125L11.7104 5.31667V5.31667L13.0167 6.62292V6.62292L12.375 5.98125V5.98125" fill="#9D174D"/>
      </svg>`;
    }
    if (id === 'data-analyst') {
      return `<svg width="19" height="20" viewBox="0 0 19 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1.48958 11.9396L0 10.8625L4.58333 3.52917L7.33333 6.7375L11 0.779167L13.75 4.90417L16.8438 0L18.3333 1.07708L13.7958 8.27292L11.0688 4.17083L7.58542 9.83125L4.8125 6.6L1.48958 11.9396V11.9396M12.375 15.5833C13.0167 15.5833 13.559 15.3618 14.0021 14.9187C14.4451 14.4757 14.6667 13.9333 14.6667 13.2917C14.6667 12.65 14.4451 12.1076 14.0021 11.6646C13.559 11.2215 13.0167 11 12.375 11C11.7333 11 11.191 11.2215 10.7479 11.6646C10.3049 12.1076 10.0833 12.65 10.0833 13.2917C10.0833 13.9333 10.3049 14.4757 10.7479 14.9187C11.191 15.3618 11.7333 15.5833 12.375 15.5833V15.5833M17.05 19.25L14.575 16.775C14.2542 16.9889 13.9066 17.1493 13.5323 17.2563C13.158 17.3632 12.7722 17.4167 12.375 17.4167C11.2292 17.4167 10.2552 17.0156 9.45312 16.2135C8.65104 15.4115 8.25 14.4375 8.25 13.2917C8.25 12.1458 8.65104 11.1719 9.45312 10.3698C10.2552 9.56771 11.2292 9.16667 12.375 9.16667C13.5208 9.16667 14.4948 9.56771 15.2969 10.3698C16.099 11.1719 16.5 12.1458 16.5 13.2917C16.5 13.6889 16.4465 14.0747 16.3396 14.449C16.2326 14.8233 16.0722 15.1708 15.8583 15.4917L18.3333 17.9667L17.05 19.25V19.25" fill="#1E40AF"/>
      </svg>`;
    }
    if (id === 'product-manager') {
      return `<svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1.83333 16.5C1.32917 16.5 0.897569 16.3205 0.538542 15.9615C0.179514 15.6024 0 15.1708 0 14.6667V1.83333C0 1.32917 0.179514 0.897569 0.538542 0.538542C0.897569 0.179514 1.32917 0 1.83333 0H14.6667C15.1708 0 15.6024 0.179514 15.9615 0.538542C16.3205 0.897569 16.5 1.32917 16.5 1.83333V14.6667C16.5 15.1708 16.3205 15.6024 15.9615 15.9615C15.6024 16.3205 15.1708 16.5 14.6667 16.5H1.83333V16.5M1.83333 14.6667H7.33333V1.83333H1.83333V1.83333V1.83333V14.6667V14.6667V14.6667V14.6667M9.16667 14.6667H14.6667V14.6667V14.6667V8.25H9.16667V14.6667V14.6667M9.16667 6.41667H14.6667V1.83333V1.83333V1.83333H9.16667V6.41667V6.41667" fill="#047857"/>
      </svg>`;
    }
    if (id === 'renewable-engineer') {
      return `<svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2 12.1603C1.375 11.5353 0.885417 10.813 0.53125 9.99359C0.177083 9.17414 0 8.32692 0 7.45192C0 6.57692 0.166667 5.71234 0.5 4.85817C0.833333 4.00401 1.375 3.20192 2.125 2.45192C2.61111 1.96581 3.21181 1.54915 3.92708 1.20192C4.64236 0.854701 5.48958 0.580395 6.46875 0.379006C7.44792 0.177618 8.56597 0.0560897 9.82292 0.0144231C11.0799 -0.0272436 12.4861 0.0213675 14.0417 0.160256C14.1528 1.63248 14.1875 2.98665 14.1458 4.22276C14.1042 5.45887 13.9896 6.57345 13.8021 7.56651C13.6146 8.55956 13.3507 9.42762 13.0104 10.1707C12.6701 10.9137 12.25 11.5353 11.75 12.0353C11.0139 12.7714 10.2326 13.3096 9.40625 13.6498C8.57986 13.9901 7.73611 14.1603 6.875 14.1603C5.97222 14.1603 5.09028 13.9832 4.22917 13.629C3.36806 13.2748 2.625 12.7853 2 12.1603V12.1603M4.33333 11.8269C4.73611 12.063 5.14931 12.2332 5.57292 12.3373C5.99653 12.4415 6.43056 12.4936 6.875 12.4936C7.51389 12.4936 8.14583 12.3651 8.77083 12.1082C9.39583 11.8512 9.99306 11.438 10.5625 10.8686C10.8125 10.6186 11.066 10.2679 11.3229 9.81651C11.5799 9.36512 11.8021 8.77484 11.9896 8.04567C12.1771 7.31651 12.3194 6.43456 12.4167 5.39984C12.5139 4.36512 12.5278 3.13248 12.4583 1.70192C11.7778 1.67415 11.0104 1.66373 10.1562 1.67067C9.30208 1.67762 8.45139 1.74359 7.60417 1.86859C6.75694 1.99359 5.95139 2.19498 5.1875 2.47276C4.42361 2.75053 3.79861 3.13248 3.3125 3.61859C2.6875 4.24359 2.25694 4.86165 2.02083 5.47276C1.78472 6.08387 1.66667 6.67415 1.66667 7.24359C1.66667 8.06303 1.82292 8.78178 2.13542 9.39984C2.44792 10.0179 2.72222 10.4519 2.95833 10.7019C3.54167 9.59081 4.3125 8.52484 5.27083 7.50401C6.22917 6.48317 7.34722 5.64637 8.625 4.99359C7.625 5.86859 6.75347 6.85817 6.01042 7.96234C5.26736 9.06651 4.70833 10.3547 4.33333 11.8269V11.8269" fill="#047857"/>
      </svg>`;
    }
    if (id === 'ai-prompt') {
      return `<svg width="19" height="16" viewBox="0 0 19 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2.5 10.8333C1.80556 10.8333 1.21528 10.5903 0.729167 10.1042C0.243056 9.61806 0 9.02778 0 8.33333C0 7.63889 0.243056 7.04861 0.729167 6.5625C1.21528 6.07639 1.80556 5.83333 2.5 5.83333V4.16667C2.5 3.70833 2.66319 3.31597 2.98958 2.98958C3.31597 2.66319 3.70833 2.5 4.16667 2.5H6.66667C6.66667 1.80556 6.90972 1.21528 7.39583 0.729167C7.88194 0.243056 8.47222 0 9.16667 0C9.86111 0 10.4514 0.243056 10.9375 0.729167C11.4236 1.21528 11.6667 1.80556 11.6667 2.5H14.1667C14.625 2.5 15.0174 2.66319 15.3438 2.98958C15.6701 3.31597 15.8333 3.70833 15.8333 4.16667V5.83333C16.5278 5.83333 17.1181 6.07639 17.6042 6.5625C18.0903 7.04861 18.3333 7.63889 18.3333 8.33333C18.3333 9.02778 18.0903 9.61806 17.6042 10.1042C17.1181 10.5903 16.5278 10.8333 15.8333 10.8333V14.1667C15.8333 14.625 15.6701 15.0174 15.3438 15.3438C15.0174 15.6701 14.625 15.8333 14.1667 15.8333H4.16667C3.70833 15.8333 3.31597 15.6701 2.98958 15.3438C2.66319 15.0174 2.5 14.625 2.5 14.1667V10.8333V10.8333M6.66667 9.16667C7.01389 9.16667 7.30903 9.04514 7.55208 8.80208C7.79514 8.55903 7.91667 8.26389 7.91667 7.91667C7.91667 7.56944 7.79514 7.27431 7.55208 7.03125C7.30903 6.78819 7.01389 6.66667 6.66667 6.66667C6.31944 6.66667 6.02431 6.78819 5.78125 7.03125C5.53819 7.27431 5.41667 7.56944 5.41667 7.91667C5.41667 8.26389 5.53819 8.55903 5.78125 8.80208C6.02431 9.04514 6.31944 9.16667 6.66667 9.16667V9.16667M11.6667 9.16667C12.0139 9.16667 12.309 9.04514 12.5521 8.80208C12.7951 8.55903 12.9167 8.26389 12.9167 7.91667C12.9167 7.56944 12.7951 7.27431 12.5521 7.03125C12.309 6.78819 12.0139 6.66667 11.6667 6.66667C11.3194 6.66667 11.0243 6.78819 10.7812 7.03125C10.5382 7.27431 10.4167 7.56944 10.4167 7.91667C10.4167 8.26389 10.5382 8.55903 10.7812 8.80208C11.0243 9.04514 11.3194 9.16667 11.6667 9.16667V9.16667M5.83333 12.5H12.5V10.8333H5.83333V12.5V12.5M4.16667 14.1667H14.1667V14.1667V14.1667V4.16667V4.16667V4.16667H4.16667V4.16667V4.16667V14.1667V14.1667V14.1667V14.1667" fill="#B45309"/>
      </svg>`;
    }
    if (id === 'growth-marketing') {
      return `<svg width="17" height="14" viewBox="0 0 17 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13.3333 7.5V5.83333H16.6667V7.5H13.3333V7.5M14.3333 13.3333L11.6667 11.3333L12.6667 10L15.3333 12L14.3333 13.3333V13.3333M12.6667 3.33333L11.6667 2L14.3333 0L15.3333 1.33333L12.6667 3.33333V3.33333M2.5 12.5V9.16667H1.66667C1.20833 9.16667 0.815972 9.00347 0.489583 8.67708C0.163194 8.35069 0 7.95833 0 7.5V5.83333C0 5.375 0.163194 4.98264 0.489583 4.65625C0.815972 4.32986 1.20833 4.16667 1.66667 4.16667H5L9.16667 1.66667V11.6667L5 9.16667H4.16667V12.5H2.5V12.5M7.5 8.70833V4.625L5.45833 5.83333H1.66667V5.83333V5.83333V7.5V7.5V7.5H5.45833L7.5 8.70833V8.70833M10 9.45833V3.875C10.375 4.20833 10.6771 4.61458 10.9062 5.09375C11.1354 5.57292 11.25 6.09722 11.25 6.66667C11.25 7.23611 11.1354 7.76042 10.9062 8.23958C10.6771 8.71875 10.375 9.125 10 9.45833V9.45833" fill="#9D174D"/>
      </svg>`;
    }
    if (id === 'cybersecurity') {
      return `<svg width="14" height="17" viewBox="0 0 14 17" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6.66667 16.6667C4.73611 16.1806 3.14236 15.0729 1.88542 13.3438C0.628472 11.6146 0 9.69444 0 7.58333V2.5L6.66667 0L13.3333 2.5V7.58333C13.3333 9.69444 12.7049 11.6146 11.4479 13.3438C10.191 15.0729 8.59722 16.1806 6.66667 16.6667V16.6667M6.66667 14.9167C8.01389 14.5 9.13889 13.6771 10.0417 12.4479C10.9444 11.2188 11.4722 9.84722 11.625 8.33333H6.66667V1.77083L1.66667 3.64583V7.58333C1.66667 7.73611 1.66667 7.86111 1.66667 7.95833C1.66667 8.05556 1.68056 8.18056 1.70833 8.33333H6.66667V14.9167V14.9167" fill="#C2410C"/>
      </svg>`;
    }
    if (id === 'frontend-dev') {
      return `<svg width="14" height="17" viewBox="0 0 14 17" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1.5 15V15V15V15V1.5V1.5V1.5V1.5V1.5V1.5V9V9C1.5 9 1.5 9.4375 1.5 10.3125C1.5 11.1875 1.5 12.25 1.5 13.5V15V15M5.25 3.75C5.4625 3.75 5.64062 3.67812 5.78438 3.53437C5.92813 3.39062 6 3.2125 6 3C6 2.7875 5.92813 2.60938 5.78438 2.46563C5.64062 2.32188 5.4625 2.25 5.25 2.25C5.0375 2.25 4.85938 2.32188 4.71562 2.46563C4.57187 2.60938 4.5 2.7875 4.5 3C4.5 3.2125 4.57187 3.39062 4.71562 3.53437C4.85938 3.67812 5.0375 3.75 5.25 3.75V3.75M1.5 16.5C1.0875 16.5 0.734375 16.3531 0.440625 16.0594C0.146875 15.7656 0 15.4125 0 15V1.5C0 1.0875 0.146875 0.734375 0.440625 0.440625C0.734375 0.146875 1.0875 0 1.5 0H9C9.4125 0 9.76562 0.146875 10.0594 0.440625C10.3531 0.734375 10.5 1.0875 10.5 1.5V3.825C10.725 3.9125 10.9062 4.05 11.0437 4.2375C11.1812 4.425 11.25 4.6375 11.25 4.875V6.375C11.25 6.6125 11.1812 6.825 11.0437 7.0125C10.9062 7.2 10.725 7.3375 10.5 7.425V9H9V1.5V1.5V1.5H1.5V1.5V1.5V15V15V15H3V16.5H1.5V16.5M7.2 16.2L4.5 13.5L7.2 10.8L8.25 11.8687L6.61875 13.5L8.25 15.1313L7.2 16.2V16.2M10.8 16.2L9.75 15.1313L11.3813 13.5L9.75 11.8687L10.8 10.8L13.5 13.5L10.8 16.2V16.2" fill="#1D4ED8"/>
      </svg>`;
    }
    if (id === 'konselor-pendidikan') {
      return `<svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2.25 15V11.775C1.5375 11.125 0.984375 10.3656 0.590625 9.49687C0.196875 8.62813 0 7.7125 0 6.75C0 4.875 0.65625 3.28125 1.96875 1.96875C3.28125 0.65625 4.875 0 6.75 0C8.3125 0 9.69687 0.459375 10.9031 1.37812C12.1094 2.29688 12.8938 3.49375 13.2563 4.96875L14.2312 8.8125C14.2937 9.05 14.25 9.26562 14.1 9.45938C13.95 9.65313 13.75 9.75 13.5 9.75H12V12C12 12.4125 11.8531 12.7656 11.5594 13.0594C11.2656 13.3531 10.9125 13.5 10.5 13.5H9V15H7.5V12H10.5V12V12V8.25H12.525L11.8125 5.34375C11.525 4.20625 10.9125 3.28125 9.975 2.56875C9.0375 1.85625 7.9625 1.5 6.75 1.5C5.3 1.5 4.0625 2.00625 3.0375 3.01875C2.0125 4.03125 1.5 5.2625 1.5 6.7125C1.5 7.4625 1.65313 8.175 1.95938 8.85C2.26562 9.525 2.7 10.125 3.2625 10.65L3.75 11.1V15H2.25V15M7.0125 8.25V8.25V8.25V8.25V8.25V8.25V8.25V8.25V8.25V8.25V8.25V8.25V8.25V8.25V8.25V8.25V8.25V8.25M6 9.75H7.5L7.6125 8.8125C7.7125 8.775 7.80312 8.73125 7.88438 8.68125C7.96563 8.63125 8.0375 8.575 8.1 8.5125L8.9625 8.8875L9.7125 7.6125L8.9625 7.05C8.9875 6.95 9 6.85 9 6.75C9 6.65 8.9875 6.55 8.9625 6.45L9.7125 5.8875L8.9625 4.6125L8.1 4.9875C8.0375 4.925 7.96563 4.86875 7.88438 4.81875C7.80312 4.76875 7.7125 4.725 7.6125 4.6875L7.5 3.75H6L5.8875 4.6875C5.7875 4.725 5.69688 4.76875 5.61562 4.81875C5.53437 4.86875 5.4625 4.925 5.4 4.9875L4.5375 4.6125L3.7875 5.8875L4.5375 6.45C4.5125 6.55 4.5 6.65 4.5 6.75C4.5 6.85 4.5125 6.95 4.5375 7.05L3.7875 7.6125L4.5375 8.8875L5.4 8.5125C5.4625 8.575 5.53437 8.63125 5.61562 8.68125C5.69688 8.73125 5.7875 8.775 5.8875 8.8125L6 9.75V9.75M6.75 7.875C6.4375 7.875 6.17188 7.76562 5.95312 7.54688C5.73438 7.32812 5.625 7.0625 5.625 6.75C5.625 6.4375 5.73438 6.17188 5.95312 5.95312C6.17188 5.73438 6.4375 5.625 6.75 5.625C7.0625 5.625 7.32812 5.73438 7.54688 5.95312C7.76562 6.17188 7.875 6.4375 7.875 6.75C7.875 7.0625 7.76562 7.32812 7.54688 7.54688C7.32812 7.76562 7.0625 7.875 6.75 7.875V7.875" fill="#9D174D"/>
    </svg>`;
    }
    if (id === 'cloud-architect') {
      return `<svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2.25 15V11.775C1.5375 11.125 0.984375 10.3656 0.590625 9.49687C0.196875 8.62813 0 7.7125 0 6.75C0 4.875 0.65625 3.28125 1.96875 1.96875C3.28125 0.65625 4.875 0 6.75 0C8.3125 0 9.69687 0.459375 10.9031 1.37812C12.1094 2.29688 12.8938 3.49375 13.2563 4.96875L14.2312 8.8125C14.2937 9.05 14.25 9.26562 14.1 9.45938C13.95 9.65313 13.75 9.75 13.5 9.75H12V12C12 12.4125 11.8531 12.7656 11.5594 13.0594C11.2656 13.3531 10.9125 13.5 10.5 13.5H9V15H7.5V12H10.5V12V12V8.25H12.525L11.8125 5.34375C11.525 4.20625 10.9125 3.28125 9.975 2.56875C9.0375 1.85625 7.9625 1.5 6.75 1.5C5.3 1.5 4.0625 2.00625 3.0375 3.01875C2.0125 4.03125 1.5 5.2625 1.5 6.7125C1.5 7.4625 1.65313 8.175 1.95938 8.85C2.26562 9.525 2.7 10.125 3.2625 10.65L3.75 11.1V15H2.25V15M7.0125 8.25V8.25V8.25V8.25V8.25V8.25V8.25V8.25V8.25V8.25V8.25V8.25V8.25V8.25V8.25V8.25V8.25V8.25M6 9.75H7.5L7.6125 8.8125C7.7125 8.775 7.80312 8.73125 7.88438 8.68125C7.96563 8.63125 8.0375 8.575 8.1 8.5125L8.9625 8.8875L9.7125 7.6125L8.9625 7.05C8.9875 6.95 9 6.85 9 6.75C9 6.65 8.9875 6.55 8.9625 6.45L9.7125 5.8875L8.9625 4.6125L8.1 4.9875C8.0375 4.925 7.96563 4.86875 7.88438 4.81875C7.80312 4.76875 7.7125 4.725 7.6125 4.6875L7.5 3.75H6L5.8875 4.6875C5.7875 4.725 5.69688 4.76875 5.61562 4.81875C5.53437 4.86875 5.4625 4.925 5.4 4.9875L4.5375 4.6125L3.7875 5.8875L4.5375 6.45C4.5125 6.55 4.5 6.65 4.5 6.75C4.5 6.85 4.5125 6.95 4.5375 7.05L3.7875 7.6125L4.5375 8.8875L5.4 8.5125C5.4625 8.575 5.53437 8.63125 5.61562 8.68125C5.69688 8.73125 5.7875 8.775 5.8875 8.8125L6 9.75V9.75M6.75 7.875C6.4375 7.875 6.17188 7.76562 5.95312 7.54688C5.73438 7.32812 5.625 7.0625 5.625 6.75C5.625 6.4375 5.73438 6.17188 5.95312 5.95312C6.17188 5.73438 6.4375 5.625 6.75 5.625C7.0625 5.625 7.32812 5.73438 7.54688 5.95312C7.76562 6.17188 7.875 6.4375 7.875 6.75C7.875 7.0625 7.76562 7.32812 7.54688 7.54688C7.32812 7.76562 7.0625 7.875 6.75 7.875V7.875" fill="#9D174D"/>
      </svg>`;
    }
    if (id === 'financial-risk') {
      return `<svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2.25 12V6.75H3.75V12H2.25V12M6.75 12V6.75H8.25V12H6.75V12M0 15V13.5H15V15H0V15M11.25 12V6.75H12.75V12H11.25V12M0 5.25V3.75L7.5 0L15 3.75V5.25H0V5.25M3.3375 3.75H7.5H11.6625H3.3375V3.75M3.3375 3.75H11.6625L7.5 1.6875L3.3375 3.75V3.75" fill="#C2410C"/>
      </svg>`;
    }
    if (id === 'epidemiologist') {
      return `<svg width="12" height="15" viewBox="0 0 12 15" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4.875 10.125H7.125V8.25H9V6H7.125V4.125H4.875V6H3V8.25H4.875V10.125V10.125M6 15C4.2625 14.5625 2.82812 13.5656 1.69687 12.0094C0.565625 10.4531 0 8.725 0 6.825V2.25L6 0L12 2.25V6.825C12 8.725 11.4344 10.4531 10.3031 12.0094C9.17188 13.5656 7.7375 14.5625 6 15V15M6 13.425C7.3 13.0125 8.375 12.1875 9.225 10.95C10.075 9.7125 10.5 8.3375 10.5 6.825V3.28125L6 1.59375L1.5 3.28125V6.825C1.5 8.3375 1.925 9.7125 2.775 10.95C3.625 12.1875 4.7 13.0125 6 13.425V13.425M6 7.5V7.5V7.5V7.5V7.5V7.5V7.5V7.5V7.5V7.5" fill="#047857"/>
      </svg>`;
    }
    if (id === 'sustainable-architect') {
      return `<svg width="9" height="14" viewBox="0 0 9 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0.1875 13.5L0 11.85L2.1375 5.9625C2.325 6.1375 2.52813 6.28437 2.74688 6.40312C2.96563 6.52187 3.2 6.6125 3.45 6.675L1.3875 12.3375L0.1875 13.5V13.5M8.0625 13.5L6.8625 12.3375L4.8 6.675C5.05 6.6125 5.28438 6.52187 5.50313 6.40312C5.72188 6.28437 5.925 6.1375 6.1125 5.9625L8.25 11.85L8.0625 13.5V13.5M4.125 6C3.5 6 2.96875 5.78125 2.53125 5.34375C2.09375 4.90625 1.875 4.375 1.875 3.75C1.875 3.2625 2.01562 2.82812 2.29688 2.44688C2.57812 2.06563 2.9375 1.8 3.375 1.65V0H4.875V1.65C5.3125 1.8 5.67188 2.06563 5.95312 2.44688C6.23438 2.82812 6.375 3.2625 6.375 3.75C6.375 4.375 6.15625 4.90625 5.71875 5.34375C5.28125 5.78125 4.75 6 4.125 6V6M4.125 4.5C4.3375 4.5 4.51562 4.42813 4.65938 4.28438C4.80313 4.14062 4.875 3.9625 4.875 3.75C4.875 3.5375 4.80313 3.35938 4.65938 3.21563C4.51562 3.07188 4.3375 3 4.125 3C3.9125 3 3.73438 3.07188 3.59063 3.21563C3.44688 3.35938 3.375 3.5375 3.375 3.75C3.375 3.9625 3.44688 4.14062 3.59063 4.28438C3.73438 4.42813 3.9125 4.5 4.125 4.5V4.5" fill="#B45309"/>
      </svg>`;
    }
    if (id === 'motion-3d') {
      return `<svg width="15" height="12" viewBox="0 0 15 12" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5.625 5.25L4.9125 6.7875L3.375 7.5L4.9125 8.2125L5.625 9.75L6.3375 8.2125L7.875 7.5L6.3375 6.7875L5.625 5.25V5.25M10.125 5.25L9.6375 6.2625L8.625 6.75L9.6375 7.2375L10.125 8.25L10.6125 7.2375L11.625 6.75L10.6125 6.2625L10.125 5.25V5.25M1.5 0L3 3H5.25L3.75 0H5.25L6.75 3H9L7.5 0H9L10.5 3H12.75L11.25 0H13.5C13.9125 0 14.2656 0.146875 14.5594 0.440625C14.8531 0.734375 15 1.0875 15 1.5V10.5C15 10.9125 14.8531 11.2656 14.5594 11.5594C14.2656 11.8531 13.9125 12 13.5 12H1.5C1.0875 12 0.734375 11.8531 0.440625 11.5594C0.146875 11.2656 0 10.9125 0 10.5V1.5C0 1.0875 0.146875 0.734375 0.440625 0.440625C0.734375 0.146875 1.0875 0 1.5 0V0V0M1.5 4.5V10.5V10.5V10.5H13.5V10.5V10.5V4.5H1.5V4.5M1.5 4.5V4.5V10.5V10.5V10.5V10.5V10.5V10.5V4.5V4.5" fill="#9D174D"/>
      </svg>`;
    }
    if (id === 'legal-counsel') {
      return `<svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0 14.25V12.75H9V14.25H0V14.25M4.2375 10.6125L0 6.375L1.575 4.7625L5.85 9L4.2375 10.6125V10.6125M9 5.85L4.7625 1.575L6.375 0L10.6125 4.2375L9 5.85V5.85M12.45 13.5L2.6625 3.7125L3.7125 2.6625L13.5 12.45L12.45 13.5V13.5" fill="#C2410C"/>
</svg>`;
    }
    return `<svg width="11" height="15" viewBox="0 0 11 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0 14.25V12.75H3.75V11.25V11.25C2.7125 11.25 1.82812 10.8844 1.09687 10.1531C0.365625 9.42188 0 8.5375 0 7.5C0 6.7375 0.209375 6.04375 0.628125 5.41875C1.04688 4.79375 1.6125 4.3375 2.325 4.05C2.425 3.625 2.64687 3.28125 2.99062 3.01875C3.33437 2.75625 3.725 2.625 4.1625 2.625V2.625L3.75 1.4625L4.4625 1.2L4.2 0.525L5.625 0L5.85 0.7125L6.5625 0.45L8.625 6.075L7.9125 6.3375L8.175 7.05L6.75 7.575L6.525 6.8625L5.8125 7.125L5.3625 5.8875C5.175 6.0625 4.95937 6.19375 4.71562 6.28125C4.47187 6.36875 4.225 6.4 3.975 6.375C3.7 6.35 3.44375 6.26562 3.20625 6.12187C2.96875 5.97812 2.7625 5.8 2.5875 5.5875C2.25 5.7875 1.98438 6.05625 1.79062 6.39375C1.59687 6.73125 1.5 7.1 1.5 7.5C1.5 8.125 1.71875 8.65625 2.15625 9.09375C2.59375 9.53125 3.125 9.75 3.75 9.75H9.75V11.25H6V12.75H10.5V14.25H0V14.25M6.4875 5.6625L7.1625 5.4L5.8875 1.875L5.175 2.1375L6.4875 5.6625V5.6625M4.125 5.25C4.3375 5.25 4.51562 5.17813 4.65938 5.03438C4.80313 4.89062 4.875 4.7125 4.875 4.5C4.875 4.2875 4.80313 4.10938 4.65938 3.96563C4.51562 3.82188 4.3375 3.75 4.125 3.75C3.9125 3.75 3.73438 3.82188 3.59063 3.96563C3.44688 4.10938 3.375 4.2875 3.375 4.5C3.375 4.7125 3.44688 4.89062 3.59063 5.03438C3.73438 5.17813 3.9125 5.25 4.125 5.25V5.25M6.4875 5.6625V5.6625V5.6625V5.6625V5.6625V5.6625M4.125 4.5V4.5V4.5V4.5V4.5V4.5V4.5V4.5V4.5V4.5M4.125 4.5V4.5V4.5V4.5V4.5V4.5V4.5V4.5V4.5V4.5" fill="#047857"/>
</svg>`;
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
            '"><span>Lihat Detail Karier</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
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
            '"><span>Lihat Detail</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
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
            '" style="display:inline-flex;align-items:center;gap:4px;"><span>Detail</span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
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
})();
