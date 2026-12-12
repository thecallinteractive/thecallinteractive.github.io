/**
 * Interactive 3D Cinematic Game Stage component (used on Home Hero).
 * Builds the DOM shell once and performs zero-flicker in-place crossfade updates
 * between games & screenshots while smoothly morphing the entire Hero's color theme.
 */
(function () {
  "use strict";

  const TCI = window.TCI;
  let activeIndex = 0;
  let activeShotIndex = 0;
  let activeLayer = 0;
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
      syncStage(true);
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
        syncStage(true);
      } else if (evt.key === "ArrowLeft") {
        activeIndex = (activeIndex - 1 + games.length) % games.length;
        activeShotIndex = 0;
        syncStage(true);
      }
    });
  }

  function restartAnim(node, className) {
    if (!node) return;
    node.classList.remove(className);
    void node.offsetWidth;
    node.classList.add(className);
  }

  function restartProgress(el) {
    const track = el.querySelector(".deck-progress-track");
    if (!track) return;
    track.innerHTML = '<div class="deck-progress-bar"></div>';
  }

  function mountShell(el) {
    const games = TCI.data.games || [];
    const esc = TCI.escapeHtml;

    const dockHtml = games
      .map((item, idx) => {
        const accent = (item.theme && item.theme.accent) || "#FF5238";
        const rgb = (item.theme && item.theme.rgb) || "255, 82, 56";
        return `
          <button
            type="button"
            class="deck-cart-btn"
            data-deck-slot="${idx}"
            style="--cart-accent: ${esc(accent)}; --cart-rgb: ${esc(rgb)};"
            aria-label="${esc(item.title)}"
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
    el.dataset.stageMounted = "1";

    el.innerHTML = `
      <span class="tilt-glare" aria-hidden="true"></span>

      <div class="deck-header">
        <span class="deck-label">
          <span data-stage-label></span>
          <span class="deck-code" data-stage-code></span>
        </span>
        <span class="deck-led">
          <span class="deck-led-dot" aria-hidden="true"></span>
          <span>CH PLAY LIVE</span>
        </span>
      </div>

      <div class="deck-screen" id="deck-screen-trigger" role="button" tabindex="0">
        <span class="deck-serial-tag" data-stage-serial></span>
        <span class="deck-zoom-pill" data-stage-zoom></span>
        <img class="deck-screen-layer is-visible" data-stage-layer="0" alt="" ${TCI.imgFallbackAttr()} />
        <img class="deck-screen-layer" data-stage-layer="1" alt="" ${TCI.imgFallbackAttr()} />
        <div class="deck-shot-dots" data-stage-dots role="group" aria-label="Switch preview screenshot"></div>
        <div class="deck-progress-track" aria-hidden="true">
          <div class="deck-progress-bar"></div>
        </div>
      </div>

      <div class="deck-game-info" data-stage-info>
        <div class="deck-game-identity">
          <img class="deck-game-icon" data-stage-icon alt="" ${TCI.imgFallbackAttr("assets/favicon.svg")} />
          <div>
            <h2 class="deck-game-title" data-stage-title></h2>
            <div class="deck-game-genre" data-stage-genre></div>
          </div>
        </div>
      </div>

      <div class="deck-summary-row" data-stage-summary>
        <p class="deck-game-tagline" data-stage-tagline></p>
        <div class="deck-actions">
          <a class="btn btn-secondary btn-sm" data-stage-detail href="games.html"></a>
          <a class="btn btn-primary btn-sm" data-stage-store href="#" target="_blank" rel="noopener noreferrer">
            ${TCI.renderStoreLogo("google-play")}
            <span data-stage-play></span>
          </a>
        </div>
      </div>

      <div class="deck-dock" role="group" aria-label="Select featured game">
        ${dockHtml}
      </div>

      <p class="deck-hint" data-stage-hint></p>
    `;

    // Bind dock game switcher once
    el.querySelectorAll("[data-deck-slot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextIdx = Number(btn.dataset.deckSlot) || 0;
        if (nextIdx === activeIndex && activeShotIndex === 0) return;
        activeIndex = nextIdx;
        activeShotIndex = 0;
        syncStage(true);
      });
    });

    // Click screenshot to open Lightbox
    const screenTrigger = el.querySelector("#deck-screen-trigger");
    if (screenTrigger && TCI.components.lightbox) {
      const openZoom = () => {
        const currentGame = (TCI.data.games || [])[activeIndex];
        if (currentGame) {
          TCI.components.lightbox.open(currentGame.id, activeShotIndex);
        }
      };
      screenTrigger.addEventListener("click", openZoom);
      screenTrigger.addEventListener("keydown", (evt) => {
        if (evt.key === "Enter" || evt.key === " ") {
          evt.preventDefault();
          openZoom();
        }
      });
    }

    // Pause auto-cycle on hover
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

    if (TCI.fx) {
      TCI.fx.initTilt(el.parentElement || document);
    }
  }

  function syncStage(animateSwap) {
    const el = document.getElementById(currentMountId);
    if (!el) return;

    const games = TCI.data.games || [];
    const game = games[activeIndex] || games[0];
    if (!game) return;

    if (el.dataset.stageMounted !== "1") {
      mountShell(el);
    }

    // Smoothly morph entire Hero ambient color & particle field
    if (TCI.fx && game.theme) {
      TCI.fx.applyStageTheme(game.theme);
    }

    const lang = TCI.getLang();
    const copy = TCI.data.studio[lang].hero;
    const shots = game.screenshots || [];
    const safeShotIdx = activeShotIndex < shots.length ? activeShotIndex : 0;
    activeShotIndex = safeShotIdx;
    const nextSrc = shots[safeShotIdx] || "";

    // Text & metadata updates in-place
    const labelEl = el.querySelector("[data-stage-label]");
    const codeEl = el.querySelector("[data-stage-code]");
    const serialEl = el.querySelector("[data-stage-serial]");
    const zoomEl = el.querySelector("[data-stage-zoom]");
    const iconEl = el.querySelector("[data-stage-icon]");
    const titleEl = el.querySelector("[data-stage-title]");
    const genreEl = el.querySelector("[data-stage-genre]");
    const taglineEl = el.querySelector("[data-stage-tagline]");
    const detailEl = el.querySelector("[data-stage-detail]");
    const storeEl = el.querySelector("[data-stage-store]");
    const playEl = el.querySelector("[data-stage-play]");
    const hintEl = el.querySelector("[data-stage-hint]");
    const screenTrigger = el.querySelector("#deck-screen-trigger");

    if (labelEl) labelEl.textContent = copy.deckLabel;
    if (codeEl) codeEl.textContent = (game.theme && game.theme.code) || game.serial;
    if (serialEl) serialEl.textContent = `${game.serial} • ${game.badge[lang]}`;
    if (zoomEl) zoomEl.textContent = `⤢ ${copy.deckZoomHint || "Zoom"}`;
    if (screenTrigger) {
      screenTrigger.setAttribute("aria-label", `${game.title} — ${copy.deckZoomHint || "Zoom"}`);
    }

    if (iconEl && iconEl.getAttribute("src") !== game.icon) {
      iconEl.src = game.icon;
      iconEl.alt = `${game.title} icon`;
    }
    if (titleEl) titleEl.textContent = game.title;
    if (genreEl) genreEl.textContent = `${game.genreLabel[lang]} • ${game.releaseMeta}`;
    if (taglineEl) taglineEl.textContent = game.tagline[lang];
    if (detailEl) {
      detailEl.href = `game.html?id=${game.id}`;
      detailEl.textContent = `${copy.deckDetailBtn} →`;
    }
    if (storeEl) storeEl.href = game.storeUrl;
    if (playEl) playEl.textContent = copy.deckPlayBtn;
    if (hintEl) hintEl.textContent = copy.deckHint;

    // Crossfade screenshot between dual layers without flickering
    const layer0 = el.querySelector('[data-stage-layer="0"]');
    const layer1 = el.querySelector('[data-stage-layer="1"]');
    if (layer0 && layer1) {
      const currentLayerEl = activeLayer === 0 ? layer0 : layer1;
      const nextLayerEl = activeLayer === 0 ? layer1 : layer0;

      if (!currentLayerEl.getAttribute("src")) {
        currentLayerEl.src = nextSrc;
        currentLayerEl.alt = `${game.title} preview ${safeShotIdx + 1}`;
        currentLayerEl.classList.add("is-visible");
      } else if (currentLayerEl.getAttribute("src") !== nextSrc) {
        nextLayerEl.src = nextSrc;
        nextLayerEl.alt = `${game.title} preview ${safeShotIdx + 1}`;
        nextLayerEl.classList.add("is-visible");
        currentLayerEl.classList.remove("is-visible");
        activeLayer = activeLayer === 0 ? 1 : 0;
      }
    }

    if (animateSwap) {
      restartAnim(el.querySelector("[data-stage-info]"), "is-swapping");
      restartAnim(el.querySelector("[data-stage-summary]"), "is-swapping");
    }

    // Update screenshot dots
    const dotsWrap = el.querySelector("[data-stage-dots]");
    if (dotsWrap) {
      dotsWrap.innerHTML = shots
        .map(
          (_, idx) =>
            `<button type="button" class="deck-shot-dot ${idx === safeShotIdx ? "is-active" : ""}" data-shot-dot="${idx}" aria-label="Screenshot ${idx + 1}"></button>`
        )
        .join("");

      dotsWrap.querySelectorAll("[data-shot-dot]").forEach((dot) => {
        dot.addEventListener("click", (evt) => {
          evt.stopPropagation();
          const nextShot = Number(dot.dataset.shotDot) || 0;
          if (nextShot === activeShotIndex) return;
          activeShotIndex = nextShot;
          syncStage(false);
        });
      });
    }

    // Update dock active pill smoothly
    el.querySelectorAll("[data-deck-slot]").forEach((btn) => {
      const idx = Number(btn.dataset.deckSlot) || 0;
      const isAct = idx === activeIndex;
      btn.classList.toggle("is-active", isAct);
      btn.setAttribute("aria-pressed", isAct ? "true" : "false");
    });

    el.classList.toggle("is-paused", isPaused);
    restartProgress(el);
    scheduleNext();
  }

  TCI.components.renderCartridgeDeck = function (mountId) {
    currentMountId = mountId || "hero-deck";
    syncStage(false);
    bindKeyboardOnce();
  };
})();
