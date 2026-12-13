import { SITE_CONFIG } from '../config/site-config.js';
import { ERAS_DATA, PLAYLISTS_DATA, SHOWCASE_TRACKS } from '../data/app-showcase-data.js';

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
   6. Animaciones de aparición suave al hacer scroll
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
  initInstallTabs();
  initUtilities();
  initScrollReveal();
});
