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

  /* ================= USER MENU DROPDOWN (ArahMasa/UserMenu.png) ================= */
  function upgradeUserDropdown() {
    var dropdown = document.getElementById('userDropdown');
    if (!dropdown || dropdown.dataset.amUpgraded === 'true') return;
    dropdown.dataset.amUpgraded = 'true';

    var user = getUser();
    var initials = getInitials(user.name);
    var subtitle = [user.kelas, user.kota].filter(Boolean).join(' • ') || user.email;

    dropdown.innerHTML =
      '<div class="user-dropdown-header">' +
      '<span class="am-avatar" id="dropdownUserAvatar">' +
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

  /* ================= PROFILE STATE MODAL (ArahMasa/ProfileState.png) ================= */
  function ensureProfileModal() {
    var existing = document.getElementById('amProfileModal');
    if (existing) return existing;

    var backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';
    backdrop.id = 'amProfileModal';
    backdrop.setAttribute('hidden', '');
    backdrop.setAttribute('aria-hidden', 'true');

    backdrop.innerHTML =
      '<div class="modal-dialog am-profile-dialog" role="dialog" aria-modal="true" aria-labelledby="amProfileTitle">' +
      '<div class="modal-header">' +
      '<div class="modal-header-main">' +
      '<span class="modal-icon-orange" aria-hidden="true">' +
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none">' +
      '<circle cx="12" cy="8" r="3.5" stroke="currentColor" stroke-width="1.9"/>' +
      '<path d="M5 20a7 7 0 0 1 14 0" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>' +
      '</svg>' +
      '</span>' +
      '<h3 id="amProfileTitle">Profil Saya</h3>' +
      '</div>' +
      '<button type="button" class="modal-close-btn" id="amProfileClose" aria-label="Tutup modal">' +
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
      '</button>' +
      '</div>' +
      '<div class="modal-body">' +
      '<div class="am-profile-avatar-row">' +
      '<span class="am-avatar am-avatar-lg" id="amProfileAvatar">AP</span>' +
      '<div class="am-profile-avatar-meta">' +
      '<strong id="amProfileDisplayName">Arlov Pratama</strong>' +
      '<span id="amProfileDisplaySub">XII RPL • Bandung</span>' +
      '</div>' +
      '</div>' +
      '<div class="am-state-banner" id="amProfileBanner">' +
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/>' +
      '<path d="M12 11v5m0-8h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
      '</svg>' +
      '<span id="amProfileBannerText">Perubahan belum disimpan</span>' +
      '</div>' +
      '<form id="amProfileForm" class="am-profile-form" novalidate>' +
      '<div class="am-field-group">' +
      '<label for="amProfileName" class="am-field-label">Nama Lengkap</label>' +
      '<input type="text" id="amProfileName" class="am-input" required />' +
      '<p class="am-field-helper" id="amProfileNameHelper">Simpan perubahan saat kamu sudah yakin.</p>' +
      '</div>' +
      '<div class="am-field-group">' +
      '<label for="amProfileEmail" class="am-field-label">Email</label>' +
      '<input type="email" id="amProfileEmail" class="am-input" required />' +
      '<p class="am-field-helper" id="amProfileEmailHelper">Simpan perubahan saat kamu sudah yakin.</p>' +
      '</div>' +
      '<div class="am-profile-grid-2">' +
      '<div class="am-field-group">' +
      '<div class="am-field-label-row">' +
      '<label for="amProfileKelas" class="am-field-label">Kelas / Jenjang</label>' +
      '<span class="am-tooltip-wrap">' +
      '<button type="button" class="am-tooltip-trigger" aria-label="Info kelas">' +
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="M9.5 9.5a2.5 2.5 0 0 1 4.9.7c0 1.6-2.4 2.1-2.4 3.3m0 3h.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>' +
      '</button>' +
      '<span class="am-tooltip-bubble">Agar rekomendasi jurusan &amp; persiapanmu sesuai jenjangmu.</span>' +
      '</span>' +
      '</div>' +
      '<input type="text" id="amProfileKelas" class="am-input" placeholder="XII RPL" />' +
      '</div>' +
      '<div class="am-field-group">' +
      '<label for="amProfileKota" class="am-field-label">Kota / Domisili</label>' +
      '<input type="text" id="amProfileKota" class="am-input" placeholder="Bandung" />' +
      '</div>' +
      '</div>' +
      '<div class="modal-footer">' +
      '<button type="button" class="am-btn-outline" id="amProfileCancel">Tutup</button>' +
      '<button type="submit" class="am-btn-cta" id="amProfileSave">' +
      '<span>Simpan Perubahan</span>' +
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      '</button>' +
      '</div>' +
      '</form>' +
      '</div>' +
      '</div>';

    document.body.appendChild(backdrop);

    var closeBtn = document.getElementById('amProfileClose');
    var cancelBtn = document.getElementById('amProfileCancel');
    var form = document.getElementById('amProfileForm');
    var nameInput = document.getElementById('amProfileName');
    var emailInput = document.getElementById('amProfileEmail');
    var kelasInput = document.getElementById('amProfileKelas');
    var kotaInput = document.getElementById('amProfileKota');
    var banner = document.getElementById('amProfileBanner');
    var bannerText = document.getElementById('amProfileBannerText');
    var nameHelper = document.getElementById('amProfileNameHelper');
    var emailHelper = document.getElementById('amProfileEmailHelper');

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
      nameHelper.className = 'am-field-helper';
      nameHelper.textContent = 'Simpan perubahan saat kamu sudah yakin.';
      emailHelper.className = 'am-field-helper';
      emailHelper.textContent = 'Simpan perubahan saat kamu sudah yakin.';
    }

    function markEditing() {
      resetFieldStates();
      setBannerState('unsaved', 'Perubahan belum disimpan');
    }

    [nameInput, emailInput, kelasInput, kotaInput].forEach(function (inp) {
      inp.addEventListener('input', markEditing);
    });

    function closeProfileModal() {
      backdrop.setAttribute('hidden', '');
      backdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    closeBtn.addEventListener('click', closeProfileModal);
    cancelBtn.addEventListener('click', closeProfileModal);
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeProfileModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !backdrop.hasAttribute('hidden')) closeProfileModal();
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
        nameHelper.className = 'am-field-helper is-error';
        nameHelper.textContent = 'Lengkapi nama lengkap minimal 2 karakter.';
        valid = false;
      }

      if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        emailInput.classList.add('is-error');
        emailHelper.className = 'am-field-helper is-error';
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

      document.getElementById('amProfileAvatar').textContent = getInitials(updated.name);
      document.getElementById('amProfileDisplayName').textContent = updated.name;
      document.getElementById('amProfileDisplaySub').textContent =
        [updated.kelas, updated.kota].filter(Boolean).join(' • ');

      nameInput.classList.add('is-success');
      emailInput.classList.add('is-success');
      nameHelper.className = 'am-field-helper is-success';
      nameHelper.textContent = 'Informasi akun sudah diperbarui.';
      emailHelper.className = 'am-field-helper is-success';
      emailHelper.textContent = 'Informasi akun sudah diperbarui.';
      setBannerState('success', 'Perubahan berhasil disimpan');
    });

    return backdrop;
  }

  function openProfileModal() {
    var backdrop = ensureProfileModal();
    var user = getUser();

    document.getElementById('amProfileAvatar').textContent = getInitials(user.name);
    document.getElementById('amProfileDisplayName').textContent = user.name;
    document.getElementById('amProfileDisplaySub').textContent =
      [user.kelas, user.kota].filter(Boolean).join(' • ');

    document.getElementById('amProfileName').value = user.name;
    document.getElementById('amProfileEmail').value = user.email;
    document.getElementById('amProfileKelas').value = user.kelas;
    document.getElementById('amProfileKota').value = user.kota;

    var banner = document.getElementById('amProfileBanner');
    banner.classList.remove('is-error', 'is-success');
    document.getElementById('amProfileBannerText').textContent = 'Sesuaikan informasi profilmu.';

    ['amProfileName', 'amProfileEmail', 'amProfileKelas', 'amProfileKota'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.classList.remove('is-error', 'is-success');
    });

    backdrop.removeAttribute('hidden');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  /* ================= INFO MODAL (PRIVACY / HELP) ================= */
  function openInfoModal(title, desc, note) {
    var existing = document.getElementById('amInfoModal');
    if (!existing) {
      existing = document.createElement('div');
      existing.className = 'modal-backdrop';
      existing.id = 'amInfoModal';
      existing.setAttribute('hidden', '');
      existing.setAttribute('aria-hidden', 'true');
      existing.innerHTML =
        '<div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="amInfoTitle">' +
        '<div class="modal-header">' +
        '<div class="modal-header-main">' +
        '<span class="modal-icon-orange" aria-hidden="true">' +
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="M12 11v5m0-8h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
        '</span>' +
        '<h3 id="amInfoTitle"></h3>' +
        '</div>' +
        '<button type="button" class="modal-close-btn" id="amInfoClose" aria-label="Tutup modal">' +
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
        '</button>' +
        '</div>' +
        '<div class="modal-body">' +
        '<p id="amInfoDesc" style="margin:0 0 12px;font-size:14px;color:#475569;line-height:1.6;"></p>' +
        '<div class="modal-note-box">' +
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="M12 11v5m0-8h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
        '<span id="amInfoNote"></span>' +
        '</div>' +
        '</div>' +
        '<div class="modal-footer">' +
        '<button type="button" class="am-btn-outline" id="amInfoDismiss">Tutup</button>' +
        '<button type="button" class="am-btn-cta" id="amInfoOk">Mengerti <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
        '</div>' +
        '</div>';
      document.body.appendChild(existing);

      function closeInfo() {
        existing.setAttribute('hidden', '');
        existing.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      }
      document.getElementById('amInfoClose').addEventListener('click', closeInfo);
      document.getElementById('amInfoDismiss').addEventListener('click', closeInfo);
      document.getElementById('amInfoOk').addEventListener('click', closeInfo);
      existing.addEventListener('click', function (e) {
        if (e.target === existing) closeInfo();
      });
    }

    document.getElementById('amInfoTitle').textContent = title;
    document.getElementById('amInfoDesc').textContent = desc;
    document.getElementById('amInfoNote').textContent = note;
    existing.removeAttribute('hidden');
    existing.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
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

  document.addEventListener('DOMContentLoaded', function () {
    upgradeUserDropdown();
    syncUserUI();
    bindUserActions();
  });

  window.ArahMasaUI = {
    openProfileModal: openProfileModal,
    openInfoModal: openInfoModal,
    syncUserUI: syncUserUI,
    getUser: getUser
  };
})();
