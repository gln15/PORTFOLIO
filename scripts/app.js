/**
 * =========================================================================
 * CORE APPLICATION LOGIC (app.js)
 * Interactive behaviors, modals, theme toggles, audio, and data rendering
 * =========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  const config = window.PORTFOLIO_CONFIG || {};

  // Initialize Elements & Handlers
  initTheme();
  initHeroWordcloud(config.roles || []);
  initSilhouetteComponent();
  initRolePills(config);
  initCurrentlySection(config.currently);
  initRooms(config.rooms || []);
  initMonthlyUpdate(config.monthlyUpdate);
  initSideToolbar();
  initModals();
  initAudioPlayer();
  initNewsletter();
  initIntroTransition();
  initScrollReveals();
});

/* ==========================================================================
   SILHOUETTE CONTROLLER
   ========================================================================== */
let silhouetteInstance = null;
function initSilhouetteComponent() {
  const canvas = document.getElementById('silhouetteCanvas');
  if (!canvas || typeof window.TypographicSilhouette !== 'function') return;

  silhouetteInstance = new window.TypographicSilhouette('silhouetteCanvas', {
    silhouetteSrc: 'assets/images/user-silhouette.jpg',
    portraitSrc: 'assets/images/user-portrait.jpg'
  });
}

/* ==========================================================================
   "I AM A..." ROLES MARQUEE & CATEGORY TABS (REFERENCE SITE MATCH)
   ========================================================================== */
function initRolePills(config) {
  const cloud = document.getElementById('rolesCloud');
  const toggleBtn = document.getElementById('toggleRolesBtn');
  const tabBtns = document.querySelectorAll('.iam-tab-btn');
  if (!cloud) return;

  const academic = (config.traits && config.traits.academicTechnical) || [];
  const personal = (config.traits && config.traits.personalCharacter) || [];
  let currentCategory = 'all';
  let isExpanded = false;

  function getTraitList(category) {
    if (category === 'academic') {
      return academic.map(w => ({ text: w, type: 'academic' }));
    } else if (category === 'personal') {
      return personal.map(w => ({ text: w, type: 'personal' }));
    } else {
      // Interleave academic and personal for visual variety
      const maxLen = Math.max(academic.length, personal.length);
      const list = [];
      for (let i = 0; i < maxLen; i++) {
        if (i < academic.length) list.push({ text: academic[i], type: 'academic' });
        if (i < personal.length) list.push({ text: personal[i], type: 'personal' });
      }
      return list;
    }
  }

  function createPillElement(item) {
    const pill = document.createElement('div');
    pill.className = `role-pill ${item.type}`;
    pill.innerHTML = `
      <span class="dot ${item.type === 'academic' ? 'green' : 'blue'}"></span>
      <span>${item.text}</span>
    `;
    pill.addEventListener('click', (e) => {
      e.stopPropagation();
      pill.classList.toggle('active');
    });
    return pill;
  }

  function renderView() {
    cloud.innerHTML = '';
    const items = getTraitList(currentCategory);

    if (isExpanded) {
      // Full grid wrap view
      cloud.className = 'roles-cloud expanded';
      const gridContainer = document.createElement('div');
      gridContainer.className = 'roles-grid-container';

      items.forEach(item => {
        gridContainer.appendChild(createPillElement(item));
      });
      cloud.appendChild(gridContainer);

      if (toggleBtn) {
        toggleBtn.innerHTML = `Show marquee rows ↑`;
      }
    } else {
      // Continuous Marquee Rows (like Nana Amoako)
      cloud.className = 'roles-cloud marquee-mode';
      const rowCount = 3;
      const rows = [];
      for (let r = 0; r < rowCount; r++) {
        rows.push([]);
      }

      // Distribute items across the 3 rows
      items.forEach((item, idx) => {
        rows[idx % rowCount].push(item);
      });

      rows.forEach((rowItems, rIdx) => {
        if (rowItems.length === 0) return;
        const rowEl = document.createElement('div');
        rowEl.className = `roles-marquee-row ${rIdx % 2 === 1 ? 'reverse' : ''}`;
        
        // Speed variation between rows (32s, 38s, 34s)
        const speeds = [32, 40, 35];
        rowEl.style.animationDuration = `${speeds[rIdx % speeds.length]}s`;

        // Repeat items 3 times for seamless infinite looping
        const repeated = [...rowItems, ...rowItems, ...rowItems];
        repeated.forEach(item => {
          rowEl.appendChild(createPillElement(item));
        });

        cloud.appendChild(rowEl);
      });

      if (toggleBtn) {
        toggleBtn.innerHTML = `Tap to see all (${items.length}) ↓`;
      }
    }
  }

  // Initial render
  renderView();

  // Category Tab Switches
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.getAttribute('data-category');
      renderView();
    });
  });

  // Toggle Marquee vs Grid
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      isExpanded = !isExpanded;
      renderView();
    });
  }
}

/* ==========================================================================
   SMOOTH TRANSITION & PARALLAX TO "I AM A..." (REFERENCE SITE MATCH)
   ========================================================================== */
function initIntroTransition() {
  const skipBtn = document.querySelector('.skip-intro-btn');
  const scrollBtn = document.querySelector('.scroll-indicator');
  const iamSection = document.getElementById('iam');
  const heroTrack = document.getElementById('heroTrack');
  const heroContent = document.querySelector('.hero-content');
  const heroWordcloud = document.getElementById('heroWordcloud');
  const scrollIndicator = document.querySelector('.scroll-indicator');

  // Custom smooth scroll animation with cubic-bezier easing (~850ms)
  const smoothScrollToIam = (e) => {
    if (e) e.preventDefault();
    if (!iamSection) return;

    const targetPos = iamSection.getBoundingClientRect().top + window.pageYOffset;
    const startPos = window.pageYOffset;
    const distance = targetPos - startPos;
    const duration = 850;
    let startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // easeInOutCubic easing
      const ease = progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;

      window.scrollTo(0, startPos + distance * ease);

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  };

  if (skipBtn) skipBtn.addEventListener('click', smoothScrollToIam);
  if (scrollBtn) scrollBtn.addEventListener('click', smoothScrollToIam);

  // Scroll-driven sequence: Ambient Words -> Glen's Silhouette -> Photo Reveal (Nana Amoako style)
  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      requestAnimationFrame(() => {
        if (heroTrack) {
          const trackRect = heroTrack.getBoundingClientRect();
          const trackHeight = heroTrack.offsetHeight;
          const vh = window.innerHeight;
          const maxScroll = Math.max(1, trackHeight - vh);
          const scrollY = -trackRect.top;
          const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

          // Feed scroll progress to silhouette component
          if (silhouetteInstance && typeof silhouetteInstance.setScrollProgress === 'function') {
            silhouetteInstance.setScrollProgress(progress);
          }

          // Ambient word cloud background subtly fades as silhouette focuses
          if (heroWordcloud) {
            heroWordcloud.style.opacity = Math.max(0.12, 0.65 - progress * 0.55).toFixed(3);
          }

          // Indicator fades out as soon as scroll begins
          if (scrollIndicator) {
            scrollIndicator.style.opacity = Math.max(0, 1 - (progress * 6)).toFixed(3);
            scrollIndicator.style.pointerEvents = progress > 0.08 ? 'none' : 'auto';
          }
        }
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }, { passive: true });
}

/* ==========================================================================
   SCROLL-TRIGGERED SECTION REVEALS
   ========================================================================== */
function initScrollReveals() {
  const sections = document.querySelectorAll('.iam-section, .currently-section, .monthly-section, .rooms-section, .footer-section');
  
  sections.forEach(sec => {
    sec.classList.add('reveal-on-scroll');
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  });

  sections.forEach(sec => observer.observe(sec));
}

/* ==========================================================================
   THEME TOGGLE (DARK / LIGHT MODE)
   ========================================================================== */
function initTheme() {
  const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('portfolio-theme', newTheme);
      updateThemeIcon(newTheme);
      showToast(`Switched to ${newTheme} mode`);
    });
  }
}

function updateThemeIcon(theme) {
  const iconContainer = document.getElementById('themeIcon');
  if (!iconContainer) return;

  if (theme === 'dark') {
    // Sun icon for switching back to light
    iconContainer.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
      </svg>
    `;
  } else {
    // Moon icon for switching to dark
    iconContainer.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
      </svg>
    `;
  }
}

/* ==========================================================================
   HERO WORD CLOUD (ANIMATED BACKGROUND MARQUEE)
   ========================================================================== */
function initHeroWordcloud(roles) {
  const container = document.getElementById('heroWordcloud');
  if (!container || roles.length === 0) return;

  // Split roles into 4 rows with duplicate items for infinite looping
  const rowsCount = 4;
  container.innerHTML = '';

  for (let i = 0; i < rowsCount; i++) {
    const rowEl = document.createElement('div');
    rowEl.className = `wordcloud-row ${i % 2 === 1 ? 'reverse' : ''}`;
    
    // Shuffle and pick roles
    const shuffled = [...roles].sort(() => 0.5 - Math.random());
    const displayList = [...shuffled, ...shuffled]; // Double for seamless loop

    displayList.forEach(role => {
      const span = document.createElement('span');
      span.className = 'wordcloud-item';
      span.textContent = role;
      rowEl.appendChild(span);
    });

    container.appendChild(rowEl);
  }
}



/* ==========================================================================
   CURRENTLY SECTION
   ========================================================================== */
function initCurrentlySection(currentlyData) {
  if (!currentlyData) return;

  const dateEl = document.getElementById('currentlyDate');
  if (dateEl && currentlyData.lastUpdated) {
    dateEl.textContent = `UPDATED ${currentlyData.lastUpdated}`;
  }

  const gridEl = document.getElementById('currentlyGrid');
  if (!gridEl || !currentlyData.items) return;

  gridEl.innerHTML = '';
  currentlyData.items.forEach(item => {
    const col = document.createElement('div');
    col.className = 'currently-col';
    col.innerHTML = `
      <div class="currently-col-tag">${item.category}</div>
      <div class="currently-col-content">
        <a href="${item.link}" target="${item.isExternal ? '_blank' : '_self'}" rel="noopener noreferrer">
          <span>${item.title}</span>
          <span class="arrow-icon">↗</span>
        </a>
      </div>
    `;
    gridEl.appendChild(col);
  });
}

/* ==========================================================================
   ROOMS (01 ENGINEER, 02 HIRE ME, 03 CREATIVE)
   ========================================================================== */
function initRooms(rooms) {
  const grid = document.getElementById('roomsGrid');
  if (!grid || rooms.length === 0) return;

  grid.innerHTML = '';
  rooms.forEach(room => {
    const card = document.createElement('div');
    card.className = 'room-card';
    card.setAttribute('data-room-id', room.id);

    card.innerHTML = `
      <img src="${room.image}" alt="${room.title}" class="room-card-img" loading="lazy">
      <div class="room-card-overlay">
        <span class="room-number">${room.number}</span>
        <h3 class="room-card-title">${room.title}</h3>
        <p class="room-card-desc">${room.description}</p>
        <span class="room-card-btn">${room.buttonText} →</span>
      </div>
    `;

    card.addEventListener('click', () => {
      openRoomModal(room);
    });

    grid.appendChild(card);
  });
}

function openRoomModal(room) {
  const modal = document.getElementById('roomModal');
  const modalContainer = modal.querySelector('.modal-container');
  if (!modal) return;

  const highlightsHtml = (room.content.highlights || []).map(item => `
    <div class="modal-highlight-card">
      <span class="modal-highlight-tag">${item.tag}</span>
      <h4>${item.title}</h4>
      <p>${item.description}</p>
    </div>
  `).join('');

  modalContainer.innerHTML = `
    <button class="modal-close-btn" onclick="closeAllModals()">&times;</button>
    <div class="modal-header-meta mono-tag">${room.number} · ${room.tagline}</div>
    <h2 class="modal-title">${room.content.heading}</h2>
    <div class="modal-body">
      <p>${room.content.intro}</p>
      <div class="modal-highlights-grid">
        ${highlightsHtml}
      </div>
      <div style="margin-top: 2.2rem; display: flex; gap: 1rem; align-items: center;">
        <button class="pill-btn-dark" onclick="openContactModal('${room.title}')">Inquire About This →</button>
        <button class="pill-btn-light" onclick="closeAllModals()">Close</button>
      </div>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

/* ==========================================================================
   MONTHLY UPDATE CARD & ARTICLE READER
   ========================================================================== */
function initMonthlyUpdate(data) {
  if (!data) return;

  const badgeEl = document.getElementById('monthlyBadge');
  const titleEl = document.getElementById('monthlyTitle');
  const excerptEl = document.getElementById('monthlyExcerpt');
  const imgEl = document.getElementById('monthlyImage');
  const readBtn = document.getElementById('monthlyReadBtn');

  if (badgeEl) badgeEl.textContent = data.badge;
  if (titleEl) titleEl.textContent = data.title;
  if (excerptEl) excerptEl.textContent = data.excerpt;
  if (imgEl) imgEl.src = data.coverImage;

  if (readBtn) {
    readBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openArticleModal(data);
    });
  }
}

function openArticleModal(data) {
  const modal = document.getElementById('roomModal');
  const modalContainer = modal.querySelector('.modal-container');
  if (!modal) return;

  modalContainer.innerHTML = `
    <button class="modal-close-btn" onclick="closeAllModals()">&times;</button>
    <div class="modal-header-meta mono-tag">${data.badge}</div>
    <h2 class="modal-title">${data.title}</h2>
    <div class="modal-media" style="margin-bottom: 1.8rem; border-radius: 18px; overflow: hidden; aspect-ratio: 16/9;">
      <img src="${data.coverImage}" alt="Cover" style="width: 100%; height: 100%; object-fit: cover;">
    </div>
    <div class="modal-body" style="font-size: 1.05rem; line-height: 1.75;">
      ${data.fullStory}
      <div style="margin-top: 2.5rem;">
        <button class="pill-btn-dark" onclick="closeAllModals()">Done Reading</button>
      </div>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

/* ==========================================================================
   MODALS MANAGEMENT (GENERIC, CONTACT, ROOM)
   ========================================================================== */
function initModals() {
  // Backdrop click closes modal
  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        closeAllModals();
      }
    });
  });

  // ESC key closes modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      closeSideDrawer();
    }
  });

  // Wire up "Hire Me" triggers
  document.querySelectorAll('[data-action="hire-me"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openContactModal();
    });
  });

  // Contact Form Submission
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName')?.value || 'Friend';
      showToast(`Thank you, ${name}! Your message was logged.`);
      contactForm.reset();
      closeAllModals();
    });
  }
}

function openContactModal(prefillTopic = '') {
  const modal = document.getElementById('contactModal');
  if (!modal) return;

  const topicInput = document.getElementById('contactTopic');
  if (topicInput && prefillTopic) {
    topicInput.value = `Collaboration Inquiry: ${prefillTopic}`;
  }

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeAllModals() {
  document.querySelectorAll('.modal-backdrop').forEach(m => m.classList.remove('active'));
  document.body.style.overflow = '';
}

/* ==========================================================================
   SIDE TOOLBAR & SIDE DRAWER
   ========================================================================== */
function initSideToolbar() {
  const menuBtn = document.getElementById('sideMenuBtn');
  const drawer = document.getElementById('sideDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      drawer.classList.add('active');
      if (drawerBackdrop) drawerBackdrop.classList.add('active');
    });
  }

  if (closeDrawerBtn && drawer) {
    closeDrawerBtn.addEventListener('click', closeSideDrawer);
  }

  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', closeSideDrawer);
  }

  // Smooth scroll for internal navigation
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          closeSideDrawer();
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });
}

function closeSideDrawer() {
  const drawer = document.getElementById('sideDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  if (drawer) drawer.classList.remove('active');
  if (drawerBackdrop) drawerBackdrop.classList.remove('active');
}

/* ==========================================================================
   AMBIENT AUDIO SYNTHESIZER (WEB AUDIO API)
   Generates a soothing, peaceful ambient background chime when activated
   ========================================================================== */
let audioCtx = null;
let isAudioPlaying = false;
let ambientInterval = null;

function initAudioPlayer() {
  const audioBtn = document.getElementById('audioToggleBtn');
  if (!audioBtn) return;

  audioBtn.addEventListener('click', () => {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    isAudioPlaying = !isAudioPlaying;
    if (isAudioPlaying) {
      startAmbientSound();
      audioBtn.style.color = 'var(--accent-green)';
      showToast('Ambient sound: ON 🎵');
    } else {
      stopAmbientSound();
      audioBtn.style.color = '';
      showToast('Ambient sound: OFF');
    }
  });
}

function startAmbientSound() {
  const chords = [
    [261.63, 329.63, 392.00, 523.25], // C major
    [220.00, 261.63, 329.63, 440.00], // A minor
    [174.61, 220.00, 261.63, 349.23], // F major
    [196.00, 246.94, 293.66, 392.00]  // G major
  ];

  let chordIndex = 0;
  playChord(chords[0]);

  ambientInterval = setInterval(() => {
    chordIndex = (chordIndex + 1) % chords.length;
    playChord(chords[chordIndex]);
  }, 4200);
}

function playChord(frequencies) {
  if (!audioCtx || !isAudioPlaying) return;

  frequencies.forEach(freq => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

    gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.015, audioCtx.currentTime + 1.2);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 4.0);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 4.1);
  });
}

function stopAmbientSound() {
  if (ambientInterval) {
    clearInterval(ambientInterval);
    ambientInterval = null;
  }
}

/* ==========================================================================
   NEWSLETTER SUBSCRIPTION FORM
   ========================================================================== */
function initNewsletter() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('newsletterEmail');
    if (input && input.value) {
      showToast('Thank you for subscribing! 🎉');
      input.value = '';
    }
  });
}

/* ==========================================================================
   TOAST HELPER
   ========================================================================== */
let toastTimeout;
function showToast(message) {
  let toast = document.getElementById('toastNotice');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toastNotice';
    toast.className = 'toast-notice';
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

// Global hooks for HTML onclick & programmatic calls
window.closeAllModals = closeAllModals;
window.openContactModal = openContactModal;
window.openRoomModal = openRoomModal;
window.openArticleModal = openArticleModal;
window.openRoomById = function(roomId) {
  const config = window.PORTFOLIO_CONFIG || {};
  const room = (config.rooms || []).find(r => r.id === roomId);
  if (room) {
    openRoomModal(room);
  }
};

