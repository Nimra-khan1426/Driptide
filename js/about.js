/* ==========================================================
   ABOUT — statement word split, stats count up, reveal on scroll
   ========================================================== */
(function () {
  'use strict';
  const D = (window.Driptide = window.Driptide || {});

  const reduceMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Statement ke words ko span mein todta hai (em ke andar bhi)
  function wrapWords(container) {
    let i = 0;

    const walk = (src, dst) => {
      src.childNodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          node.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              dst.appendChild(document.createTextNode(part));
              return;
            }
            const word = document.createElement('span');
            word.className = 'ab-w';
            const inner = document.createElement('span');
            inner.textContent = part;
            inner.style.setProperty('--i', i++);
            word.appendChild(inner);
            dst.appendChild(word);
          });
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          const el = document.createElement(node.tagName.toLowerCase());
          el.className = node.className;
          walk(node, el);
          dst.appendChild(el);
        }
      });
    };

    const frag = document.createDocumentFragment();
    walk(container, frag);
    container.textContent = '';
    container.appendChild(frag);
  }

  function countUp(el) {
    const end = Number(el.dataset.count);
    const decimals = Number(el.dataset.decimals || 0);
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const start = performance.now();

    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (end * eased).toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }

  function show(sec) {
    sec.classList.add('is-in');
    sec.querySelectorAll('.ab-num').forEach(countUp);
  }

  function initAbout() {
    const sec = document.getElementById('about');
    if (!sec) return;

    const statement = document.getElementById('abStatement');
    if (statement && !reduceMotion()) wrapWords(statement);

    if (reduceMotion() || !('IntersectionObserver' in window)) {
      sec.classList.add('is-in');
      return;
    }


    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            show(sec);
            io.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );
        const video = sec.querySelector('.ab-video');
    if (video && 'IntersectionObserver' in window) {
      const vio = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) video.play().catch(() => {});
          else video.pause();
        });
      }, { threshold: 0.25 });
      vio.observe(video);
    }

    io.observe(sec);
  }

  Object.assign(D, { initAbout });
})();