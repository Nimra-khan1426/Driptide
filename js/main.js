/* ==========================================================
   MAIN — entry point
   1) data-include placeholders ko sections/*.js se bharta hai
   2) har module ko start karta hai
   ========================================================== */
(function () {
  'use strict';
  const D = window.Driptide;

  document.querySelectorAll('[data-include]').forEach((slot) => {
    const html = D.sections && D.sections[slot.dataset.include];
    if (html === undefined) {
      console.error('Section nahi mili:', slot.dataset.include);
      slot.remove();
      return;
    }
    slot.outerHTML = html;
  });

  D.initCart();
  D.initLookDetail();
  D.initHeader();
  D.initHero();
  D.initSignature();
  D.initMoreComfort();
   if (D.initVideoReveal) D.initVideoReveal();
  D.initCollections();
  D.initNewDrop();
  D.initFooter();
  D.initReveal();
})();
