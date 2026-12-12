/**
 * Home Page (index.html) controller:
 * Renders Hero copy + telemetry, Interactive 3D Game Stage, 4-Game Spotlight Row, and Studio Explore Bento.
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
      const telemetryHtml = (hero.stats || [])
        .map(
          (st) => `
          <div class="telemetry-cell">
            <div class="telemetry-val" data-counter>${esc(st.value)}</div>
            <div class="telemetry-label">${esc(st.label)}</div>
          </div>`
        )
        .join("");

      heroCopyEl.innerHTML = `
        <span class="stamp-pill stamp-pill--crimson">
          <span class="stamp-pill-dot" aria-hidden="true"></span>
          <span>${esc(hero.stamp)}</span>
        </span>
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
        <div class="hero-telemetry">${telemetryHtml}</div>
      `;
    }

    if (TCI.components.renderCartridgeDeck) {
      TCI.components.renderCartridgeDeck("hero-deck");
    }

    const spotlightSection = document.getElementById("home-spotlight");
    if (spotlightSection) {
      const cardsHtml = (TCI.data.games || [])
        .map((g, idx) => TCI.components.spotlightCardHtml(g, idx))
        .join("");

      spotlightSection.innerHTML = `
        <div class="section-header section-header--split" data-reveal>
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
      const miniMilestones = [
        { month: "JUL 2026", name: "Mecha Battle Cards" },
        { month: "AUG 2026", name: "Animal Link" },
        { month: "OCT 2026", name: "Bonk Dog & Art" },
        { month: "NOV 2026", name: "v1.1 • 4.6★" }
      ];

      const milestonesHtml = miniMilestones
        .map(
          (m) => `
          <div class="mini-milestone">
            <span class="mini-milestone-month">${esc(m.month)}</span>
            <span class="mini-milestone-name">${esc(m.name)}</span>
          </div>`
        )
        .join("");

      exploreSection.innerHTML = `
        <div class="section-header" data-reveal>
          <span class="section-eyebrow">${esc(home.exploreEyebrow)}</span>
          <h2 class="section-title">${esc(home.exploreTitle)}</h2>
        </div>

        <div class="explore-grid">
          <article class="explore-card" data-tilt data-tilt-max="4" data-reveal>
            <span class="tilt-glare" aria-hidden="true"></span>
            <span class="explore-kicker">${esc(home.teamCardKicker)}</span>
            <h3 class="explore-title">${esc(home.teamCardTitle)}</h3>
            <p class="explore-desc">${esc(home.teamCardDesc)}</p>
            <div class="explore-avatars">
              <a class="explore-member-pill" href="team.html">
                <img class="explore-avatar-thumb" src="assets/team/game-designer.png" alt="NongNong — Game Designer" style="object-position: 45% 20%;" />
                <span class="explore-member-meta">
                  <span>NongNong</span>
                  <span class="explore-member-role">Game Designer</span>
                </span>
              </a>
              <a class="explore-member-pill" href="team.html">
                <img class="explore-avatar-thumb" src="assets/team/game-developer.png" alt="LaOcH — Game Developer" style="object-position: 55% 22%;" />
                <span class="explore-member-meta">
                  <span>LaOcH</span>
                  <span class="explore-member-role">Game Developer</span>
                </span>
              </a>
            </div>
            <div class="explore-action">
              <a class="btn btn-secondary btn-sm" href="team.html">${esc(home.teamCardBtn)}</a>
            </div>
          </article>

          <article class="explore-card" data-tilt data-tilt-max="4" data-reveal data-reveal-delay="85">
            <span class="tilt-glare" aria-hidden="true"></span>
            <span class="explore-kicker">${esc(home.aboutCardKicker)}</span>
            <h3 class="explore-title">${esc(home.aboutCardTitle)}</h3>
            <p class="explore-desc">${esc(home.aboutCardDesc)}</p>
            <div class="explore-timeline-mini">${milestonesHtml}</div>
            <div class="explore-action">
              <a class="btn btn-secondary btn-sm" href="about.html">${esc(home.aboutCardBtn)}</a>
            </div>
          </article>
        </div>
      `;
    }

    if (TCI.fx) {
      TCI.fx.initTilt(document);
      TCI.fx.initReveal(document);
    }
  }

  TCI.onRender(renderHome);
})();
