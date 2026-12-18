/* ==========================================================
   FOOTER — newsletter form
   ========================================================== */

(function () {
  'use strict';
  const D = (window.Driptide = window.Driptide || {});
  const { $, toast } = D;
function initFooter() {
  $('#news').addEventListener('submit', (e) => {
    e.preventDefault();
    e.target.reset();
    toast('Thanks! You are subscribed.');
  });
}

  Object.assign(D, { initFooter });
})();
