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

  // 10 Interactive RIASEC Questions
  const QUESTIONS = [
    {
      module: 'MODUL 01',
      subtitle: 'Pola Berpikir & Pemecahan Masalah',
      prompt: 'Ketika menghadapi suatu masalah atau proyek baru yang kompleks, hal yang paling sering dan nyaman kamu lakukan pertama kali adalah...',
      options: [
        { letter: 'A', dim: 'I', text: 'Menganalisis masalah berdasarkan data, fakta, dan mencari pola logis sebelum bertindak secara operasional.' },
        { letter: 'B', dim: 'A', text: 'Mencari ide-ide baru, eksplorasi konsep kreatif, dan memikirkan sudut pandang inovatif yang out-of-the-box.' },
        { letter: 'C', dim: 'S', text: 'Berdiskusi langsung dengan rekan tim, mendengarkan sudut pandang mereka, dan berkolaborasi mencari mufakat bersama.' },
        { letter: 'D', dim: 'R', text: 'Langsung mencoba membuat prototipe atau aksi praktis secara cepat untuk melihat apa yang berhasil di lapangan.' }
      ]
    },
    {
      module: 'MODUL 01',
      subtitle: 'Pola Berpikir & Pemecahan Masalah',
      prompt: 'Dalam memilih topik tugas akhir atau proyek mandiri, aktivitas mana yang paling membuatmu bersemangat?',
      options: [
        { letter: 'A', dim: 'I', text: 'Meneliti eksperimen ilmiah, mengolah dataset besar, atau merancang algoritma pemecahan masalah.' },
        { letter: 'B', dim: 'A', text: 'Mendesain pengalaman visual, membuat prototipe UI/UX interaktif, atau memproduksi karya multimedia.' },
        { letter: 'C', dim: 'E', text: 'Menyusun rencana bisnis digital, memimpin tim kampanye, atau mempresentasikan ide ke calon investor.' },
        { letter: 'D', dim: 'C', text: 'Mengorganisir jadwal proyek, membuat dokumentasi sistem yang rapi, serta memastikan standar kualitas terpenuhi.' }
      ]
    },
    {
      module: 'MODUL 01',
      subtitle: 'Pola Berpikir & Pemecahan Masalah',
      prompt: 'Saat belajar keterampilan baru secara otodidak, metode apa yang paling efektif buatmu?',
      options: [
        { letter: 'A', dim: 'R', text: 'Membongkar alat atau langsung mempraktikkan simulasi teknis langkah demi langkah.' },
        { letter: 'B', dim: 'I', text: 'Membaca referensi mendalam, memahami teori dasar, dan menguji hipotesisnya sendiri.' },
        { letter: 'C', dim: 'A', text: 'Meniru gaya kreator inspiratif lalu memodifikasinya menjadi karya orisinal versiku.' },
        { letter: 'D', dim: 'S', text: 'Belajar dalam kelompok diskusi atau saling bertukar umpan balik dengan mentor dan teman.' }
      ]
    },
    {
      module: 'MODUL 01',
      subtitle: 'Pola Berpikir & Pemecahan Masalah',
      prompt: 'Jika kamu memiliki waktu luang satu akhir pekan penuh tanpa tugas, kegiatan apa yang paling mungkin kamu pilih?',
      options: [
        { letter: 'A', dim: 'I', text: 'Menyelesaikan teka-teki logika, coding fitur kecil, atau menonton dokumenter sains dan teknologi.' },
        { letter: 'B', dim: 'A', text: 'Menggambar ilustrasi, mengedit video, menulis cerita, atau merombak tata letak ruang/desain.' },
        { letter: 'C', dim: 'S', text: 'Menjadi sukarelawan komunitas, mengajar adik kelas, atau mengobrol mendalam bersama sahabat.' },
        { letter: 'D', dim: 'E', text: 'Merancang ide jualan kecil-kecilan atau mengikuti lomba pitch bisnis dan kepemimpinan.' }
      ]
    },
    {
      module: 'MODUL 02',
      subtitle: 'Gaya Kolaborasi & Lingkungan Kerja',
      prompt: 'Dalam sebuah tim proyek lintas divisi, peran apa yang paling alami kamu ambil?',
      options: [
        { letter: 'A', dim: 'E', text: 'Koordinator strategi yang membagi target, memotivasi tim, dan memastikan visi produk tercapai.' },
        { letter: 'B', dim: 'I', text: 'Analis riset yang memvalidasi asumsi tim dengan data kuantitatif dan bukti objektif.' },
        { letter: 'C', dim: 'A', text: 'Konseptor kreatif yang menerjemahkan ide abstrak menjadi visual, prototipe, atau narasi menarik.' },
        { letter: 'D', dim: 'S', text: 'Fasilitator komunikasi yang menjaga keharmonisan tim dan memahami kebutuhan pengguna.' }
      ]
    },
    {
      module: 'MODUL 02',
      subtitle: 'Gaya Kolaborasi & Lingkungan Kerja',
      prompt: 'Lingkungan kerja seperti apa yang paling membuat produktivitasmu meningkat maksimal?',
      options: [
        { letter: 'A', dim: 'C', text: 'Terstruktur rapi dengan panduan kerja yang jelas, indikator terukur, dan minim ketidakpastian.' },
        { letter: 'B', dim: 'A', text: 'Fleksibel dan ekspresif, memberi kebebasan bereksperimen tanpa aturan yang terlalu kaku.' },
        { letter: 'C', dim: 'I', text: 'Tenang dan fokus, memberi ruang riset mendalam untuk menyelesaikan persoalan teknis kompleks.' },
        { letter: 'D', dim: 'S', text: 'Hangat dan kolaboratif, banyak interaksi tatap muka untuk membantu dan memberdayakan orang lain.' }
      ]
    },
    {
      module: 'MODUL 02',
      subtitle: 'Gaya Kolaborasi & Lingkungan Kerja',
      prompt: 'Ketika terjadi perbedaan pendapat yang tajam di dalam rapat kelompok, reaksi pertamamu adalah...',
      options: [
        { letter: 'A', dim: 'S', text: 'Menjadi penengah agar setiap anggota merasa didengar dan mencari titik temu yang adil.' },
        { letter: 'B', dim: 'I', text: 'Mengajak tim melihat data objektif dan membandingkan plus-minus tiap opsi secara rasional.' },
        { letter: 'C', dim: 'E', text: 'Mengarahkan diskusi kembali ke tujuan utama proyek dan mengambil keputusan tegas agar tidak berlarut.' },
        { letter: 'D', dim: 'R', text: 'Mengusulkan uji coba cepat pada skala kecil untuk membuktikan opsi mana yang paling praktis.' }
      ]
    },
    {
      module: 'MODUL 03',
      subtitle: 'Preferensi Karier & Aspirasi Dampak',
      prompt: 'Pencapaian kerja apa yang paling memberimu rasa puas dan bangga di akhir hari?',
      options: [
        { letter: 'A', dim: 'R', text: 'Melihat sistem, aplikasi, atau perangkat yang kubangun berfungsi nyata tanpa kendala.' },
        { letter: 'B', dim: 'I', text: 'Menemukan akar masalah tersembunyi melalui analisis data dan menghasilkan temuan baru.' },
        { letter: 'C', dim: 'A', text: 'Menciptakan karya atau desain antarmuka yang diapresiasi indah dan memudahkan pengguna.' },
        { letter: 'D', dim: 'S', text: 'Mengetahui pekerjaanku secara langsung membantu orang lain belajar, sehat, atau berkembang.' }
      ]
    },
    {
      module: 'MODUL 03',
      subtitle: 'Preferensi Karier & Aspirasi Dampak',
      prompt: 'Dari empat topik seminar berikut, mana yang paling ingin kamu hadiri?',
      options: [
        { letter: 'A', dim: 'I', text: '"Kecerdasan Buatan, Sains Data & Arsitektur Sistem Masa Depan"' },
        { letter: 'B', dim: 'A', text: '"Design Thinking, Brand Storytelling & Masa Depan Produk Kreatif"' },
        { letter: 'C', dim: 'E', text: '"Membangun Startup Digital, Product Management & Kepemimpinan Bisnis"' },
        { letter: 'D', dim: 'S', text: '"Psikologi Terapan, Kesehatan Masyarakat & Pemberdayaan Manusia"' }
      ]
    },
    {
      module: 'MODUL 03',
      subtitle: 'Preferensi Karier & Aspirasi Dampak',
      prompt: 'Bayangkan dirimu 5 tahun ke depan. Deskripsi pekerjaan mana yang paling terasa "kamu banget"?',
      options: [
        { letter: 'A', dim: 'I', text: 'Memecahkan tantangan teknologi atau analitik kompleks sebagai Software/Data/AI Specialist.' },
        { letter: 'B', dim: 'A', text: 'Merancang pengalaman visual dan produk digital yang dicintai jutaan pengguna sebagai UX/UI atau Creative Designer.' },
        { letter: 'C', dim: 'E', text: 'Memimpin strategi produk, pertumbuhan bisnis, atau inovasi perusahaan sebagai Product Manager / Founder.' },
        { letter: 'D', dim: 'C', text: 'Mengelola sistem keuangan, kepatuhan, atau tata kelola data perusahaan dengan presisi tinggi.' }
      ]
    }
  ];

  const PROFILES = {
    I: {
      title: 'Investigatif & Analitis',
      desc: 'Kamu memiliki rasa ingin tahu intelektual yang tinggi, senang membedah data, memahami cara kerja sistem, dan merumuskan solusi berbasis logika.',
      skills: ['Pemecahan Masalah Logis', 'Riset & Analisis Data', 'Pemikiran Kritis', 'Eksperimen Teknologi'],
      majors: 'Informatika / Ilmu Komputer, Sains Data, Teknik Biomedis',
      careers: 'Data Analyst, AI Prompt Engineer, Software Engineer'
    },
    A: {
      title: 'Artistik & Inovatif',
      desc: 'Kamu unggul dalam pemikiran kreatif, kepekaan estetika, dan kemampuan menerjemahkan gagasan abstrak menjadi pengalaman visual maupun produk digital yang memikat.',
      skills: ['Desain Visual & Estetika', 'Storytelling Kreatif', 'Eksplorasi Ide Baru', 'Prototyping Produk Digital'],
      majors: 'Desain Komunikasi Visual (DKV), Ilmu Komunikasi & Media, Arsitektur',
      careers: 'UX/UI Designer, 3D Motion Designer, Creative Director'
    },
    S: {
      title: 'Sosial & Empatik',
      desc: 'Kamu berenergi saat berinteraksi, membimbing, dan berkolaborasi bersama orang lain untuk menciptakan dampak positif bagi pendidikan, psikologi, atau kesehatan.',
      skills: ['Komunikasi Empatik', 'Kolaborasi Tim', 'Pendampingan & Konseling', 'Riset Perilaku Pengguna'],
      majors: 'Psikologi, Ilmu Komunikasi, Kesehatan Masyarakat',
      careers: 'Konselor Pendidikan, UX Researcher, People & Culture Specialist'
    },
    E: {
      title: 'Enterprising & Strategis',
      desc: 'Kamu memiliki jiwa kepemimpinan alami, percaya diri mengambil inisiatif, dan tertarik menggerakkan tim serta strategi bisnis digital yang bertumbuh.',
      skills: ['Kepemimpinan & Inisiatif', 'Strategi Produk & Bisnis', 'Negosiasi & Komunikasi', 'Pengambilan Keputusan'],
      majors: 'Manajemen Bisnis Digital, Sistem Informasi, Teknik Industri',
      careers: 'Product Manager, Digital Growth Marketing Specialist, Venture Analyst'
    },
    R: {
      title: 'Realistis & Praktikal',
      desc: 'Kamu lebih menyukai pendekatan hands-on, membangun prototipe nyata, dan bekerja dengan perangkat teknis maupun rekayasa yang berdampak langsung.',
      skills: ['Rekayasa Teknis', 'Implementasi Sistem Nyata', 'Keamanan & Infrastruktur', 'Analisis Operasional'],
      majors: 'Teknik Elektro, Informatika, Teknik Sipil & Energi',
      careers: 'Renewable Energy Engineer, Cybersecurity Specialist, Cloud Architect'
    },
    C: {
      title: 'Konvensional & Terstruktur',
      desc: 'Kamu teliti, sistematis, andal menjaga keteraturan alur kerja, dan sangat kuat dalam tata kelola data, keuangan, serta kepatuhan organisasi.',
      skills: ['Ketelitian & Akurasi', 'Tata Kelola Data', 'Analisis Risiko & Keuangan', 'Perencanaan Terstruktur'],
      majors: 'Akuntansi, Sistem Informasi, Ilmu Hukum',
      careers: 'Financial Risk Analyst, Corporate Legal Counsel, Business Analyst'
    }
  };

  let currentIndex = 0;
  const answers = new Array(QUESTIONS.length).fill(null);

  const moduleBadge = document.getElementById('moduleBadge');
  const moduleSubtitle = document.getElementById('moduleSubtitle');
  const soalCounterPill = document.getElementById('soalCounterPill');
  const timeEstimateLabel = document.getElementById('timeEstimateLabel');
  const progressSummaryText = document.getElementById('progressSummaryText');
  const progressTrack = document.getElementById('progressTrack');
  const progressFill = document.getElementById('progressFill');
  const answeredCountEl = document.getElementById('answeredCount');
  const unansweredCountEl = document.getElementById('unansweredCount');
  const questionNumGrid = document.getElementById('questionNumGrid');
  const stepIndicatorRow = document.getElementById('stepIndicatorRow');

  const questionEyebrow = document.getElementById('questionEyebrow');
  const questionPrompt = document.getElementById('questionPrompt');
  const optionsList = document.getElementById('optionsList');
  const prevBtn = document.getElementById('prevQuestionBtn');
  const nextBtn = document.getElementById('nextQuestionBtn');
  const nextBtnLabel = document.getElementById('nextBtnLabel');

  const assessmentHeaderCard = document.getElementById('assessmentHeaderCard');
  const navGridCard = document.getElementById('navGridCard');
  const questionCard = document.getElementById('questionCard');
  const tipsCard = document.getElementById('tipsCard');
  const resultSummarySection = document.getElementById('resultSummarySection');

  const confirmModal = document.getElementById('confirmModal');
  const confirmModalTitle = document.getElementById('confirmModalTitle');
  const confirmModalDesc = document.getElementById('confirmModalDesc');
  const confirmModalNote = document.getElementById('confirmModalNote');
  const confirmSecondaryBtn = document.getElementById('confirmSecondaryBtn');
  const confirmPrimaryBtn = document.getElementById('confirmPrimaryBtn');
  const confirmPrimaryLabel = document.getElementById('confirmPrimaryLabel');
  const confirmModalClose = document.getElementById('confirmModalClose');
  const saveExitBtn = document.getElementById('saveExitBtn');
  const retakeTestBtn = document.getElementById('retakeTestBtn');

  let modalMode = 'finish';

  function pad2(num) {
    return num < 10 ? '0' + num : String(num);
  }

  function updateStepIndicators() {
    if (!stepIndicatorRow) return;
    const activeGroup = currentIndex < 4 ? 0 : currentIndex < 7 ? 1 : 2;
    const groupRanges = [
      [0, 3],
      [4, 6],
      [7, 9]
    ];

    stepIndicatorRow.querySelectorAll('.step-item').forEach(function (el, idx) {
      const range = groupRanges[idx];
      let allDone = true;
      for (let i = range[0]; i <= range[1]; i++) {
        if (answers[i] === null) allDone = false;
      }
      el.classList.toggle('is-active', idx === activeGroup && !allDone);
      el.classList.toggle('is-done', allDone);
    });
  }

  function renderNumberGrid() {
    if (!questionNumGrid) return;
    questionNumGrid.innerHTML = QUESTIONS.map(function (_, idx) {
      const classes = ['q-num-btn'];
      if (answers[idx] !== null) classes.push('is-answered');
      if (idx === currentIndex) classes.push('is-active');
      return (
        '<button type="button" class="' +
        classes.join(' ') +
        '" data-jump-idx="' +
        idx +
        '">' +
        pad2(idx + 1) +
        '</button>'
      );
    }).join('');
  }

  function updateProgressUI() {
    const answeredCount = answers.filter(function (a) {
      return a !== null;
    }).length;
    const total = QUESTIONS.length;
    const pct = Math.round((answeredCount / total) * 100);
    const remainingMins = Math.max(1, Math.ceil((total - answeredCount) * 0.5));

    if (soalCounterPill) soalCounterPill.textContent = 'Soal ' + pad2(currentIndex + 1) + ' / ' + total;
    if (timeEstimateLabel) timeEstimateLabel.textContent = 'Estimasi tersisa ~' + remainingMins + ' menit';
    if (progressSummaryText) {
      progressSummaryText.textContent = answeredCount + ' dari ' + total + ' Soal (' + pct + '%)';
    }
    if (progressTrack) progressTrack.setAttribute('aria-valuenow', String(pct));
    if (progressFill) {
      progressFill.style.width = pct + '%';
      progressFill.classList.toggle('is-complete', pct === 100);
    }
    if (answeredCountEl) answeredCountEl.textContent = String(answeredCount);
    if (unansweredCountEl) unansweredCountEl.textContent = String(total - answeredCount);
  }

  function renderCurrentQuestion() {
    const q = QUESTIONS[currentIndex];
    if (!q) return;

    if (moduleBadge) moduleBadge.textContent = q.module;
    if (moduleSubtitle) moduleSubtitle.textContent = q.subtitle;
    if (questionEyebrow) {
      questionEyebrow.querySelector('span').textContent = 'PERTANYAAN INTI #' + pad2(currentIndex + 1);
    }
    if (questionPrompt) questionPrompt.textContent = q.prompt;

    if (optionsList) {
      optionsList.innerHTML = q.options
        .map(function (opt, optIdx) {
          const isSelected = answers[currentIndex] === optIdx;
          return (
            '<button type="button" class="option-card ' +
            (isSelected ? 'is-selected' : '') +
            '" role="radio" aria-checked="' +
            isSelected +
            '" data-option-idx="' +
            optIdx +
            '">' +
            '<span class="option-radio" aria-hidden="true"></span>' +
            '<span class="option-letter">' +
            opt.letter +
            '</span>' +
            '<span class="option-text">' +
            opt.text +
            '</span>' +
            '</button>'
          );
        })
        .join('');
    }

    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtnLabel) {
      nextBtnLabel.textContent =
        currentIndex === QUESTIONS.length - 1 ? 'Selesaikan Asesmen' : 'Lanjut ke Soal ' + (currentIndex + 2);
    }

    updateProgressUI();
    updateStepIndicators();
    renderNumberGrid();
  }

  function openConfirmModal(mode) {
    modalMode = mode;
    if (!confirmModal) return;

    const answeredCount = answers.filter(function (a) {
      return a !== null;
    }).length;

    if (mode === 'exit') {
      confirmModalTitle.textContent = 'Keluar dari assessment?';
      confirmModalDesc.textContent =
        answeredCount +
        ' dari ' +
        QUESTIONS.length +
        ' jawabanmu sudah tersimpan otomatis. Kamu bisa kembali melanjutkan asesmen dari Dashboard kapan saja.';
      confirmModalNote.textContent = 'Kalau memilih Lanjutkan Mengisi, kamu tetap di pertanyaan terakhir.';
      confirmSecondaryBtn.textContent = 'Lanjutkan Mengisi';
      confirmPrimaryLabel.textContent = 'Simpan & Keluar';
    } else {
      confirmModalTitle.textContent = 'Selesaikan assessment?';
      confirmModalDesc.textContent =
        answeredCount === QUESTIONS.length
          ? 'Semua ' +
            QUESTIONS.length +
            ' jawaban sudah tercatat. Kamu masih bisa memeriksanya lagi sebelum melihat rangkuman hasil asesmenmu.'
          : 'Baru ' +
            answeredCount +
            ' dari ' +
            QUESTIONS.length +
            ' soal yang terisi. Kamu bisa memeriksanya lagi atau langsung melihat rangkuman hasil saat ini.';
      confirmModalNote.textContent = 'Nggak ada jawaban benar atau salah. Pilih yang paling sesuai dengan dirimu saat ini.';
      confirmSecondaryBtn.textContent = 'Periksa Lagi';
      confirmPrimaryLabel.textContent = 'Ya, Selesaikan';
    }

    confirmModal.removeAttribute('hidden');
    confirmModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeConfirmModal() {
    if (!confirmModal) return;
    confirmModal.setAttribute('hidden', '');
    confirmModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function computeAndShowResults() {
    const answeredCount = answers.filter(function (a) {
      return a !== null;
    }).length;

    const emptyStateEl = document.getElementById('resultEmptyState');
    const filledContentEl = document.getElementById('resultFilledContent');

    if (answeredCount === 0) {
      if (assessmentHeaderCard) assessmentHeaderCard.hidden = true;
      if (navGridCard) navGridCard.hidden = true;
      if (questionCard) questionCard.hidden = true;
      if (tipsCard) tipsCard.hidden = true;
      if (filledContentEl) filledContentEl.hidden = true;
      if (emptyStateEl) emptyStateEl.removeAttribute('hidden');
      if (resultSummarySection) resultSummarySection.removeAttribute('hidden');
      return;
    }

    const tally = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    answers.forEach(function (optIdx, qIdx) {
      if (optIdx !== null && QUESTIONS[qIdx] && QUESTIONS[qIdx].options[optIdx]) {
        const dim = QUESTIONS[qIdx].options[optIdx].dim;
        tally[dim] = (tally[dim] || 0) + 1;
      }
    });

    const sortedDims = Object.keys(tally).sort(function (a, b) {
      return tally[b] - tally[a];
    });
    const topDim = sortedDims[0] || 'I';
    const secondDim = sortedDims[1] || 'A';
    const profile = PROFILES[topDim] || PROFILES.I;
    const secondProfile = PROFILES[secondDim] || PROFILES.A;

    const combinedTitle =
      tally[secondDim] > 0
        ? profile.title.split(' & ')[0] + ' & ' + secondProfile.title.split(' & ')[0]
        : profile.title;

    if (emptyStateEl) emptyStateEl.setAttribute('hidden', '');
    if (filledContentEl) filledContentEl.hidden = false;

    document.getElementById('resultCompleteBadge').textContent = 'Asesmen Selesai (' + answeredCount + ' Terjawab)';
    document.getElementById('resultProfileTitle').textContent = combinedTitle;
    document.getElementById('resultProfileDesc').textContent = profile.desc;

    const skillsListEl = document.getElementById('resultSkillsList');
    if (skillsListEl) {
      skillsListEl.innerHTML = (profile.skills || [])
        .map(function (skill) {
          return '<span class="tag-pill" style="background:#ffffff;border:1px solid #e2e8f0;padding:6px 12px;border-radius:999px;font-size:12.5px;font-weight:600;color:#1e293b;">' + skill + '</span>';
        })
        .join('');
    }

    document.getElementById('resultMajorsText').textContent = profile.majors;
    document.getElementById('resultCareersText').textContent = profile.careers;

    if (assessmentHeaderCard) assessmentHeaderCard.hidden = true;
    if (navGridCard) navGridCard.hidden = true;
    if (questionCard) questionCard.hidden = true;
    if (tipsCard) tipsCard.hidden = true;
    if (resultSummarySection) resultSummarySection.removeAttribute('hidden');
  }

  // Event Listeners
  if (optionsList) {
    optionsList.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-option-idx]');
      if (!btn) return;
      answers[currentIndex] = Number(btn.getAttribute('data-option-idx'));
      renderCurrentQuestion();
    });
  }

  if (questionNumGrid) {
    questionNumGrid.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-jump-idx]');
      if (!btn) return;
      currentIndex = Number(btn.getAttribute('data-jump-idx'));
      renderCurrentQuestion();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      if (currentIndex > 0) {
        currentIndex--;
        renderCurrentQuestion();
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      if (currentIndex < QUESTIONS.length - 1) {
        currentIndex++;
        renderCurrentQuestion();
      } else {
        openConfirmModal('finish');
      }
    });
  }

  if (saveExitBtn) {
    saveExitBtn.addEventListener('click', function () {
      openConfirmModal('exit');
    });
  }

  if (confirmSecondaryBtn) confirmSecondaryBtn.addEventListener('click', closeConfirmModal);
  if (confirmModalClose) confirmModalClose.addEventListener('click', closeConfirmModal);

  if (confirmPrimaryBtn) {
    confirmPrimaryBtn.addEventListener('click', function () {
      closeConfirmModal();
      if (modalMode === 'exit') {
        window.location.href = 'dashboard.html';
      } else {
        computeAndShowResults();
      }
    });
  }

  const emptyResumeTestBtn = document.getElementById('emptyResumeTestBtn');
  if (emptyResumeTestBtn) {
    emptyResumeTestBtn.addEventListener('click', function () {
      if (resultSummarySection) resultSummarySection.setAttribute('hidden', '');
      if (assessmentHeaderCard) assessmentHeaderCard.hidden = false;
      if (navGridCard) navGridCard.hidden = false;
      if (questionCard) questionCard.hidden = false;
      if (tipsCard) tipsCard.hidden = false;
      renderCurrentQuestion();
    });
  }

  if (retakeTestBtn) {
    retakeTestBtn.addEventListener('click', function () {
      answers.fill(null);
      currentIndex = 0;
      if (resultSummarySection) resultSummarySection.setAttribute('hidden', '');
      if (assessmentHeaderCard) assessmentHeaderCard.hidden = false;
      if (navGridCard) navGridCard.hidden = false;
      if (questionCard) questionCard.hidden = false;
      if (tipsCard) tipsCard.hidden = false;
      renderCurrentQuestion();
    });
  }

  const openProfileBtn = document.getElementById('openProfileBtn');
  if (openProfileBtn) {
    openProfileBtn.addEventListener('click', function () {
      if (userDropdown) userDropdown.setAttribute('hidden', '');
      openConfirmModal('exit');
    });
  }

  if (confirmModal) {
    confirmModal.addEventListener('click', function (e) {
      if (e.target === confirmModal) closeConfirmModal();
    });
  }

  renderCurrentQuestion();
})();
