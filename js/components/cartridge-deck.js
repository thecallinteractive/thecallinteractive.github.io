/**
 * Interactive 4-Slot Vintage Cartridge Deck component (used on Home Hero).
 */
(function () {
  "use strict";

  const TCI = window.TCI;
  let activeIndex = 0;

  TCI.components.renderCartridgeDeck = function (mountId) {
    const el = document.getElementById(mountId || "hero-deck");
    if (!el) return;

    const games = TCI.data.games || [];
    const game = games[activeIndex] || games[0];
    if (!game) return;

    const lang = TCI.getLang();
    const copy = TCI.data.studio[lang].hero;
    const esc = TCI.escapeHtml;

    const slotsHtml = games
      .map((item, idx) => {
        const active = idx === activeIndex ? "is-active" : "";
        return `<button type="button" class="deck-slot-btn ${active}" data-deck-slot="${idx}" aria-label="${esc(item.title)}">0${idx + 1}</button>`;
      })
      .join("");

    el.innerHTML = `
      <div class="deck-header">
        <span class="deck-label">${esc(copy.deckLabel)}</span>
        <span class="deck-led">
          <span class="deck-led-dot" aria-hidden="true"></span>
          <span>CH PLAY READY</span>
        </span>
      </div>

      <div class="deck-screen">
        <span class="deck-serial-tag">${esc(game.serial)} • ${esc(game.badge[lang])}</span>
        <img
          src="${esc(game.screenshots[0])}"
          alt="${esc(game.title)} preview"
          ${TCI.imgFallbackAttr()}
        />
      </div>

      <div class="deck-game-info">
        <img
          class="deck-game-icon"
          src="${esc(game.icon)}"
          alt="${esc(game.title)} icon"
          ${TCI.imgFallbackAttr("assets/favicon.svg")}
        />
        <div>
          <h2 class="deck-game-title">${esc(game.title)}</h2>
          <div class="deck-game-genre">${esc(game.genreLabel[lang])} • ${esc(game.releaseMeta)}</div>
        </div>
      </div>

      <p class="deck-game-tagline">${esc(game.tagline[lang])}</p>

      <div class="deck-controls">
        <div class="deck-slots" role="group" aria-label="Select game slot">${slotsHtml}</div>
        <div class="deck-actions">
          <a class="deck-detail-link" href="game.html?id=${esc(game.id)}">${esc(copy.deckDetailBtn)} →</a>
          <a
            class="btn btn-primary btn-sm"
            href="${esc(game.storeUrl)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${TCI.renderStoreLogo(game)}
            <span>${esc(copy.deckPlayBtn)}</span>
          </a>
        </div>
      </div>

      <p class="deck-hint">${esc(copy.deckHint)}</p>
    `;

    el.querySelectorAll("[data-deck-slot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeIndex = Number(btn.dataset.deckSlot) || 0;
        TCI.components.renderCartridgeDeck(mountId);
      });
    });
  };
})();
