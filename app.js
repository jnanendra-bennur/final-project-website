/**
 * Jayate Associates — Application Logic
 * Client-side Routing, Track File Portal, Consultation Booking & Admin Dashboard
 */

(function () {
  'use strict';

  const ADMIN_PIN = '1234';
  const VALID_ROUTES = ['home', 'about', 'services', 'track', 'book', 'contact', 'admin'];

  // App UI state
  let currentRoute = 'home';
  let currentAdminTab = 'files';

  /* ========================================================================
     Utilities
     ======================================================================== */
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDate(dateStr) {
    if (!dateStr) return '—';
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const year = parts[0];
    const monthIdx = parseInt(parts[1], 10) - 1;
    const day = parts[2];
    if (monthIdx < 0 || monthIdx > 11) return dateStr;
    return `${day} ${months[monthIdx]} ${year}`;
  }

  function getStageClass(stage) {
    switch (stage) {
      case 'Documents Received': return 'stage-documents-received';
      case 'Title Verification in Progress': return 'stage-title-verification';
      case 'Drafting Legal Opinion': return 'stage-drafting-opinion';
      case 'Ready for Registration': return 'stage-ready-registration';
      case 'Completed': return 'stage-completed';
      default: return 'stage-documents-received';
    }
  }

  function getBookingStatusClass(status) {
    switch (status) {
      case 'Confirmed': return 'booking-confirmed';
      case 'Completed': return 'booking-completed';
      default: return 'booking-pending';
    }
  }

  function showToast(message) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(6px)';
      toast.style.transition = 'opacity 200ms ease, transform 200ms ease';
      setTimeout(() => toast.remove(), 220);
    }, 3000);
  }

  function populateSelect(selectEl, items, placeholder, includeValueFn) {
    if (!selectEl) return;
    const currentValue = selectEl.value;
    selectEl.innerHTML = '';
    if (placeholder !== null && placeholder !== undefined) {
      const opt = document.createElement('option');
      opt.value = '';
      opt.textContent = placeholder;
      selectEl.appendChild(opt);
    }
    items.forEach(item => {
      const opt = document.createElement('option');
      const val = includeValueFn ? includeValueFn(item) : item;
      opt.value = val;
      opt.textContent = val;
      selectEl.appendChild(opt);
    });
    if (currentValue) {
      selectEl.value = currentValue;
    }
  }

  /* ========================================================================
     Navigation & Routing
     ======================================================================== */
  function navigateTo(route, options = {}) {
    const target = VALID_ROUTES.includes(route) ? route : 'home';
    currentRoute = target;

    // Update URL hash cleanly without triggering duplicate handling
    if (window.location.hash !== '#' + target) {
      window.location.hash = target;
    }

    // Toggle visible view
    document.querySelectorAll('.page-view').forEach(view => {
      view.classList.toggle('active', view.id === 'view-' + target);
    });

    // Update active navigation states
    document.querySelectorAll('[data-route]').forEach(link => {
      if (link.classList.contains('nav-link') || link.classList.contains('nav-admin-link')) {
        link.classList.toggle('active', link.dataset.route === target);
      }
    });

    // Close mobile menu if open
    const mobileNav = document.getElementById('mobileNav');
    const mobileBtn = document.getElementById('mobileMenuBtn');
    if (mobileNav && mobileNav.classList.contains('open')) {
      mobileNav.classList.remove('open');
      mobileBtn.setAttribute('aria-expanded', 'false');
      document.getElementById('mobileMenuIcon').innerHTML = '&#9776;';
    }

    // Route-specific refresh hooks
    if (target === 'track') {
      renderTrackSampleChips();
    } else if (target === 'admin') {
      renderAdminView();
    } else if (target === 'book' && options.resetBookingForm) {
      showBookingForm();
    }

    if (!options.preserveScroll) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function initRouting() {
    // Handle clicks on internal route links
    document.addEventListener('click', (e) => {
      const routeLink = e.target.closest('[data-route]');
      if (!routeLink) return;
      e.preventDefault();
      navigateTo(routeLink.dataset.route);
    });

    // Handle hash changes (browser back/forward)
    window.addEventListener('hashchange', () => {
      const hashRoute = window.location.hash.replace('#', '') || 'home';
      if (hashRoute !== currentRoute) {
        navigateTo(hashRoute);
      }
    });

    // Mobile drawer toggle
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    mobileBtn.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(isOpen));
      document.getElementById('mobileMenuIcon').innerHTML = isOpen ? '&times;' : '&#9776;';
    });

    // Initial route
    const initialHash = window.location.hash.replace('#', '') || 'home';
    navigateTo(initialHash, { preserveScroll: true });
  }

  /* ========================================================================
     Home & About Static/Dynamic Renders
     ======================================================================== */
  function renderHomeEmpaneledGrid() {
    const grid = document.getElementById('homeEmpaneledGrid');
    if (!grid) return;
    grid.innerHTML = INSTITUTIONS.map(inst => `
      <div class="institution-badge">
        <span class="institution-name">${escapeHtml(inst.name)}</span>
        <span class="institution-cat">${escapeHtml(inst.category)}</span>
      </div>
    `).join('');
  }

  function renderAboutAssociates() {
    const grid = document.getElementById('aboutAssociatesGrid');
    if (!grid) return;
    grid.innerHTML = ASSOCIATES.map((assoc, idx) => `
      <article class="associate-card">
        <div class="associate-index">Associate 0${idx + 1}</div>
        <h4>${escapeHtml(assoc.name)}</h4>
        <div class="associate-role">${escapeHtml(assoc.role)}</div>
        <p class="associate-focus">${escapeHtml(assoc.focus)}</p>
      </article>
    `).join('');
  }

  function initHeroQuickTrack() {
    const form = document.getElementById('heroQuickTrackForm');
    const input = document.getElementById('heroFileNumber');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = input.value.trim();
      if (!val) return;
      openTrackerForFileNumber(val);
    });

    document.querySelectorAll('[data-quick-file]').forEach(btn => {
      btn.addEventListener('click', () => {
        const fileNo = btn.dataset.quickFile;
        input.value = fileNo;
        openTrackerForFileNumber(fileNo);
      });
    });
  }

  /* ========================================================================
     Track File Portal
     ======================================================================== */
  function openTrackerForFileNumber(fileNo) {
    navigateTo('track');
    switchTrackerTab('number');
    const trackInput = document.getElementById('trackFileInput');
    trackInput.value = fileNo;
    searchByFileNumber(fileNo);
  }

  function switchTrackerTab(mode) {
    const tabNum = document.getElementById('tabByFileNo');
    const tabInst = document.getElementById('tabByInstitution');
    const formNum = document.getElementById('trackByNumberForm');
    const formInst = document.getElementById('trackByInstitutionForm');

    if (mode === 'number') {
      tabNum.classList.add('active');
      tabNum.setAttribute('aria-selected', 'true');
      tabInst.classList.remove('active');
      tabInst.setAttribute('aria-selected', 'false');
      formNum.style.display = 'block';
      formInst.style.display = 'none';
    } else {
      tabInst.classList.add('active');
      tabInst.setAttribute('aria-selected', 'true');
      tabNum.classList.remove('active');
      tabNum.setAttribute('aria-selected', 'false');
      formNum.style.display = 'none';
      formInst.style.display = 'block';
    }
  }

  function renderTrackSampleChips() {
    const container = document.getElementById('trackSampleChips');
    if (!container) return;
    const files = StorageService.getFiles().slice(0, 6);
    container.innerHTML = files.map(f => `
      <button type="button" class="sample-chip" data-track-sample="${escapeHtml(f.fileNumber)}">
        ${escapeHtml(f.fileNumber)}
      </button>
    `).join('');

    container.querySelectorAll('[data-track-sample]').forEach(btn => {
      btn.addEventListener('click', () => {
        switchTrackerTab('number');
        const code = btn.dataset.trackSample;
        document.getElementById('trackFileInput').value = code;
        searchByFileNumber(code);
      });
    });
  }

  function buildStatusCardHtml(file) {
    const currentIdx = FILE_STAGES.indexOf(file.status);
    const stepperHtml = FILE_STAGES.map((stage, idx) => {
      let cls = 'stepper-item';
      if (idx < currentIdx) cls += ' completed';
      else if (idx === currentIdx) cls += ' current';
      return `
        <div class="${cls}">
          <span class="stepper-step-num">Stage 0${idx + 1}</span>
          <span class="stepper-label">${escapeHtml(stage)}</span>
        </div>
      `;
    }).join('');

    return `
      <article class="status-card">
        <div class="status-card-header">
          <div>
            <span class="file-code">${escapeHtml(file.fileNumber)}</span>
            <h2 class="status-card-title">${escapeHtml(file.clientName)}</h2>
            <p class="status-card-sub">${escapeHtml(file.institution)} &mdash; ${escapeHtml(file.branch)}</p>
          </div>
          <span class="status-badge ${getStageClass(file.status)}">${escapeHtml(file.status)}</span>
        </div>

        <div class="stage-stepper" aria-label="File Progress">
          ${stepperHtml}
        </div>

        <div class="status-meta-grid">
          <div class="meta-box">
            <span class="meta-label">File Number</span>
            <span class="meta-value" style="font-family:var(--font-mono); font-size:0.88rem;">${escapeHtml(file.fileNumber)}</span>
          </div>
          <div class="meta-box">
            <span class="meta-label">Institution &amp; Branch / Project</span>
            <span class="meta-value">${escapeHtml(file.institution)}<br /><span style="font-size:0.83rem; color:var(--text-muted);">${escapeHtml(file.branch)}</span></span>
          </div>
          <div class="meta-box">
            <span class="meta-label">Service Type</span>
            <span class="meta-value">${escapeHtml(file.workType)}</span>
          </div>
          <div class="meta-box">
            <span class="meta-label">Last Updated</span>
            <span class="meta-value">${escapeHtml(formatDate(file.lastUpdated))}</span>
          </div>
        </div>

        <div class="remarks-box">
          <div class="remarks-box-label">Public Remarks from Jayate Associates</div>
          <p>${escapeHtml(file.publicRemarks)}</p>
        </div>
      </article>
    `;
  }

  function renderTrackerResults(matches, querySummary) {
    const container = document.getElementById('trackerResults');
    if (!matches.length) {
      container.innerHTML = `
        <div class="empty-state">
          <h3>No Matching File Found</h3>
          <p>We could not find an active record matching <strong>${escapeHtml(querySummary)}</strong>. Please verify the file number format (e.g., <code>LICHFL-2026-104</code>) or contact our Jayanagar office during working hours.</p>
          <a href="#contact" class="btn btn-secondary btn-sm" data-route="contact">Contact Chambers</a>
        </div>
      `;
      return;
    }

    const headerNote = matches.length > 1
      ? `<p style="font-size:0.86rem; color:var(--text-secondary); margin-bottom:14px;">Found <strong>${matches.length}</strong> matching records for ${escapeHtml(querySummary)}.</p>`
      : '';

    container.innerHTML = headerNote + matches.map(buildStatusCardHtml).join('');
  }

  function searchByFileNumber(rawQuery) {
    const query = rawQuery.trim().toLowerCase();
    if (!query) return;
    const files = StorageService.getFiles();
    const exact = files.filter(f => f.fileNumber.toLowerCase() === query);
    if (exact.length) {
      renderTrackerResults(exact, rawQuery.trim().toUpperCase());
      return;
    }
    const partial = files.filter(f => f.fileNumber.toLowerCase().includes(query));
    renderTrackerResults(partial, rawQuery.trim().toUpperCase());
  }

  function initTrackPortal() {
    populateSelect(document.getElementById('trackInstitutionSelect'), INSTITUTION_NAMES, 'Select Institution');
    renderTrackSampleChips();

    document.getElementById('tabByFileNo').addEventListener('click', () => switchTrackerTab('number'));
    document.getElementById('tabByInstitution').addEventListener('click', () => switchTrackerTab('institution'));

    document.getElementById('trackByNumberForm').addEventListener('submit', (e) => {
      e.preventDefault();
      searchByFileNumber(document.getElementById('trackFileInput').value);
    });

    document.getElementById('trackByInstitutionForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const inst = document.getElementById('trackInstitutionSelect').value;
      const branch = document.getElementById('trackBranchInput').value.trim().toLowerCase();
      const fileNo = document.getElementById('trackInstFileInput').value.trim().toLowerCase();

      if (!inst) return;
      const files = StorageService.getFiles();
      const matches = files.filter(f => {
        if (f.institution !== inst) return false;
        if (branch && !f.branch.toLowerCase().includes(branch)) return false;
        if (fileNo && !f.fileNumber.toLowerCase().includes(fileNo)) return false;
        return true;
      });

      const summaryParts = [inst];
      if (branch) summaryParts.push(`Branch: "${document.getElementById('trackBranchInput').value.trim()}"`);
      if (fileNo) summaryParts.push(`File: "${document.getElementById('trackInstFileInput').value.trim()}"`);
      renderTrackerResults(matches, summaryParts.join(' · '));
    });

    document.getElementById('resetInstSearchBtn').addEventListener('click', () => {
      document.getElementById('trackByInstitutionForm').reset();
      document.getElementById('trackerResults').innerHTML = `
        <div class="empty-state">
          <h3>Enter a File Number or Select an Institution</h3>
          <p>Use the search form above or click any sample file code to view live stage progression, last updated date, and official remarks from our chambers.</p>
        </div>
      `;
    });
  }

  /* ========================================================================
     Book Consultation Page
     ======================================================================== */
  function showBookingForm() {
    document.getElementById('bookingFormContainer').style.display = 'grid';
    document.getElementById('bookingConfirmationContainer').style.display = 'none';
  }

  function initBookConsultation() {
    const instSelect = document.getElementById('bookInstitution');
    populateSelect(instSelect, [...INSTITUTION_NAMES, 'Individual / Other'], 'Select Organization');

    const slotSelect = document.getElementById('bookTimeSlot');
    populateSelect(slotSelect, TIME_SLOTS, 'Select Preferred Time Slot');

    // Default date to tomorrow
    const dateInput = document.getElementById('bookDate');
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    const todayIso = today.toISOString().split('T')[0];
    const tomorrowIso = tomorrow.toISOString().split('T')[0];
    dateInput.min = todayIso;
    dateInput.value = tomorrowIso;

    // Mode toggle contextual note
    const modeNote = document.getElementById('modeContextNote');
    document.querySelectorAll('input[name="consultMode"]').forEach(radio => {
      radio.addEventListener('change', () => {
        if (radio.value === 'Offline Office Visit at Jayanagar') {
          modeNote.innerHTML = '<strong>In-Person Chambers Visit:</strong> 36, 9th A Main Road, 5th Block, TMC Layout, 1st Phase, Jayanagar, Bengaluru 560041.';
        } else {
          modeNote.innerHTML = '<strong>Online Consultation:</strong> Upon confirmation, our office will share the video call link or dial-in time via email and phone.';
        }
      });
    });

    const form = document.getElementById('consultationForm');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const selectedMode = document.querySelector('input[name="consultMode"]:checked').value;
      const booking = StorageService.addBooking({
        fullName: document.getElementById('bookFullName').value,
        phone: document.getElementById('bookPhone').value,
        email: document.getElementById('bookEmail').value,
        institution: document.getElementById('bookInstitution').value,
        branch: document.getElementById('bookBranch').value,
        mode: selectedMode,
        date: document.getElementById('bookDate').value,
        timeSlot: document.getElementById('bookTimeSlot').value,
        description: document.getElementById('bookDescription').value
      });

      const confirmBox = document.getElementById('bookingConfirmationContent');
      confirmBox.innerHTML = `
        <span class="confirmation-badge">Consultation Request Logged</span>
        <h2 style="font-size:1.65rem; margin-bottom:8px;">Booking Confirmation Summary</h2>
        <p style="color:var(--text-secondary); margin-bottom:0;">
          Your consultation request with <strong>Jayate Associates</strong> has been submitted and recorded in Advocate Aswath's schedule.
        </p>

        <table class="summary-table">
          <tbody>
            <tr><th>Booking Reference</th><td style="font-family:var(--font-mono); color:var(--navy);">${escapeHtml(booking.id)}</td></tr>
            <tr><th>Applicant / Representative</th><td>${escapeHtml(booking.fullName)}</td></tr>
            <tr><th>Contact Details</th><td>${escapeHtml(booking.phone)} &middot; ${escapeHtml(booking.email)}</td></tr>
            <tr><th>Institution / Organization</th><td>${escapeHtml(booking.institution)}${booking.branch !== '—' ? ' (' + escapeHtml(booking.branch) + ')' : ''}</td></tr>
            <tr><th>Consultation Mode</th><td><strong>${escapeHtml(booking.mode)}</strong></td></tr>
            <tr><th>Preferred Date &amp; Slot</th><td>${escapeHtml(formatDate(booking.date))} &middot; ${escapeHtml(booking.timeSlot)}</td></tr>
            <tr><th>Case Description</th><td>${escapeHtml(booking.description)}</td></tr>
            <tr><th>Current Status</th><td><span class="status-badge booking-pending">Pending Office Confirmation</span></td></tr>
          </tbody>
        </table>

        <div class="info-note" style="margin-bottom:22px;">
          ${booking.mode === 'Offline Office Visit at Jayanagar'
            ? '<strong>Office Location:</strong> 36, 9th A Main Road, 5th Block, TMC Layout, 1st Phase, Jayanagar, Bengaluru 560041.'
            : '<strong>Online Video/Call:</strong> Our chambers will confirm your slot and share meeting details via email/phone.'}
        </div>

        <div style="display:flex; gap:12px; flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" id="bookAnotherBtn">Schedule Another Consultation</button>
          <a href="#home" class="btn btn-secondary" data-route="home">Return to Home</a>
        </div>
      `;

      document.getElementById('bookingFormContainer').style.display = 'none';
      document.getElementById('bookingConfirmationContainer').style.display = 'block';
      form.reset();
      dateInput.value = tomorrowIso;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showToast(`Consultation ${booking.id} saved to schedule.`);

      document.getElementById('bookAnotherBtn').addEventListener('click', showBookingForm);
    });
  }

  /* ========================================================================
     Contact Page
     ======================================================================== */
  function initContactForm() {
    const form = document.getElementById('contactInquiryForm');
    const successBox = document.getElementById('contactSuccessBox');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      StorageService.addInquiry({
        name: document.getElementById('contactName').value,
        phone: document.getElementById('contactPhone').value,
        email: document.getElementById('contactEmail').value,
        subject: document.getElementById('contactSubject').value,
        message: document.getElementById('contactMessage').value
      });
      form.reset();
      successBox.style.display = 'block';
      showToast('General inquiry submitted to Jayate Associates.');
    });
  }

  /* ========================================================================
     Admin Dashboard (Advocate Aswath's Portal)
     ======================================================================== */
  function initAdminPortal() {
    // Populate Admin dropdowns
    populateSelect(document.getElementById('adminFilterAssociate'), ASSOCIATES.map(a => a.id), 'All 8 Associates');
    populateSelect(document.getElementById('adminFilterInstitution'), INSTITUTION_NAMES, 'All 12 Institutions');
    populateSelect(document.getElementById('adminFilterStatus'), FILE_STAGES, 'All Stages');

    // Populate Modal dropdowns
    populateSelect(document.getElementById('modalInstitution'), INSTITUTION_NAMES, 'Select Institution');
    populateSelect(document.getElementById('modalWorkType'), WORK_TYPES, 'Select Work Type');
    populateSelect(document.getElementById('modalAssignedTo'), ASSOCIATES.map(a => a.id), null);
    populateSelect(document.getElementById('modalStatus'), FILE_STAGES, null);

    // Login Form
    const loginForm = document.getElementById('adminLoginForm');
    const pinInput = document.getElementById('adminPinInput');
    const pinError = document.getElementById('adminPinError');

    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (pinInput.value.trim() === ADMIN_PIN) {
        pinError.classList.remove('visible');
        StorageService.setAdminAuthenticated(true);
        pinInput.value = '';
        renderAdminView();
        showToast('Signed in to Advocate Aswath\'s Dashboard.');
      } else {
        pinError.classList.add('visible');
      }
    });

    // One-click Demo Auto-Fill
    document.getElementById('demoAutoFillBtn').addEventListener('click', () => {
      pinInput.value = ADMIN_PIN;
      pinError.classList.remove('visible');
      StorageService.setAdminAuthenticated(true);
      renderAdminView();
      showToast('Demo PIN (1234) auto-filled — Dashboard unlocked.');
    });

    // Sign Out
    document.getElementById('adminSignOutBtn').addEventListener('click', () => {
      StorageService.setAdminAuthenticated(false);
      renderAdminView();
      showToast('Signed out of Admin Portal.');
    });

    // Reset Demo Data
    document.getElementById('resetDemoDataBtn').addEventListener('click', () => {
      if (!confirm('Restore the original 12 sample institutional files, sample bookings, and inquiries? Any custom edits will be reset.')) {
        return;
      }
      StorageService.resetDemoData();
      renderAdminDashboardData();
      renderTrackSampleChips();
      showToast('Demo data restored to default seed records.');
    });

    // Admin Tabs
    document.querySelectorAll('[data-admin-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        currentAdminTab = btn.dataset.adminTab;
        document.querySelectorAll('[data-admin-tab]').forEach(b => b.classList.toggle('active', b === btn));
        document.getElementById('adminTabFiles').style.display = currentAdminTab === 'files' ? 'block' : 'none';
        document.getElementById('adminTabBookings').style.display = currentAdminTab === 'bookings' ? 'block' : 'none';
        document.getElementById('adminTabInquiries').style.display = currentAdminTab === 'inquiries' ? 'block' : 'none';
      });
    });

    // Filters
    ['adminSearchInput', 'adminFilterAssociate', 'adminFilterInstitution', 'adminFilterStatus'].forEach(id => {
      const el = document.getElementById(id);
      el.addEventListener(id === 'adminSearchInput' ? 'input' : 'change', () => {
        renderAdminFilesTable();
        renderWorkloadPills();
      });
    });

    document.getElementById('clearAdminFiltersBtn').addEventListener('click', () => {
      document.getElementById('adminSearchInput').value = '';
      document.getElementById('adminFilterAssociate').value = '';
      document.getElementById('adminFilterInstitution').value = '';
      document.getElementById('adminFilterStatus').value = '';
      renderAdminFilesTable();
      renderWorkloadPills();
    });

    // Booking Filters
    ['bookingFilterStatus', 'bookingFilterMode'].forEach(id => {
      document.getElementById(id).addEventListener('change', renderAdminBookingsList);
    });

    // Modal Controls
    document.getElementById('openAddFileModalBtn').addEventListener('click', () => openFileModal(null));
    document.getElementById('closeFileModalBtn').addEventListener('click', closeFileModal);
    document.getElementById('cancelFileModalBtn').addEventListener('click', closeFileModal);
    document.getElementById('fileModalBackdrop').addEventListener('click', (e) => {
      if (e.target === e.currentTarget) closeFileModal();
    });

    document.getElementById('fileModalForm').addEventListener('submit', handleFileModalSave);
  }

  function renderAdminView() {
    const isAuth = StorageService.isAdminAuthenticated();
    document.getElementById('adminLoginGate').style.display = isAuth ? 'none' : 'block';
    document.getElementById('adminDashboardContent').style.display = isAuth ? 'block' : 'none';
    if (isAuth) {
      renderAdminDashboardData();
    }
  }

  function renderAdminDashboardData() {
    const files = StorageService.getFiles();
    const bookings = StorageService.getBookings();
    const inquiries = StorageService.getInquiries();

    document.getElementById('tabCountFiles').textContent = files.length;
    document.getElementById('tabCountBookings').textContent = bookings.length;
    document.getElementById('tabCountInquiries').textContent = inquiries.length;

    const inProgress = files.filter(f =>
      f.status === 'Documents Received' ||
      f.status === 'Title Verification in Progress' ||
      f.status === 'Drafting Legal Opinion'
    ).length;
    const readyOrDone = files.filter(f => f.status === 'Ready for Registration' || f.status === 'Completed').length;
    const pendingBookings = bookings.filter(b => b.status === 'Pending').length;

    document.getElementById('adminKpiGrid').innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label">Total Active Files</div>
        <div class="kpi-value">${files.length}</div>
        <div class="kpi-sub">Across 12 empaneled institutions</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Scrutiny &amp; Drafting</div>
        <div class="kpi-value">${inProgress}</div>
        <div class="kpi-sub">Received, Verification &amp; LSR</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Registration / Completed</div>
        <div class="kpi-value">${readyOrDone}</div>
        <div class="kpi-sub">Ready for SRO or delivered</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Pending Consultations</div>
        <div class="kpi-value">${pendingBookings}</div>
        <div class="kpi-sub">${bookings.length} total scheduled requests</div>
      </div>
    `;

    renderWorkloadPills();
    renderAdminFilesTable();
    renderAdminBookingsList();
    renderAdminInquiriesList();
  }

  function renderWorkloadPills() {
    const files = StorageService.getFiles();
    const activeAssociate = document.getElementById('adminFilterAssociate').value;
    const strip = document.getElementById('associateWorkloadStrip');

    const counts = {};
    ASSOCIATES.forEach(a => { counts[a.id] = 0; });
    files.forEach(f => {
      if (counts[f.assignedTo] !== undefined) counts[f.assignedTo]++;
    });

    const allBtnHtml = `
      <button type="button" class="workload-pill ${activeAssociate === '' ? 'active' : ''}" data-workload-assoc="">
        All Associates <span class="pill-count">${files.length}</span>
      </button>
    `;

    const assocBtnsHtml = ASSOCIATES.map(a => `
      <button type="button" class="workload-pill ${activeAssociate === a.id ? 'active' : ''}" data-workload-assoc="${escapeHtml(a.id)}">
        ${escapeHtml(a.id.replace('Associate ', 'Assoc. '))} <span class="pill-count">${counts[a.id]}</span>
      </button>
    `).join('');

    strip.innerHTML = allBtnHtml + assocBtnsHtml;

    strip.querySelectorAll('[data-workload-assoc]').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.workloadAssoc;
        document.getElementById('adminFilterAssociate').value = val;
        renderWorkloadPills();
        renderAdminFilesTable();
      });
    });
  }

  function renderAdminFilesTable() {
    const files = StorageService.getFiles();
    const query = document.getElementById('adminSearchInput').value.trim().toLowerCase();
    const filterAssoc = document.getElementById('adminFilterAssociate').value;
    const filterInst = document.getElementById('adminFilterInstitution').value;
    const filterStatus = document.getElementById('adminFilterStatus').value;

    const filtered = files.filter(f => {
      if (filterAssoc && f.assignedTo !== filterAssoc) return false;
      if (filterInst && f.institution !== filterInst) return false;
      if (filterStatus && f.status !== filterStatus) return false;
      if (query) {
        const hay = `${f.fileNumber} ${f.institution} ${f.branch} ${f.clientName} ${f.workType} ${f.assignedTo}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    document.getElementById('adminFilesCountText').textContent =
      `Showing ${filtered.length} of ${files.length} files`;

    const tbody = document.getElementById('adminFilesTableBody');
    if (!filtered.length) {
      tbody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align:center; padding:34px; color:var(--text-muted);">
            No files match the current search or filter criteria.
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = filtered.map(f => {
      const assocOptions = ASSOCIATES.map(a =>
        `<option value="${escapeHtml(a.id)}" ${f.assignedTo === a.id ? 'selected' : ''}>${escapeHtml(a.id)}</option>`
      ).join('');

      const stageOptions = FILE_STAGES.map(s =>
        `<option value="${escapeHtml(s)}" ${f.status === s ? 'selected' : ''}>${escapeHtml(s)}</option>`
      ).join('');

      return `
        <tr>
          <td>
            <span class="file-code" style="margin-bottom:4px;">${escapeHtml(f.fileNumber)}</span>
            <span class="cell-secondary">${escapeHtml(f.workType)}</span>
            <span class="cell-secondary" style="font-size:0.74rem;">Updated: ${escapeHtml(formatDate(f.lastUpdated))}</span>
          </td>
          <td>
            <span class="cell-primary">${escapeHtml(f.institution)}</span>
            <span class="cell-secondary">${escapeHtml(f.branch)}</span>
          </td>
          <td>
            <span class="cell-primary">${escapeHtml(f.clientName)}</span>
          </td>
          <td>
            <select class="inline-select" data-inline-associate="${escapeHtml(f.id)}" aria-label="Assign associate for ${escapeHtml(f.fileNumber)}">
              ${assocOptions}
            </select>
          </td>
          <td>
            <select class="inline-select" data-inline-status="${escapeHtml(f.id)}" aria-label="Update status for ${escapeHtml(f.fileNumber)}">
              ${stageOptions}
            </select>
            <div style="margin-top:6px;">
              <span class="status-badge ${getStageClass(f.status)}">${escapeHtml(f.status)}</span>
            </div>
          </td>
          <td>
            <div class="remarks-preview" title="${escapeHtml(f.publicRemarks)}">${escapeHtml(f.publicRemarks)}</div>
            <div style="display:flex; gap:6px; margin-top:8px; flex-wrap:wrap;">
              <button type="button" class="btn btn-secondary btn-xs" data-edit-file="${escapeHtml(f.id)}">Edit / Remarks</button>
              <button type="button" class="btn btn-ghost btn-xs" data-preview-file="${escapeHtml(f.fileNumber)}">Preview Portal</button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    // Wire inline Associate reassignment
    tbody.querySelectorAll('[data-inline-associate]').forEach(select => {
      select.addEventListener('change', () => {
        const fileId = select.dataset.inlineAssociate;
        const updated = StorageService.updateFile(fileId, { assignedTo: select.value });
        if (updated) {
          renderWorkloadPills();
          renderAdminFilesTable();
          showToast(`${updated.fileNumber} reassigned to ${updated.assignedTo}.`);
        }
      });
    });

    // Wire inline Status update
    tbody.querySelectorAll('[data-inline-status]').forEach(select => {
      select.addEventListener('change', () => {
        const fileId = select.dataset.inlineStatus;
        const updated = StorageService.updateFile(fileId, { status: select.value });
        if (updated) {
          renderAdminDashboardData();
          showToast(`${updated.fileNumber} updated to "${updated.status}".`);
        }
      });
    });

    // Wire Edit / Remarks button
    tbody.querySelectorAll('[data-edit-file]').forEach(btn => {
      btn.addEventListener('click', () => {
        const file = StorageService.getFiles().find(item => item.id === btn.dataset.editFile);
        if (file) openFileModal(file);
      });
    });

    // Wire Preview in Track File portal
    tbody.querySelectorAll('[data-preview-file]').forEach(btn => {
      btn.addEventListener('click', () => {
        openTrackerForFileNumber(btn.dataset.previewFile);
      });
    });
  }

  function openFileModal(fileObj) {
    const backdrop = document.getElementById('fileModalBackdrop');
    const title = document.getElementById('fileModalTitle');
    const saveBtn = document.getElementById('saveFileModalBtn');
    const fileNoInput = document.getElementById('modalFileNumber');

    if (fileObj) {
      title.textContent = `Update File — ${fileObj.fileNumber}`;
      saveBtn.textContent = 'Save Changes';
      document.getElementById('modalFileId').value = fileObj.id;
      fileNoInput.value = fileObj.fileNumber;
      document.getElementById('modalInstitution').value = fileObj.institution;
      document.getElementById('modalBranch').value = fileObj.branch;
      document.getElementById('modalClientName').value = fileObj.clientName;
      document.getElementById('modalWorkType').value = fileObj.workType;
      document.getElementById('modalAssignedTo').value = fileObj.assignedTo;
      document.getElementById('modalStatus').value = fileObj.status;
      document.getElementById('modalRemarks').value = fileObj.publicRemarks;
    } else {
      title.textContent = 'Add New Legal File';
      saveBtn.textContent = 'Create File';
      document.getElementById('fileModalForm').reset();
      document.getElementById('modalFileId').value = '';
      document.getElementById('modalStatus').value = 'Documents Received';
      document.getElementById('modalAssignedTo').value = ASSOCIATES[0].id;
    }

    backdrop.classList.add('open');
    fileNoInput.focus();
  }

  function closeFileModal() {
    document.getElementById('fileModalBackdrop').classList.remove('open');
  }

  function handleFileModalSave(e) {
    e.preventDefault();
    const existingId = document.getElementById('modalFileId').value;
    const payload = {
      fileNumber: document.getElementById('modalFileNumber').value.trim().toUpperCase(),
      institution: document.getElementById('modalInstitution').value,
      branch: document.getElementById('modalBranch').value.trim(),
      clientName: document.getElementById('modalClientName').value.trim(),
      workType: document.getElementById('modalWorkType').value,
      assignedTo: document.getElementById('modalAssignedTo').value,
      status: document.getElementById('modalStatus').value,
      publicRemarks: document.getElementById('modalRemarks').value.trim()
    };

    if (existingId) {
      StorageService.updateFile(existingId, payload);
      showToast(`File ${payload.fileNumber} updated — changes are live on Track File portal.`);
    } else {
      const existing = StorageService.getFiles().some(f => f.fileNumber.toUpperCase() === payload.fileNumber);
      if (existing) {
        alert(`File number "${payload.fileNumber}" already exists. Please use a unique file number.`);
        return;
      }
      StorageService.addFile(payload);
      showToast(`New file ${payload.fileNumber} added and assigned to ${payload.assignedTo}.`);
    }

    closeFileModal();
    renderAdminDashboardData();
    renderTrackSampleChips();
  }

  function renderAdminBookingsList() {
    const bookings = StorageService.getBookings();
    const statusFilter = document.getElementById('bookingFilterStatus').value;
    const modeFilter = document.getElementById('bookingFilterMode').value;

    const filtered = bookings.filter(b => {
      if (statusFilter && b.status !== statusFilter) return false;
      if (modeFilter && b.mode !== modeFilter) return false;
      return true;
    });

    document.getElementById('adminBookingsCountText').textContent =
      `Showing ${filtered.length} of ${bookings.length} consultation requests`;

    const container = document.getElementById('adminBookingsList');
    if (!filtered.length) {
      container.innerHTML = `
        <div class="empty-state">
          <h3>No Consultation Bookings Match</h3>
          <p>No appointment requests match the selected filters.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(b => `
      <article class="booking-item-card">
        <div class="booking-item-header">
          <div>
            <span class="file-code" style="margin-bottom:6px;">${escapeHtml(b.id)}</span>
            <h3 style="font-size:1.15rem; margin-bottom:2px;">${escapeHtml(b.fullName)}</h3>
            <span style="font-size:0.84rem; color:var(--text-secondary);">${escapeHtml(b.institution)}${b.branch && b.branch !== '—' ? ' &mdash; ' + escapeHtml(b.branch) : ''}</span>
          </div>
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <span class="mode-pill">${escapeHtml(b.mode)}</span>
            <span class="status-badge ${getBookingStatusClass(b.status)}">${escapeHtml(b.status)}</span>
          </div>
        </div>

        <div class="booking-item-grid">
          <div class="meta-box">
            <span class="meta-label">Preferred Date</span>
            <span class="meta-value">${escapeHtml(formatDate(b.date))}</span>
          </div>
          <div class="meta-box">
            <span class="meta-label">Time Slot</span>
            <span class="meta-value">${escapeHtml(b.timeSlot)}</span>
          </div>
          <div class="meta-box">
            <span class="meta-label">Phone</span>
            <span class="meta-value">${escapeHtml(b.phone)}</span>
          </div>
          <div class="meta-box">
            <span class="meta-label">Email</span>
            <span class="meta-value">${escapeHtml(b.email)}</span>
          </div>
        </div>

        <div class="booking-desc-box">
          <strong style="color:var(--text-primary); font-size:0.78rem; text-transform:uppercase; letter-spacing:0.06em; display:block; margin-bottom:4px;">Case Brief</strong>
          ${escapeHtml(b.description)}
        </div>

        <div class="booking-actions">
          <span style="font-size:0.78rem; color:var(--text-muted);">Requested on ${escapeHtml(formatDate(b.createdAt))}</span>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            ${b.status !== 'Confirmed' ? `<button type="button" class="btn btn-secondary btn-xs" data-booking-status="Confirmed" data-booking-id="${escapeHtml(b.id)}">Mark Confirmed</button>` : ''}
            ${b.status !== 'Completed' ? `<button type="button" class="btn btn-primary btn-xs" data-booking-status="Completed" data-booking-id="${escapeHtml(b.id)}">Mark Completed</button>` : ''}
            ${b.status !== 'Pending' ? `<button type="button" class="btn btn-ghost btn-xs" data-booking-status="Pending" data-booking-id="${escapeHtml(b.id)}">Reopen as Pending</button>` : ''}
          </div>
        </div>
      </article>
    `).join('');

    container.querySelectorAll('[data-booking-status]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.bookingId;
        const nextStatus = btn.dataset.bookingStatus;
        StorageService.updateBookingStatus(id, nextStatus);
        renderAdminDashboardData();
        showToast(`Booking ${id} marked as ${nextStatus}.`);
      });
    });
  }

  function renderAdminInquiriesList() {
    const inquiries = StorageService.getInquiries();
    const container = document.getElementById('adminInquiriesList');
    if (!inquiries.length) {
      container.innerHTML = `
        <div class="empty-state">
          <h3>No General Inquiries Yet</h3>
          <p>Messages submitted via the Contact page will appear here.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = inquiries.map(inq => `
      <article class="booking-item-card">
        <div class="booking-item-header">
          <div>
            <span class="file-code" style="margin-bottom:6px;">${escapeHtml(inq.id)}</span>
            <h3 style="font-size:1.1rem; margin-bottom:2px;">${escapeHtml(inq.subject)}</h3>
            <span style="font-size:0.84rem; color:var(--text-secondary);">From ${escapeHtml(inq.name)} &middot; ${escapeHtml(inq.phone)} &middot; ${escapeHtml(inq.email)}</span>
          </div>
          <span style="font-size:0.78rem; color:var(--text-muted);">${escapeHtml(formatDate(inq.createdAt))}</span>
        </div>
        <div class="booking-desc-box" style="margin-bottom:0;">
          ${escapeHtml(inq.message)}
        </div>
      </article>
    `).join('');
  }

  /* ========================================================================
     Theme Toggle (Light / Dark)
     ======================================================================== */
  const THEME_STORAGE_KEY = 'jayate_associates_theme_v1';

  function applyTheme(theme) {
    const normalized = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', normalized);
    localStorage.setItem(THEME_STORAGE_KEY, normalized);

    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      const isDark = normalized === 'dark';
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('title', isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme');
      const iconEl = btn.querySelector('[data-theme-icon]');
      const labelEl = btn.querySelector('[data-theme-label]');
      if (iconEl) iconEl.innerHTML = isDark ? '&#9728;' : '&#9790;';
      if (labelEl) labelEl.textContent = isDark ? 'Light' : 'Dark';
    });
  }

  function initThemeToggle() {
    const initial = localStorage.getItem(THEME_STORAGE_KEY) || document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(initial);

    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
      });
    });
  }

  /* ========================================================================
     Bootstrap
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    StorageService.init();
    initThemeToggle();
    renderHomeEmpaneledGrid();
    renderAboutAssociates();
    initHeroQuickTrack();
    initTrackPortal();
    initBookConsultation();
    initContactForm();
    initAdminPortal();
    initRouting();
  });
})();
