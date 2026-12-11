/**
 * Reusable Sticky Vintage Masthead Navbar component.
 */
(function () {
  "use strict";

  const TCI = window.TCI;

  TCI.components.renderNavbar = function (mountId) {
    const el = document.getElementById(mountId || "site-header");
    if (!el) return;

    const lang = TCI.getLang();
    const studio = TCI.data.studio;
    const nav = studio[lang].nav;
    const activePage = document.body.dataset.page || "home";
    const esc = TCI.escapeHtml;

    const links = [
      { id: "home", href: "index.html", label: nav.home },
      { id: "games", href: "games.html", label: nav.games },
      { id: "team", href: "team.html", label: nav.team },
      { id: "about", href: "about.html", label: nav.about }
    ];

    const navHtml = links
      .map((item) => {
        const active = item.id === activePage ? "is-active" : "";
        return `<a class="nav-link ${active}" href="${item.href}">${esc(item.label)}</a>`;
      })
      .join("");

    const drawerHtml = links
      .map((item) => {
        const active = item.id === activePage ? "is-active" : "";
        return `<a class="${active}" href="${item.href}">${esc(item.label)}</a>`;
      })
      .join("");

    el.className = "site-header";
    el.innerHTML = `
      <div class="container header-inner">
        <a class="brand-link" href="index.html" aria-label="${esc(studio.name)}">
          <img
            class="brand-avatar"
            src="${esc(studio.avatarUrl)}"
            alt="${esc(studio.name)} logo"
            ${TCI.imgFallbackAttr("assets/favicon.svg")}
          />
          <div class="brand-text">
            <span class="brand-name">${esc(studio.name)}</span>
            <span class="brand-motto">${esc(studio.motto)}</span>
          </div>
        </a>

        <nav class="nav-links" aria-label="Main navigation">
          ${navHtml}
        </nav>

        <div class="header-actions">
          <button
            type="button"
            id="lang-toggle"
            class="lang-toggle"
            aria-label="Switch language VI / EN"
          >
            <span class="${lang === "vi" ? "is-active" : ""}">VI</span>
            <span class="lang-sep">/</span>
            <span class="${lang === "en" ? "is-active" : ""}">EN</span>
          </button>

          <a
            class="btn btn-primary btn-sm header-store-btn"
            href="${esc(studio.storeUrl)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${TCI.renderStoreLogo(studio)}
            <span>${esc(nav.store)}</span>
          </a>

          <button
            type="button"
            id="mobile-menu-btn"
            class="mobile-menu-btn"
            aria-expanded="false"
            aria-controls="mobile-drawer"
            aria-label="Toggle navigation menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="18" x2="20" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      <div id="mobile-drawer" class="mobile-drawer">
        <div class="mobile-drawer-links">
          ${drawerHtml}
          <a href="${esc(studio.storeUrl)}" target="_blank" rel="noopener noreferrer">
            Google Play (CH Play) ↗
          </a>
        </div>
      </div>
    `;

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => TCI.toggleLang());
    }

    const menuBtn = document.getElementById("mobile-menu-btn");
    const drawer = document.getElementById("mobile-drawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", () => {
        const isOpen = drawer.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }
  };
})();
