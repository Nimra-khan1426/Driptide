/* ==========================================================
   SEASON HERO — column cards banata hai, slides badalta hai,
   bada text bands mein toot kar badalta hai, auto-advance + swipe
   ========================================================== */
(function () {
  'use strict';
  const D = (window.Driptide = window.Driptide || {});

  // Har collection ka data. img ki jagah apni images ke path rakhein.
  const SLIDES = [
    {
      word: 'Graphite',
      label: 'Collection 01',
      title: 'Graphite<br>Essentials',
      desc: 'Structured layers in heavyweight cotton, cut for an easy everyday fit.',
      img: 'images/drop/transit-graphite.jpg'
    },
    {
      word: 'Beige',
      label: 'Collection 02',
      title: 'Soft Beige<br>Edit',
      desc: 'Warm neutrals that mix with everything you already own.',
      img: 'images/drop/transit-beige.jpg'
    },
    {
      word: 'Storm',
      label: 'Collection 03',
      title: 'Storm<br>Layers',
      desc: 'Lightweight pieces in deep blue, built for city days and cool nights.',
      img: 'images/drop/jacket-blue.jpg'
    }
  ];

  const COLUMNS = 6;      // image ke vertical column cards
  const BANDS = 4;        // bada text kitni horizontal bands mein tootega
  const DURATION = 6000;  // auto-advance (ms)
  const TRANS = 1300;     // transition ki lambai (CSS ke saath match)

  let cur = 0;
  let busy = false;
  let timer = null;

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];

  /* ---------- IMAGE COLUMNS ---------- */

  function buildLayers(media) {
    const vert = media.querySelector('.sh-vert');

    SLIDES.forEach((s, i) => {
      const layer = document.createElement('div');
      layer.className = 'sh-layer';
      layer.dataset.i = i;

      for (let k = 0; k < COLUMNS; k++) {
        const col = document.createElement('div');
        col.className = 'sh-strip';
        col.style.setProperty('--k', k);
        // Columns alternate: ek upar se, ek neeche se
        col.style.setProperty('--dir', k % 2 === 0 ? -1 : 1);
        col.style.backgroundImage = `url('${s.img}')`;
        col.style.backgroundSize = `${COLUMNS * 100}% 100%`;
        col.style.backgroundPosition = `${(k * 100) / (COLUMNS - 1)}% 50%`;
        layer.appendChild(col);
      }

      media.insertBefore(layer, vert);
    });
  }

  /* ---------- BIG TEXT BANDS ---------- */

  function setVert(word) {
    const vert = $('#shVert');
    vert.innerHTML = '';

    // Sizer: box ka size deta hai, dikhta nahi
    const sizer = document.createElement('span');
    sizer.className = 'sh-size';
    sizer.textContent = word;
    vert.appendChild(sizer);

    for (let b = 0; b < BANDS; b++) {
      const band = document.createElement('span');
      band.className = 'sh-band';
      band.textContent = word;
      band.style.setProperty('--b', b);
      // Bands alternate direction mein shift hongi
      const dx = (b % 2 === 0 ? -1 : 1) * (18 + b * 8);
      band.style.setProperty('--dx', dx + 'px');
      vert.appendChild(band);
    }
  }

  /* ---------- COPY ---------- */

  function fillText(i) {
    const s = SLIDES[i];
    $('#shLabel').textContent = s.label;
    $('#shTitle').innerHTML = s.title;
    $('#shDesc').textContent = s.desc;
    $('#shCount').textContent = `0${i + 1} / 0${SLIDES.length}`;
  }

  function swapAll(i) {
    const text = $('#shText');
    const vert = $('#shVert');

    text.classList.add('is-swap');
    vert.classList.add('is-break');

    setTimeout(() => {
      fillText(i);
      setVert(SLIDES[i].word);
      text.classList.remove('is-swap');
      vert.classList.remove('is-break');
    }, 420);
  }

  /* ---------- PROGRESS + TIMER ---------- */

  function restartBar() {
    const bar = $('#shBar');
    bar.classList.remove('run');
    void bar.offsetWidth;
    bar.classList.add('run');
  }

  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(tick, DURATION);
  }

  function tick() {
    const sec = $('#seasonHero');
    // Hover par auto-advance ruk jaye
    if (sec && sec.matches(':hover')) {
      timer = setTimeout(tick, 400);
      return;
    }
    goTo((cur + 1) % SLIDES.length);
  }

  /* ---------- NAVIGATION ---------- */

  function goTo(i) {
    if (busy || i === cur) return;
    busy = true;

    const layers = $$('#shMedia .sh-layer');
    const prev = layers[cur];
    const next = layers[i];

    prev.classList.remove('is-active');
    prev.classList.add('is-out');

    next.classList.remove('is-out');
    next.classList.add('is-active');

    cur = i;
    swapAll(i);
    restartBar();
    schedule();

    setTimeout(() => {
      prev.classList.remove('is-out');
      busy = false;
    }, TRANS);
  }

  function bindEvents() {
    const sec = $('#seasonHero');

    $('#shPrev').addEventListener('click', () => {
      goTo((cur - 1 + SLIDES.length) % SLIDES.length);
    });

    $('#shNext').addEventListener('click', () => {
      goTo((cur + 1) % SLIDES.length);
    });

    // Touch swipe (mobile)
    let x0 = null;
    sec.addEventListener('touchstart', (e) => {
      x0 = e.touches[0].clientX;
    }, { passive: true });

    sec.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) {
        goTo(dx < 0
          ? (cur + 1) % SLIDES.length
          : (cur - 1 + SLIDES.length) % SLIDES.length);
      }
      x0 = null;
    }, { passive: true });
  }

  /* ---------- INIT ---------- */

  function initSeasonHero() {
    const sec = $('#seasonHero');
    const media = $('#shMedia');
    if (!sec || !media) return;

    buildLayers(media);
    media.querySelectorAll('.sh-layer')[0].classList.add('is-active');

    fillText(0);
    setVert(SLIDES[0].word);
    bindEvents();
    restartBar();
    schedule();
  }

  Object.assign(D, { initSeasonHero });
})();