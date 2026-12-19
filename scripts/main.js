import { SITE_CONFIG } from '../config/site-config.js';
import {
  APP_SCREENSHOTS,
  ERAS_DATA,
  PLAYLISTS_DATA,
  SHOWCASE_TRACKS,
} from '../data/app-showcase-data.js';

const state = {
  activeTrackIndex: 0,
  activePhoneView: 'player',
  isPlayingMock: true,
  isFavoriteMock: true,
  toastTimer: null,
};

/* ==========================================================================
   Utilidades de UI
   ========================================================================== */
function showToast(message) {
  const toastEl = document.getElementById('siteToast');
  if (!toastEl) return;

  toastEl.textContent = message;
  toastEl.classList.add('is-visible');

  clearTimeout(state.toastTimer);
  state.toastTimer = window.setTimeout(() => {
    toastEl.classList.remove('is-visible');
  }, 3800);
}

function getDynamicGreeting() {
  const hour = new Date().getHours();
  if (hour >= 6 && hour < 13) return 'Buenos días';
  if (hour >= 13 && hour < 21) return 'Buenas tardes';
  return 'Buenas noches';
}

function isValidUrl(url) {
  return typeof url === 'string' && /^https?:\/\/.+/i.test(url.trim());
}

/* ==========================================================================
   1. Enlaces centralizados de descargas (Android APK & iOS Web/PWA)
   ========================================================================== */
function initDownloadSlots() {
  const platforms = ['androidApk', 'iosPwa'];

  platforms.forEach((key) => {
    const cfg = SITE_CONFIG.downloads[key];
    if (!cfg) return;

    const ready = isValidUrl(cfg.url);

    // Actualizar tarjeta de descarga
    const card = document.querySelector(`[data-download-card="${key}"]`);
    if (card) {
      const badge = card.querySelector('[data-card-badge]');
      const badgeText = card.querySelector('[data-badge-text]');
      const subtitle = card.querySelector('[data-card-subtitle]');
      const meta = card.querySelector('[data-card-meta]');

      if (badge && badgeText) {
        badge.classList.toggle('status-badge--ready', ready);
        badge.classList.toggle('status-badge--pending', !ready);
        badgeText.textContent = ready ? cfg.badgeReady : cfg.badgePending;
      }
      if (subtitle) subtitle.textContent = cfg.subtitle;
      if (meta) meta.textContent = cfg.meta;
    }

    // Actualizar todos los botones asociados (Hero + Tarjetas)
    const buttons = document.querySelectorAll(`[data-download-slot="${key}"]`);
    buttons.forEach((btn) => {
      const labelEl = btn.querySelector('[data-slot-label]');
      if (labelEl) {
        labelEl.textContent = ready ? cfg.ctaReady : cfg.ctaPending;
      }

      if (ready) {
        btn.setAttribute('href', cfg.url.trim());
        btn.setAttribute('target', '_blank');
        btn.setAttribute('rel', 'noopener noreferrer');
        btn.classList.remove('btn--pending');
        btn.removeAttribute('aria-disabled');
      } else {
        btn.setAttribute('href', '#instalacion');
        btn.removeAttribute('target');
        btn.removeAttribute('rel');
        btn.classList.add('btn--pending');

        btn.addEventListener('click', () => {
          const targetTab = key === 'androidApk' ? 'android' : 'ios';
          activateInstallTab(targetTab);
          showToast(cfg.noticePending);
        });
      }
    });
  });
}

/* ==========================================================================
   2. Renderizado dinámico de Eras, Playlists y Redes comunitarias
   ========================================================================== */
function renderCatalogSections() {
  const erasGrid = document.getElementById('erasGrid');
  if (erasGrid) {
    erasGrid.innerHTML = ERAS_DATA.map(
      (era) => `
      <article class="era-card reveal" style="--era-color: ${era.accent}">
        <div class="era-card__media">
          <span class="era-card__tag">${era.tag}</span>
          <img src="${era.cover}" alt="Portada oficial de ${era.name}" loading="lazy" />
        </div>
        <div class="era-card__body">
          <h3 class="era-card__title">${era.name}</h3>
          <p class="era-card__desc">${era.description}</p>
          <div class="era-card__foot">
            <span>Destacada: <strong style="color:#fff">${era.featuredTrack}</strong></span>
          </div>
        </div>
        <div class="era-card__accent-bar" aria-hidden="true"></div>
      </article>
    `
    ).join('');
  }

  const playlistsRow = document.getElementById('playlistsRow');
  if (playlistsRow) {
    playlistsRow.innerHTML = PLAYLISTS_DATA.map(
      (pl) => `
      <div class="playlist-pill-card">
        <img src="${pl.cover}" alt="Portada de ${pl.title}" loading="lazy" />
        <div>
          <strong>${pl.title}</strong>
          <span>${pl.trackCount}</span>
        </div>
      </div>
    `
    ).join('');
  }

  const socialRow = document.getElementById('socialLinksRow');
  if (socialRow) {
    const { links } = SITE_CONFIG.community;
    const socials = [
      { name: 'Twitch oficial', url: links.twitch },
      { name: 'Discord Arixulitos', url: links.discord },
      { name: 'YouTube', url: links.youtube },
      { name: 'Instagram', url: links.instagram },
      { name: 'TikTok', url: links.tiktok },
      { name: 'Kick', url: links.kick },
      { name: 'Hub Solo.to', url: links.soloto },
    ];
    socialRow.innerHTML = socials
      .map(
        (item) => `
        <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="social-pill">
          ${item.name} ↗
        </a>
      `
      )
      .join('');
  }

  const codeDisplay = document.getElementById('creatorCodeDisplay');
  if (codeDisplay) {
    codeDisplay.textContent = SITE_CONFIG.community.creatorCode;
  }
}

/* ==========================================================================
   3. Mockups interactivos sincronizados (Teléfono + Escritorio)
   ========================================================================== */
function switchPhoneView(viewName) {
  state.activePhoneView = viewName;

  document.querySelectorAll('[data-phone-view]').forEach((view) => {
    view.classList.toggle('is-active', view.dataset.phoneView === viewName);
  });

  document.querySelectorAll('.screen-switcher__btn').forEach((btn) => {
    const active = btn.dataset.switchView === viewName;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
}

function renderActiveTrack() {
  const track = SHOWCASE_TRACKS[state.activeTrackIndex];
  if (!track) return;

  // Actualizar acento ambiental del escenario según la Era real del temazo
  document.documentElement.style.setProperty('--stage-accent', track.accent);

  // Reproductor del teléfono Hero
  const el = (id) => document.getElementById(id);
  el('mockPlayerBackdrop').src = track.cover;
  el('mockPlayerCover').src = track.cover;
  el('mockPlayerCover').alt = `Portada de ${track.title}`;
  el('mockPlayerEra').textContent = track.eraName;
  el('mockPlayerTitle').textContent = track.title;
  el('mockPlayerAuthor').textContent = track.author;
  el('mockPlayerLore').textContent = track.loreNote;
  el('mockProgressFill').style.width = `${track.progressPct}%`;
  el('mockCurrentTime').textContent = track.currentTime;
  el('mockTotalTime').textContent = track.duration;

  // Mini-reproductor dentro de Inicio
  el('mockMiniCover').src = track.cover;
  el('mockMiniTitle').textContent = track.title;
  el('mockMiniAuthor').textContent = track.author;

  // Pantalla de Letras y Lore
  el('mockLyricsBackdrop').src = track.cover;
  el('mockLyricsCover').src = track.cover;
  el('mockLyricsTitle').textContent = track.fullTitle || track.title;
  el('mockLyricsAuthor').textContent = track.credits;
  el('mockLyricsProgressFill').style.width = `${track.progressPct}%`;

  const lyricsBody = el('mockLyricsBody');
  if (lyricsBody) {
    const loreHtml = `
      <div class="app-lyrics__lore-card">
        <span class="app-lyrics__lore-label">Lore · ${track.eraName}</span>
        ${track.loreNote}
      </div>
    `;
    const sectionsHtml = track.lyricsSections
      .map(
        (sec) => `
        <div>
          <span class="app-lyrics__section-tag">[${sec.tag}]</span>
          ${sec.lines.map((line) => `<p class="app-lyrics__line">${line}</p>`).join('')}
        </div>
      `
      )
      .join('');
    lyricsBody.innerHTML = loreHtml + sectionsHtml;
  }

  // Mockup de Escritorio + Teléfono compacto sincronizado
  el('desktopCover').src = track.cover;
  el('desktopEra').textContent = track.eraName;
  el('desktopTitle').textContent = track.fullTitle || track.title;
  el('desktopAuthor').textContent = `${track.author} · ${track.loreNote}`;
  el('desktopProgressFill').style.width = `${track.progressPct}%`;

  el('compactCover').src = track.cover;
  el('compactTitle').textContent = track.title;
  el('compactAuthor').textContent = track.author;
  el('compactProgressFill').style.width = `${track.progressPct}%`;

  // Marcar estados activos en listas y pills
  document.querySelectorAll('[data-track-index]').forEach((item) => {
    const idx = Number(item.dataset.trackIndex);
    item.classList.toggle('is-active', idx === state.activeTrackIndex);
    item.classList.toggle('is-playing', idx === state.activeTrackIndex);
  });
}

function initInteractiveMockups() {
  const greetingEl = document.getElementById('mockGreeting');
  if (greetingEl) greetingEl.textContent = getDynamicGreeting();

  // Lista de destacados dentro de Inicio del teléfono
  const homeList = document.getElementById('mockHomeTrackList');
  if (homeList) {
    homeList.innerHTML = SHOWCASE_TRACKS.slice(0, 4)
      .map(
        (trk, idx) => `
        <button type="button" class="app-track-row" data-track-index="${idx}">
          <img src="${trk.cover}" alt="${trk.title}" />
          <div class="app-track-row__info">
            <div class="app-track-row__title">${trk.title}</div>
            <div class="app-track-row__sub">${trk.author} · ${trk.eraName}</div>
          </div>
          <span class="app-track-row__dur">${trk.duration}</span>
        </button>
      `
      )
      .join('');

    homeList.addEventListener('click', (e) => {
      const row = e.target.closest('[data-track-index]');
      if (!row) return;
      state.activeTrackIndex = Number(row.dataset.trackIndex);
      renderActiveTrack();
      switchPhoneView('player');
    });
  }

  // Pills de pistas y cola del mockup de escritorio
  const pillsContainer = document.getElementById('multiTrackPills');
  if (pillsContainer) {
    pillsContainer.innerHTML = SHOWCASE_TRACKS.slice(0, 4)
      .map(
        (trk, idx) => `
        <button type="button" class="track-pill" data-track-index="${idx}">
          <span class="era-chip__dot" style="background:${trk.accent}"></span>
          ${trk.title}
        </button>
      `
      )
      .join('');

    pillsContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-track-index]');
      if (!btn) return;
      state.activeTrackIndex = Number(btn.dataset.trackIndex);
      renderActiveTrack();
    });
  }

  const desktopQueue = document.getElementById('desktopQueue');
  if (desktopQueue) {
    desktopQueue.innerHTML = SHOWCASE_TRACKS.slice(0, 4)
      .map(
        (trk, idx) => `
        <button type="button" class="desktop-queue__item" data-track-index="${idx}">
          <img src="${trk.cover}" alt="${trk.title}" />
          <div style="min-width:0;">
            <div class="desktop-queue__title">${trk.title}</div>
            <div class="desktop-queue__author">${trk.author}</div>
          </div>
        </button>
      `
      )
      .join('');

    desktopQueue.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-track-index]');
      if (!btn) return;
      state.activeTrackIndex = Number(btn.dataset.trackIndex);
      renderActiveTrack();
    });
  }

  // Botones para cambiar vista dentro/fuera del teléfono
  document.querySelectorAll('[data-switch-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      switchPhoneView(btn.dataset.switchView);
    });
  });

  // Accesos rápidos del grid de Inicio
  document.querySelectorAll('[data-select-track]').forEach((tile) => {
    tile.addEventListener('click', () => {
      state.activeTrackIndex = Number(tile.dataset.selectTrack) % SHOWCASE_TRACKS.length;
      renderActiveTrack();
      switchPhoneView('player');
    });
  });

  // Controles del reproductor simulado
  document.getElementById('mockPrevBtn')?.addEventListener('click', () => {
    state.activeTrackIndex =
      (state.activeTrackIndex - 1 + SHOWCASE_TRACKS.length) % SHOWCASE_TRACKS.length;
    renderActiveTrack();
  });

  document.getElementById('mockNextBtn')?.addEventListener('click', () => {
    state.activeTrackIndex = (state.activeTrackIndex + 1) % SHOWCASE_TRACKS.length;
    renderActiveTrack();
  });

  document.getElementById('mockPlayBtn')?.addEventListener('click', () => {
    state.isPlayingMock = !state.isPlayingMock;
    const icon = document.getElementById('mockPlayIcon');
    if (icon) {
      icon.innerHTML = state.isPlayingMock
        ? '<path d="M6 5h4v14H6zm8 0h4v14h-4z" />'
        : '<path d="M8 5v14l11-7z" />';
    }
  });

  document.getElementById('mockFavBtn')?.addEventListener('click', (e) => {
    state.isFavoriteMock = !state.isFavoriteMock;
    e.currentTarget.classList.toggle('is-fav', state.isFavoriteMock);
  });

  renderActiveTrack();
}

/* ==========================================================================
   4. Tabs de guía de instalación (Android / iOS / Windows y Mac)
   ========================================================================== */
function activateInstallTab(tabKey) {
  document.querySelectorAll('[data-install-tab]').forEach((tab) => {
    const active = tab.dataset.installTab === tabKey;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });

  document.querySelectorAll('.install-panel').forEach((panel) => {
    panel.classList.toggle('is-active', panel.id === `panel-${tabKey}`);
  });
}

function initInstallTabs() {
  document.querySelectorAll('[data-install-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      activateInstallTab(tab.dataset.installTab);
    });
  });
}

/* ==========================================================================
   5. Copiar código de creador ARIXU y Menú Móvil
   ========================================================================== */
function initUtilities() {
  const code = SITE_CONFIG.community.creatorCode;

  document.querySelectorAll('[data-copy-code]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(code);
        showToast(`Código de creador «${code}» copiado al portapapeles.`);
      } catch {
        showToast(`Usa el código «${code}» en la tienda de Fortnite / Epic Games.`);
      }
    });
  });

  // Menú móvil
  const toggle = document.getElementById('mobileMenuToggle');
  const drawer = document.getElementById('mobileDrawer');
  if (toggle && drawer) {
    const closeDrawer = () => {
      drawer.classList.remove('is-open');
      drawer.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', () => {
      const opening = drawer.hidden;
      drawer.hidden = !opening;
      drawer.classList.toggle('is-open', opening);
      toggle.setAttribute('aria-expanded', String(opening));
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
  }
}

/* ==========================================================================
   6. Parallax ligero para el monumento de marca gigante ("ArixuMusic")
   ========================================================================== */
function initBrandParallax() {
  const section = document.querySelector('[data-brand-parallax]');
  if (!section) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (prefersReduced.matches) return;

  let ticking = false;

  const update = () => {
    ticking = false;
    const rect = section.getBoundingClientRect();
    const vh = window.innerHeight || 900;
    if (rect.bottom < -120 || rect.top > vh + 120) return;

    const progress = (vh - rect.top) / (vh + rect.height);
    const clamped = Math.max(0, Math.min(1, progress));
    const offsetPx = (clamped - 0.5) * 44;
    section.style.setProperty('--brand-parallax', `${offsetPx.toFixed(1)}px`);
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  };

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
}

/* ==========================================================================
   7. Galería / Collage interactivo deslizable con todas las capturas reales
   ========================================================================== */
function initScreensGallery() {
  const track = document.getElementById('screensTrack');
  const dotsWrap = document.getElementById('galleryDots');
  const counterEl = document.getElementById('galleryCounter');
  const prevBtn = document.getElementById('galleryPrevBtn');
  const nextBtn = document.getElementById('galleryNextBtn');
  if (!track || !APP_SCREENSHOTS.length) return;

  // Renderizar las pantallas reales dentro de mockups de móvil (vertical y horizontal Sideways)
  track.innerHTML = APP_SCREENSHOTS.map(
    (shot, idx) => {
      const isLandscape = shot.orientation === 'landscape';
      const imgW = isLandscape ? 1688 : 780;
      const imgH = isLandscape ? 780 : 1688;
      return `
      <article
        class="gallery-slide${isLandscape ? ' gallery-slide--landscape' : ''}${idx === 0 ? ' is-active' : ''}"
        style="--slide-accent: ${shot.accent}"
        data-slide-index="${idx}"
      >
        <div class="gallery-slide__glow" aria-hidden="true"></div>
        <div class="gallery-phone${isLandscape ? ' gallery-phone--landscape' : ''}">
          <div class="gallery-phone__bezel">
            <img
              src="${shot.image}"
              alt="Captura real de ArixuMusic: ${shot.title}"
              width="${imgW}"
              height="${imgH}"
              loading="${idx < 4 ? 'eager' : 'lazy'}"
              decoding="async"
              draggable="false"
            />
            <div class="gallery-phone__sheen" aria-hidden="true"></div>
          </div>
        </div>
        <div class="gallery-slide__meta">
          <span class="gallery-slide__tag">
            <span class="gallery-slide__tag-dot" aria-hidden="true"></span>
            ${shot.tag}
          </span>
          <h3 class="gallery-slide__title">${shot.title}</h3>
          <p class="gallery-slide__caption">${shot.caption}</p>
        </div>
      </article>
    `;
    }
  ).join('');

  if (dotsWrap) {
    dotsWrap.innerHTML = APP_SCREENSHOTS.map(
      (shot, idx) => `
        <button
          type="button"
          class="gallery-dot${idx === 0 ? ' is-active' : ''}"
          data-dot-index="${idx}"
          role="tab"
          aria-selected="${idx === 0}"
          aria-label="Ver pantalla ${idx + 1}: ${shot.title}"
        ></button>
      `
    ).join('');
  }

  const slides = Array.from(track.querySelectorAll('.gallery-slide'));
  const dots = dotsWrap ? Array.from(dotsWrap.querySelectorAll('.gallery-dot')) : [];
  const total = slides.length;
  let activeIndex = 0;

  const pad2 = (n) => String(n).padStart(2, '0');

  const updateIndicators = (idx) => {
    activeIndex = Math.max(0, Math.min(total - 1, idx));

    slides.forEach((s, i) => s.classList.toggle('is-active', i === activeIndex));
    dots.forEach((d, i) => {
      const isActive = i === activeIndex;
      d.classList.toggle('is-active', isActive);
      d.setAttribute('aria-selected', String(isActive));
    });

    if (counterEl) {
      counterEl.innerHTML = `<strong>${pad2(activeIndex + 1)}</strong> / ${pad2(total)}`;
    }
    if (prevBtn) prevBtn.disabled = activeIndex <= 0;
    if (nextBtn) nextBtn.disabled = activeIndex >= total - 1;
  };

  const scrollToSlide = (idx) => {
    const clamped = Math.max(0, Math.min(total - 1, idx));
    const target = slides[clamped];
    if (!target) return;

    const targetCenter = target.offsetLeft + target.offsetWidth / 2;
    const desiredScrollLeft = targetCenter - track.clientWidth / 2;
    track.scrollTo({
      left: Math.max(0, desiredScrollLeft),
      behavior: 'smooth',
    });
    updateIndicators(clamped);
  };

  // Detectar slide más cercano al centro al hacer scroll/swipe
  let scrollRaf = false;
  const syncActiveFromScroll = () => {
    scrollRaf = false;
    if (track.scrollLeft <= 12) {
      updateIndicators(0);
      return;
    }
    if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 12) {
      updateIndicators(total - 1);
      return;
    }

    const viewportCenter = track.scrollLeft + track.clientWidth / 2;
    let closestIdx = 0;
    let closestDist = Infinity;

    slides.forEach((slide, i) => {
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const dist = Math.abs(slideCenter - viewportCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = i;
      }
    });

    updateIndicators(closestIdx);
  };

  track.addEventListener(
    'scroll',
    () => {
      if (!scrollRaf) {
        scrollRaf = true;
        window.requestAnimationFrame(syncActiveFromScroll);
      }
    },
    { passive: true }
  );

  // Botones laterales ← / →
  prevBtn?.addEventListener('click', () => scrollToSlide(activeIndex - 1));
  nextBtn?.addEventListener('click', () => scrollToSlide(activeIndex + 1));

  // Puntos inferiores
  dotsWrap?.addEventListener('click', (e) => {
    const dot = e.target.closest('[data-dot-index]');
    if (!dot) return;
    scrollToSlide(Number(dot.dataset.dotIndex));
  });

  // Navegación con teclado cuando el carrusel tiene foco
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollToSlide(activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollToSlide(activeIndex - 1);
    }
  });

  // Arrastre fluido con ratón (drag-to-scroll) sin interferir con táctil nativo
  let isPointerDown = false;
  let hasDragged = false;
  let startX = 0;
  let startScrollLeft = 0;

  track.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    isPointerDown = true;
    hasDragged = false;
    startX = e.pageX;
    startScrollLeft = track.scrollLeft;
    track.classList.add('is-dragging');
  });

  window.addEventListener('mousemove', (e) => {
    if (!isPointerDown) return;
    const dx = e.pageX - startX;
    if (Math.abs(dx) > 5) hasDragged = true;
    track.scrollLeft = startScrollLeft - dx * 1.15;
  });

  const endDrag = () => {
    if (!isPointerDown) return;
    isPointerDown = false;
    track.classList.remove('is-dragging');
    syncActiveFromScroll();
  };

  window.addEventListener('mouseup', endDrag);
  track.addEventListener('mouseleave', endDrag);

  // Clic en una pantalla no activa para centrarla suavemente
  track.addEventListener('click', (e) => {
    if (hasDragged) return;
    const slide = e.target.closest('.gallery-slide');
    if (!slide) return;
    const idx = Number(slide.dataset.slideIndex);
    if (idx !== activeIndex) {
      scrollToSlide(idx);
    }
  });

  updateIndicators(0);
}

/* ==========================================================================
   8. Animaciones de aparición suave al hacer scroll
   ========================================================================== */
function initScrollReveal() {
  const elements = Array.from(document.querySelectorAll('.reveal'));
  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  document.documentElement.classList.add('js-reveal-ready');

  const revealVisibleNow = () => {
    const vh = window.innerHeight || 900;
    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 1.08 && rect.bottom > -80) {
        el.classList.add('is-revealed');
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: '0px 0px 80px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
  revealVisibleNow();
  window.addEventListener('load', revealVisibleNow);
  window.setTimeout(revealVisibleNow, 250);
  window.addEventListener('hashchange', () => window.setTimeout(revealVisibleNow, 120));
  window.addEventListener('scroll', revealVisibleNow, { passive: true });
}

/* ==========================================================================
   Inicialización
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  renderCatalogSections();
  initDownloadSlots();
  initInteractiveMockups();
  initBrandParallax();
  initScreensGallery();
  initInstallTabs();
  initUtilities();
  initScrollReveal();
});
