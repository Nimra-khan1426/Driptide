/* ==========================================================
   UTILS — chhote shared helpers
   ========================================================== */

(function () {
  'use strict';
  const D = (window.Driptide = window.Driptide || {});

const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const money = (n) => '$' + Math.round(n);

/* Hex colour ko dark stage colour mein badalta hai */
const shade = (hex, f) => {
  const n = parseInt(hex.slice(1), 16);
  const m = (x) => Math.max(38, Math.round(x * f));
  return `rgb(${m(n >> 16)},${m((n >> 8) & 255)},${m(n & 255)})`;
};

/* Look image se top / bottom / shoes crop karne ke liye */
const POS = {
  t: ['auto 310%', '50% 20%'],
  b: ['auto 310%', '50% 70%'],
  s: ['auto 800%', '50% 100%'],
};
const bgStyle = (role, url) =>
  `background-image:${url || 'var(--gi)'};background-size:${POS[role][0]};background-position:${POS[role][1]}`;

/* Main toast (bottom center) */
let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

  Object.assign(D, { $, $$, money, shade, bgStyle, toast });
})();
