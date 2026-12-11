/**
 * Shared page bootstrapper: renders Navbar, Footer, Lightbox, and registers language reactivity.
 */
(function () {
  "use strict";

  const TCI = window.TCI;

  function renderSharedChrome() {
    document.documentElement.lang = TCI.getLang();
    if (TCI.components.renderNavbar) TCI.components.renderNavbar("site-header");
    if (TCI.components.renderFooter) TCI.components.renderFooter("site-footer");
    if (TCI.components.lightbox) TCI.components.lightbox.refresh();
  }

  TCI.onRender(renderSharedChrome);

  document.addEventListener("DOMContentLoaded", () => {
    TCI.notifyRender();
  });
})();
