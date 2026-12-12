/**
 * Games Catalog Page (games.html) controller:
 * Filter tabs + Grid/List view switcher + cinematic 3D Game Cards.
 */
(function () {
  "use strict";

  const TCI = window.TCI;
  const pageState = {
    filter: "all",
    view: "grid"
  };

  function renderGamesPage() {
    const lang = TCI.getLang();
    const studio = TCI.data.studio;
    const nav = studio[lang].nav;
    const gp = studio[lang].gamesPage;
    const esc = TCI.escapeHtml;

    const bannerEl = document.getElementById("games-banner");
    if (bannerEl) {
      bannerEl.innerHTML = `
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="index.html">${esc(nav.home)}</a>
          <span class="breadcrumb-sep">/</span>
          <span class="breadcrumb-current">${esc(gp.breadcrumb)}</span>
        </nav>
        <span class="section-eyebrow">${esc(gp.eyebrow)}</span>
        <h1 class="page-title">${esc(gp.title)}</h1>
        <p class="page-lead">${esc(gp.subtitle)}</p>
      `;
    }

    const toolbarEl = document.getElementById("games-toolbar");
    if (toolbarEl) {
      const filterKeys = ["all", "strategy", "puzzle", "casual"];
      const filtersHtml = filterKeys
        .map((key) => {
          const active = pageState.filter === key ? "is-active" : "";
          return `<button type="button" class="filter-tab ${active}" data-filter="${key}">${esc(gp.filters[key])}</button>`;
        })
        .join("");

      toolbarEl.innerHTML = `
        <div class="filter-tabs" role="group" aria-label="Filter games">${filtersHtml}</div>
        <div class="view-switcher" role="group" aria-label="Switch layout view">
          <button type="button" class="view-btn ${pageState.view === "grid" ? "is-active" : ""}" data-view="grid">${esc(gp.viewGrid)}</button>
          <button type="button" class="view-btn ${pageState.view === "list" ? "is-active" : ""}" data-view="list">${esc(gp.viewList)}</button>
        </div>
      `;

      toolbarEl.querySelectorAll("[data-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          pageState.filter = btn.dataset.filter || "all";
          renderGamesPage();
        });
      });

      toolbarEl.querySelectorAll("[data-view]").forEach((btn) => {
        btn.addEventListener("click", () => {
          pageState.view = btn.dataset.view || "grid";
          renderGamesPage();
        });
      });
    }

    const gridEl = document.getElementById("games-grid");
    if (gridEl) {
      const list =
        pageState.filter === "all"
          ? TCI.data.games
          : TCI.data.games.filter((g) => g.category === pageState.filter);

      gridEl.className = `games-grid ${pageState.view === "list" ? "is-list" : ""}`;
      gridEl.innerHTML = list.map((g, idx) => TCI.components.catalogCardHtml(g, idx)).join("");
      gridEl.querySelectorAll(".game-card").forEach((card, idx) => {
        card.classList.add("is-revealed", "anim-card-pop");
        card.style.animationDelay = `${idx * 65}ms`;
      });
    }

    const storeBannerEl = document.getElementById("games-store-callout");
    if (storeBannerEl) {
      storeBannerEl.innerHTML = `
        <div class="store-callout-copy">
          <div class="store-callout-eyebrow">${esc(gp.storeBannerEyebrow)}</div>
          <h2 class="store-callout-title">${esc(gp.storeBannerTitle)}</h2>
          <p class="store-callout-desc">${esc(gp.storeBannerDesc)}</p>
        </div>
        <a class="btn btn-store" href="${esc(studio.storeUrl)}" target="_blank" rel="noopener noreferrer">
          ${TCI.renderStoreLogo(studio)}
          <span>${esc(gp.storeBannerBtn)}</span>
        </a>
      `;
    }

    if (TCI.fx) {
      TCI.fx.initTilt(document);
      TCI.fx.initReveal(document);
    }
  }

  TCI.onRender(renderGamesPage);
})();
