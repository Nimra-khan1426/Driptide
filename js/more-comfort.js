/* ==========================================================
   MORE COMFORT: swatch se sirf cards change, fly-to-bag, bag open
   ========================================================== */

(function () {
  'use strict';

  const D = (window.Driptide = window.Driptide || {});

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  const $ = (selector) => document.querySelector(selector);

  const money = (n) => '$' + Number(n).toFixed(2);

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c]));

  /* ---------- CONFIG ---------- */

  const BUNDLE_MIN = 3;
  const BUNDLE_DISCOUNT = 0.10;

  /* ---------- COLOR LOOKS (sirf cards ka data) ---------- */

  const LOOKS = {
    black: {
      products: [
        { id: 'hoodie',  name: 'Oversized Hoodie', price: 128, img: 'images/looks/black-hoodie.jpg',  size: 'M' },
        { id: 'trouser', name: 'Relaxed Trouser',  price: 99,  img: 'images/looks/black-trouser.jpg', size: 'M' },
        { id: 'sneaker', name: 'Chunky Sneakers',  price: 149, img: 'images/looks/sneakers.jpg',      size: '42' }
      ]
    },
    gray: {
      products: [
        { id: 'hoodie',  name: 'Oversized Hoodie', price: 128, img: 'images/looks/gray-hoodie.jpg',  size: 'M' },
        { id: 'trouser', name: 'Relaxed Trouser',  price: 99,  img: 'images/looks/gray-trouser.jpg', size: 'M' },
        { id: 'sneaker', name: 'Chunky Sneakers',  price: 149, img: 'images/looks/sneakers.jpg',     size: '42' }
      ]
    },
    beige: {
      products: [
        { id: 'hoodie',  name: 'Oversized Hoodie', price: 128, img: 'images/looks/beige-hoodie.jpg',  size: 'M' },
        { id: 'trouser', name: 'Relaxed Trouser',  price: 99,  img: 'images/looks/beige-trouser.jpg', size: 'M' },
        { id: 'sneaker', name: 'Chunky Sneakers',  price: 149, img: 'images/looks/sneakers.jpg',      size: '42' }
      ]
    }
  };

  // Background image sirf ek baar load hogi (black)
  const POSTER = 'images/looks/3-girls-bg.png';

  /* ---------- STATE ---------- */

  let activeLook = 'black';
  let switching = false;
  let busy = false;

  const ITEMS = [];

  function setItems(color) {
    const look = LOOKS[color];
    if (!look) return;

    ITEMS.length = 0;
    ITEMS.push(
      ...look.products.map((p) => ({
        ...p,
        brand: 'DRIPTIDE',
        color: '#fff'
      }))
    );
  }

  /* ---------- MISSING MESSAGE ---------- */

  function showMissing(msg) {
    const el = $('#mcMissing');
    if (!el) return;
    el.textContent = msg || '';
    el.style.display = msg ? 'block' : 'none';
  }

  /* ---------- BACKGROUND (sirf initial load) ---------- */

  function loadPoster() {
    const bg = $('#mcBg');
    if (!bg) return;

    const pre = new Image();
    pre.onload = () => {
      bg.style.backgroundImage = `url('${POSTER}')`;
      requestAnimationFrame(() => bg.classList.add('is-visible'));
    };
    pre.onerror = () => showMissing('Poster image nahi mili. Path check karein.');
    pre.src = POSTER;
  }

  /* ---------- SWATCH UI ---------- */

  function updateSwatches(color) {
    document.querySelectorAll('.mc-swatches-vertical .mc-swatch').forEach((btn) => {
      const active = btn.dataset.look === color;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  /* ---------- RENDER PRODUCT CARDS ---------- */

  function renderList() {
    const list = $('#mcList');
    if (!list) return;

    const count = $('#mcCount');
    if (count) count.textContent = ITEMS.length + ' pieces';

    list.innerHTML = ITEMS.map((it, i) => `
      <article class="mc-card" data-id="${esc(it.id)}" style="--d:${i}">
        <div
          class="mc-thumb"
          data-id="${esc(it.id)}"
          style="background-color:${it.color}; background-image:url('${it.img}');"
        ></div>

        <div class="mc-info">
          <span class="mc-brand">${esc(it.brand)}</span>
          <h4>${esc(it.name)}</h4>
          <p>${money(it.price)}</p>
        </div>

        <button
          class="mc-plus"
          type="button"
          data-add="${esc(it.id)}"
          aria-label="Add ${esc(it.name)} to bag"
        >+</button>
      </article>
    `).join('');
  }

  /* ---------- RENDER BUNDLE TOTAL ---------- */

  function renderFoot() {
    const was = $('#mcWas');
    const now = $('#mcNow');
    const note = $('#mcNote');
    if (!was || !now || !note) return;

    const total = ITEMS.reduce((sum, item) => sum + item.price, 0);
    const discount = ITEMS.length >= BUNDLE_MIN;

    was.textContent = discount ? money(total) : '';
    now.textContent = money(discount ? total * (1 - BUNDLE_DISCOUNT) : total);
    note.textContent = discount ? 'Bundle of 3 or more saves 10%' : '';
  }

  /* ---------- CARD HIGHLIGHT ---------- */

  function markCard(id) {
    document.querySelectorAll('#mcList .mc-card').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.id === id);
    });
  }

  /* ---------- BAG FLY ANIMATION ---------- */

  function flyFallback(el) {
    return new Promise((resolve) => {
      const cart = $('#cartBtn');
      if (!el || !cart) {
        resolve();
        return;
      }

      const r = el.getBoundingClientRect();
      const t = cart.getBoundingClientRect();
      const c = document.createElement('div');
      const cs = getComputedStyle(el);

      Object.assign(c.style, {
        position: 'fixed',
        left: r.left + 'px',
        top: r.top + 'px',
        width: r.width + 'px',
        height: r.height + 'px',
        background: cs.backgroundColor,
        backgroundImage: cs.backgroundImage,
        backgroundSize: 'contain',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        borderRadius: '10px',
        zIndex: 9999,
        pointerEvents: 'none',
        boxShadow: '0 12px 30px rgba(0,0,0,.25)',
        transition: 'transform .9s cubic-bezier(.55,0,.25,1), opacity .9s'
      });

      document.body.appendChild(c);

      requestAnimationFrame(() => {
        const dx = t.left + t.width / 2 - (r.left + r.width / 2);
        const dy = t.top + t.height / 2 - (r.top + r.height / 2);
        c.style.transform = `translate(${dx}px, ${dy}px) scale(.12)`;
        c.style.opacity = '.2';
      });

      setTimeout(() => {
        c.remove();
        resolve();
      }, 950);
    });
  }

  const fly = (el) => (D.fly ? D.fly(el) : flyFallback(el));

  const addToBag = (it) => {
    if (D.addItem) {
      D.addItem(
        { id: it.id, name: it.name, price: it.price, img: it.img, color: 'Default' },
        it.size
      );
    }
  };

  const openBag = () => {
    if (D.openCart) D.openCart();
  };

  const setStatus = (msg) => {
    const status = $('#mcStatus');
    if (status) status.textContent = msg;
  };

  /* ---------- ADD SINGLE PRODUCT ---------- */

  function addOne(id) {
    const it = ITEMS.find((item) => item.id === id);
    if (!it || busy) return;

    busy = true;

    const thumb = document.querySelector(`#mcList .mc-thumb[data-id="${id}"]`);

    fly(thumb).then(() => {
      addToBag(it);
      busy = false;
      setStatus(`${it.name} bag mein add ho gaya`);
      openBag();
    });
  }

  /* ---------- ADD FULL LOOK ---------- */

  function addBundle() {
    if (busy) return;

    const btn = $('#mcAdd');
    if (!btn) return;

    busy = true;
    btn.disabled = true;
    setStatus('');

    const thumbs = ITEMS
      .map((it) => document.querySelector(`#mcList .mc-thumb[data-id="${it.id}"]`))
      .filter(Boolean);

    thumbs.forEach((thumb, i) => {
      setTimeout(() => fly(thumb), i * 160);
    });

    setTimeout(() => {
      ITEMS.forEach(addToBag);
      busy = false;
      btn.disabled = false;
      setStatus('Full look bag mein add ho gaya');
      openBag();
    }, thumbs.length * 160 + 950);
  }

  /* ---------- CARD REVEAL ---------- */

  function initReveal() {
    const cards = document.querySelectorAll('#moreComfort .mc-card');

    if (!('IntersectionObserver' in window)) {
      cards.forEach((el) => el.classList.add('in'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    cards.forEach((el) => io.observe(el));
  }

  /* ---------- CARDS SWAP (swatch click) ---------- */

  async function changeLook(color) {
    if (switching || !LOOKS[color] || color === activeLook) return;

    switching = true;

    const list = $('#mcList');

    // 1. purane cards fade out
    if (list) list.classList.add('is-out');
    await sleep(350);

    // 2. naye color ke cards render
    activeLook = color;
    setItems(color);
    renderList();
    renderFoot();
    updateSwatches(color);
    if (ITEMS.length) markCard(ITEMS[0].id);

    // 3. cards wapas dikhayein, ek ek kar ke
    if (list) list.classList.remove('is-out');

    document.querySelectorAll('#mcList .mc-card').forEach((card, i) => {
      setTimeout(() => card.classList.add('in'), 120 + i * 120);
    });

    switching = false;
  }

  /* ---------- EVENT LISTENERS ---------- */

  function bindEvents() {
    const list = $('#mcList');
    const addButton = $('#mcAdd');
    const swatches = $('.mc-swatches-vertical');

    if (list) {
      list.addEventListener('click', (e) => {
        const plus = e.target.closest('[data-add]');
        if (plus) {
          addOne(plus.dataset.add);
          return;
        }

        const card = e.target.closest('.mc-card');
        if (card) markCard(card.dataset.id);
      });
    }

    if (addButton) {
      addButton.addEventListener('click', addBundle);
    }

    if (swatches) {
      swatches.addEventListener('click', (e) => {
        const swatch = e.target.closest('.mc-swatch[data-look]');
        if (!swatch || !swatches.contains(swatch)) return;
        changeLook(swatch.dataset.look);
      });
    }
  }

  /* ---------- INITIALIZE ---------- */

  function initMoreComfort() {
    if (!$('#moreComfort')) return;

    setItems(activeLook);
    loadPoster();
    renderList();
    renderFoot();
    bindEvents();
    initReveal();
    updateSwatches(activeLook);

    if (ITEMS.length) markCard(ITEMS[0].id);
  }

  Object.assign(D, { initMoreComfort });

})();