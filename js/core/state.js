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

  const STORE_PLATFORMS = {
    "google-play": {
      id: "google-play",
      name: "Google Play",
      logo: "assets/platforms/google-play.svg",
      match: /play\.google\.com/i
    }
  };

  function resolveStorePlatform(source) {
    if (typeof source === "string" && STORE_PLATFORMS[source]) {
      return STORE_PLATFORMS[source];
    }
    if (source && typeof source === "object" && source.storePlatform && STORE_PLATFORMS[source.storePlatform]) {
      return STORE_PLATFORMS[source.storePlatform];
    }
    const url =
      typeof source === "string"
        ? source
        : source && typeof source === "object"
          ? source.storeUrl || source.ctaUrl || ""
          : "";
    const keys = Object.keys(STORE_PLATFORMS);
    for (let i = 0; i < keys.length; i += 1) {
      const platform = STORE_PLATFORMS[keys[i]];
      if (platform.match && platform.match.test(url)) {
        return platform;
      }
    }
    return STORE_PLATFORMS["google-play"];
  }

  function renderStoreLogo(source, options) {
    const platform = resolveStorePlatform(source);
    const bare = Boolean(options && options.bare);
    if (bare) {
      return `<img class="platform-logo-img platform-logo-img--bare" src="${platform.logo}" alt="${platform.name}" />`;
    }
    return `<span class="platform-logo-badge" aria-hidden="true"><img class="platform-logo-img" src="${platform.logo}" alt="" /></span>`;
  }

  const PLAY_STORE_ICON = renderStoreLogo("google-play");

  const FALLBACK_SVG =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 180'%3E%3Crect width='320' height='180' fill='%230D0F18'/%3E%3Crect x='12' y='12' width='296' height='156' rx='10' fill='none' stroke='%23FF5238' stroke-opacity='0.5' stroke-width='2'/%3E%3Ctext x='160' y='96' text-anchor='middle' fill='%23F6F4EF' font-family='monospace' font-size='13' letter-spacing='2'%3ETHE CALL INTERACTIVE%3C/text%3E%3C/svg%3E";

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

    STORE_PLATFORMS: STORE_PLATFORMS,
    resolveStorePlatform: resolveStorePlatform,
    renderStoreLogo: renderStoreLogo,
    PLAY_STORE_ICON: PLAY_STORE_ICON,
    FALLBACK_SVG: FALLBACK_SVG
  };
})();
