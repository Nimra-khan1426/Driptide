/* ==========================================================
   FOOTER — newsletter form + footer dikhne par icons reveal
   ========================================================== */

(function () {
  'use strict';
  const D = (window.Driptide = window.Driptide || {});
  const { $, toast } = D;

  function initFooter() {
    const sec = $('#contact');
    if (!sec) return;

    const form = $('#news');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        e.target.reset();
        if (toast) toast('Thanks! You are subscribed.');
      });
    }

    if (!('IntersectionObserver' in window)) {
      sec.classList.add('is-in');
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            sec.classList.add('is-in');
            io.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    io.observe(sec);
  }

  Object.assign(D, { initFooter });
})();