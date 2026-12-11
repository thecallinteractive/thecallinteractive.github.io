/**
 * Team Member Character Sheet Card with internal sub-tabs:
 * - profile (Hồ Sơ)
 * - skills (Kỹ Năng RPG)
 * - credits (Đóng Góp Dự Án)
 */
(function () {
  "use strict";

  const TCI = window.TCI;
  const activeTabByMember = {};

  function renderPanelHtml(member, activeTab, lang) {
    const esc = TCI.escapeHtml;

    if (activeTab === "skills") {
      const bars = member.skills
        .map(
          (st) => `
          <div class="skill-row">
            <div class="skill-head">
              <span>${esc(st.label[lang])}</span>
              <span>${st.value}/100</span>
            </div>
            <div class="skill-bar-track">
              <div class="skill-bar-fill" style="width: ${st.value}%"></div>
            </div>
          </div>`
        )
        .join("");
      return `<div class="character-stats">${bars}</div>`;
    }

    if (activeTab === "credits") {
      const items = member.credits
        .map(
          (cr) => `
          <div class="credit-item">
            <div>
              <a class="credit-game" href="game.html?id=${esc(cr.gameId)}">${esc(cr.gameTitle)} →</a>
              <div class="credit-role">${esc(cr.role[lang])}</div>
            </div>
          </div>`
        )
        .join("");
      return `<div class="credits-list">${items}</div>`;
    }

    // Default: profile
    return `
      <div>
        <h3 class="character-role-title">${esc(member.name[lang])}</h3>
        <div class="character-class-tag">${esc(member.classTag[lang])}</div>
      </div>
      <p class="character-bio">${esc(member.bio[lang])}</p>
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
      .map((member) => {
        const currentTab = activeTabByMember[member.id] || "profile";
        const tabKeys = ["profile", "skills", "credits"];

        const tabButtons = tabKeys
          .map((key) => {
            const active = currentTab === key ? "is-active" : "";
            return `<button type="button" class="subtab-btn ${active}" data-member-id="${esc(member.id)}" data-member-tab="${key}">${esc(tabsCopy[key])}</button>`;
          })
          .join("");

        return `
          <article class="character-card">
            <div class="character-topbar">
              <span>${esc(member.playerSlot)}</span>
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
                  <span>${esc(member.role[lang])}</span>
                </div>
              </div>

              <div class="subtab-bar" role="tablist">${tabButtons}</div>
              ${renderPanelHtml(member, currentTab, lang)}
            </div>
          </article>
        `;
      })
      .join("");

    el.querySelectorAll("[data-member-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTabByMember[btn.dataset.memberId] = btn.dataset.memberTab;
        TCI.components.renderMemberCards(mountId);
      });
    });
  };
})();
