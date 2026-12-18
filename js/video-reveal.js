/* ==========================================================
   VIDEO REVEAL — reference ke mutabiq
   Progress 0 → 1 (scroll):
     0.00–0.30  video neeche se slide up hoke full screen cover karti hai
     0.30–0.66  video shrink hoke portrait card ban kar LEFT par jati hai
     0.45–1.00  grid fade-in + parallax
     0.55–1.00  RIGHT text ek ek line blur/fade ke saath aata hai
   ========================================================== */

(function () {
  'use strict';
  const D = (window.Driptide = window.Driptide || {});

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  function initVideoReveal() {
    const section = document.getElementById('videoReveal');
    if (!section) return;

    const media = document.getElementById('vrMedia');
    const video = document.getElementById('vrVideo');
    const grid = section.querySelector('.vr__grid');
    const copy = document.getElementById('vrCopy');
    const items = [...copy.querySelectorAll('[data-vr]')];
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let target = 0;   // scroll progress (0 → 1)
    let current = 0;  // smoothed progress
    let lastP = -1;

    /* ----- Scroll progress ----- */
    function updateTarget() {
      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      target = clamp(-rect.top / scrollable);
    }
    window.addEventListener('scroll', updateTarget, { passive: true });
    window.addEventListener('resize', () => { updateTarget(); lastP = -1; });
    updateTarget();

    /* ----- Autoplay jab section visible ho ----- */
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.2 }
    );
    io.observe(section);

    /* ----- Layout (har frame) ----- */
    function layout(p) {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const mobile = vw < 768;

      // 1) Slide up from bottom, full screen (0 → 0.30)
      const s = easeOut(clamp(p / 0.30));
      const slideY = (1 - s) * vh;

      // 2) Shrink into portrait card on the LEFT (0.30 → 0.66)
      const m = easeInOut(clamp((p - 0.30) / 0.36));

      let cardH = Math.min(vh * 0.72, 620);
      let cardW = (cardH * 9) / 16;
      const maxW = vw * (mobile ? 0.42 : 0.36);
      if (cardW > maxW) {
        cardW = maxW;
        cardH = (cardW * 16) / 9;
      }
      const endLeft = vw * 0.06;
      const endTop = (vh - cardH) / 2;

      media.style.transform = `translate3d(0, ${slideY}px, 0)`;
      media.style.left = lerp(0, endLeft, m) + 'px';
      media.style.top = lerp(0, endTop, m) + 'px';
      media.style.width = lerp(vw, cardW, m) + 'px';
      media.style.height = lerp(vh, cardH, m) + 'px';
      media.style.borderRadius = lerp(0, 22, m) + 'px';

      // Video zoom out while card settles (parallax feel)
      video.style.transform = `scale(${lerp(1.12, 1, m)})`;

      // 3) Grid: fade in + parallax drift (0.45 → 1.0)
      const g = easeOut(clamp((p - 0.45) / 0.3));
      grid.style.opacity = g;
      grid.style.transform = `translate3d(0, ${-p * 120}px, 0)`;

      // 4) Copy: wrapper lag parallax (0.45 → 0.85)
      const lag = (1 - easeOut(clamp((p - 0.45) / 0.4))) * 70;
      copy.style.transform = `translateY(calc(-50% + ${lag}px))`;

      // 5) Text lines: blur + fade + slide, ek ek karke (0.55 → 1.0)
      items.forEach((el, i) => {
        const t = easeOut(clamp((p - 0.55 - i * 0.05) / 0.22));
        el.style.opacity = t;
        el.style.transform = `translate3d(0, ${(1 - t) * 40}px, 0)`;
        el.style.filter = `blur(${((1 - t) * 8).toFixed(2)}px)`;
      });
    }

    /* ----- Render loop (smooth easing) ----- */
    function render() {
      current = reduceMotion ? target : current + (target - current) * 0.09;
      if (Math.abs(target - current) < 0.0005) current = target;

      if (current !== lastP) {
        lastP = current;
        layout(current);
      }
      requestAnimationFrame(render);
    }
    requestAnimationFrame(render);
  }

  Object.assign(D, { initVideoReveal });
})();