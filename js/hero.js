/* ==========================================================
   HERO — watermark text + ramp-walk model carousel
   ========================================================== */

(function () {
  'use strict';
  const D = (window.Driptide = window.Driptide || {});
  const { LOOKS, $, $$ } = D;
function initHero() {
  $('#wm').innerHTML = 'DRIPTIDE'
    .split('')
    .map((c, i) => `<span style="--i:${i}">${c}</span>`)
    .join('');

  const N = LOOKS.length;
  const hm = $('#heroModels');
  let cur = 0;
  let hold = false;

  hm.innerHTML = LOOKS.map(
    (l, i) => `
  <button class="model" style="--s:${l.s}" data-i="${i}" aria-label="View ${l.name}">
    <img src="${l.img}" alt="${l.name}" draggable="false">
    <span class="tag">${l.name} · View look</span>
  </button>`
  ).join('');

  const mEls = $$('.model', hm);
  const SC = [1.08, 0.92, 0.82, 0.74];

  function place() {
    mEls.forEach((el, i) => {
      let r = (i - cur + N) % N;
      if (r >= N / 2) r -= N;
      const a = Math.abs(r);
      el.style.setProperty('--r', r);
      el.style.setProperty('--sc', SC[a] || 0.7);
      el.style.setProperty('--y', -a * 7 + 'px');
      el.style.setProperty('--z', 10 - a);
      el.style.setProperty('--o', a > 3 ? 0 : a === 3 ? 0.92 : 1);
      el.classList.toggle('hid', a > 3);
    });
  }

  function go(d) {
    cur = (cur + d + N) % N;
    place();
  }

  place();

  hm.addEventListener('mouseenter', () => (hold = true));
  hm.addEventListener('mouseleave', () => (hold = false));
  $('#hPrev').addEventListener('click', () => go(-1));
  $('#hNext').addEventListener('click', () => go(1));

  // Auto-walk (rukta hai jab look ya bag khula ho)
  setInterval(() => {
    const busy = $('#look').classList.contains('open') || $('#drawer').classList.contains('open');
    if (!hold && !document.hidden && !busy) go(1);
  }, 3200);
}

  Object.assign(D, { initHero });
})();
