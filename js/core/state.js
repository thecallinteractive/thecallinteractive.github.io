/**
 * Shared application namespace, language state & helper utilities.
 * Loaded before data, component, and page scripts.
 */
(function () {
  "use strict";

  const STORAGE_KEY = "tci_lang";
  let currentLang = "vi";

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "vi" || saved === "en") {
      currentLang = saved;
    }
  } catch (e) {
    // Ignore storage errors in restricted environments
  }

  const listeners = [];

  const PLAY_STORE_ICON =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.6 2.3a1.5 1.5 0 0 0-.6 1.2v17a1.5 1.5 0 0 0 .6 1.2l.1.1 9.5-9.5v-.2L3.7 2.2l-.1.1zm12.8 12.9-3.2-3.2v-.2l3.2-3.2.1.1 3.8 2.1c1.1.6 1.1 1.6 0 2.2l-3.8 2.1-.1.1zm-3.3-3.1-9.4 9.4c.4.3 1 .3 1.7-.1l10.9-6.2-3.2-3.1zm0-.2 3.2-3.1L5.4 2.6c-.7-.4-1.3-.4-1.7-.1l9.4 9.4z"/></svg>';

  const FALLBACK_SVG =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 180'%3E%3Crect width='320' height='180' fill='%231E1815'/%3E%3Crect x='12' y='12' width='296' height='156' fill='none' stroke='%23C98A2C' stroke-width='2' stroke-dasharray='6 4'/%3E%3Ctext x='160' y='96' text-anchor='middle' fill='%23FAF5E8' font-family='monospace' font-size='14'%3ETHE CALL INTERACTIVE%3C/text%3E%3C/svg%3E";

  window.TCI = {
    data: {},
    components: {},
    pages: {},

    getLang: function () {
      return currentLang;
    },

    setLang: function (lang) {
      if (lang !== "vi" && lang !== "en") return;
      currentLang = lang;
      try {
        window.localStorage.setItem(STORAGE_KEY, lang);
      } catch (e) {
        // Ignore storage errors
      }
      document.documentElement.lang = lang;
      this.notifyRender();
    },

    toggleLang: function () {
      this.setLang(currentLang === "vi" ? "en" : "vi");
    },

    onRender: function (fn) {
      if (typeof fn === "function") listeners.push(fn);
    },

    notifyRender: function () {
      listeners.forEach((fn) => fn(currentLang));
    },

    escapeHtml: function (str) {
      return String(str == null ? "" : str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    },

    getQueryParam: function (key) {
      try {
        const params = new URLSearchParams(window.location.search);
        return params.get(key);
      } catch (e) {
        return null;
      }
    },

    imgFallbackAttr: function (fallbackSrc) {
      const fb = fallbackSrc || FALLBACK_SVG;
      return `referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${fb}'"`;
    },

    PLAY_STORE_ICON: PLAY_STORE_ICON,
    FALLBACK_SVG: FALLBACK_SVG
  };
})();
