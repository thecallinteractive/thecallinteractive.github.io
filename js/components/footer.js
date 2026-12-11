/**
 * Reusable Vintage Print Colophon Footer component.
 */
(function () {
  "use strict";

  const TCI = window.TCI;

  TCI.components.renderFooter = function (mountId) {
    const el = document.getElementById(mountId || "site-footer");
    if (!el) return;

    const lang = TCI.getLang();
    const studio = TCI.data.studio;
    const nav = studio[lang].nav;
    const ft = studio[lang].footer;
    const esc = TCI.escapeHtml;

    el.className = "site-footer";
    el.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="footer-brand">
              <img
                src="${esc(studio.avatarUrl)}"
                alt="${esc(studio.name)} logo"
                ${TCI.imgFallbackAttr("assets/favicon.svg")}
              />
              <div>
                <div class="footer-brand-name">${esc(studio.name)}</div>
                <div class="footer-brand-motto">${esc(studio.motto)}</div>
              </div>
            </div>
            <p class="footer-tagline">${esc(ft.tagline)}</p>
          </div>

          <div>
            <h3 class="footer-col-title">${esc(ft.linksTitle)}</h3>
            <ul class="footer-links">
              <li><a href="index.html">${esc(nav.home)}</a></li>
              <li><a href="games.html">${esc(nav.games)}</a></li>
              <li><a href="team.html">${esc(nav.team)}</a></li>
              <li><a href="about.html">${esc(nav.about)}</a></li>
            </ul>
          </div>

          <div>
            <h3 class="footer-col-title">${esc(ft.storeTitle)}</h3>
            <p class="footer-store-note">${esc(ft.storeNote)}</p>
            <a
              class="btn btn-primary btn-sm"
              href="${esc(studio.storeUrl)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              ${TCI.renderStoreLogo(studio)}
              <span>${esc(ft.storeBtn)}</span>
            </a>
          </div>
        </div>

        <div class="footer-bottom">
          <span>${esc(ft.copyright)}</span>
          <span>${esc(ft.deployHint)}</span>
        </div>
      </div>
    `;
  };
})();
