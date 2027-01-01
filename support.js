/* =========================================================
   Support Center — Ticket Creation, Tracker & Admin Panel
   ========================================================= */
const STORAGE_KEY = 'satyam_support_tickets_v1';
const WEB3FORMS_KEY = '12ee7d2d-9822-4589-9dc8-db4386dda847';
const STATUSES = ['Open', 'In Progress', 'Waiting on Client', 'Resolved', 'Closed'];

const DEMO_TICKETS = [
  {
    id: 'ST-2027-1042',
    name: 'Demo Client — Rohan K.',
    email: 'rohan@example.com',
    category: 'YouTube / Video Editing',
    priority: 'High',
    subject: 'Adjust motion captions & SFX at 03:45 in EP 12',
    refUrl: 'https://youtube.com',
    description: 'Great rough cut! Please brighten the keyframe text color around 03:45 and lower the whoosh SFX by ~4 dB.',
    status: 'In Progress',
    createdAt: '2027-01-01T09:15:00Z',
    isDemo: true,
    replies: [
      {
        author: 'Satyam Tallapalli',
        text: 'On it — revising captions and mixing audio now. Updated 4K preview will be ready this evening.',
        at: '2027-01-01T10:02:00Z'
      }
    ]
  },
  {
    id: 'ST-2027-1038',
    name: 'Demo Client — Priya S.',
    email: 'priya@example.com',
    category: 'Mobile App Issue',
    priority: 'Urgent',
    subject: 'Push notifications delayed on Android 15',
    refUrl: '',
    description: 'Visitor approval alerts arrive ~2 minutes late when battery optimization is enabled on Pixel devices.',
    status: 'Open',
    createdAt: '2026-12-30T15:30:00Z',
    isDemo: true,
    replies: []
  },
  {
    id: 'ST-2027-1029',
    name: 'Demo Client — Vikram M.',
    email: 'vikram@example.com',
    category: 'Website Support',
    priority: 'Normal',
    subject: 'Swap hero banner image & update launch date',
    refUrl: 'https://tallapallisatyam-dot.github.io',
    description: 'Please update the Q1 launch date copy and push the revised compressed hero asset.',
    status: 'Resolved',
    createdAt: '2026-12-27T11:20:00Z',
    isDemo: true,
    replies: [
      {
        author: 'Satyam Tallapalli',
        text: 'Updated and deployed live! Let me know if you need any further tweaks.',
        at: '2026-12-27T14:40:00Z'
      }
    ]
  }
];

function escapeHtml(str = '') {
  return String(str).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function loadTickets() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEMO_TICKETS));
      return [...DEMO_TICKETS];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function saveTickets(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function generateTicketId() {
  const year = new Date().getFullYear();
  const num = Math.floor(1000 + Math.random() * 9000);
  return `ST-${year}-${num}`;
}

function statusClass(status) {
  return 'status-' + status.toLowerCase().replace(/\s+/g, '-');
}

function prioClass(priority) {
  return 'prio-' + priority.toLowerCase();
}

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch (e) {
    return iso;
  }
}

let tickets = loadTickets();

/* =========================================================
   Tab Switching (public: #create, #admin; inner: track)
   ========================================================= */
const tabs = document.querySelectorAll('.support-tab');
const panels = {
  create: document.getElementById('panel-create'),
  admin: document.getElementById('panel-admin')
};
const adminSubtabs = document.querySelectorAll('.admin-subtab');
const adminViews = {
  dashboard: document.getElementById('admin-view-dashboard'),
  track: document.getElementById('admin-view-track')
};

function switchAdminView(viewName) {
  if (!adminViews[viewName]) return;
  adminSubtabs.forEach((b) => {
    const active = b.dataset.adminView === viewName;
    b.classList.toggle('is-active', active);
    b.setAttribute('aria-selected', String(active));
  });
  Object.entries(adminViews).forEach(([key, el]) => {
    const active = key === viewName;
    el.classList.toggle('is-active', active);
    el.hidden = !active;
  });
  if (viewName === 'track') renderTracker();
  if (viewName === 'dashboard') renderAdmin();
}

function switchTab(name) {
  if (!panels[name]) return;
  tabs.forEach((t) => {
    const active = t.dataset.tab === name;
    t.classList.toggle('is-active', active);
    t.setAttribute('aria-selected', String(active));
  });
  Object.entries(panels).forEach(([key, el]) => {
    const active = key === name;
    el.classList.toggle('is-active', active);
    el.hidden = !active;
  });
  if (name === 'admin') {
    renderAdmin();
    renderTracker();
  }
}

tabs.forEach((t) => {
  t.addEventListener('click', () => {
    const name = t.dataset.tab;
    history.replaceState(null, '', `#${name}`);
    switchTab(name);
  });
});

adminSubtabs.forEach((b) => {
  b.addEventListener('click', () => switchAdminView(b.dataset.adminView));
});

const initialHash = window.location.hash.replace('#', '');
if (initialHash === 'track') {
  switchTab('admin');
  switchAdminView('track');
} else if (panels[initialHash]) {
  switchTab(initialHash);
}

/* =========================================================
   Create Ticket Form -> Web3Forms + Local Dashboard
   ========================================================= */
const ticketForm = document.getElementById('ticketForm');
const ticketSubmitBtn = document.getElementById('ticketSubmitBtn');
const ticketFeedback = document.getElementById('ticketFeedback');
const ticketReceipt = document.getElementById('ticketReceipt');
const receiptIdEl = document.getElementById('receiptId');
const copyTicketIdBtn = document.getElementById('copyTicketIdBtn');
const tEmailInput = document.getElementById('tEmail');
const tEmailHint = document.getElementById('tEmailHint');
let lastCreatedId = '';

if (window.FormGuard && tEmailInput && tEmailHint) {
  window.FormGuard.attachLiveEmailValidation(tEmailInput, tEmailHint);
}

ticketForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  ticketFeedback.classList.remove('error');

  const name = ticketForm.name.value.trim();
  const email = ticketForm.email.value.trim();
  const category = ticketForm.category.value;
  const priority = ticketForm.priority.value;
  const subject = ticketForm.subject.value.trim();
  const refUrl = ticketForm.refUrl.value.trim();
  const description = ticketForm.description.value.trim();

  if (name.length < 2) {
    ticketFeedback.textContent = 'Please enter your full name (at least 2 characters).';
    ticketFeedback.classList.add('error');
    return;
  }
  if (subject.length < 4) {
    ticketFeedback.textContent = 'Please enter a descriptive ticket subject (at least 4 characters).';
    ticketFeedback.classList.add('error');
    return;
  }
  if (refUrl) {
    try {
      const parsed = new URL(refUrl);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') throw new Error('Invalid protocol');
    } catch (err) {
      ticketFeedback.textContent = 'Reference URL must be a valid link starting with https:// or http://.';
      ticketFeedback.classList.add('error');
      return;
    }
  }
  if (description.length < 10) {
    ticketFeedback.textContent = 'Please provide at least 10 characters describing your issue or request.';
    ticketFeedback.classList.add('error');
    return;
  }

  ticketSubmitBtn.disabled = true;
  ticketSubmitBtn.textContent = 'Verifying...';
  ticketFeedback.textContent = '';

  const emailCheck = window.FormGuard
    ? await window.FormGuard.validateEmailFull(email)
    : { ok: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), error: 'Please enter a valid email address.' };

  if (!emailCheck.ok) {
    tEmailInput.classList.remove('field-valid');
    tEmailInput.classList.add('field-invalid');
    if (tEmailHint) {
      tEmailHint.classList.remove('is-ok');
      tEmailHint.classList.add('is-error');
      tEmailHint.textContent = emailCheck.error;
    }
    ticketFeedback.textContent = emailCheck.error;
    ticketFeedback.classList.add('error');
    ticketSubmitBtn.disabled = false;
    ticketSubmitBtn.textContent = 'Submit Support Ticket';
    return;
  }

  const hCaptchaToken = window.FormGuard ? window.FormGuard.getCaptchaToken(ticketForm) : '';
  if (!hCaptchaToken) {
    ticketFeedback.textContent = 'Please complete the captcha verification before submitting your ticket.';
    ticketFeedback.classList.add('error');
    ticketSubmitBtn.disabled = false;
    ticketSubmitBtn.textContent = 'Submit Support Ticket';
    return;
  }

  const newTicket = {
    id: generateTicketId(),
    name,
    email: emailCheck.email || email,
    category,
    priority,
    subject,
    refUrl,
    description,
    status: 'Open',
    createdAt: new Date().toISOString(),
    replies: []
  };

  ticketSubmitBtn.textContent = 'Submitting Ticket...';

  let emailed = false;
  let apiError = '';
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: `[${newTicket.id}] [${priority}] ${category}: ${subject}`,
        from_name: 'Satyam Support Portal',
        ticket_id: newTicket.id,
        name,
        email: newTicket.email,
        category,
        priority,
        reference_url: refUrl || 'None',
        message: description,
        botcheck: ticketForm.botcheck.checked,
        'h-captcha-response': hCaptchaToken
      })
    });
    const data = await res.json();
    emailed = res.ok && data.success;
    if (!emailed && data.message) apiError = data.message;
  } catch (err) {
    emailed = false;
  }

  // Always save locally so the client & local dashboard record the ticket ID
  tickets.unshift(newTicket);
  saveTickets(tickets);
  lastCreatedId = newTicket.id;

  receiptIdEl.textContent = newTicket.id;
  ticketReceipt.hidden = false;

  if (emailed) {
    ticketFeedback.textContent = `Ticket ${newTicket.id} created and emailed to Satyam!`;
  } else {
    ticketFeedback.textContent = apiError
      ? `Ticket ${newTicket.id} saved locally, email failed: ${apiError}`
      : `Ticket ${newTicket.id} saved locally, but email delivery failed. Please email tallapallisatyam@gmail.com with this ID.`;
    ticketFeedback.classList.add('error');
  }

  ticketForm.reset();
  tEmailInput.classList.remove('field-valid', 'field-invalid');
  if (tEmailHint) tEmailHint.textContent = '';
  if (window.FormGuard) window.FormGuard.resetCaptcha();
  ticketSubmitBtn.disabled = false;
  ticketSubmitBtn.textContent = 'Submit Support Ticket';
});

copyTicketIdBtn?.addEventListener('click', async () => {
  if (!lastCreatedId) return;
  try {
    await navigator.clipboard.writeText(lastCreatedId);
    copyTicketIdBtn.textContent = 'Copied!';
  } catch (e) {
    copyTicketIdBtn.textContent = 'Copy Manual';
  }
  setTimeout(() => { copyTicketIdBtn.textContent = 'Copy ID'; }, 1800);
});

/* =========================================================
   Client Ticket Tracker
   ========================================================= */
const trackQuery = document.getElementById('trackQuery');
const trackResults = document.getElementById('trackResults');

function renderTracker() {
  const q = (trackQuery?.value || '').trim().toLowerCase();
  const filtered = q
    ? tickets.filter((t) =>
        t.id.toLowerCase().includes(q) ||
        t.email.toLowerCase().includes(q) ||
        t.subject.toLowerCase().includes(q)
      )
    : tickets;

  if (!filtered.length) {
    trackResults.innerHTML = `<div class="glass-panel empty-state">No matching tickets found in this browser.</div>`;
    return;
  }

  trackResults.innerHTML = filtered.map((t) => `
    <article class="ticket-card glass-panel">
      <div class="ticket-card-top">
        <div class="ticket-id-group">
          <span class="ticket-id">${escapeHtml(t.id)}</span>
          <span class="prio-pill ${prioClass(t.priority)}">${escapeHtml(t.priority)}</span>
          <span class="glass-badge">${escapeHtml(t.category)}</span>
        </div>
        <span class="status-pill ${statusClass(t.status)}">${escapeHtml(t.status)}</span>
      </div>
      <h3>${escapeHtml(t.subject)}</h3>
      <p class="ticket-desc">${escapeHtml(t.description)}</p>
      <div class="ticket-meta mono">
        <span>By ${escapeHtml(t.name)}</span>
        <span>${formatDate(t.createdAt)}</span>
        ${t.refUrl ? `<a href="${escapeHtml(t.refUrl)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent)">Reference ↗</a>` : ''}
      </div>
      ${t.replies && t.replies.length ? `
        <div class="replies-box">
          ${t.replies.map((r) => `
            <div class="reply-item">
              <small>${escapeHtml(r.author)} · ${formatDate(r.at)}</small>
              <div>${escapeHtml(r.text)}</div>
            </div>
          `).join('')}
        </div>
      ` : ''}
    </article>
  `).join('');
}

document.getElementById('trackSearchBtn')?.addEventListener('click', renderTracker);
document.getElementById('trackResetBtn')?.addEventListener('click', () => {
  trackQuery.value = '';
  renderTracker();
});
trackQuery?.addEventListener('input', renderTracker);

/* =========================================================
   Admin Panel
   ========================================================= */
const adminSearch = document.getElementById('adminSearch');
const adminStatusFilter = document.getElementById('adminStatusFilter');
const adminPriorityFilter = document.getElementById('adminPriorityFilter');
const adminTicketList = document.getElementById('adminTicketList');

function updateKpis() {
  document.getElementById('kpiTotal').textContent = tickets.length;
  document.getElementById('kpiOpen').textContent = tickets.filter((t) => t.status === 'Open').length;
  document.getElementById('kpiProgress').textContent = tickets.filter((t) => t.status === 'In Progress' || t.status === 'Waiting on Client').length;
  document.getElementById('kpiResolved').textContent = tickets.filter((t) => t.status === 'Resolved' || t.status === 'Closed').length;
}

function renderAdmin() {
  updateKpis();

  const q = (adminSearch?.value || '').trim().toLowerCase();
  const sFilter = adminStatusFilter?.value || 'all';
  const pFilter = adminPriorityFilter?.value || 'all';

  const list = tickets.filter((t) => {
    const matchQ = !q ||
      t.id.toLowerCase().includes(q) ||
      t.name.toLowerCase().includes(q) ||
      t.email.toLowerCase().includes(q) ||
      t.subject.toLowerCase().includes(q);
    const matchS = sFilter === 'all' || t.status === sFilter;
    const matchP = pFilter === 'all' || t.priority === pFilter;
    return matchQ && matchS && matchP;
  });

  if (!list.length) {
    adminTicketList.innerHTML = `<div class="glass-panel empty-state">No tickets match your current filters.</div>`;
    return;
  }

  adminTicketList.innerHTML = list.map((t) => `
    <article class="ticket-card glass-panel" data-ticket-id="${escapeHtml(t.id)}">
      <div class="ticket-card-top">
        <div class="ticket-id-group">
          <span class="ticket-id">${escapeHtml(t.id)}</span>
          <span class="prio-pill ${prioClass(t.priority)}">${escapeHtml(t.priority)}</span>
          <span class="glass-badge">${escapeHtml(t.category)}</span>
          ${t.isDemo ? '<span class="mono" style="font-size:0.65rem;color:#fcd34d">DEMO</span>' : ''}
        </div>
        <span class="status-pill ${statusClass(t.status)}">${escapeHtml(t.status)}</span>
      </div>

      <h3>${escapeHtml(t.subject)}</h3>
      <p class="ticket-desc">${escapeHtml(t.description)}</p>

      <div class="ticket-meta mono">
        <span>${escapeHtml(t.name)}</span>
        <a href="mailto:${escapeHtml(t.email)}?subject=${encodeURIComponent('Re: [' + t.id + '] ' + t.subject)}" style="color:var(--accent)">${escapeHtml(t.email)} ↗</a>
        <span>${formatDate(t.createdAt)}</span>
        <span>${(t.replies || []).length} reply(s)</span>
      </div>

      <div class="admin-actions">
        <select class="status-select" data-id="${escapeHtml(t.id)}" aria-label="Change ticket status">
          ${STATUSES.map((s) => `<option value="${s}" ${s === t.status ? 'selected' : ''}>${s}</option>`).join('')}
        </select>
        <button type="button" class="btn btn-glow btn-sm reply-btn" data-id="${escapeHtml(t.id)}">Reply / Details</button>
        <button type="button" class="btn btn-glass btn-sm btn-danger delete-btn" data-id="${escapeHtml(t.id)}">Delete</button>
      </div>
    </article>
  `).join('');

  adminTicketList.querySelectorAll('.status-select').forEach((sel) => {
    sel.addEventListener('change', () => {
      const target = tickets.find((item) => item.id === sel.dataset.id);
      if (!target) return;
      target.status = sel.value;
      saveTickets(tickets);
      renderAdmin();
    });
  });

  adminTicketList.querySelectorAll('.reply-btn').forEach((btn) => {
    btn.addEventListener('click', () => openAdminModal(btn.dataset.id));
  });

  adminTicketList.querySelectorAll('.delete-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      tickets = tickets.filter((item) => item.id !== btn.dataset.id);
      saveTickets(tickets);
      renderAdmin();
    });
  });
}

adminSearch?.addEventListener('input', renderAdmin);
adminStatusFilter?.addEventListener('change', renderAdmin);
adminPriorityFilter?.addEventListener('change', renderAdmin);

// Clear Demo Data
document.getElementById('clearDemoBtn')?.addEventListener('click', () => {
  tickets = tickets.filter((t) => !t.isDemo);
  saveTickets(tickets);
  renderAdmin();
});

// Export CSV
document.getElementById('exportCsvBtn')?.addEventListener('click', () => {
  const headers = ['ID', 'Name', 'Email', 'Category', 'Priority', 'Status', 'Subject', 'Created At', 'Description'];
  const csvCell = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
  const rows = [
    headers.join(','),
    ...tickets.map((t) => [t.id, t.name, t.email, t.category, t.priority, t.status, t.subject, t.createdAt, t.description].map(csvCell).join(','))
  ];
  downloadFile(rows.join('\n'), 'support-tickets.csv', 'text/csv;charset=utf-8;');
});

// Backup JSON
document.getElementById('exportJsonBtn')?.addEventListener('click', () => {
  downloadFile(JSON.stringify(tickets, null, 2), 'support-tickets-backup.json', 'application/json');
});

// Import JSON
document.getElementById('importJsonInput')?.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(String(reader.result));
      if (Array.isArray(imported)) {
        tickets = imported;
        saveTickets(tickets);
        renderAdmin();
      }
    } catch (err) {
      alert('Invalid JSON backup file.');
    }
  };
  reader.readAsText(file);
  e.target.value = '';
});

function downloadFile(content, filename, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

/* =========================================================
   Admin Reply Modal
   ========================================================= */
const adminModal = document.getElementById('adminModal');
const adminModalContent = document.getElementById('adminModalContent');
const adminModalClose = document.getElementById('adminModalClose');

function openAdminModal(id) {
  const t = tickets.find((item) => item.id === id);
  if (!t) return;

  adminModalContent.innerHTML = `
    <div class="ticket-id-group">
      <span class="ticket-id">${escapeHtml(t.id)}</span>
      <span class="prio-pill ${prioClass(t.priority)}">${escapeHtml(t.priority)}</span>
      <span class="status-pill ${statusClass(t.status)}">${escapeHtml(t.status)}</span>
    </div>
    <h3 id="adminModalTitle" style="margin:0.75rem 0 0.45rem">${escapeHtml(t.subject)}</h3>
    <p class="ticket-desc" style="margin-bottom:0.85rem">${escapeHtml(t.description)}</p>
    <div class="ticket-meta mono" style="margin-bottom:1rem">
      <span>${escapeHtml(t.name)}</span>
      <a href="mailto:${escapeHtml(t.email)}?subject=${encodeURIComponent('Re: [' + t.id + '] ' + t.subject)}" style="color:var(--accent)">Email Client ↗</a>
    </div>

    ${t.replies && t.replies.length ? `
      <div class="replies-box">
        ${t.replies.map((r) => `
          <div class="reply-item">
            <small>${escapeHtml(r.author)} · ${formatDate(r.at)}</small>
            <div>${escapeHtml(r.text)}</div>
          </div>
        `).join('')}
      </div>
    ` : '<p class="storage-note mono">No replies yet.</p>'}

    <form class="reply-form" id="replyForm">
      <div class="field">
        <label for="replyInput" class="mono">Add Reply / Resolution Note</label>
        <textarea id="replyInput" rows="3" placeholder="Write an update for this ticket..." required></textarea>
      </div>
      <div style="display:flex;gap:0.65rem;flex-wrap:wrap">
        <button type="submit" class="btn btn-glow btn-sm">Post Reply</button>
        <button type="button" class="btn btn-glass btn-sm" id="markResolvedBtn">Mark Resolved</button>
      </div>
    </form>
  `;

  adminModal.hidden = false;
  document.body.style.overflow = 'hidden';

  document.getElementById('replyForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const text = document.getElementById('replyInput').value.trim();
    if (!text) return;
    t.replies = t.replies || [];
    t.replies.push({ author: 'Satyam Tallapalli', text, at: new Date().toISOString() });
    if (t.status === 'Open') t.status = 'In Progress';
    saveTickets(tickets);
    renderAdmin();
    openAdminModal(t.id);
  });

  document.getElementById('markResolvedBtn').addEventListener('click', () => {
    t.status = 'Resolved';
    saveTickets(tickets);
    renderAdmin();
    closeAdminModal();
  });
}

function closeAdminModal() {
  adminModal.hidden = true;
  document.body.style.overflow = '';
}

adminModalClose?.addEventListener('click', closeAdminModal);
adminModal?.addEventListener('click', (e) => { if (e.target === adminModal) closeAdminModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAdminModal(); });

/* =========================================================
   Mobile Nav, Subtle Ambient Canvas & Cursor
   ========================================================= */
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  mobileMenu.hidden = isOpen;
});

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

(function initAmbient() {
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  let t = 0;
  function draw() {
    t += 0.006;
    const vw = window.innerWidth, vh = window.innerHeight;
    ctx.clearRect(0, 0, vw, vh);

    const g1 = ctx.createRadialGradient(vw * 0.18 + Math.sin(t) * 60, vh * 0.2, 0, vw * 0.18, vh * 0.2, Math.max(vw, vh) * 0.42);
    g1.addColorStop(0, 'rgba(20, 241, 217, 0.12)');
    g1.addColorStop(1, 'rgba(5, 6, 10, 0)');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, vw, vh);

    const g2 = ctx.createRadialGradient(vw * 0.82 + Math.cos(t * 0.8) * 70, vh * 0.35, 0, vw * 0.82, vh * 0.35, Math.max(vw, vh) * 0.38);
    g2.addColorStop(0, 'rgba(139, 92, 246, 0.12)');
    g2.addColorStop(1, 'rgba(5, 6, 10, 0)');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, vw, vh);

    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();

const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');
const cursorLabel = document.getElementById('cursorLabel');

if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let mx = -100, my = -100, rx = -100, ry = -100;
  window.addEventListener('pointermove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    cursorDot.style.opacity = '1';
    cursorRing.style.opacity = '1';
    cursorDot.style.left = `${mx}px`;
    cursorDot.style.top = `${my}px`;
  }, { passive: true });
  (function loop() {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    cursorRing.style.left = `${rx}px`;
    cursorRing.style.top = `${ry}px`;
    requestAnimationFrame(loop);
  })();
  document.addEventListener('pointerover', (e) => {
    const target = e.target.closest('[data-cursor]');
    if (target) { cursorLabel.textContent = target.dataset.cursor; cursorRing.classList.add('is-hover'); }
  });
  document.addEventListener('pointerout', (e) => {
    if (e.target.closest('[data-cursor]')) cursorRing.classList.remove('is-hover');
  });
}
