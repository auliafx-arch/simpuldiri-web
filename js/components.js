(function () {
  'use strict';

  var STORAGE_USER_KEY = 'simpuldiri_user';

  var DEFAULT_USER = {
    name: 'Arlov Pratama',
    email: 'arlov.pratama@simpuldiri.id',
    kelas: 'XII RPL',
    kota: 'Bandung'
  };

  function getUser() {
    try {
      var saved = JSON.parse(localStorage.getItem(STORAGE_USER_KEY) || 'null');
      if (saved && saved.name) {
        return {
          name: saved.name || DEFAULT_USER.name,
          email: saved.email || DEFAULT_USER.email,
          kelas: saved.kelas || DEFAULT_USER.kelas,
          kota: saved.kota || DEFAULT_USER.kota
        };
      }
    } catch (e) {}
    return Object.assign({}, DEFAULT_USER);
  }

  function saveUser(user) {
    try {
      localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(user));
    } catch (e) {}
  }

  function getInitials(name) {
    return (
      String(name || 'AP')
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(function (p) {
          return p.charAt(0).toUpperCase();
        })
        .join('') || 'AP'
    );
  }

  function syncUserUI() {
    var user = getUser();
    var initials = getInitials(user.name);
    var subtitle = [user.kelas, user.kota].filter(Boolean).join(' • ') || user.email;

    var avatarEl = document.getElementById('userAvatarInitials');
    var nameEl = document.getElementById('userDisplayName');
    var dropAvatarEl = document.getElementById('dropdownUserAvatar');
    var dropNameEl = document.getElementById('dropdownUserName');
    var dropEmailEl = document.getElementById('dropdownUserEmail');

    if (avatarEl) avatarEl.textContent = initials;
    if (nameEl) nameEl.textContent = user.name;
    if (dropAvatarEl) dropAvatarEl.textContent = initials;
    if (dropNameEl) dropNameEl.textContent = user.name;
    if (dropEmailEl) dropEmailEl.textContent = subtitle;
  }

  function upgradeUserDropdown() {
    var dropdown = document.getElementById('userDropdown');
    if (!dropdown || dropdown.dataset.sdUpgraded === 'true') return;
    dropdown.dataset.sdUpgraded = 'true';

    var user = getUser();
    var initials = getInitials(user.name);
    var subtitle = [user.kelas, user.kota].filter(Boolean).join(' • ') || user.email;

    dropdown.innerHTML =
      '<div class="user-dropdown-header">' +
      '<span class="sd-avatar" id="dropdownUserAvatar">' +
      initials +
      '</span>' +
      '<div class="user-dropdown-identity">' +
      '<strong id="dropdownUserName"></strong>' +
      '<span id="dropdownUserEmail"></span>' +
      '</div>' +
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<path d="m18 15-6-6-6 6" stroke="#475569" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>' +
      '</div>' +
      '<div class="user-dropdown-menu-box">' +
      '<button type="button" class="user-dropdown-item" role="menuitem" data-user-action="profile">Profil Saya</button>' +
      '<button type="button" class="user-dropdown-item" role="menuitem" data-user-action="privacy">Pengaturan Privasi</button>' +
      '<button type="button" class="user-dropdown-item" role="menuitem" data-user-action="help">Bantuan</button>' +
      '<div class="user-dropdown-divider"></div>' +
      '<a href="index.html" class="user-dropdown-item is-logout" role="menuitem" id="logoutBtn">Keluar</a>' +
      '</div>';

    dropdown.querySelector('#dropdownUserName').textContent = user.name;
    dropdown.querySelector('#dropdownUserEmail').textContent = subtitle;

    var logoutBtn = dropdown.querySelector('#logoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', function () {
        try {
          localStorage.removeItem(STORAGE_USER_KEY);
        } catch (e) {}
      });
    }
  }

  function ensureMainModal() {
    var existing = document.getElementById('sdMainModal');
    if (existing) return existing;

    var backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';
    backdrop.id = 'sdMainModal';
    backdrop.setAttribute('hidden', '');
    backdrop.setAttribute('aria-hidden', 'true');

    backdrop.innerHTML =
      '<div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="sdMainModalTitle">' +
      '<div class="modal-header" id="sdMainModalHeader">' +
      '<div class="modal-header-main">' +
      '<span class="modal-icon-orange" aria-hidden="true">' +
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none">' +
      '<path d="M12 3l2.5 5.2L20 9l-4 3.9.9 5.5L12 15.8 7.1 18.4 8 12.9 4 9l5.5-.8L12 3z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>' +
      '</svg>' +
      '</span>' +
      '<div class="modal-title-group">' +
      '<span class="modal-badge" id="sdMainModalBadge">Detail</span>' +
      '<h3 id="sdMainModalTitle">Detail Informasi</h3>' +
      '</div>' +
      '</div>' +
      '<button type="button" class="modal-close-btn" id="sdMainModalClose" aria-label="Tutup modal">' +
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
      '</button>' +
      '</div>' +
      '<div class="modal-body" id="sdMainModalBody"></div>' +
      '<div class="modal-footer" id="sdMainModalFooter">' +
      '<button type="button" class="btn-outline-sm" id="sdMainModalDismiss">Tutup</button>' +
      '<a href="#" class="btn-primary-sm" id="sdMainModalCta">Lanjutkan</a>' +
      '</div>' +
      '</div>';

    document.body.appendChild(backdrop);

    document.getElementById('sdMainModalClose').addEventListener('click', closeMainModal);
    document.getElementById('sdMainModalDismiss').addEventListener('click', closeMainModal);
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeMainModal();
    });

    return backdrop;
  }

  function closeMainModal() {
    var modal = document.getElementById('sdMainModal');
    if (!modal) return;
    var dialog = modal.querySelector('.modal-dialog');
    if (dialog) dialog.classList.remove('is-split-modal');
    var splitWrap = document.getElementById('sdSplitWrap');
    if (splitWrap) splitWrap.remove();
    var header = document.getElementById('sdMainModalHeader');
    var body = document.getElementById('sdMainModalBody');
    var footer = document.getElementById('sdMainModalFooter');
    if (header) header.hidden = false;
    if (body) body.hidden = false;
    if (footer) footer.hidden = false;
    modal.setAttribute('hidden', '');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function showStandardModal(title, bodyHtml, ctaText, ctaHref, badgeText) {
    var modal = ensureMainModal();
    var dialog = modal.querySelector('.modal-dialog');
    if (dialog) dialog.classList.remove('is-split-modal');
    var splitWrap = document.getElementById('sdSplitWrap');
    if (splitWrap) splitWrap.remove();

    var header = document.getElementById('sdMainModalHeader');
    var body = document.getElementById('sdMainModalBody');
    var footer = document.getElementById('sdMainModalFooter');
    var badgeEl = document.getElementById('sdMainModalBadge');
    var titleEl = document.getElementById('sdMainModalTitle');
    var ctaEl = document.getElementById('sdMainModalCta');

    if (header) header.hidden = false;
    if (body) body.hidden = false;
    if (footer) footer.hidden = false;

    if (badgeEl) badgeEl.textContent = badgeText || 'Informasi';
    if (titleEl) titleEl.textContent = title || 'Detail';
    if (body) body.innerHTML = bodyHtml || '';

    if (ctaEl) {
      if (ctaText && ctaHref) {
        ctaEl.style.display = '';
        ctaEl.textContent = ctaText;
        ctaEl.setAttribute('href', ctaHref);
      } else {
        ctaEl.style.display = 'none';
      }
    }

    modal.removeAttribute('hidden');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function showSplitModal(opts) {
    var modal = ensureMainModal();
    var dialog = modal.querySelector('.modal-dialog');
    if (!dialog) return;
    dialog.classList.add('is-split-modal');

    var header = document.getElementById('sdMainModalHeader');
    var body = document.getElementById('sdMainModalBody');
    var footer = document.getElementById('sdMainModalFooter');
    if (header) header.hidden = true;
    if (body) body.hidden = true;
    if (footer) footer.hidden = true;

    var existingSplit = document.getElementById('sdSplitWrap');
    if (existingSplit) existingSplit.remove();

    var listHtml = (opts.items || [])
      .map(function (item) {
        return '<li>' + item + '</li>';
      })
      .join('');

    var splitEl = document.createElement('div');
    splitEl.id = 'sdSplitWrap';
    splitEl.className = 'sd-split-layout';
    splitEl.innerHTML =
      '<div class="sd-split-media">' +
      '<img src="' +
      opts.image +
      '" alt="' +
      opts.imageAlt +
      '" />' +
      '</div>' +
      '<div class="sd-split-content">' +
      '<div class="modal-header">' +
      '<h3>' +
      opts.title +
      '</h3>' +
      '<button type="button" class="modal-close-btn" id="sdSplitCloseBtn" aria-label="Tutup modal">' +
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
      '</button>' +
      '</div>' +
      '<div class="modal-body">' +
      '<p style="margin:0 0 12px;font-size:13.5px;color:#475569;line-height:1.6;">' +
      opts.description +
      '</p>' +
      '<div class="modal-box"><strong>' +
      opts.listTitle +
      '</strong><ul>' +
      listHtml +
      '</ul></div>' +
      '<p class="sd-split-info-link">' +
      opts.linkLabel +
      ': <span>' +
      opts.website +
      '</span></p>' +
      '</div>' +
      '<div class="modal-footer">' +
      '<button type="button" class="btn-outline-sm" id="sdSplitDismissBtn">Tutup</button>' +
      '</div>' +
      '</div>';

    dialog.appendChild(splitEl);
    document.getElementById('sdSplitCloseBtn').addEventListener('click', closeMainModal);
    document.getElementById('sdSplitDismissBtn').addEventListener('click', closeMainModal);

    modal.removeAttribute('hidden');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function openMajorModal(major) {
    if (!major) return;
    var syllabusHtml = (major.syllabus || [])
      .map(function (s) {
        return '<li>' + s + '</li>';
      })
      .join('');

    var bodyHtml =
      '<p>' +
      (major.fullDesc || major.desc || '') +
      '</p>' +
      '<div class="modal-box"><strong>Silabus &amp; Mata Kuliah Inti:</strong><ul>' +
      syllabusHtml +
      '</ul></div>' +
      '<div class="modal-chips">' +
      '<span class="modal-chip">Kampus Unggulan: ' +
      (major.campuses || '-') +
      '</span>' +
      '<span class="modal-chip">Prospek Karier: ' +
      (major.careers || '-') +
      '</span>' +
      '</div>';

    showStandardModal(
      major.title,
      bodyHtml,
      'Lihat Prospek Karier di Work',
      'work.html',
      major.badge || 'Detail Jurusan'
    );
  }

  function openWorkModal(career) {
    if (!career) return;
    var skillsHtml = (career.skills || [])
      .map(function (s) {
        return '<li>' + s + '</li>';
      })
      .join('');

    var bodyHtml =
      '<p>' +
      (career.fullDesc || career.desc || '') +
      '</p>' +
      '<div class="modal-box"><strong>Kompetensi &amp; Keahlian Inti:</strong><ul>' +
      skillsHtml +
      '</ul></div>' +
      '<div class="modal-chips">' +
      '<span class="modal-chip">Estimasi Gaji: ' +
      (career.salary || '-') +
      '</span>' +
      '<span class="modal-chip">Kualifikasi: ' +
      (career.education || career.edu || '-') +
      '</span>' +
      '<span class="modal-chip">Jurusan Terkait: ' +
      (career.majors || '-') +
      '</span>' +
      '</div>';

    showStandardModal(
      career.title,
      bodyHtml,
      'Lihat Jurusan Terkait',
      'karier.html',
      career.badge || 'Detail Karier'
    );
  }

  function openUniversityModal(uni) {
    if (!uni) return;
    showSplitModal({
      image: uni.image,
      imageAlt: 'Kampus ' + uni.name,
      title: uni.name,
      description: uni.profileDesc,
      listTitle: 'Program Studi Rekomendasi SimpulDiri:',
      items: uni.highlights || [],
      linkLabel: 'Info selengkapnya',
      website: uni.website || ''
    });
  }

  function openCompanyModal(company) {
    if (!modalCompanyCheck(company)) return;
    var desc = company.profileDesc || (company.sector ? 'Sektor: <strong>' + company.sector + '</strong>. ' + (company.companyDesc || '') : company.companyDesc || '');
    showSplitModal({
      image: company.image,
      imageAlt: 'Suasana kerja di ' + company.name,
      title: company.name,
      description: desc,
      listTitle: 'Posisi yang Kini Dibuka:',
      items: company.openRoles || company.roles || [],
      linkLabel: 'Info selengkapnya',
      website: company.website || company.careerUrl || ''
    });
  }

  function modalCompanyCheck(c) {
    return Boolean(c);
  }

  function openMentorModal(data) {
    var title = (data && data.title) || 'Jadwalkan Sesi Mentor 1-on-1';
    var badge = (data && data.badge) || 'LANGKAH 03 • KONSULTASI';
    var bodyHtml =
      (data && data.body) ||
      '<p>Pilih topik diskusi bersama praktisi industri untuk membahas hasil tes minat bakat, pemilihan jurusan kuliah, atau persiapan karier. Sesi konsultasi ini dibuka untuk publik sesuai ketersediaan jadwal mentor.</p>' +
        '<div class="modal-info-box" style="background:#F8FAFC;border-radius:14px;padding:16px 18px;">' +
        '<div style="display:flex;flex-direction:column;gap:8px;font-size:13.5px;color:#334155;">' +
        '<div>Link Jadwal Konsultasi: <span style="color: #7C3AED; font-weight: 600;">docs.google.com/spreadsheets/jadwal-konsultasi-simpuldiri</span></div>' +
        '</div>' +
        '</div>';
    var ctaText = (data && data.ctaText) || 'Ikuti Tes Minat Terlebih Dahulu';
    var ctaHref = (data && data.ctaHref) || 'tes-minat.html';

    showStandardModal(title, bodyHtml, ctaText, ctaHref, badge);
  }

  function openDetailModal(data) {
    if (!data) return;
    showStandardModal(data.title, data.body, data.ctaText, data.ctaHref, data.badge);
  }

  function ensureProfileModal() {
    var existing = document.getElementById('sdProfileModal');
    if (existing) return existing;

    var backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';
    backdrop.id = 'sdProfileModal';
    backdrop.setAttribute('hidden', '');
    backdrop.setAttribute('aria-hidden', 'true');

    backdrop.innerHTML =
      '<div class="modal-dialog sd-profile-dialog" role="dialog" aria-modal="true" aria-labelledby="sdProfileTitle">' +
      '<div class="modal-header">' +
      '<div class="modal-header-main">' +
      '<span class="modal-icon-orange" aria-hidden="true">' +
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none">' +
      '<circle cx="12" cy="8" r="3.5" stroke="currentColor" stroke-width="1.9"/>' +
      '<path d="M5 20a7 7 0 0 1 14 0" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>' +
      '</svg>' +
      '</span>' +
      '<h3 id="sdProfileTitle">Profil Saya</h3>' +
      '</div>' +
      '<button type="button" class="modal-close-btn" id="sdProfileClose" aria-label="Tutup modal">' +
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
      '</button>' +
      '</div>' +
      '<div class="modal-body">' +
      '<div class="sd-profile-avatar-row">' +
      '<span class="sd-avatar sd-avatar-lg" id="sdProfileAvatar">AP</span>' +
      '<div class="sd-profile-avatar-meta">' +
      '<strong id="sdProfileDisplayName">Arlov Pratama</strong>' +
      '<span id="sdProfileDisplaySub">XII RPL • Bandung</span>' +
      '</div>' +
      '</div>' +
      '<div class="sd-state-banner" id="sdProfileBanner">' +
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/>' +
      '<path d="M12 11v5m0-8h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
      '</svg>' +
      '<span id="sdProfileBannerText">Perubahan belum disimpan</span>' +
      '</div>' +
      '<form id="sdProfileForm" class="sd-profile-form" novalidate>' +
      '<div class="sd-field-group">' +
      '<label for="sdProfileName" class="sd-field-label">Nama Lengkap</label>' +
      '<input type="text" id="sdProfileName" class="sd-input" required />' +
      '<p class="sd-field-helper" id="sdProfileNameHelper">Simpan perubahan saat kamu sudah yakin.</p>' +
      '</div>' +
      '<div class="sd-field-group">' +
      '<label for="sdProfileEmail" class="sd-field-label">Email</label>' +
      '<input type="email" id="sdProfileEmail" class="sd-input" required />' +
      '<p class="sd-field-helper" id="sdProfileEmailHelper">Simpan perubahan saat kamu sudah yakin.</p>' +
      '</div>' +
      '<div class="sd-profile-grid-2">' +
      '<div class="sd-field-group">' +
      '<div class="sd-field-label-row">' +
      '<label for="sdProfileKelas" class="sd-field-label">Kelas / Jenjang</label>' +
      '<span class="sd-tooltip-wrap">' +
      '<button type="button" class="sd-tooltip-trigger" aria-label="Info kelas">' +
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="M9.5 9.5a2.5 2.5 0 0 1 4.9.7c0 1.6-2.4 2.1-2.4 3.3m0 3h.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>' +
      '</button>' +
      '<span class="sd-tooltip-bubble">Agar rekomendasi jurusan &amp; persiapanmu sesuai jenjangmu.</span>' +
      '</span>' +
      '</div>' +
      '<input type="text" id="sdProfileKelas" class="sd-input" placeholder="XII RPL" />' +
      '</div>' +
      '<div class="sd-field-group">' +
      '<label for="sdProfileKota" class="sd-field-label">Kota / Domisili</label>' +
      '<input type="text" id="sdProfileKota" class="sd-input" placeholder="Bandung" />' +
      '</div>' +
      '</div>' +
      '<div class="modal-footer">' +
      '<button type="button" class="sd-btn-outline" id="sdProfileCancel">Tutup</button>' +
      '<button type="submit" class="sd-btn-cta" id="sdProfileSave">' +
      '<span>Simpan Perubahan</span>' +
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      '</button>' +
      '</div>' +
      '</form>' +
      '</div>' +
      '</div>';

    document.body.appendChild(backdrop);

    var closeBtn = document.getElementById('sdProfileClose');
    var cancelBtn = document.getElementById('sdProfileCancel');
    var form = document.getElementById('sdProfileForm');
    var nameInput = document.getElementById('sdProfileName');
    var emailInput = document.getElementById('sdProfileEmail');
    var kelasInput = document.getElementById('sdProfileKelas');
    var kotaInput = document.getElementById('sdProfileKota');
    var banner = document.getElementById('sdProfileBanner');
    var bannerText = document.getElementById('sdProfileBannerText');
    var nameHelper = document.getElementById('sdProfileNameHelper');
    var emailHelper = document.getElementById('sdProfileEmailHelper');

    function setBannerState(state, text) {
      banner.classList.remove('is-error', 'is-success');
      if (state === 'error') {
        banner.classList.add('is-error');
        banner.querySelector('svg').innerHTML =
          '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="M12 8v5m0 3h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';
      } else if (state === 'success') {
        banner.classList.add('is-success');
        banner.querySelector('svg').innerHTML =
          '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="m9 12 2 2 4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
      } else {
        banner.querySelector('svg').innerHTML =
          '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="M12 11v5m0-8h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';
      }
      bannerText.textContent = text;
    }

    function resetFieldStates() {
      [nameInput, emailInput, kelasInput, kotaInput].forEach(function (inp) {
        inp.classList.remove('is-error', 'is-success');
      });
      nameHelper.className = 'sd-field-helper';
      nameHelper.textContent = 'Simpan perubahan saat kamu sudah yakin.';
      emailHelper.className = 'sd-field-helper';
      emailHelper.textContent = 'Simpan perubahan saat kamu sudah yakin.';
    }

    function markEditing() {
      resetFieldStates();
      setBannerState('unsaved', 'Perubahan belum disimpan');
    }

    [nameInput, emailInput, kelasInput, kotaInput].forEach(function (inp) {
      inp.addEventListener('input', markEditing);
    });

    closeBtn.addEventListener('click', closeProfileModal);
    cancelBtn.addEventListener('click', closeProfileModal);
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeProfileModal();
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      resetFieldStates();

      var nameVal = nameInput.value.trim();
      var emailVal = emailInput.value.trim();
      var kelasVal = kelasInput.value.trim() || 'XII RPL';
      var kotaVal = kotaInput.value.trim() || 'Bandung';
      var valid = true;

      if (!nameVal || nameVal.length < 2) {
        nameInput.classList.add('is-error');
        nameHelper.className = 'sd-field-helper is-error';
        nameHelper.textContent = 'Lengkapi nama lengkap minimal 2 karakter.';
        valid = false;
      }

      if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        emailInput.classList.add('is-error');
        emailHelper.className = 'sd-field-helper is-error';
        emailHelper.textContent = 'Lengkapi alamat email, misalnya nama@email.com.';
        valid = false;
      }

      if (!valid) {
        setBannerState('error', 'Periksa email sebelum menyimpan, ya.');
        return;
      }

      var updated = {
        name: nameVal,
        email: emailVal,
        kelas: kelasVal,
        kota: kotaVal
      };
      saveUser(updated);
      syncUserUI();

      document.getElementById('sdProfileAvatar').textContent = getInitials(updated.name);
      document.getElementById('sdProfileDisplayName').textContent = updated.name;
      document.getElementById('sdProfileDisplaySub').textContent =
        [updated.kelas, updated.kota].filter(Boolean).join(' • ');

      nameInput.classList.add('is-success');
      emailInput.classList.add('is-success');
      nameHelper.className = 'sd-field-helper is-success';
      nameHelper.textContent = 'Informasi akun sudah diperbarui.';
      emailHelper.className = 'sd-field-helper is-success';
      emailHelper.textContent = 'Informasi akun sudah diperbarui.';
      setBannerState('success', 'Perubahan berhasil disimpan');
    });

    return backdrop;
  }

  function closeProfileModal() {
    var backdrop = document.getElementById('sdProfileModal');
    if (!backdrop) return;
    backdrop.setAttribute('hidden', '');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function openProfileModal() {
    var backdrop = ensureProfileModal();
    var user = getUser();

    document.getElementById('sdProfileAvatar').textContent = getInitials(user.name);
    document.getElementById('sdProfileDisplayName').textContent = user.name;
    document.getElementById('sdProfileDisplaySub').textContent =
      [user.kelas, user.kota].filter(Boolean).join(' • ');

    document.getElementById('sdProfileName').value = user.name;
    document.getElementById('sdProfileEmail').value = user.email;
    document.getElementById('sdProfileKelas').value = user.kelas;
    document.getElementById('sdProfileKota').value = user.kota;

    var banner = document.getElementById('sdProfileBanner');
    banner.classList.remove('is-error', 'is-success');
    document.getElementById('sdProfileBannerText').textContent = 'Sesuaikan informasi profilmu.';

    ['sdProfileName', 'sdProfileEmail', 'sdProfileKelas', 'sdProfileKota'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.classList.remove('is-error', 'is-success');
    });

    backdrop.removeAttribute('hidden');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeInfoModal() {
    var existing = document.getElementById('sdInfoModal');
    if (!existing) return;
    existing.setAttribute('hidden', '');
    existing.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function openInfoModal(title, desc, note) {
    var existing = document.getElementById('sdInfoModal');
    if (!existing) {
      existing = document.createElement('div');
      existing.className = 'modal-backdrop';
      existing.id = 'sdInfoModal';
      existing.setAttribute('hidden', '');
      existing.setAttribute('aria-hidden', 'true');
      existing.innerHTML =
        '<div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="sdInfoTitle">' +
        '<div class="modal-header">' +
        '<div class="modal-header-main">' +
        '<span class="modal-icon-orange" aria-hidden="true">' +
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="M12 11v5m0-8h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
        '</span>' +
        '<h3 id="sdInfoTitle"></h3>' +
        '</div>' +
        '<button type="button" class="modal-close-btn" id="sdInfoClose" aria-label="Tutup modal">' +
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
        '</button>' +
        '</div>' +
        '<div class="modal-body">' +
        '<p id="sdInfoDesc" style="margin:0 0 12px;font-size:14px;color:#475569;line-height:1.6;"></p>' +
        '<div class="modal-note-box">' +
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="M12 11v5m0-8h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
        '<span id="sdInfoNote"></span>' +
        '</div>' +
        '</div>' +
        '<div class="modal-footer">' +
        '<button type="button" class="sd-btn-outline" id="sdInfoDismiss">Tutup</button>' +
        '<button type="button" class="sd-btn-cta" id="sdInfoOk">Mengerti <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
        '</div>' +
        '</div>';
      document.body.appendChild(existing);

      document.getElementById('sdInfoClose').addEventListener('click', closeInfoModal);
      document.getElementById('sdInfoDismiss').addEventListener('click', closeInfoModal);
      document.getElementById('sdInfoOk').addEventListener('click', closeInfoModal);
      existing.addEventListener('click', function (e) {
        if (e.target === existing) closeInfoModal();
      });
    }

    document.getElementById('sdInfoTitle').textContent = title;
    document.getElementById('sdInfoDesc').textContent = desc;
    document.getElementById('sdInfoNote').textContent = note;
    existing.removeAttribute('hidden');
    existing.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  var confirmPrimaryHandler = null;

  function closeConfirmModal() {
    var modal = document.getElementById('sdConfirmModal');
    if (!modal) return;
    modal.setAttribute('hidden', '');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function ensureConfirmModal() {
    var existing = document.getElementById('sdConfirmModal');
    if (existing) return existing;

    var backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';
    backdrop.id = 'sdConfirmModal';
    backdrop.setAttribute('hidden', '');
    backdrop.setAttribute('aria-hidden', 'true');
    backdrop.innerHTML =
      '<div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="sdConfirmModalTitle">' +
      '<div class="modal-header-clean">' +
      '<div class="modal-title-row">' +
      '<span class="modal-icon-circle" id="sdConfirmModalIcon">' +
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none">' +
      '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2" />' +
      '<path d="M9 12.2l2 2 4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />' +
      '</svg>' +
      '</span>' +
      '<h3 id="sdConfirmModalTitle">Konfirmasi</h3>' +
      '</div>' +
      '<button type="button" class="modal-close-btn" id="sdConfirmModalClose" aria-label="Tutup modal">' +
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none">' +
      '<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />' +
      '</svg>' +
      '</button>' +
      '</div>' +
      '<div class="modal-body-clean">' +
      '<p id="sdConfirmModalDesc"></p>' +
      '<div class="modal-note-box">' +
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none">' +
      '<circle cx="12" cy="12" r="9" stroke="#6E6A7C" stroke-width="1.8" />' +
      '<path d="M12 11v5m0-8h.01" stroke="#6E6A7C" stroke-width="2" stroke-linecap="round" />' +
      '</svg>' +
      '<span id="sdConfirmModalNote"></span>' +
      '</div>' +
      '<div class="modal-btn-row">' +
      '<button type="button" class="btn-outline-sm" id="sdConfirmSecondaryBtn">Batal</button>' +
      '<button type="button" class="btn-amber-cta" id="sdConfirmPrimaryBtn">' +
      '<span id="sdConfirmPrimaryLabel">Lanjutkan</span>' +
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none">' +
      '<path d="M5 12h14m-6-6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />' +
      '</svg>' +
      '</button>' +
      '</div>' +
      '</div>' +
      '</div>';

    document.body.appendChild(backdrop);

    document.getElementById('sdConfirmModalClose').addEventListener('click', closeConfirmModal);
    document.getElementById('sdConfirmSecondaryBtn').addEventListener('click', closeConfirmModal);
    document.getElementById('sdConfirmPrimaryBtn').addEventListener('click', function () {
      var cb = confirmPrimaryHandler;
      closeConfirmModal();
      if (typeof cb === 'function') cb();
    });
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeConfirmModal();
    });

    return backdrop;
  }

  function openConfirmModal(opts) {
    if (!opts) return;
    var modal = ensureConfirmModal();
    var iconEl = document.getElementById('sdConfirmModalIcon');
    var titleEl = document.getElementById('sdConfirmModalTitle');
    var descEl = document.getElementById('sdConfirmModalDesc');
    var noteEl = document.getElementById('sdConfirmModalNote');
    var secondaryBtn = document.getElementById('sdConfirmSecondaryBtn');
    var primaryLabel = document.getElementById('sdConfirmPrimaryLabel');

    if (iconEl && opts.iconSvg) iconEl.innerHTML = opts.iconSvg;
    if (titleEl) titleEl.textContent = opts.title || 'Konfirmasi';
    if (descEl) descEl.textContent = opts.desc || '';
    if (noteEl) noteEl.textContent = opts.note || '';
    if (secondaryBtn) secondaryBtn.textContent = opts.secondaryText || 'Batal';
    if (primaryLabel) primaryLabel.textContent = opts.primaryText || 'Lanjutkan';
    confirmPrimaryHandler = opts.onPrimary || null;

    modal.removeAttribute('hidden');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    closeMainModal();
    closeProfileModal();
    closeInfoModal();
    closeConfirmModal();
  }

  function bindUserActions() {
    document.addEventListener('click', function (e) {
      var actionBtn = e.target.closest('[data-user-action], #openProfileBtn');
      if (!actionBtn) return;

      e.stopImmediatePropagation();
      var dropdown = document.getElementById('userDropdown');
      var menuBtn = document.getElementById('userMenuBtn');
      if (dropdown) dropdown.setAttribute('hidden', '');
      if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');

      var action = actionBtn.getAttribute('data-user-action') || 'profile';
      if (action === 'profile') {
        openProfileModal();
      } else if (action === 'privacy') {
        openInfoModal(
          'Pengaturan Privasi',
          'Data hasil asesmen RIASEC dan profil akunmu disimpan secara lokal pada peramban ini untuk menjaga privasimu.',
          'Kamu dapat memperbarui data diri kapan saja melalui menu Profil Saya atau menghapus sesi dengan Keluar.'
        );
      } else if (action === 'help') {
        openInfoModal(
          'Pusat Bantuan SimpulDiri',
          'Butuh panduan memilih tes minat, membaca hasil RIASEC, atau menelusuri rekomendasi jurusan dan karier?',
          'Mulai dari menu Tes Minat & Bakat untuk mendapatkan pemetaan potensi yang langsung terhubung ke Work dan Major.'
        );
      }
    }, true);
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeAllModals();
    }
  });

  document.addEventListener('DOMContentLoaded', function () {
    upgradeUserDropdown();
    syncUserUI();
    bindUserActions();
  });

  var modalApi = {
    openMajorModal: openMajorModal,
    openWorkModal: openWorkModal,
    openUniversityModal: openUniversityModal,
    openCompanyModal: openCompanyModal,
    openMentorModal: openMentorModal,
    openDetailModal: openDetailModal,
    openProfileModal: openProfileModal,
    openInfoModal: openInfoModal,
    openConfirmModal: openConfirmModal,
    closeAllModals: closeAllModals
  };

  window.SimpulDiriModal = modalApi;
  window.openMajorModal = openMajorModal;
  window.openWorkModal = openWorkModal;
  window.openUniversityModal = openUniversityModal;
  window.openCompanyModal = openCompanyModal;
  window.openMentorModal = openMentorModal;
  window.openDetailModal = openDetailModal;
  window.openProfileModal = openProfileModal;
  window.openInfoModal = openInfoModal;
  window.openConfirmModal = openConfirmModal;

  window.SimpulDiriUI = {
    openProfileModal: openProfileModal,
    openInfoModal: openInfoModal,
    syncUserUI: syncUserUI,
    getUser: getUser
  };
})();
