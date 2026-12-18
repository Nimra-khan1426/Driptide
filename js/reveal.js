/* ==========================================================
   REVEAL — scroll par elements ka fade-up animation
   ========================================================== */

(function () {
  'use strict';
  const D = (window.Driptide = window.Driptide || {});
  const { $$ } = D;
function initReveal() {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          observer.unobserve(e.target);
        }
      }),
    { threshold: 0.15 }
  );
  $$('.reveal').forEach((el) => observer.observe(el));
}

  Object.assign(D, { initReveal });
})();
