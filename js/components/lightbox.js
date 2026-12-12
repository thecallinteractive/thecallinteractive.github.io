/**
 * Reusable Cinematic Screenshot Lightbox Modal with thumbnail selector & keyboard nav.
 */
(function () {
  "use strict";

  const TCI = window.TCI;
  const lbState = { open: false, gameId: null, index: 0 };
  let keyListenerBound = false;

  function ensureContainer() {
    let el = document.getElementById("site-lightbox");
    if (!el) {
      el = document.createElement("div");
      el.id = "site-lightbox";
      el.className = "lightbox";
      el.setAttribute("role", "dialog");
      el.setAttribute("aria-modal", "true");
      el.setAttribute("aria-hidden", "true");
      document.body.appendChild(el);
    }
    return el;
  }

  function render() {
    const el = ensureContainer();
    if (!lbState.open || !lbState.gameId) {
      el.classList.remove("is-open");
      el.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      return;
    }

    const game = (TCI.data.games || []).find((g) => g.id === lbState.gameId);
    if (!game) return;

    const lang = TCI.getLang();
    const copy = TCI.data.studio[lang].lightbox;
    const total = game.screenshots.length;
    const idx = ((lbState.index % total) + total) % total;
    lbState.index = idx;
    const esc = TCI.escapeHtml;

    const thumbsHtml = game.screenshots
      .map(
        (src, i) => `
          <button
            type="button"
            class="lightbox-thumb-btn ${i === idx ? "is-active" : ""}"
            data-lb-thumb="${i}"
            aria-label="${esc(game.title)} screenshot ${i + 1}"
          >
            <img src="${esc(src)}" alt="" ${TCI.imgFallbackAttr()} />
          </button>
        `
      )
      .join("");

    el.innerHTML = `
      <div class="lightbox-dialog">
        <div class="lightbox-top">
          <span class="lightbox-title">${esc(game.title)} — ${esc(game.serial)}</span>
          <button type="button" id="lb-close" class="lightbox-close">${esc(copy.close)} ✕</button>
        </div>
        <div class="lightbox-stage">
          <img
            src="${esc(game.screenshots[idx])}"
            alt="${esc(game.title)} screenshot ${idx + 1}"
            ${TCI.imgFallbackAttr()}
          />
        </div>
        <div class="lightbox-thumbs">${thumbsHtml}</div>
        <div class="lightbox-nav">
          <button type="button" id="lb-prev" class="btn btn-secondary btn-sm">← ${esc(copy.prev)}</button>
          <span class="lightbox-counter">${idx + 1} / ${total}</span>
          <button type="button" id="lb-next" class="btn btn-secondary btn-sm">${esc(copy.next)} →</button>
        </div>
      </div>
    `;

    el.classList.add("is-open");
    el.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    document.getElementById("lb-close").addEventListener("click", close);
    document.getElementById("lb-prev").addEventListener("click", () => {
      lbState.index -= 1;
      render();
    });
    document.getElementById("lb-next").addEventListener("click", () => {
      lbState.index += 1;
      render();
    });
    el.querySelectorAll("[data-lb-thumb]").forEach((btn) => {
      btn.addEventListener("click", () => {
        lbState.index = Number(btn.dataset.lbThumb) || 0;
        render();
      });
    });
    el.onclick = (evt) => {
      if (evt.target === el) close();
    };
  }

  function open(gameId, index) {
    lbState.open = true;
    lbState.gameId = gameId;
    lbState.index = Number(index) || 0;
    render();
  }

  function close() {
    lbState.open = false;
    render();
  }

  if (!keyListenerBound) {
    keyListenerBound = true;
    document.addEventListener("keydown", (evt) => {
      if (!lbState.open) return;
      if (evt.key === "Escape") close();
      if (evt.key === "ArrowLeft") {
        lbState.index -= 1;
        render();
      }
      if (evt.key === "ArrowRight") {
        lbState.index += 1;
        render();
      }
    });
  }

  TCI.components.lightbox = { open, close, refresh: render };
})();
