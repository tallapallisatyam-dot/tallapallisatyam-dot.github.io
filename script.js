/* =========================================================
   Projects Data (Web, Mobile, Suite & Video Editing)
   ========================================================= */
const PROJECTS = [
  {
    id: 'gateflow',
    title: 'GateFlow — Resident & Guard Suite',
    category: 'cross',
    categoryLabel: 'WEB + MOBILE',
    year: '2026',
    metric: '12K+ RESIDENTS',
    span: 'is-wide',
    image: 'assets/project-gateflow.jpg',
    summary: 'Atmospheric dark-mode visitor-pass mobile app paired with a live spatial command dashboard for gated communities.',
    problem: 'Communities relied on slow paper logs and fragmented chats, creating gate congestion and poor resident visibility.',
    solution: 'Designed a cohesive glassmorphic design language spanning a Kotlin + Jetpack Compose mobile app and a real-time Next.js guard console.',
    outcomes: [
      { value: '6s', label: 'Avg. check-in' },
      { value: '12k+', label: 'Households' },
      { value: '4.9★', label: 'App rating' }
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'Next.js', 'Motion UI', 'Firebase']
  },
  {
    id: 'pulseboard',
    title: 'PulseBoard Telemetry',
    category: 'web',
    categoryLabel: 'WEB APP',
    year: '2026',
    metric: '98 LIGHTHOUSE',
    span: 'is-narrow',
    image: 'assets/project-pulseboard.jpg',
    summary: 'Luminous analytics canvas with real-time glowing wave charts, radial KPI rings, and ultra-fast keyboard command flows.',
    problem: 'Product teams disliked dull spreadsheet-style BI dashboards that buried critical release and growth signals.',
    solution: 'Crafted an interactive React + TypeScript interface featuring custom canvas waveforms, fluid dark glass panels, and instant filtering.',
    outcomes: [
      { value: '1.1s', label: 'LCP on 4G' },
      { value: '98', label: 'Lighthouse' },
      { value: '60fps', label: 'Live charts' }
    ],
    stack: ['React', 'TypeScript', 'Canvas API', 'Tailwind', 'Vite']
  },
  {
    id: 'stridelog',
    title: 'StrideLog Motion',
    category: 'mobile',
    categoryLabel: 'MOBILE APP',
    year: '2025',
    metric: '45K INSTALLS',
    span: 'is-narrow',
    image: 'assets/project-stridelog.jpg',
    summary: 'Sensor-driven running and recovery companion with neon telemetry rings, topographic routes, and offline-first sync.',
    problem: 'Runners wanted a visual, motivating mobile experience without sluggish load times or dropped GPS tracks.',
    solution: 'Engineered a Flutter app with custom GPU-accelerated ring animations, local SQLite queuing, and seamless wearable BLE sync.',
    outcomes: [
      { value: '45k+', label: 'Installs' },
      { value: '99.6%', label: 'Crash-free' },
      { value: '4.8★', label: 'Store score' }
    ],
    stack: ['Flutter', 'Dart', 'Custom Shaders', 'SQLite', 'BLE']
  },
  {
    id: 'craftcart',
    title: 'Monolith Luxury Storefront',
    category: 'web',
    categoryLabel: 'WEB DESIGN',
    year: '2026',
    metric: '+28% CONVERSION',
    span: 'is-wide',
    image: 'assets/project-craftcart.jpg',
    summary: 'Editorial hardware launch site combining chiaroscuro 3D art direction, kinetic typography, and sub-second commerce.',
    problem: 'Standard storefront templates failed to communicate premium craftsmanship or engage mobile shoppers.',
    solution: 'Art-directed sculptural product scenes and paired them with Astro islands, parallax reveals, and a frictionless checkout drawer.',
    outcomes: [
      { value: '+28%', label: 'Conversion' },
      { value: '0.9s', label: 'First paint' },
      { value: '-54%', label: 'JS payload' }
    ],
    stack: ['Astro', 'React', '3D Renders', 'Stripe', 'CSS Motion']
  },
  {
    id: 'yt-creator-edit',
    title: 'Cinema YouTube Tech Deep-Dive',
    category: 'video',
    categoryLabel: 'YOUTUBE VIDEO',
    year: '2026',
    metric: '68% AVG RETENTION',
    span: 'is-wide',
    image: 'assets/video-youtube.jpg',
    summary: 'Long-form 14-minute YouTube documentary cut featuring sleek UI zoom-ins, motion chapter graphics, sound design, and filmic color grading.',
    problem: 'Raw talking-head recordings lost nearly half of viewers within the first minute due to flat pacing and minimal visual cues.',
    solution: 'Restructured the narrative hook, layered custom After Effects callouts, crisp B-roll transitions, and balanced studio audio mastering.',
    outcomes: [
      { value: '68%', label: 'Avg. retention' },
      { value: '4K 60', label: 'Master export' },
      { value: '2.4×', label: 'Watch time' }
    ],
    stack: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Sound Design']
  },
  {
    id: 'short-reels-pack',
    title: 'Viral Shorts & Reels Launch Pack',
    category: 'video',
    categoryLabel: 'SHORT VIDEO',
    year: '2026',
    metric: '9:16 VERTICAL',
    span: 'is-narrow',
    image: 'assets/video-shorts.jpg',
    summary: 'High-energy vertical clips crafted for YouTube Shorts, Instagram Reels, and product teasers with kinetic captions and beat-synced cuts.',
    problem: 'Static social clips were scrolled past quickly without driving clicks or follower growth.',
    solution: 'Built rapid-fire 30–60 second edits with 2-second pattern-interrupt hooks, animated word-by-word captions, speed ramps, and punchy SFX.',
    outcomes: [
      { value: '3.1×', label: 'Completion rate' },
      { value: '<2s', label: 'Visual hook' },
      { value: '9:16', label: 'Multi-platform' }
    ],
    stack: ['After Effects', 'CapCut Pro', 'Premiere Pro', 'Motion Captions']
  },
  {
    id: 'pocketledger',
    title: 'PocketLedger Studio',
    category: 'mobile',
    categoryLabel: 'MOBILE APP',
    year: '2025',
    metric: '2-TAP LOGGING',
    span: 'is-wide',
    image: 'assets/project-pocketledger.jpg',
    summary: 'Tactile fintech mobile experience featuring smoked-glass card stacks, haptic gestures, and private on-device storage.',
    problem: 'Finance apps felt intimidating, cluttered, and locked simple expense logging behind mandatory cloud accounts.',
    solution: 'Built a native Kotlin + Material 3 app with dynamic specular card physics, Room encryption, and instant visual spending arcs.',
    outcomes: [
      { value: '2 taps', label: 'Log expense' },
      { value: '100%', label: 'Offline ready' },
      { value: '4.9★', label: 'Beta rating' }
    ],
    stack: ['Kotlin', 'Material 3', 'Room DB', 'Biometrics']
  },
  {
    id: 'fieldnote',
    title: 'FieldNote Spatial Docs',
    category: 'cross',
    categoryLabel: 'WEB + MOBILE',
    year: '2026',
    metric: 'REAL-TIME SYNC',
    span: 'is-narrow',
    image: 'assets/project-fieldnote.jpg',
    summary: 'Architectural site-inspection suite linking a React Native field camera app with blueprint-style shareable web reports.',
    problem: 'Field engineers spent hours every night emailing photos and manually compiling visual client documentation.',
    solution: 'Created an offline-capable capture app synced in real time to an interactive browser report canvas with one-click export.',
    outcomes: [
      { value: '6 hrs', label: 'Saved weekly' },
      { value: '180ms', label: 'Sync latency' },
      { value: '100%', label: 'Offline queue' }
    ],
    stack: ['React Native', 'React', 'Node.js', 'PostgreSQL']
  }
];

/* =========================================================
   1. Fullscreen Interactive Aurora + Magnetic Particle Canvas
   ========================================================= */
(function initBgCanvas() {
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const pal = {
    a: [20, 241, 217],
    b: [139, 92, 246],
    c: [251, 113, 133]
  };
  const rgba = (rgb, alpha) => `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;

  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let pointer = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.35, active: false };
  let scrollY = 0;
  let nodes = [];

  function resize() {
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(82, Math.max(36, Math.floor((window.innerWidth * window.innerHeight) / 18500)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      r: Math.random() * 1.9 + 0.7,
      hueMix: Math.random()
    }));
  }

  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  }, { passive: true });
  window.addEventListener('scroll', () => { scrollY = window.scrollY; }, { passive: true });

  let t = 0;
  function draw() {
    t += 0.008;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    ctx.clearRect(0, 0, vw, vh);

    const orbs = [
      {
        x: vw * 0.22 + Math.sin(t * 0.8) * 90 + (pointer.x - vw / 2) * 0.04,
        y: vh * 0.24 + Math.cos(t * 0.6) * 60 - (scrollY * 0.05) % 240,
        r: Math.max(vw, vh) * 0.42,
        c: pal.a,
        alpha: 0.14
      },
      {
        x: vw * 0.78 + Math.cos(t * 0.7) * 110 - (pointer.x - vw / 2) * 0.03,
        y: vh * 0.36 + Math.sin(t * 0.9) * 80,
        r: Math.max(vw, vh) * 0.4,
        c: pal.b,
        alpha: 0.13
      },
      {
        x: vw * 0.5 + Math.sin(t * 0.5) * 130,
        y: vh * 0.82 + Math.cos(t * 0.55) * 60,
        r: Math.max(vw, vh) * 0.36,
        c: pal.c,
        alpha: 0.08
      }
    ];

    orbs.forEach((o) => {
      const grad = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
      grad.addColorStop(0, rgba(o.c, o.alpha));
      grad.addColorStop(1, 'rgba(5, 6, 10, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, vw, vh);
    });

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;

      if (n.x < 0 || n.x > vw) n.vx *= -1;
      if (n.y < 0 || n.y > vh) n.vy *= -1;

      if (pointer.active) {
        const dx = pointer.x - n.x;
        const dy = pointer.y - n.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 160 && dist > 1) {
          const pull = (1 - dist / 160) * 0.015;
          n.x -= dx * pull;
          n.y -= dy * pull;
        }
      }

      const col = n.hueMix > 0.5 ? pal.a : pal.b;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = rgba(col, 0.52);
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dist = Math.hypot(n.x - m.x, n.y - m.y);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.strokeStyle = rgba(pal.a, (1 - dist / 130) * 0.14);
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();

/* =========================================================
   2. Custom Magnetic Cursor & Scroll Progress
   ========================================================= */
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');
const cursorLabel = document.getElementById('cursorLabel');
const scrollProgress = document.getElementById('scrollProgress');

if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let mx = -100, my = -100;
  let rx = -100, ry = -100;

  window.addEventListener('pointermove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    cursorDot.style.opacity = '1';
    cursorRing.style.opacity = '1';
    cursorDot.style.left = `${mx}px`;
    cursorDot.style.top = `${my}px`;
  }, { passive: true });

  function animateCursor() {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    cursorRing.style.left = `${rx}px`;
    cursorRing.style.top = `${ry}px`;
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  document.addEventListener('pointerover', (e) => {
    const target = e.target.closest('[data-cursor]');
    if (target) {
      cursorLabel.textContent = target.dataset.cursor;
      cursorRing.classList.add('is-hover');
    }
  });
  document.addEventListener('pointerout', (e) => {
    if (e.target.closest('[data-cursor]')) {
      cursorRing.classList.remove('is-hover');
    }
  });
}

window.addEventListener('scroll', () => {
  const doc = document.documentElement;
  const pct = (doc.scrollTop / (doc.scrollHeight - doc.clientHeight || 1)) * 100;
  if (scrollProgress) scrollProgress.style.width = `${pct}%`;

  document.querySelectorAll('[data-parallax]').forEach((el) => {
    const speed = parseFloat(el.dataset.parallax) || 0;
    el.style.transform = `translateY(${window.scrollY * speed}px)`;
  });
}, { passive: true });

/* =========================================================
   3. 3D Perspective Tilt + Specular Glare Binder
   ========================================================= */
function bindTiltCards(scope = document) {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  scope.querySelectorAll('.tilt-card').forEach((card) => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = 'true';
    const max = parseFloat(card.dataset.tiltMax) || 10;

    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const ry = (px - 0.5) * max * 2;
      const rx = (0.5 - py) * max * 2;

      card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(6px)`;
      card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}
bindTiltCards();

/* =========================================================
   4. Bento Projects Showcase & Filter
   ========================================================= */
const projectsGrid = document.getElementById('projectsGrid');
const filterPills = document.querySelectorAll('.filter-pill');

function renderProjects(filter = 'all') {
  const list = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  projectsGrid.innerHTML = list
    .map(
      (p) => `
      <button type="button" class="project-card tilt-card ${filter === 'all' ? p.span : ''}" data-tilt-max="7" data-project-id="${p.id}" data-cursor="VIEW">
        <div class="tilt-glare" aria-hidden="true"></div>
        <img src="${p.image}" alt="${p.title}" class="project-media" loading="lazy" />
        <div class="project-scrim" aria-hidden="true"></div>

        <div class="project-top-bar">
          <span class="glass-badge">${p.categoryLabel}</span>
          <span class="project-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
              <line x1="7" y1="17" x2="17" y2="7"></line>
              <polyline points="8 7 17 7 17 16"></polyline>
            </svg>
          </span>
        </div>

        <div class="project-info">
          <div class="project-meta">${p.year} · ${p.metric}</div>
          <h3>${p.title}</h3>
          <p>${p.summary}</p>
          <ul class="tag-list">
            ${p.stack.slice(0, 4).map((t) => `<li>${t}</li>`).join('')}
          </ul>
        </div>
      </button>`
    )
    .join('');

  bindTiltCards(projectsGrid);

  projectsGrid.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('click', () => openProjectModal(card.dataset.projectId, card));
  });
}

filterPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    filterPills.forEach((p) => {
      p.classList.remove('is-active');
      p.setAttribute('aria-selected', 'false');
    });
    pill.classList.add('is-active');
    pill.setAttribute('aria-selected', 'true');
    renderProjects(pill.dataset.filter);
  });
});

renderProjects('all');

/* =========================================================
   5. Full-Bleed Case Study Modal
   ========================================================= */
const modalBackdrop = document.getElementById('projectModal');
const modalDialog = modalBackdrop.querySelector('.modal-dialog');
const modalContent = document.getElementById('modalContent');
const modalClose = document.getElementById('modalClose');
let lastFocused = null;

function openProjectModal(id, trigger) {
  const p = PROJECTS.find((item) => item.id === id);
  if (!p) return;
  lastFocused = trigger || document.activeElement;

  modalContent.innerHTML = `
    <img src="${p.image}" alt="${p.title}" class="modal-hero-img" />
    <div class="modal-pad">
      <span class="glass-badge">${p.categoryLabel} · ${p.year}</span>
      <h3 id="modalTitle">${p.title}</h3>
      <p class="modal-summary">${p.summary}</p>

      <div class="modal-stats">
        ${p.outcomes.map((o) => `<div class="modal-stat"><strong>${o.value}</strong><span>${o.label}</span></div>`).join('')}
      </div>

      <div class="modal-cols">
        <div class="modal-box">
          <h4>Challenge</h4>
          <p>${p.problem}</p>
        </div>
        <div class="modal-box">
          <h4>Design &amp; Execution</h4>
          <p>${p.solution}</p>
        </div>
      </div>

      <ul class="tag-list">
        ${p.stack.map((t) => `<li>${t}</li>`).join('')}
      </ul>

      <div class="modal-actions">
        <a href="#contact" class="btn btn-glow btn-sm" id="modalInquiryBtn">Start a Similar Project</a>
        <a href="https://github.com" target="_blank" rel="noopener noreferrer" class="btn btn-glass btn-sm">View Portfolio Link ↗</a>
      </div>
    </div>
  `;

  modalBackdrop.hidden = false;
  document.body.style.overflow = 'hidden';
  modalDialog.focus();

  document.getElementById('modalInquiryBtn')?.addEventListener('click', closeModal);
}

function closeModal() {
  if (modalBackdrop.hidden) return;
  modalBackdrop.hidden = true;
  document.body.style.overflow = '';
  lastFocused?.focus();
}

modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', (e) => { if (e.target === modalBackdrop) closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

/* =========================================================
   6. Mobile Nav, Copy Email, Form & Scroll Reveal
   ========================================================= */
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  mobileMenu.hidden = isOpen;
});
mobileMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.hidden = true;
  });
});

const copyEmailBtn = document.getElementById('copyEmailBtn');
const emailText = document.getElementById('emailText');
copyEmailBtn?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(emailText.textContent.trim());
    copyEmailBtn.textContent = 'Copied!';
  } catch (e) {
    copyEmailBtn.textContent = 'Copy Manual';
  }
  setTimeout(() => { copyEmailBtn.textContent = 'Copy'; }, 2000);
});

const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');
const submitBtn = document.getElementById('submitBtn');
const contactEmailInput = document.getElementById('emailInput');
const contactEmailHint = document.getElementById('contactEmailHint');

if (window.FormGuard && contactEmailInput && contactEmailHint) {
  window.FormGuard.attachLiveEmailValidation(contactEmailInput, contactEmailHint);
}

contactForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  formFeedback.classList.remove('error');

  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const scope = contactForm.scope.value;
  const message = contactForm.message.value.trim();
  const accessKey = contactForm.access_key.value.trim();

  if (name.length < 2) {
    formFeedback.textContent = 'Please enter your name (at least 2 characters).';
    formFeedback.classList.add('error');
    return;
  }
  if (message.length < 10) {
    formFeedback.textContent = 'Please share a brief message (at least 10 characters).';
    formFeedback.classList.add('error');
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = 'Verifying...';
  formFeedback.textContent = '';

  const emailCheck = window.FormGuard
    ? await window.FormGuard.validateEmailFull(email)
    : { ok: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), error: 'Please provide a valid email address.' };

  if (!emailCheck.ok) {
    contactEmailInput.classList.remove('field-valid');
    contactEmailInput.classList.add('field-invalid');
    if (contactEmailHint) {
      contactEmailHint.classList.remove('is-ok');
      contactEmailHint.classList.add('is-error');
      contactEmailHint.textContent = emailCheck.error;
    }
    formFeedback.textContent = emailCheck.error;
    formFeedback.classList.add('error');
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Brief';
    return;
  }

  const hCaptchaToken = window.FormGuard ? window.FormGuard.getCaptchaToken(contactForm) : '';
  if (!hCaptchaToken) {
    formFeedback.textContent = 'Please complete the captcha verification before sending.';
    formFeedback.classList.add('error');
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Brief';
    return;
  }

  if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
    formFeedback.textContent = 'Web3Forms access key is not set yet. Add your key in index.html to enable live email delivery.';
    formFeedback.classList.add('error');
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Brief';
    return;
  }

  submitBtn.textContent = 'Sending...';

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `New Portfolio Inquiry — ${scope}`,
        from_name: 'Satyam Tallapalli Portfolio',
        name,
        email: emailCheck.email || email,
        discipline: scope,
        message,
        botcheck: contactForm.botcheck.checked,
        'h-captcha-response': hCaptchaToken
      })
    });

    const result = await response.json();
    if (response.ok && result.success) {
      formFeedback.textContent = `Thanks, ${name}! Your brief was sent — I’ll reply to ${emailCheck.email || email} within 24 hours.`;
      contactForm.reset();
      contactEmailInput.classList.remove('field-valid', 'field-invalid');
      if (contactEmailHint) contactEmailHint.textContent = '';
    } else {
      formFeedback.textContent = result.message || 'Could not send message right now. Please email tallapallisatyam@gmail.com directly.';
      formFeedback.classList.add('error');
    }
  } catch (err) {
    formFeedback.textContent = 'Network error — please try again or email tallapallisatyam@gmail.com directly.';
    formFeedback.classList.add('error');
  } finally {
    if (window.FormGuard) window.FormGuard.resetCaptcha();
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Brief';
  }
});

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* =========================================================
   Unique Visitor Counter (increments once per browser)
   ========================================================= */
(function initUniqueVisitorCounter() {
  const countEl = document.getElementById('uniqueVisitorCount');
  if (!countEl) return;

  const COUNTER_KEY = 'satyam-tallapalli-portfolio-unique-visitors';
  const FLAG_KEY = 'satyam_unique_visitor_v1';
  const CACHE_KEY = 'satyam_unique_visitor_last_count';

  let alreadyCounted = false;
  try {
    alreadyCounted = localStorage.getItem(FLAG_KEY) === '1';
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached && !isNaN(Number(cached))) {
      countEl.textContent = Number(cached).toLocaleString();
    }
  } catch (e) {}

  const action = alreadyCounted ? 'get' : 'hit';
  const url = `https://countapi.mileshilliard.com/api/v1/${action}/${COUNTER_KEY}`;

  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      const value = Number(data && data.value);
      if (!Number.isFinite(value)) return;
      countEl.textContent = value.toLocaleString();
      try {
        localStorage.setItem(FLAG_KEY, '1');
        localStorage.setItem(CACHE_KEY, String(value));
      } catch (e) {}
    })
    .catch(() => {
      if (countEl.textContent === '—') {
        countEl.textContent = '1';
      }
    });
})();

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  revealItems.forEach((el) => observer.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add('is-visible'));
}
