/**
 * Interactive 3D Cinematic Game Stage component (used on Home Hero).
 * Morphs the entire Hero ambient theme & particle colors per selected game,
 * supports screenshot preview dots, click-to-zoom lightbox, auto-cycle with pause-on-hover,
 * and keyboard Left/Right switching.
 */
(function () {
  "use strict";

  const TCI = window.TCI;
  let activeIndex = 0;
  let activeShotIndex = 0;
  let autoTimer = null;
  let isPaused = false;
  let keyBound = false;
  let currentMountId = "hero-deck";

  function clearAutoTimer() {
    if (autoTimer) {
      window.clearTimeout(autoTimer);
      autoTimer = null;
    }
  }

  function scheduleNext() {
    clearAutoTimer();
    const games = TCI.data.games || [];
    if (games.length <= 1 || isPaused) return;
    autoTimer = window.setTimeout(() => {
      activeIndex = (activeIndex + 1) % games.length;
      activeShotIndex = 0;
      TCI.components.renderCartridgeDeck(currentMountId);
    }, 7000);
  }

  function bindKeyboardOnce() {
    if (keyBound) return;
    keyBound = true;
    document.addEventListener("keydown", (evt) => {
      if (document.body.dataset.page !== "home") return;
      const lb = document.getElementById("site-lightbox");
      if (lb && lb.classList.contains("is-open")) return;
      const tag = document.activeElement && document.activeElement.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      const games = TCI.data.games || [];
      if (!games.length) return;

      if (evt.key === "ArrowRight") {
        activeIndex = (activeIndex + 1) % games.length;
        activeShotIndex = 0;
        TCI.components.renderCartridgeDeck(currentMountId);
      } else if (evt.key === "ArrowLeft") {
        activeIndex = (activeIndex - 1 + games.length) % games.length;
        activeShotIndex = 0;
        TCI.components.renderCartridgeDeck(currentMountId);
      }
    });
  }

  TCI.components.renderCartridgeDeck = function (mountId) {
    currentMountId = mountId || "hero-deck";
    const el = document.getElementById(currentMountId);
    if (!el) return;

    const games = TCI.data.games || [];
    const game = games[activeIndex] || games[0];
    if (!game) return;

    // Sync ambient hero lighting & canvas particle color with active game
    if (TCI.fx && game.theme) {
      TCI.fx.applyStageTheme(game.theme);
    }

    const lang = TCI.getLang();
    const copy = TCI.data.studio[lang].hero;
    const esc = TCI.escapeHtml;
    const shots = game.screenshots || [];
    const safeShotIdx = activeShotIndex < shots.length ? activeShotIndex : 0;
    const themeCode = (game.theme && game.theme.code) || game.serial;

    const shotDotsHtml = shots
      .map(
        (_, idx) =>
          `<button type="button" class="deck-shot-dot ${idx === safeShotIdx ? "is-active" : ""}" data-shot-dot="${idx}" aria-label="Screenshot ${idx + 1}"></button>`
      )
      .join("");

    const dockHtml = games
      .map((item, idx) => {
        const active = idx === activeIndex ? "is-active" : "";
        const accent = (item.theme && item.theme.accent) || "#FF5238";
        const rgb = (item.theme && item.theme.rgb) || "255, 82, 56";
        return `
          <button
            type="button"
            class="deck-cart-btn ${active}"
            data-deck-slot="${idx}"
            style="--cart-accent: ${esc(accent)}; --cart-rgb: ${esc(rgb)};"
            aria-label="${esc(item.title)}"
            aria-pressed="${idx === activeIndex ? "true" : "false"}"
          >
            <img
              class="deck-cart-thumb"
              src="${esc(item.icon)}"
              alt=""
              ${TCI.imgFallbackAttr("assets/favicon.svg")}
            />
            <span class="deck-cart-name">${esc(item.title)}</span>
          </button>
        `;
      })
      .join("");

    el.setAttribute("data-tilt", "");
    el.setAttribute("data-tilt-max", "4.2");
    el.classList.toggle("is-paused", isPaused);

    el.innerHTML = `
      <span class="tilt-glare" aria-hidden="true"></span>

      <div class="deck-header">
        <span class="deck-label">
          <span>${esc(copy.deckLabel)}</span>
          <span class="deck-code">${esc(themeCode)}</span>
        </span>
        <span class="deck-led">
          <span class="deck-led-dot" aria-hidden="true"></span>
          <span>CH PLAY LIVE</span>
        </span>
      </div>

      <div class="deck-screen" id="deck-screen-trigger" role="button" tabindex="0" aria-label="${esc(game.title)} — ${esc(copy.deckZoomHint || "Zoom")}">
        <span class="deck-serial-tag">${esc(game.serial)} • ${esc(game.badge[lang])}</span>
        <span class="deck-zoom-pill">⤢ ${esc(copy.deckZoomHint || "Zoom")}</span>
        <img
          class="deck-screen-img"
          src="${esc(shots[safeShotIdx] || "")}"
          alt="${esc(game.title)} preview ${safeShotIdx + 1}"
          ${TCI.imgFallbackAttr()}
        />
        <div class="deck-shot-dots" role="group" aria-label="Switch preview screenshot">
          ${shotDotsHtml}
        </div>
        <div class="deck-progress-track" aria-hidden="true">
          <div class="deck-progress-bar"></div>
        </div>
      </div>

      <div class="deck-game-info">
        <div class="deck-game-identity">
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
      </div>

      <div class="deck-summary-row">
        <p class="deck-game-tagline">${esc(game.tagline[lang])}</p>
        <div class="deck-actions">
          <a class="btn btn-secondary btn-sm" href="game.html?id=${esc(game.id)}">${esc(copy.deckDetailBtn)} →</a>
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

      <div class="deck-dock" role="group" aria-label="Select featured game">
        ${dockHtml}
      </div>

      <p class="deck-hint">${esc(copy.deckHint)}</p>
    `;

    // Bind game cartridge switcher buttons
    el.querySelectorAll("[data-deck-slot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextIdx = Number(btn.dataset.deckSlot) || 0;
        activeIndex = nextIdx;
        activeShotIndex = 0;
        TCI.components.renderCartridgeDeck(currentMountId);
      });
    });

    // Bind screenshot preview dots
    el.querySelectorAll("[data-shot-dot]").forEach((dot) => {
      dot.addEventListener("click", (evt) => {
        evt.stopPropagation();
        activeShotIndex = Number(dot.dataset.shotDot) || 0;
        TCI.components.renderCartridgeDeck(currentMountId);
      });
    });

    // Click screenshot to open Lightbox
    const screenTrigger = el.querySelector("#deck-screen-trigger");
    if (screenTrigger && TCI.components.lightbox) {
      const openZoom = () => TCI.components.lightbox.open(game.id, safeShotIdx);
      screenTrigger.addEventListener("click", openZoom);
      screenTrigger.addEventListener("keydown", (evt) => {
        if (evt.key === "Enter" || evt.key === " ") {
          evt.preventDefault();
          openZoom();
        }
      });
    }

    // Pause auto-cycle while hovering the interactive stage
    if (!el.dataset.hoverBound) {
      el.dataset.hoverBound = "1";
      el.addEventListener("pointerenter", () => {
        isPaused = true;
        el.classList.add("is-paused");
        clearAutoTimer();
      });
      el.addEventListener("pointerleave", () => {
        isPaused = false;
        el.classList.remove("is-paused");
        scheduleNext();
      });
    }

    if (TCI.fx) {
      TCI.fx.initTilt(el.parentElement || document);
    }

    bindKeyboardOnce();
    scheduleNext();
  };
})();
