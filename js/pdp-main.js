/* ==========================================================
   PDP ENTRY — pdp.html ke liye (sirf ek baar chalta hai)
   ========================================================== */

(function () {
  'use strict';

  if (window.__pdpBooted) return;
  window.__pdpBooted = true;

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

  const safe = (name, fn) => {
    if (typeof fn !== 'function') {
      console.warn(`${name} function nahi mila`);
      return;
    }
    try {
      fn();
    } catch (err) {
      console.error(`${name} mein error:`, err);
    }
  };

  safe('initCart', D.initCart);
  safe('initLookDetail', D.initLookDetail);
  safe('initHeader', D.initHeader);
  safe('initFooter', D.initFooter);
  safe('initPdp', D.initPdp);
  safe('initNewDrop', D.initNewDrop);
  safe('initReveal', D.initReveal);
})();