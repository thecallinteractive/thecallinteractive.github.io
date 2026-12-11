/**
 * Reusable Game Card templates:
 * 1. Spotlight Card (compact card for Home & Related Games)
 * 2. Catalog Card (clean scannable card for Games page Grid & List modes)
 */
(function () {
  "use strict";

  const TCI = window.TCI;

  TCI.components.spotlightCardHtml = function (game) {
    const lang = TCI.getLang();
    const gp = TCI.data.studio[lang].gamesPage;
    const esc = TCI.escapeHtml;
    const featured = game.featured ? "is-featured" : "";
    const platform = TCI.resolveStorePlatform(game);

    return `
      <article class="spotlight-card ${featured}">
        <div class="spotlight-spine">
          <span>${esc(game.serial)}</span>
          <span>${esc(game.releaseMeta)}</span>
        </div>
        <div class="spotlight-body">
          <div class="spotlight-head">
            <img
              class="spotlight-icon"
              src="${esc(game.icon)}"
              alt="${esc(game.title)} icon"
              loading="lazy"
              ${TCI.imgFallbackAttr("assets/favicon.svg")}
            />
            <div>
              <h3 class="spotlight-title">${esc(game.title)}</h3>
              <div class="spotlight-genre">${esc(game.genreLabel[lang])}</div>
            </div>
          </div>

          <span class="spotlight-badge">${esc(game.badge[lang])}</span>

          <div class="spotlight-actions">
            <a class="btn btn-secondary btn-sm" href="game.html?id=${esc(game.id)}">
              ${esc(gp.detailBtn)} →
            </a>
            <a
              class="btn btn-platform-icon btn-sm"
              href="${esc(game.storeUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              title="${esc(game.title)} — ${esc(platform.name)}"
              aria-label="${esc(game.title)} — ${esc(platform.name)}"
            >
              ${TCI.renderStoreLogo(game, { bare: true })}
            </a>
          </div>
        </div>
      </article>
    `;
  };

  TCI.components.catalogCardHtml = function (game) {
    const lang = TCI.getLang();
    const gp = TCI.data.studio[lang].gamesPage;
    const esc = TCI.escapeHtml;
    const featured = game.featured ? "is-featured" : "";

    const chipsHtml = game.features[lang]
      .map((feat) => `<span class="feature-chip">${esc(feat)}</span>`)
      .join("");

    return `
      <article class="game-card ${featured}">
        <div class="game-card-spine">
          <span>${esc(game.serial)} • ${esc(game.releaseMeta)}</span>
          <span class="game-badge">${esc(game.badge[lang])}</span>
        </div>

        <div class="game-card-body">
          <div class="game-list-main">
            <div class="game-head">
              <img
                class="game-icon"
                src="${esc(game.icon)}"
                alt="${esc(game.title)} icon"
                loading="lazy"
                ${TCI.imgFallbackAttr("assets/favicon.svg")}
              />
              <div>
                <h3 class="game-title">${esc(game.title)}</h3>
                <div class="game-meta-line">
                  <span>${esc(game.genreLabel[lang])}</span>
                  <span>•</span>
                  <span>${esc(game.androidReq)}</span>
                </div>
              </div>
            </div>

            <p class="game-tagline">${esc(game.tagline[lang])}</p>
            <div class="game-features">${chipsHtml}</div>
          </div>
        </div>

        <div class="game-card-footer">
          <a class="btn btn-secondary btn-sm" href="game.html?id=${esc(game.id)}">
            ${esc(gp.detailBtn)} →
          </a>
          <a
            class="btn btn-primary btn-sm"
            href="${esc(game.storeUrl)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${TCI.renderStoreLogo(game)}
            <span>${esc(gp.downloadBtn)}</span>
          </a>
        </div>
      </article>
    `;
  };
})();
