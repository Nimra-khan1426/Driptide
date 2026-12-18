/* ==========================================================
   COLLECTIONS — "The full looks" cards grid
   (click par look detail kholna look-detail.js sambhalta hai)
   ========================================================== */

(function () {
  'use strict';
  const D = (window.Driptide = window.Driptide || {});
  const { LOOKS, $ } = D;
function initCollections() {
  $('#cardGrid').innerHTML = LOOKS.map(
    (l, i) => `
  <button class="card reveal" style="--d:${i % 3}" data-i="${i}" aria-label="View ${l.name}">
    <div class="ci"><small>${l.cat}</small><b>${l.name}</b></div>
    <img src="${l.img}" alt="${l.name}" loading="lazy" draggable="false">
    <span class="go"><svg width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M0 6h16M11 1l5 5-5 5"/></svg></span>
  </button>`
  ).join('');
}

  Object.assign(D, { initCollections });
})();
