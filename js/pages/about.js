/**
 * About Studio Page (about.html) controller:
 * Telemetry Scoreboard + 3-Tab Studio Codex (Philosophy, 2026 Milestones, Platforms).
 */
(function () {
  "use strict";

  const TCI = window.TCI;
  let activeTab = "philosophy";

  function renderPanel(lang) {
    const about = TCI.data.about;
    const esc = TCI.escapeHtml;

    if (activeTab === "timeline") {
      const items = about.timeline
        .map(
          (item) => `
          <article class="timeline-item">
            <div class="timeline-date">${esc(item.date)}</div>
            <div>
              <h3 class="timeline-title">${esc(item.title[lang])}</h3>
              <p class="timeline-desc">${esc(item.desc[lang])}</p>
            </div>
          </article>`
        )
        .join("");
      return `<div class="timeline-list">${items}</div>`;
    }

    if (activeTab === "platforms") {
      const cards = about.platforms[lang]
        .map((card) => {
          const isExternal = card.ctaUrl.startsWith("http");
          const targetAttr = isExternal ? 'target="_blank" rel="noopener noreferrer"' : "";
          const btnClass = isExternal ? "btn btn-primary btn-sm" : "btn btn-secondary btn-sm";
          return `
            <article class="platform-card">
              <h3>${esc(card.title)}</h3>
              <p>${esc(card.desc)}</p>
              <div style="margin-top: auto; padding-top: 8px;">
                <a class="${btnClass}" href="${esc(card.ctaUrl)}" ${targetAttr}>
                  ${isExternal ? TCI.renderStoreLogo(card.ctaUrl) : ""}
                  <span>${esc(card.ctaLabel)}</span>
                </a>
              </div>
            </article>
          `;
        })
        .join("");
      return `<div class="platform-cards-grid">${cards}</div>`;
    }

    // Default: philosophy
    const pillars = about.pillars
      .map(
        (p) => `
        <article class="pillar-card">
          <span class="pillar-num">${esc(p.num)}</span>
          <h3 class="pillar-title">${esc(p.title[lang])}</h3>
          <p class="pillar-desc">${esc(p.desc[lang])}</p>
        </article>`
      )
      .join("");
    return `<div class="pillars-grid">${pillars}</div>`;
  }

  function renderAboutPage() {
    const lang = TCI.getLang();
    const studio = TCI.data.studio;
    const nav = studio[lang].nav;
    const ap = studio[lang].aboutPage;
    const about = TCI.data.about;
    const esc = TCI.escapeHtml;

    const bannerEl = document.getElementById("about-banner");
    if (bannerEl) {
      bannerEl.innerHTML = `
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="index.html">${esc(nav.home)}</a>
          <span class="breadcrumb-sep">/</span>
          <span class="breadcrumb-current">${esc(ap.breadcrumb)}</span>
        </nav>
        <span class="section-eyebrow">${esc(ap.eyebrow)}</span>
        <h1 class="page-title">${esc(ap.title)}</h1>
        <p class="page-lead">${esc(ap.subtitle)}</p>
      `;
    }

    const scoreboardEl = document.getElementById("about-scoreboard");
    if (scoreboardEl) {
      scoreboardEl.innerHTML = about.stats[lang]
        .map(
          (st, idx) => `
          <div class="stat-cell" data-reveal data-reveal-delay="${idx * 75}">
            <div class="stat-value" data-counter>${esc(st.value)}</div>
            <div class="stat-label">${esc(st.label)}</div>
          </div>`
        )
        .join("");
    }

    const notebookEl = document.getElementById("about-notebook");
    if (notebookEl) {
      const tabKeys = ["philosophy", "timeline", "platforms"];
      const tabsHtml = tabKeys
        .map((key) => {
          const active = activeTab === key ? "is-active" : "";
          return `<button type="button" class="subtab-btn ${active}" data-about-tab="${key}">${esc(ap.tabs[key])}</button>`;
        })
        .join("");

      notebookEl.innerHTML = `
        <div class="subtab-bar" role="tablist">${tabsHtml}</div>
        <div class="notebook-panel anim-panel-enter" id="about-panel-body">${renderPanel(lang)}</div>
      `;

      notebookEl.querySelectorAll("[data-about-tab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const nextTab = btn.dataset.aboutTab || "philosophy";
          if (nextTab === activeTab) return;
          activeTab = nextTab;
          notebookEl.querySelectorAll("[data-about-tab]").forEach((b) => {
            b.classList.toggle("is-active", b.dataset.aboutTab === activeTab);
          });
          const panel = document.getElementById("about-panel-body");
          if (panel) {
            panel.classList.remove("anim-panel-enter");
            void panel.offsetWidth;
            panel.innerHTML = renderPanel(TCI.getLang());
            panel.classList.add("anim-panel-enter");
          }
        });
      });
    }

    if (TCI.fx) {
      TCI.fx.initReveal(document);
    }
  }

  TCI.onRender(renderAboutPage);
})();
