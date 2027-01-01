/* =========================================================
   Support Center — Firebase Auth + Cloud Firestore + Web3Forms
   ========================================================= */
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import {
  getFirestore,
  collection,
  addDoc,
  doc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  arrayUnion
} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';

const firebaseConfig = {
  apiKey: 'AIzaSyCyuBJ0mkhxbwtnsSqlnDvanhbDqo_DQ1w',
  authDomain: 'satyam-portfolio-support.firebaseapp.com',
  projectId: 'satyam-portfolio-support',
  storageBucket: 'satyam-portfolio-support.firebasestorage.app',
  messagingSenderId: '118734138430',
  appId: '1:118734138430:web:094b3c0b5452f46ca5756f',
  measurementId: 'G-NZDKMKVVRY'
};

const ADMIN_EMAIL = 'tallapallisatyam@gmail.com';
const WEB3FORMS_KEY = '12ee7d2d-9822-4589-9dc8-db4386dda847';
const STATUSES = ['Open', 'In Progress', 'Waiting on Client', 'Resolved', 'Closed'];

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const ticketsCol = collection(db, 'tickets');

let tickets = [];
let unsubscribeTickets = null;
let currentAdminUser = null;

function escapeHtml(str = '') {
  return String(str).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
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
  if (currentAdminUser) {
    if (viewName === 'track') renderTracker();
    if (viewName === 'dashboard') renderAdmin();
  }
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
  if (name === 'admin' && currentAdminUser) {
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
   Firebase Authentication Gate for Admin Panel
   ========================================================= */
const adminAuthGate = document.getElementById('adminAuthGate');
const adminProtectedContent = document.getElementById('adminProtectedContent');
const adminUserEmail = document.getElementById('adminUserEmail');
const authFeedback = document.getElementById('authFeedback');
const googleSignInBtn = document.getElementById('googleSignInBtn');
const adminLoginForm = document.getElementById('adminLoginForm');
const emailSignInBtn = document.getElementById('emailSignInBtn');
const adminSignOutBtn = document.getElementById('adminSignOutBtn');

function setAuthError(msg) {
  authFeedback.classList.add('error');
  authFeedback.textContent = msg;
}

function stopFirestoreListener() {
  if (unsubscribeTickets) {
    unsubscribeTickets();
    unsubscribeTickets = null;
  }
  tickets = [];
}

function startFirestoreListener() {
  stopFirestoreListener();
  const q = query(ticketsCol, orderBy('createdAt', 'desc'));
  unsubscribeTickets = onSnapshot(
    q,
    (snapshot) => {
      tickets = snapshot.docs.map((d) => ({ docId: d.id, ...d.data() }));
      renderAdmin();
      renderTracker();
    },
    (err) => {
      console.error('Firestore read error:', err);
      const list = document.getElementById('adminTicketList');
      if (list) {
        list.innerHTML = `<div class="glass-panel empty-state">Could not load tickets from Firestore (${escapeHtml(err.code || err.message)}). Confirm your Firestore Security Rules are published.</div>`;
      }
    }
  );
}

onAuthStateChanged(auth, async (user) => {
  if (user) {
    const email = (user.email || '').toLowerCase();
    if (email !== ADMIN_EMAIL) {
      await signOut(auth);
      currentAdminUser = null;
      stopFirestoreListener();
      adminAuthGate.hidden = false;
      adminAuthGate.style.display = 'flex';
      adminProtectedContent.hidden = true;
      adminProtectedContent.style.display = 'none';
      setAuthError(`Access denied for ${email}. Only ${ADMIN_EMAIL} can access this Admin Panel.`);
      return;
    }

    currentAdminUser = user;
    adminUserEmail.textContent = user.email;
    authFeedback.textContent = '';
    adminAuthGate.hidden = true;
    adminAuthGate.style.display = 'none';
    adminProtectedContent.hidden = false;
    adminProtectedContent.style.display = 'block';
    startFirestoreListener();
  } else {
    currentAdminUser = null;
    stopFirestoreListener();
    adminAuthGate.hidden = false;
    adminAuthGate.style.display = 'flex';
    adminProtectedContent.hidden = true;
    adminProtectedContent.style.display = 'none';
  }
});

googleSignInBtn?.addEventListener('click', async () => {
  authFeedback.textContent = '';
  try {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    await signInWithPopup(auth, provider);
  } catch (err) {
    setAuthError(err.code === 'auth/popup-closed-by-user' ? 'Sign-in popup closed.' : (err.message || 'Google sign-in failed.'));
  }
});

adminLoginForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  authFeedback.textContent = '';
  const email = document.getElementById('adminEmail').value.trim();
  const password = document.getElementById('adminPassword').value;
  if (!email || !password) {
    setAuthError('Enter both your admin email and password.');
    return;
  }
  emailSignInBtn.disabled = true;
  emailSignInBtn.textContent = 'Signing in...';
  try {
    await signInWithEmailAndPassword(auth, email, password);
    adminLoginForm.reset();
    document.getElementById('adminEmail').value = ADMIN_EMAIL;
  } catch (err) {
    setAuthError('Invalid email or password. Check your account in Firebase Authentication → Users.');
  } finally {
    emailSignInBtn.disabled = false;
    emailSignInBtn.textContent = 'Sign in with Email';
  }
});

adminSignOutBtn?.addEventListener('click', async () => {
  await signOut(auth);
});

/* =========================================================
   Create Ticket Form -> Cloud Firestore + Web3Forms Email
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

  // 1. Save to Cloud Firestore
  let savedToCloud = false;
  let cloudErr = '';
  try {
    await addDoc(ticketsCol, newTicket);
    savedToCloud = true;
  } catch (err) {
    cloudErr = err.code || err.message;
    console.error('Firestore write error:', err);
  }

  // 2. Send instant email notification via Web3Forms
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

  if (savedToCloud || emailed) {
    lastCreatedId = newTicket.id;
    receiptIdEl.textContent = newTicket.id;
    ticketReceipt.hidden = false;
    ticketForm.reset();
    tEmailInput.classList.remove('field-valid', 'field-invalid');
    if (tEmailHint) tEmailHint.textContent = '';
  }

  if (savedToCloud && emailed) {
    ticketFeedback.textContent = `Ticket ${newTicket.id} submitted! Saved to Admin Console and emailed to Satyam.`;
  } else if (savedToCloud && !emailed) {
    ticketFeedback.textContent = `Ticket ${newTicket.id} saved to Admin Console${apiError ? ` (email note: ${apiError})` : ''}.`;
  } else if (!savedToCloud && emailed) {
    ticketFeedback.textContent = `Ticket ${newTicket.id} emailed to Satyam (cloud sync pending Firestore rules: ${cloudErr}).`;
  } else {
    ticketFeedback.textContent = 'Could not submit ticket right now. Please email tallapallisatyam@gmail.com directly.';
    ticketFeedback.classList.add('error');
  }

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
   Admin Track Tickets Sub-View
   ========================================================= */
const trackQuery = document.getElementById('trackQuery');
const trackResults = document.getElementById('trackResults');

function renderTracker() {
  if (!currentAdminUser || !trackResults) return;
  const q = (trackQuery?.value || '').trim().toLowerCase();
  const filtered = q
    ? tickets.filter((t) =>
        (t.id || '').toLowerCase().includes(q) ||
        (t.name || '').toLowerCase().includes(q) ||
        (t.email || '').toLowerCase().includes(q) ||
        (t.subject || '').toLowerCase().includes(q)
      )
    : tickets;

  if (!filtered.length) {
    trackResults.innerHTML = `<div class="glass-panel empty-state">No matching tickets found in Cloud Firestore.</div>`;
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
   Admin Dashboard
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
  if (!currentAdminUser || !adminTicketList) return;
  updateKpis();

  const q = (adminSearch?.value || '').trim().toLowerCase();
  const sFilter = adminStatusFilter?.value || 'all';
  const pFilter = adminPriorityFilter?.value || 'all';

  const list = tickets.filter((t) => {
    const matchQ = !q ||
      (t.id || '').toLowerCase().includes(q) ||
      (t.name || '').toLowerCase().includes(q) ||
      (t.email || '').toLowerCase().includes(q) ||
      (t.subject || '').toLowerCase().includes(q);
    const matchS = sFilter === 'all' || t.status === sFilter;
    const matchP = pFilter === 'all' || t.priority === pFilter;
    return matchQ && matchS && matchP;
  });

  if (!list.length) {
    adminTicketList.innerHTML = `<div class="glass-panel empty-state">No cloud tickets yet matching these filters. Submit one on <strong>+ Create Ticket</strong> to test!</div>`;
    return;
  }

  adminTicketList.innerHTML = list.map((t) => `
    <article class="ticket-card glass-panel" data-doc-id="${escapeHtml(t.docId)}">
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
        <span>${escapeHtml(t.name)}</span>
        <a href="mailto:${escapeHtml(t.email)}?subject=${encodeURIComponent('Re: [' + t.id + '] ' + t.subject)}" style="color:var(--accent)">${escapeHtml(t.email)} ↗</a>
        <span>${formatDate(t.createdAt)}</span>
        <span>${(t.replies || []).length} reply(s)</span>
      </div>

      <div class="admin-actions">
        <select class="status-select" data-doc-id="${escapeHtml(t.docId)}" aria-label="Change ticket status">
          ${STATUSES.map((s) => `<option value="${s}" ${s === t.status ? 'selected' : ''}>${s}</option>`).join('')}
        </select>
        <button type="button" class="btn btn-glow btn-sm reply-btn" data-doc-id="${escapeHtml(t.docId)}">Reply / Details</button>
        <button type="button" class="btn btn-glass btn-sm btn-danger delete-btn" data-doc-id="${escapeHtml(t.docId)}">Delete</button>
      </div>
    </article>
  `).join('');

  adminTicketList.querySelectorAll('.status-select').forEach((sel) => {
    sel.addEventListener('change', async () => {
      try {
        await updateDoc(doc(db, 'tickets', sel.dataset.docId), { status: sel.value });
      } catch (err) {
        alert('Failed to update status: ' + err.message);
      }
    });
  });

  adminTicketList.querySelectorAll('.reply-btn').forEach((btn) => {
    btn.addEventListener('click', () => openAdminModal(btn.dataset.docId));
  });

  adminTicketList.querySelectorAll('.delete-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!confirm('Delete this ticket permanently from Cloud Firestore?')) return;
      try {
        await deleteDoc(doc(db, 'tickets', btn.dataset.docId));
      } catch (err) {
        alert('Failed to delete ticket: ' + err.message);
      }
    });
  });
}

adminSearch?.addEventListener('input', renderAdmin);
adminStatusFilter?.addEventListener('change', renderAdmin);
adminPriorityFilter?.addEventListener('change', renderAdmin);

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

function openAdminModal(docId) {
  const t = tickets.find((item) => item.docId === docId);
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

  document.getElementById('replyForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const text = document.getElementById('replyInput').value.trim();
    if (!text) return;
    const reply = { author: 'Satyam Tallapalli', text, at: new Date().toISOString() };
    const updates = { replies: arrayUnion(reply) };
    if (t.status === 'Open') updates.status = 'In Progress';
    try {
      await updateDoc(doc(db, 'tickets', docId), updates);
      closeAdminModal();
    } catch (err) {
      alert('Failed to post reply: ' + err.message);
    }
  });

  document.getElementById('markResolvedBtn').addEventListener('click', async () => {
    try {
      await updateDoc(doc(db, 'tickets', docId), { status: 'Resolved' });
      closeAdminModal();
    } catch (err) {
      alert('Failed to mark resolved: ' + err.message);
    }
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
