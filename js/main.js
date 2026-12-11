/**
 * ============================================================================
 * THE CALL INTERACTIVE — INTERACTIVE UI & RENDERER
 * ============================================================================
 */

(function () {
  "use strict";

  const DATA = window.STUDIO_DATA;
  if (!DATA) return;

  const state = {
    lang: "vi",
    filter: "all",
    deckIndex: 0,
    lightbox: {
      open: false,
      gameId: null,
      shotIndex: 0
    }
  };

  // SVG icons
  const PLAY_STORE_ICON =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.6 2.3a1.5 1.5 0 0 0-.6 1.2v17a1.5 1.5 0 0 0 .6 1.2l.1.1 9.5-9.5v-.2L3.7 2.2l-.1.1zm12.8 12.9-3.2-3.2v-.2l3.2-3.2.1.1 3.8 2.1c1.1.6 1.1 1.6 0 2.2l-3.8 2.1-.1.1zm-3.3-3.1-9.4 9.4c.4.3 1 .3 1.7-.1l10.9-6.2-3.2-3.1zm0-.2 3.2-3.1L5.4 2.6c-.7-.4-1.3-.4-1.7-.1l9.4 9.4z"/></svg>';

  const FALLBACK_SVG =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 180'%3E%3Crect width='320' height='180' fill='%231E1815'/%3E%3Crect x='12' y='12' width='296' height='156' fill='none' stroke='%23C98A2C' stroke-width='2' stroke-dasharray='6 4'/%3E%3Ctext x='160' y='96' text-anchor='middle' fill='%23FAF5E8' font-family='monospace' font-size='14'%3ETHE CALL INTERACTIVE%3C/text%3E%3C/svg%3E";

  // Helper to attach safe fallback on remote Google Play images
  function imgFallbackAttr() {
    return `referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${FALLBACK_SVG}'"`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getUi() {
    return DATA.ui[state.lang];
  }

  /* ------------------------------------------------------------------------
     RENDER: STATIC TEXT TRANSLATIONS ([data-i18n])
     ------------------------------------------------------------------------ */
  function applyStaticCopy() {
    const ui = getUi();
    document.documentElement.lang = state.lang;

    const map = {
      "nav-about": ui.nav.about,
      "nav-games": ui.nav.games,
      "nav-team": ui.nav.team,
      "nav-store": ui.nav.store,
      "cta-store": ui.ctaStore,
      "hero-stamp": ui.hero.stamp,
      "hero-title": ui.hero.title,
      "hero-motto": ui.hero.motto,
      "hero-desc": ui.hero.desc,
      "hero-primary-btn": ui.hero.primaryBtn,
      "hero-secondary-btn": ui.hero.secondaryBtn,
      "hero-platform-pill": ui.hero.platformPill,
      "deck-label": ui.hero.deckLabel,
      "deck-hint": ui.hero.deckHint,
      "games-eyebrow": ui.gamesSection.eyebrow,
      "games-title": ui.gamesSection.title,
      "games-subtitle": ui.gamesSection.subtitle,
      "store-banner-eyebrow": ui.gamesSection.storeBannerEyebrow,
      "store-banner-title": ui.gamesSection.storeBannerTitle,
      "store-banner-desc": ui.gamesSection.storeBannerDesc,
      "store-banner-btn": ui.gamesSection.storeBannerBtn,
      "about-eyebrow": ui.aboutSection.eyebrow,
      "about-title": ui.aboutSection.title,
      "about-subtitle": ui.aboutSection.subtitle,
      "team-eyebrow": ui.teamSection.eyebrow,
      "team-title": ui.teamSection.title,
      "team-subtitle": ui.teamSection.subtitle,
      "footer-tagline": ui.footer.tagline,
      "footer-links-title": ui.footer.linksTitle,
      "footer-store-title": ui.footer.storeTitle,
      "footer-store-note": ui.footer.storeNote,
      "footer-store-btn": ui.footer.storeBtn,
      "footer-copyright": ui.footer.copyright,
      "footer-deploy-hint": ui.footer.deployHint,
      "lightbox-close": ui.lightbox.close
    };

    Object.entries(map).forEach(([key, value]) => {
      document.querySelectorAll(`[data-i18n="${key}"]`).forEach((el) => {
        el.textContent = value;
      });
    });

    // Update language toggle visual state
    const viSpan = document.querySelector("[data-lang-label='vi']");
    const enSpan = document.querySelector("[data-lang-label='en']");
    if (viSpan && enSpan) {
      viSpan.classList.toggle("is-active", state.lang === "vi");
      enSpan.classList.toggle("is-active", state.lang === "en");
    }
  }

  /* ------------------------------------------------------------------------
     RENDER: HERO INTERACTIVE CARTRIDGE DECK
     ------------------------------------------------------------------------ */
  function renderHeroDeck() {
    const game = DATA.games[state.deckIndex] || DATA.games[0];
    const ui = getUi();

    const screenImg = document.getElementById("deck-screen-img");
    const serialEl = document.getElementById("deck-serial");
    const iconEl = document.getElementById("deck-game-icon");
    const titleEl = document.getElementById("deck-game-title");
    const genreEl = document.getElementById("deck-game-genre");
    const taglineEl = document.getElementById("deck-game-tagline");
    const playBtn = document.getElementById("deck-play-btn");
    const slotsContainer = document.getElementById("deck-slots");

    if (!screenImg || !slotsContainer) return;

    screenImg.src = game.screenshots[0];
    screenImg.alt = `${game.title} screenshot`;
    serialEl.textContent = `${game.serial} • ${game.badge[state.lang]}`;
    iconEl.src = game.icon;
    iconEl.alt = `${game.title} icon`;
    titleEl.textContent = game.title;
    genreEl.textContent = `${game.genreLabel[state.lang]} • ${game.releaseMeta}`;
    taglineEl.textContent = game.tagline[state.lang];
    playBtn.href = game.storeUrl;
    playBtn.innerHTML = `${PLAY_STORE_ICON} <span>${escapeHtml(ui.hero.deckPlayBtn)}</span>`;

    slotsContainer.innerHTML = DATA.games
      .map((item, idx) => {
        const active = idx === state.deckIndex ? "is-active" : "";
        return `<button type="button" class="deck-slot-btn ${active}" data-deck-slot="${idx}" aria-label="${escapeHtml(item.title)}">0${idx + 1}</button>`;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     RENDER: FILTER TABS & GAME CARTRIDGE CATALOG
     ------------------------------------------------------------------------ */
  function renderFilters() {
    const container = document.getElementById("filter-tabs");
    if (!container) return;

    const filters = getUi().gamesSection.filters;
    const keys = ["all", "strategy", "puzzle", "casual"];

    container.innerHTML = keys
      .map((key) => {
        const active = state.filter === key ? "is-active" : "";
        return `<button type="button" class="filter-tab ${active}" data-filter="${key}">${escapeHtml(filters[key])}</button>`;
      })
      .join("");
  }

  function renderGamesGrid() {
    const grid = document.getElementById("games-grid");
    if (!grid) return;

    const ui = getUi();
    const list =
      state.filter === "all"
        ? DATA.games
        : DATA.games.filter((g) => g.category === state.filter);

    grid.innerHTML = list
      .map((game) => {
        const featuredClass = game.featured ? "is-featured" : "";
        const featuresHtml = game.features[state.lang]
          .map((feat) => `<span class="feature-chip">${escapeHtml(feat)}</span>`)
          .join("");

        const shotsHtml = game.screenshots
          .map(
            (src, sIdx) => `
            <button type="button" class="shot-thumb-btn" data-open-lightbox="${escapeHtml(game.id)}" data-shot-index="${sIdx}" aria-label="${escapeHtml(game.title)} screenshot ${sIdx + 1}">
              <img src="${escapeHtml(src)}" alt="${escapeHtml(game.title)} screenshot ${sIdx + 1}" loading="lazy" ${imgFallbackAttr()} />
            </button>`
          )
          .join("");

        return `
          <article class="game-card ${featuredClass} reveal is-visible">
            <div class="game-card-spine">
              <span class="game-serial">${escapeHtml(game.serial)} • ${escapeHtml(game.releaseMeta)}</span>
              <span class="game-badge">${escapeHtml(game.badge[state.lang])}</span>
            </div>

            <div class="game-card-body">
              <div class="game-head">
                <img class="game-icon" src="${escapeHtml(game.icon)}" alt="${escapeHtml(game.title)} icon" loading="lazy" ${imgFallbackAttr()} />
                <div class="game-title-wrap">
                  <h3 class="game-title">${escapeHtml(game.title)}</h3>
                  <div class="game-meta-line">
                    <span>${escapeHtml(game.genreLabel[state.lang])}</span>
                    <span>•</span>
                    <span>${escapeHtml(game.androidReq)}</span>
                  </div>
                </div>
              </div>

              <p class="game-tagline">${escapeHtml(game.tagline[state.lang])}</p>
              <p class="game-desc">${escapeHtml(game.description[state.lang])}</p>

              <div class="game-features">${featuresHtml}</div>

              <div class="screenshots-block">
                <span class="screenshots-label">${escapeHtml(ui.gamesSection.screenshotsLabel)}</span>
                <div class="screenshots-strip">${shotsHtml}</div>
              </div>
            </div>

            <div class="game-card-footer">
              <span class="game-platform-chip">${escapeHtml(ui.gamesSection.freeBadge)}</span>
              <a class="btn btn-primary btn-sm" href="${escapeHtml(game.storeUrl)}" target="_blank" rel="noopener noreferrer">
                ${PLAY_STORE_ICON}
                <span>${escapeHtml(ui.gamesSection.downloadBtn)}</span>
              </a>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     RENDER: STUDIO PILLARS & SCOREBOARD
     ------------------------------------------------------------------------ */
  function renderAboutSection() {
    const pillarsEl = document.getElementById("pillars-grid");
    const statsEl = document.getElementById("stats-scoreboard");
    const ui = getUi();

    if (pillarsEl) {
      pillarsEl.innerHTML = DATA.pillars
        .map(
          (p) => `
          <article class="pillar-card reveal is-visible">
            <span class="pillar-num">${escapeHtml(p.num)}</span>
            <h3 class="pillar-title">${escapeHtml(p.title[state.lang])}</h3>
            <p class="pillar-desc">${escapeHtml(p.desc[state.lang])}</p>
          </article>`
        )
        .join("");
    }

    if (statsEl) {
      statsEl.innerHTML = ui.aboutSection.stats
        .map(
          (s) => `
          <div class="stat-cell">
            <div class="stat-value">${escapeHtml(s.value)}</div>
            <div class="stat-label">${escapeHtml(s.label)}</div>
          </div>`
        )
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     RENDER: TEAM CHARACTER SHEETS
     ------------------------------------------------------------------------ */
  function renderTeamSection() {
    const grid = document.getElementById("team-grid");
    if (!grid) return;

    grid.innerHTML = DATA.team
      .map((member) => {
        const statsHtml = member.stats
          .map(
            (st) => `
            <div class="skill-row">
              <div class="skill-head">
                <span>${escapeHtml(st.label[state.lang])}</span>
                <span>${st.value}/100</span>
              </div>
              <div class="skill-bar-track">
                <div class="skill-bar-fill" style="width: ${st.value}%"></div>
              </div>
            </div>`
          )
          .join("");

        return `
          <article class="character-card reveal is-visible">
            <div class="character-topbar">
              <span>${escapeHtml(member.playerSlot)}</span>
              <span class="character-slot-badge">THE CALL INTERACTIVE</span>
            </div>
            <div class="character-body">
              <div class="character-polaroid">
                <div class="character-photo-frame">
                  <img src="${escapeHtml(member.photo)}" alt="${escapeHtml(member.role[state.lang])}" style="object-position: ${escapeHtml(member.photoPosition)};" />
                </div>
                <div class="character-polaroid-caption">
                  <span>${escapeHtml(member.role[state.lang])}</span>
                  <span>${escapeHtml(member.playerSlot)}</span>
                </div>
              </div>

              <div>
                <h3 class="character-role-title">${escapeHtml(member.name[state.lang])}</h3>
                <div class="character-class-tag">${escapeHtml(member.classTag[state.lang])}</div>
              </div>

              <p class="character-bio">${escapeHtml(member.bio[state.lang])}</p>

              <div class="character-stats">${statsHtml}</div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     LIGHTBOX MODAL LOGIC
     ------------------------------------------------------------------------ */
  function updateLightbox() {
    const overlay = document.getElementById("lightbox");
    if (!overlay) return;

    if (!state.lightbox.open || !state.lightbox.gameId) {
      overlay.classList.remove("is-open");
      overlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      return;
    }

    const game = DATA.games.find((g) => g.id === state.lightbox.gameId);
    if (!game) return;

    const total = game.screenshots.length;
    const idx = ((state.lightbox.shotIndex % total) + total) % total;
    state.lightbox.shotIndex = idx;

    const imgEl = document.getElementById("lightbox-img");
    const titleEl = document.getElementById("lightbox-title");
    const counterEl = document.getElementById("lightbox-counter");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    const ui = getUi();

    imgEl.src = game.screenshots[idx];
    imgEl.alt = `${game.title} screenshot ${idx + 1}`;
    titleEl.textContent = `${game.title} — ${game.serial}`;
    counterEl.textContent = `${idx + 1} / ${total}`;
    prevBtn.textContent = `← ${ui.lightbox.prev}`;
    nextBtn.textContent = `${ui.lightbox.next} →`;

    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function openLightbox(gameId, shotIndex) {
    state.lightbox.open = true;
    state.lightbox.gameId = gameId;
    state.lightbox.shotIndex = Number(shotIndex) || 0;
    updateLightbox();
  }

  function closeLightbox() {
    state.lightbox.open = false;
    updateLightbox();
  }

  /* ------------------------------------------------------------------------
     RENDER ALL + EVENT WIRING
     ------------------------------------------------------------------------ */
  function renderAll() {
    applyStaticCopy();
    renderHeroDeck();
    renderFilters();
    renderGamesGrid();
    renderAboutSection();
    renderTeamSection();
    if (state.lightbox.open) updateLightbox();
  }

  function setupEvents() {
    // Language switcher
    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        state.lang = state.lang === "vi" ? "en" : "vi";
        renderAll();
      });
    }

    // Mobile nav drawer
    const menuBtn = document.getElementById("mobile-menu-btn");
    const drawer = document.getElementById("mobile-drawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", () => {
        const isOpen = drawer.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
      });
      drawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          drawer.classList.remove("is-open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Delegated clicks for deck slots, filters, lightbox thumbnails
    document.addEventListener("click", (event) => {
      const slotBtn = event.target.closest("[data-deck-slot]");
      if (slotBtn) {
        state.deckIndex = Number(slotBtn.dataset.deckSlot) || 0;
        renderHeroDeck();
        return;
      }

      const filterBtn = event.target.closest("[data-filter]");
      if (filterBtn) {
        state.filter = filterBtn.dataset.filter || "all";
        renderFilters();
        renderGamesGrid();
        return;
      }

      const shotBtn = event.target.closest("[data-open-lightbox]");
      if (shotBtn) {
        openLightbox(shotBtn.dataset.openLightbox, shotBtn.dataset.shotIndex);
      }
    });

    // Lightbox controls
    const overlay = document.getElementById("lightbox");
    const closeBtn = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        state.lightbox.shotIndex -= 1;
        updateLightbox();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        state.lightbox.shotIndex += 1;
        updateLightbox();
      });
    }
    if (overlay) {
      overlay.addEventListener("click", (event) => {
        if (event.target === overlay) closeLightbox();
      });
    }

    document.addEventListener("keydown", (event) => {
      if (!state.lightbox.open) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") {
        state.lightbox.shotIndex -= 1;
        updateLightbox();
      }
      if (event.key === "ArrowRight") {
        state.lightbox.shotIndex += 1;
        updateLightbox();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderAll();
    setupEvents();
  });
})();
