/**
 * Individual Game Detail Page (game.html?id=...) controller:
 * Adopts the active game's custom visual color theme across the entire page,
 * shows atmospheric backdrop + clickable screenshot preview strip, and 4 focused sub-tabs.
 */
(function () {
  "use strict";

  const TCI = window.TCI;
  let activeSubTab = "overview";

  function getActiveGame() {
    const games = TCI.data.games || [];
    const reqId = TCI.getQueryParam("id");
    return games.find((g) => g.id === reqId) || games[0];
  }

  function renderSubPanel(game, lang, dp) {
    const esc = TCI.escapeHtml;

    if (activeSubTab === "features") {
      const cards = game.featureDetails[lang]
        .map(
          (f) => `
          <article class="feature-detail-card">
            <h3 class="feature-detail-title">${esc(f.title)}</h3>
            <p class="feature-detail-desc">${esc(f.desc)}</p>
          </article>`
        )
        .join("");
      return `<div class="features-grid">${cards}</div>`;
    }

    if (activeSubTab === "gallery") {
      const shots = game.screenshots
        .map(
          (src, idx) => `
          <button type="button" class="gallery-shot-btn" data-shot-idx="${idx}" aria-label="${esc(game.title)} screenshot ${idx + 1}">
            <img src="${esc(src)}" alt="${esc(game.title)} screenshot ${idx + 1}" ${TCI.imgFallbackAttr()} />
          </button>`
        )
        .join("");
      return `
        <p class="section-subtitle" style="margin-bottom: 16px;">${esc(dp.galleryHint)}</p>
        <div class="gallery-grid">${shots}</div>
      `;
    }

    if (activeSubTab === "specs") {
      const rows = game.specs[lang]
        .map(
          (row) => `
          <div class="spec-row">
            <span class="spec-key">${esc(row.k)}</span>
            <span class="spec-val">${esc(row.v)}</span>
          </div>`
        )
        .join("");
      return `<div class="specs-grid">${rows}</div>`;
    }

    // Default: overview
    const steps = game.gameplaySteps[lang]
      .map(
        (step) => `
        <article class="loop-step">
          <div class="loop-num">STEP ${esc(step.num)}</div>
          <h4 class="loop-title">${esc(step.title)}</h4>
          <p class="loop-desc">${esc(step.desc)}</p>
        </article>`
      )
      .join("");

    return `
      <p class="detail-overview-text">${esc(game.description[lang])}</p>
      <h3 class="section-eyebrow" style="margin: 0 0 16px;">${esc(dp.loopHeading)}</h3>
      <div class="loop-grid">${steps}</div>
    `;
  }

  function renderGameDetail() {
    const game = getActiveGame();
    if (!game) return;

    // Immerse the entire detail page in this game's signature color palette
    if (TCI.fx && game.theme) {
      TCI.fx.applyStageTheme(game.theme);
    }

    const lang = TCI.getLang();
    const studio = TCI.data.studio;
    const nav = studio[lang].nav;
    const dp = studio[lang].detailPage;
    const esc = TCI.escapeHtml;

    document.title = `${game.title} — ${studio.name}`;

    const crumbEl = document.getElementById("detail-breadcrumb");
    if (crumbEl) {
      crumbEl.innerHTML = `
        <a href="index.html">${esc(nav.home)}</a>
        <span class="breadcrumb-sep">/</span>
        <a href="games.html">${esc(nav.games)}</a>
        <span class="breadcrumb-sep">/</span>
        <span class="breadcrumb-current">${esc(game.title)}</span>
      `;
    }

    const headerEl = document.getElementById("detail-header-card");
    if (headerEl) {
      const backdropSrc = (game.screenshots && game.screenshots[0]) || "";
      const previewThumbsHtml = (game.screenshots || [])
        .map(
          (src, idx) => `
          <button
            type="button"
            class="detail-preview-thumb"
            data-hero-shot="${idx}"
            aria-label="${esc(game.title)} screenshot ${idx + 1}"
          >
            <img src="${esc(src)}" alt="${esc(game.title)} preview ${idx + 1}" ${TCI.imgFallbackAttr()} />
          </button>`
        )
        .join("");

      headerEl.innerHTML = `
        <div class="detail-backdrop" aria-hidden="true">
          <img src="${esc(backdropSrc)}" alt="" ${TCI.imgFallbackAttr()} />
        </div>
        <div class="detail-spine">
          <span>${esc(game.serial)} • ${esc(game.releaseMeta)}</span>
          <span class="detail-spine-badge">${esc(game.badge[lang])}</span>
        </div>
        <div class="detail-header-body">
          <div class="detail-identity">
            <img
              class="detail-icon"
              src="${esc(game.icon)}"
              alt="${esc(game.title)} icon"
              ${TCI.imgFallbackAttr("assets/favicon.svg")}
            />
            <div>
              <h1 class="detail-title">${esc(game.title)}</h1>
              <div class="game-meta-line">
                <span>${esc(game.genreLabel[lang])}</span>
                <span>•</span>
                <span>${esc(game.androidReq)}</span>
              </div>
              <p class="detail-tagline">${esc(game.tagline[lang])}</p>
            </div>
          </div>

          <div class="detail-cta-group">
            <a class="btn btn-secondary btn-sm" href="games.html">${esc(dp.backToCatalog)}</a>
            <a class="btn btn-primary" href="${esc(game.storeUrl)}" target="_blank" rel="noopener noreferrer">
              ${TCI.renderStoreLogo(game)}
              <span>${esc(dp.downloadBtn)}</span>
            </a>
          </div>
        </div>
        <div class="detail-preview-strip">${previewThumbsHtml}</div>
      `;

      headerEl.querySelectorAll("[data-hero-shot]").forEach((btn) => {
        btn.addEventListener("click", () => {
          TCI.components.lightbox.open(game.id, Number(btn.dataset.heroShot) || 0);
        });
      });
    }

    const inspectorEl = document.getElementById("detail-inspector");
    if (inspectorEl) {
      const tabKeys = ["overview", "features", "gallery", "specs"];
      const tabsHtml = tabKeys
        .map((key) => {
          const active = activeSubTab === key ? "is-active" : "";
          return `<button type="button" class="subtab-btn ${active}" data-detail-tab="${key}">${esc(dp.tabs[key])}</button>`;
        })
        .join("");

      inspectorEl.innerHTML = `
        <div class="subtab-bar" role="tablist">${tabsHtml}</div>
        <div class="detail-panel anim-panel-enter" id="detail-panel-body">${renderSubPanel(game, lang, dp)}</div>
      `;

      const bindGalleryClicks = () => {
        inspectorEl.querySelectorAll("[data-shot-idx]").forEach((btn) => {
          btn.addEventListener("click", () => {
            TCI.components.lightbox.open(game.id, Number(btn.dataset.shotIdx) || 0);
          });
        });
      };

      inspectorEl.querySelectorAll("[data-detail-tab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const nextTab = btn.dataset.detailTab || "overview";
          if (nextTab === activeSubTab) return;
          activeSubTab = nextTab;
          inspectorEl.querySelectorAll("[data-detail-tab]").forEach((b) => {
            b.classList.toggle("is-active", b.dataset.detailTab === activeSubTab);
          });
          const panel = document.getElementById("detail-panel-body");
          if (panel) {
            panel.classList.remove("anim-panel-enter");
            void panel.offsetWidth;
            panel.innerHTML = renderSubPanel(game, TCI.getLang(), TCI.data.studio[TCI.getLang()].detailPage);
            panel.classList.add("anim-panel-enter");
            bindGalleryClicks();
          }
        });
      });

      bindGalleryClicks();
    }

    const relatedEl = document.getElementById("detail-related");
    if (relatedEl) {
      const others = (TCI.data.games || []).filter((g) => g.id !== game.id);
      const cards = others.map((g, idx) => TCI.components.spotlightCardHtml(g, idx)).join("");
      relatedEl.innerHTML = `
        <div class="section-header" data-reveal>
          <span class="section-eyebrow">THE CALL INTERACTIVE</span>
          <h2 class="section-title">${esc(dp.relatedTitle)}</h2>
        </div>
        <div class="related-grid">${cards}</div>
      `;
    }

    if (TCI.fx) {
      TCI.fx.initTilt(document);
      TCI.fx.initReveal(document);
    }
  }

  TCI.onRender(renderGameDetail);
})();
