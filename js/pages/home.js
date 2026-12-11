/**
 * Home Page (index.html) controller:
 * Renders Hero copy, Interactive Cartridge Deck, 4-Game Spotlight Row, and Quick Explore Teasers.
 */
(function () {
  "use strict";

  const TCI = window.TCI;

  function renderHome() {
    const lang = TCI.getLang();
    const studio = TCI.data.studio;
    const hero = studio[lang].hero;
    const home = studio[lang].home;
    const esc = TCI.escapeHtml;

    const heroCopyEl = document.getElementById("home-hero-copy");
    if (heroCopyEl) {
      heroCopyEl.innerHTML = `
        <span class="stamp-pill stamp-pill--crimson">${esc(hero.stamp)}</span>
        <h1 class="hero-title">${esc(hero.title)}</h1>
        <div class="hero-motto-line">${esc(hero.motto)}</div>
        <p class="hero-desc">${esc(hero.desc)}</p>
        <div class="hero-cta-row">
          <a class="btn btn-primary" href="${esc(studio.storeUrl)}" target="_blank" rel="noopener noreferrer">
            ${TCI.renderStoreLogo(studio)}
            <span>${esc(hero.primaryBtn)}</span>
          </a>
          <a class="btn btn-secondary" href="games.html">
            <span>${esc(hero.secondaryBtn)}</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
        <div class="hero-platform-note">
          <span aria-hidden="true">●</span>
          <span>${esc(hero.platformPill)}</span>
        </div>
      `;
    }

    if (TCI.components.renderCartridgeDeck) {
      TCI.components.renderCartridgeDeck("hero-deck");
    }

    const spotlightSection = document.getElementById("home-spotlight");
    if (spotlightSection) {
      const cardsHtml = (TCI.data.games || [])
        .map((g) => TCI.components.spotlightCardHtml(g))
        .join("");

      spotlightSection.innerHTML = `
        <div class="section-header section-header--split">
          <div>
            <span class="section-eyebrow">${esc(home.spotlightEyebrow)}</span>
            <h2 class="section-title">${esc(home.spotlightTitle)}</h2>
            <p class="section-subtitle">${esc(home.spotlightSub)}</p>
          </div>
          <a class="btn btn-secondary btn-sm" href="games.html">${esc(home.viewAllGames)}</a>
        </div>
        <div class="spotlight-grid">${cardsHtml}</div>
      `;
    }

    const exploreSection = document.getElementById("home-explore");
    if (exploreSection) {
      exploreSection.innerHTML = `
        <div class="section-header">
          <span class="section-eyebrow">${esc(home.exploreEyebrow)}</span>
          <h2 class="section-title">${esc(home.exploreTitle)}</h2>
        </div>

        <div class="explore-grid">
          <article class="explore-card">
            <span class="explore-kicker">${esc(home.teamCardKicker)}</span>
            <h3 class="explore-title">${esc(home.teamCardTitle)}</h3>
            <p class="explore-desc">${esc(home.teamCardDesc)}</p>
            <div class="explore-avatars">
              <div class="explore-member-pill">
                <img class="explore-avatar-thumb" src="assets/team/game-designer.png" alt="NongNong — Game Designer" style="object-position: 45% 20%;" />
                <span>NongNong</span>
              </div>
              <div class="explore-member-pill">
                <img class="explore-avatar-thumb" src="assets/team/game-developer.png" alt="LaOcH — Game Developer" style="object-position: 55% 22%;" />
                <span>LaOcH</span>
              </div>
            </div>
            <div class="explore-action">
              <a class="btn btn-secondary btn-sm" href="team.html">${esc(home.teamCardBtn)}</a>
            </div>
          </article>

          <article class="explore-card">
            <span class="explore-kicker">${esc(home.aboutCardKicker)}</span>
            <h3 class="explore-title">${esc(home.aboutCardTitle)}</h3>
            <p class="explore-desc">${esc(home.aboutCardDesc)}</p>
            <div class="explore-action">
              <a class="btn btn-secondary btn-sm" href="about.html">${esc(home.aboutCardBtn)}</a>
            </div>
          </article>
        </div>
      `;
    }
  }

  TCI.onRender(renderHome);
})();
