/**
 * Team Page (team.html) controller:
 * Mounts interactive 3D Collector Character Cards + 3-Step Duo Workflow strip.
 */
(function () {
  "use strict";

  const TCI = window.TCI;

  function renderTeamPage() {
    const lang = TCI.getLang();
    const studio = TCI.data.studio;
    const nav = studio[lang].nav;
    const tp = studio[lang].teamPage;
    const esc = TCI.escapeHtml;

    const bannerEl = document.getElementById("team-banner");
    if (bannerEl) {
      bannerEl.innerHTML = `
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="index.html">${esc(nav.home)}</a>
          <span class="breadcrumb-sep">/</span>
          <span class="breadcrumb-current">${esc(tp.breadcrumb)}</span>
        </nav>
        <span class="section-eyebrow">${esc(tp.eyebrow)}</span>
        <h1 class="page-title">${esc(tp.title)}</h1>
        <p class="page-lead">${esc(tp.subtitle)}</p>
      `;
    }

    if (TCI.components.renderMemberCards) {
      TCI.components.renderMemberCards("team-grid");
    }

    const workflowEl = document.getElementById("team-workflow");
    if (workflowEl) {
      const stepsHtml = (TCI.data.team.workflow || [])
        .map(
          (st, idx) => `
          <article class="workflow-step" data-reveal data-reveal-delay="${idx * 85}">
            <span class="workflow-num">${esc(st.num)}</span>
            <h3 class="workflow-title">${esc(st.title[lang])}</h3>
            <p class="workflow-desc">${esc(st.desc[lang])}</p>
          </article>`
        )
        .join("");

      workflowEl.innerHTML = `
        <div class="section-header" data-reveal>
          <span class="section-eyebrow">${esc(tp.workflowEyebrow)}</span>
          <h2 class="section-title">${esc(tp.workflowTitle)}</h2>
        </div>
        <div class="workflow-grid">${stepsHtml}</div>
      `;
    }

    if (TCI.fx) {
      TCI.fx.initTilt(document);
      TCI.fx.initReveal(document);
    }
  }

  TCI.onRender(renderTeamPage);
})();
