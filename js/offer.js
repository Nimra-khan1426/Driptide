/* ==========================================================
   OFFER — scroll par reveal + mouse par 3D tilt (desktop)
   ========================================================== */
(function () {
  'use strict';
  const D = (window.Driptide = window.Driptide || {});

  function initOffer() {
    const sec = document.getElementById('offer');
    if (!sec) return;

    const media = sec.querySelector('.off-media');
    const frame = sec.querySelector('.off-frame');

    // Section dikhne par animations shuru
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              sec.classList.add('is-in');
              if (media) media.classList.add('is-in');
              io.disconnect();
            }
          });
        },
        { threshold: 0.25 }
      );
      io.observe(sec);
    } else {
      sec.classList.add('is-in');
      if (media) media.classList.add('is-in');
    }

    // Mouse tilt sirf mouse wale devices par
    const canTilt = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (canTilt && media && frame) {
      media.addEventListener('mousemove', (e) => {
        const r = media.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        frame.style.transform = `rotateX(${-py * 4}deg) rotateY(${px * 6}deg) scale(1.03)`;
      });
      media.addEventListener('mouseleave', () => {
        frame.style.transform = '';
      });
    }
  }

  Object.assign(D, { initOffer });
})();