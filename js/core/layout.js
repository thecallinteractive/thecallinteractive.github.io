/**
 * Shared page bootstrapper: renders Navbar, Footer, Lightbox, registers language reactivity,
 * and initializes FX (scroll header, 3D tilt, scroll reveals).
 */
(function () {
  "use strict";

  const TCI = window.TCI;

  function renderSharedChrome() {
    document.documentElement.lang = TCI.getLang();
    if (TCI.components.renderNavbar) TCI.components.renderNavbar("site-header");
    if (TCI.components.renderFooter) TCI.components.renderFooter("site-footer");
    if (TCI.components.lightbox) TCI.components.lightbox.refresh();
    if (TCI.fx) {
      TCI.fx.initHeaderScroll();
    }
  }

  TCI.onRender(renderSharedChrome);

  document.addEventListener("DOMContentLoaded", () => {
    TCI.notifyRender();
    if (TCI.fx) {
      TCI.fx.initTilt(document);
      TCI.fx.initReveal(document);
      TCI.fx.initAmbientCanvas("hero-ambient-canvas");
    }
  });
})();
