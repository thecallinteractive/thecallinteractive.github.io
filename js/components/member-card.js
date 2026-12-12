/**
 * Team Member 3D Holographic Collector Sheet Card with zero-flicker internal sub-tabs:
 * - profile (Hồ Sơ)
 * - skills (Kỹ Năng RPG)
 * - credits (Đóng Góp Dự Án)
 */
(function () {
  "use strict";

  const TCI = window.TCI;
  const activeTabByMember = {};

  function findGameIcon(gameId) {
    const games = TCI.data.games || [];
    const match = games.find((g) => g.id === gameId);
    return match ? match.icon : "assets/favicon.svg";
  }

  function renderPanelHtml(member, activeTab, lang) {
    const esc = TCI.escapeHtml;

    if (activeTab === "skills") {
      const bars = member.skills
        .map(
          (st, idx) => `
          <div class="skill-row">
            <div class="skill-head">
              <span>${esc(st.label[lang])}</span>
              <span class="skill-val">${st.value}/100</span>
            </div>
            <div class="skill-bar-track">
              <div class="skill-bar-fill" style="width: ${st.value}%; animation-delay: ${idx * 90}ms;"></div>
            </div>
          </div>`
        )
        .join("");
      return `<div class="character-stats anim-panel-enter">${bars}</div>`;
    }

    if (activeTab === "credits") {
      const items = member.credits
        .map(
          (cr) => `
          <div class="credit-item">
            <img
              class="credit-game-icon"
              src="${esc(findGameIcon(cr.gameId))}"
              alt=""
              loading="lazy"
              ${TCI.imgFallbackAttr("assets/favicon.svg")}
            />
            <div>
              <a class="credit-game" href="game.html?id=${esc(cr.gameId)}">${esc(cr.gameTitle)} →</a>
              <div class="credit-role">${esc(cr.role[lang])}</div>
            </div>
          </div>`
        )
        .join("");
      return `<div class="credits-list anim-panel-enter">${items}</div>`;
    }

    // Default: profile
    return `
      <div class="anim-panel-enter">
        <h3 class="character-role-title">${esc(member.name[lang])}</h3>
        <div class="character-class-tag">${esc(member.classTag[lang])}</div>
        <p class="character-bio" style="margin-top: 12px;">${esc(member.bio[lang])}</p>
      </div>
    `;
  }

  TCI.components.renderMemberCards = function (mountId) {
    const el = document.getElementById(mountId || "team-grid");
    if (!el) return;

    const lang = TCI.getLang();
    const tabsCopy = TCI.data.studio[lang].teamPage.tabs;
    const members = TCI.data.team.members || [];
    const esc = TCI.escapeHtml;

    el.innerHTML = members
      .map((member, idx) => {
        const currentTab = activeTabByMember[member.id] || "profile";
        const tabKeys = ["profile", "skills", "credits"];
        const accent = member.accent || "#FF5238";
        const accent2 = member.accent2 || "#FFB02E";
        const rgb = member.accentRgb || "255, 82, 56";

        const tabButtons = tabKeys
          .map((key) => {
            const active = currentTab === key ? "is-active" : "";
            return `<button type="button" class="subtab-btn ${active}" data-member-id="${esc(member.id)}" data-member-tab="${key}">${esc(tabsCopy[key])}</button>`;
          })
          .join("");

        return `
          <article
            class="character-card"
            data-card-member="${esc(member.id)}"
            style="--card-accent: ${esc(accent)}; --card-accent-2: ${esc(accent2)}; --card-rgb: ${esc(rgb)};"
            data-tilt
            data-tilt-max="4"
            data-reveal
            data-reveal-delay="${idx * 100}"
          >
            <span class="tilt-glare" aria-hidden="true"></span>

            <div class="character-topbar">
              <span class="character-slot-pill">
                <span class="character-slot-dot" aria-hidden="true"></span>
                <span>${esc(member.playerSlot)}</span>
              </span>
              <span class="character-slot-badge">THE CALL INTERACTIVE</span>
            </div>

            <div class="character-body">
              <div class="character-polaroid">
                <div class="character-photo-frame">
                  <img
                    src="${esc(member.photo)}"
                    alt="${esc(member.name[lang])} — ${esc(member.role[lang])}"
                    style="object-position: ${esc(member.photoPosition)};"
                  />
                </div>
                <div class="character-polaroid-caption">
                  <span>${esc(member.name[lang])}</span>
                  <span class="character-role-pill">${esc(member.role[lang])}</span>
                </div>
              </div>

              <div class="subtab-bar" role="tablist">${tabButtons}</div>
              <div class="member-panel-slot" data-panel-member="${esc(member.id)}">
                ${renderPanelHtml(member, currentTab, lang)}
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    // Switch sub-tabs IN-PLACE so portrait & 3D tilt stay completely smooth!
    el.querySelectorAll("[data-member-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mId = btn.dataset.memberId;
        const nextTab = btn.dataset.memberTab;
        if (activeTabByMember[mId] === nextTab) return;
        activeTabByMember[mId] = nextTab;

        const card = el.querySelector(`[data-card-member="${mId}"]`);
        const member = members.find((m) => m.id === mId);
        if (!card || !member) return;

        card.querySelectorAll("[data-member-tab]").forEach((b) => {
          b.classList.toggle("is-active", b.dataset.memberTab === nextTab);
        });

        const slot = card.querySelector(`[data-panel-member="${mId}"]`);
        if (slot) {
          slot.innerHTML = renderPanelHtml(member, nextTab, TCI.getLang());
        }
      });
    });

    if (TCI.fx) {
      TCI.fx.initTilt(el);
      TCI.fx.initReveal(el);
    }
  };
})();
