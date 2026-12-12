/**
 * Reusable 3D Collector Game Card templates:
 * 1. Spotlight Card (rich screenshot-backed card for Home & Related Games)
 * 2. Catalog Card (cinematic Grid & List card for Games Catalog)
 */
(function () {
  "use strict";

  const TCI = window.TCI;

  function cardThemeStyle(game) {
    const t = game.theme || {};
    const accent = t.accent || "#FF5238";
    const accent2 = t.accent2 || "#FFB02E";
    const rgb = t.rgb || "255, 82, 56";
    return `--card-accent: ${accent}; --card-accent-2: ${accent2}; --card-rgb: ${rgb};`;
  }

  TCI.components.spotlightCardHtml = function (game, index) {
    const lang = TCI.getLang();
    const gp = TCI.data.studio[lang].gamesPage;
    const esc = TCI.escapeHtml;
    const featured = game.featured ? "is-featured" : "";
    const platform = TCI.resolveStorePlatform(game);
    const delay = (Number(index) || 0) * 75;
    const cover = (game.screenshots && game.screenshots[0]) || "";

    return `
      <article
        class="spotlight-card ${featured}"
        style="${cardThemeStyle(game)}"
        data-tilt
        data-tilt-max="5.5"
        data-reveal
        data-reveal-delay="${delay}"
      >
        <span class="tilt-glare" aria-hidden="true"></span>

        <a class="spotlight-cover" href="game.html?id=${esc(game.id)}" aria-label="${esc(game.title)}">
          <div class="spotlight-spine">
            <span class="spotlight-serial">${esc(game.serial)}</span>
            <span class="spotlight-meta">${esc(game.releaseMeta)}</span>
          </div>
          <img
            class="spotlight-cover-img"
            src="${esc(cover)}"
            alt="${esc(game.title)} gameplay preview"
            loading="lazy"
            ${TCI.imgFallbackAttr()}
          />
        </a>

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
              <h3 class="spotlight-title">
                <a href="game.html?id=${esc(game.id)}">${esc(game.title)}</a>
              </h3>
              <div class="spotlight-genre">${esc(game.genreLabel[lang])}</div>
            </div>
          </div>

          <p class="spotlight-tagline">${esc(game.tagline[lang])}</p>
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

  TCI.components.catalogCardHtml = function (game, index) {
    const lang = TCI.getLang();
    const gp = TCI.data.studio[lang].gamesPage;
    const esc = TCI.escapeHtml;
    const featured = game.featured ? "is-featured" : "";
    const delay = (Number(index) || 0) * 70;
    const cover = (game.screenshots && game.screenshots[0]) || "";

    const chipsHtml = game.features[lang]
      .map((feat) => `<span class="feature-chip">${esc(feat)}</span>`)
      .join("");

    return `
      <article
        class="game-card ${featured}"
        style="${cardThemeStyle(game)}"
        data-tilt
        data-tilt-max="4.5"
        data-reveal
        data-reveal-delay="${delay}"
      >
        <span class="tilt-glare" aria-hidden="true"></span>

        <a class="game-card-media" href="game.html?id=${esc(game.id)}" aria-label="${esc(game.title)}">
          <div class="game-card-spine">
            <span class="game-serial-chip">${esc(game.serial)} • ${esc(game.releaseMeta)}</span>
            <span class="game-badge">${esc(game.badge[lang])}</span>
          </div>
          <img
            src="${esc(cover)}"
            alt="${esc(game.title)} screenshot"
            loading="lazy"
            ${TCI.imgFallbackAttr()}
          />
        </a>

        <div class="game-card-content-wrap">
          <div class="game-card-body">
            <div class="game-head">
              <img
                class="game-icon"
                src="${esc(game.icon)}"
                alt="${esc(game.title)} icon"
                loading="lazy"
                ${TCI.imgFallbackAttr("assets/favicon.svg")}
              />
              <div>
                <h3 class="game-title">
                  <a href="game.html?id=${esc(game.id)}">${esc(game.title)}</a>
                </h3>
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
        </div>
      </article>
    `;
  };
})();
