
/* ==========================================================
   MORE COMFORT — poster image loader, dots <-> cards sync,
   fly-to-bag, bag open
   ========================================================== */

(function () {
  'use strict';

  const D = (window.Driptide = window.Driptide || {});

  /* ---------- COLOR LOOKS ---------- */

  const LOOKS = {
    black: {
      poster: 'images/looks/3-girls-black.png',
      products: [
        {
          id: 'hoodie',
          name: 'Oversized Hoodie',
          price: 128,
          img: 'images/looks/black-hoodie.jpg'
        },
        {
          id: 'jogger',
          name: 'Relaxed Trouser',
          price: 99,
          img: 'images/looks/black-trouser.jpg'
        },
        {
          id: 'sneaker',
          name: 'Chunky Sneakers',
          price: 149,
          img: 'images/look/black/sneakers.jpg'
        }
      ]
    },

    gray: {
      poster: 'images/looks/3-girls-gray.png',
      products: [
        {
          id: 'cap',
          name: 'Classic Cap',
          price: 59,
          img: 'images/look/gray/cap.jpg'
        },
        {
          id: 'hoodie',
          name: 'Oversized Hoodie',
          price: 128,
          img: 'images/look/gray/hoodie.jpg'
        },
        {
          id: 'jogger',
          name: 'Relaxed Joggers',
          price: 99,
          img: 'images/look/gray/joggers.jpg'
        },
        {
          id: 'sneaker',
          name: 'Chunky Sneakers',
          price: 149,
          img: 'images/look/gray/sneakers.jpg'
        }
      ]
    },

    beige: {
      poster: 'images/looks/3-girls-beige.png',
      products: [
        {
          id: 'cap',
          name: 'Classic Cap',
          price: 59,
          img: 'images/look/beige/cap.jpg'
        },
        {
          id: 'hoodie',
          name: 'Oversized Hoodie',
          price: 128,
          img: 'images/look/beige/hoodie.jpg'
        },
        {
          id: 'jogger',
          name: 'Relaxed Joggers',
          price: 99,
          img: 'images/look/beige/joggers.jpg'
        },
        {
          id: 'sneaker',
          name: 'Chunky Sneakers',
          price: 149,
          img: 'images/look/beige/sneakers.jpg'
        }
      ]
    }
  };

  let activeLook = 'black';
  let imageChanging = false;

  /* ---------- INITIAL PRODUCTS ---------- */

  const ITEMS = [
    {
      id: 'hoodie',
      name: 'Oversized Hoodie',
      brand: 'DRIPTIDE',
      price: 128,
      size: 'M',
      img: 'images/looks/black-hoodie.jpg',
      color: '#fff',
      x: 53,
      y: 63
    },
    {
      id: 'Trouser',
      name: 'Relaxed Trouser',
      brand: 'DRIPTIDE',
      price: 99,
      size: 'M',
      img: 'images/looks/black-trouser.jpg',
      color: '#fff',
      x: 40,
      y: 77
    },
    {
      id: 'sneaker',
      name: 'Chunky Sneakers',
      brand: 'DRIPTIDE',
      price: 149,
      size: '42',
      img: 'images/looks/sneakers.jpg',
      color: '#fff',
      x: 38,
      y: 89
    }
  ];

  const BUNDLE_MIN = 3;
  const BUNDLE_DISCOUNT = 0.10;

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

  const isDesk = () =>
    window.matchMedia('(min-width:901px)').matches;

  let busy = false;

  /* ---------- INITIAL POSTER IMAGE ---------- */

  function loadPoster() {
    const img = $('#mcImg');

    if (!img) return;

    img.onload = () => {
      img.classList.add('is-visible');
      img.style.display = 'block';
    };

    img.onerror = () => {
      console.error(
        'Black look image not found:',
        LOOKS.black.poster
      );
    };

    // Correct image path
    img.src = LOOKS.black.poster;
  }

  /* ---------- CHANGE PRODUCTS BY COLOR ---------- */

  function changeProducts(color) {
    const look = LOOKS[color];

    if (!look) return;

    ITEMS.length = 0;

    ITEMS.push(
      ...look.products.map((item) => ({
        ...item,
        brand: 'DRIPTIDE',
        size: 'M',
        color: '#dcdcd9',
        x: 48,
        y: 46
      }))
    );

    renderList();
    renderDots();
    renderFoot();

    if (ITEMS.length) {
      mark(ITEMS[0].id);
    }

    initReveal();
  }

  /* ---------- CHANGE POSTER IMAGE ---------- */

  function changeLook(color) {
    if (
      imageChanging ||
      !LOOKS[color] ||
      color === activeLook
    ) {
      return;
    }

    const current = $('#mcImg');
    const next = $('#mcImgNext');

    if (!current || !next) return;

    imageChanging = true;

    const preload = new Image();

    preload.onload = () => {

      // Load image into the hidden image layer
      next.src = LOOKS[color].poster;

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {

          // Crossfade images
          next.classList.add('is-visible');
          current.classList.remove('is-visible');

          // Update selected color
          activeLook = color;

          // Update products and dots
          changeProducts(color);

          // Update active swatch
          document.querySelectorAll(
            '.mc-swatches-vertical .mc-swatch'
          ).forEach((btn) => {

            const active =
              btn.dataset.look === color;

            btn.classList.toggle(
              'is-active',
              active
            );

            btn.setAttribute(
              'aria-pressed',
              String(active)
            );
          });

          // Swap image IDs after transition
          setTimeout(() => {

            current.id = 'mcImgNext';
            next.id = 'mcImg';

            imageChanging = false;

          }, 1100);

        });
      });
    };

    preload.onerror = () => {
      imageChanging = false;

      console.error(
        'Image not found:',
        LOOKS[color].poster
      );
    };

    // IMPORTANT: use poster path, not the whole LOOKS object
    preload.src = LOOKS[color].poster;
  }

  /* ---------- RENDER DOTS ---------- */

  function renderDots() {
    const dots = $('#mcDots');

    if (!dots) return;

    dots.innerHTML = ITEMS.map((it, i) => `
      <button
        class="mc-dot"
        type="button"
        data-id="${esc(it.id)}"
        style="
          --x:${it.x}%;
          --y:${it.y}%;
          --delay:${(i * 0.22).toFixed(2)}s
        "
        aria-label="${esc(it.name)}"
      >
        <span class="mc-tag">
          ${esc(it.name)}
        </span>
      </button>
    `).join('');
  }

  /* ---------- RENDER PRODUCT CARDS ---------- */

  function renderList() {
    const list = $('#mcList');

    if (!list) return;

    const count = $('#mcCount');

    if (count) {
      count.textContent = ITEMS.length + ' pieces';
    }

    list.innerHTML = ITEMS.map((it, i) => `
      <article
        class="mc-card"
        data-id="${esc(it.id)}"
        style="--d:${i}"
      >

        <div
          class="mc-thumb"
          data-id="${esc(it.id)}"
          style="
            background-color:${it.color};
            background-image:url('${it.img}');
          "
        ></div>

        <div class="mc-info">
          <span class="mc-brand">
            ${esc(it.brand)}
          </span>

          <h4>${esc(it.name)}</h4>

          <p>${money(it.price)}</p>
        </div>

        <button
          class="mc-plus"
          type="button"
          data-add="${esc(it.id)}"
          aria-label="Add ${esc(it.name)} to bag"
        >
          +
        </button>

      </article>
    `).join('');
  }

  /* ---------- RENDER BUNDLE TOTAL ---------- */

  function renderFoot() {
    const total = ITEMS.reduce(
      (sum, item) => sum + item.price,
      0
    );

    const discount = ITEMS.length >= BUNDLE_MIN;

    const was = $('#mcWas');
    const now = $('#mcNow');
    const note = $('#mcNote');

    if (!was || !now || !note) return;

    was.textContent = discount
      ? money(total)
      : '';

    now.textContent = money(
      discount
        ? total * (1 - BUNDLE_DISCOUNT)
        : total
    );

    note.textContent = discount
      ? 'Bundle of 3 or more saves 10%'
      : '';
  }

  /* ---------- DOTS AND CARDS SYNC ---------- */

  function mark(id) {
    document.querySelectorAll(
      '#moreComfort .mc-dot, #moreComfort .mc-card'
    ).forEach((el) => {

      el.classList.toggle(
        'is-active',
        el.dataset.id === id
      );

    });
  }

  function focusItem(id, scroll) {
    mark(id);

    if (!scroll) return;

    const card = document.querySelector(
      `#mcList .mc-card[data-id="${id}"]`
    );

    if (!card) return;

    if (isDesk()) {
      $('#mcList').scrollTo({
        top: card.offsetTop - 4,
        behavior: 'smooth'
      });
    } else {
      card.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }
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

      Object.assign(c.style, {
        position: 'fixed',
        left: r.left + 'px',
        top: r.top + 'px',
        width: r.width + 'px',
        height: r.height + 'px',
        background: getComputedStyle(el).backgroundColor,
        borderRadius: '10px',
        zIndex: 9999,
        pointerEvents: 'none',
        boxShadow: '0 12px 30px rgba(0,0,0,.25)',
        transition:
          'transform .9s cubic-bezier(.55,0,.25,1), opacity .9s'
      });

      document.body.appendChild(c);

      requestAnimationFrame(() => {

        const dx =
          t.left + t.width / 2 -
          (r.left + r.width / 2);

        const dy =
          t.top + t.height / 2 -
          (r.top + r.height / 2);

        c.style.transform =
          `translate(${dx}px,${dy}px) scale(.12)`;

        c.style.opacity = '.2';
      });

      setTimeout(() => {
        c.remove();
        resolve();
      }, 950);

    });
  }

  const fly = (el) =>
    D.fly ? D.fly(el) : flyFallback(el);

  const addToBag = (it) => {
    if (D.addItem) {
      D.addItem(
        {
          id: it.id,
          name: it.name,
          price: it.price,
          img: it.img,
          color: 'Default'
        },
        it.size
      );
    }
  };

  const openBag = () => {
    if (D.openCart) D.openCart();
  };

  const setStatus = (msg) => {
    const status = $('#mcStatus');

    if (status) {
      status.textContent = msg;
    }
  };

  /* ---------- ADD SINGLE PRODUCT ---------- */

  function addOne(id) {
    const it = ITEMS.find(
      (item) => item.id === id
    );

    if (!it || busy) return;

    busy = true;

    const thumb = document.querySelector(
      `#mcList .mc-thumb[data-id="${id}"]`
    );

    fly(thumb).then(() => {

      addToBag(it);

      busy = false;

      setStatus(
        `${it.name} bag mein add ho gaya`
      );

      openBag();

    });
  }

  /* ---------- ADD FULL LOOK ---------- */

  function addBundle() {
    if (busy) return;

    busy = true;

    const btn = $('#mcAdd');

    if (!btn) {
      busy = false;
      return;
    }

    btn.disabled = true;

    setStatus('');

    const thumbs = ITEMS
      .map((it) =>
        document.querySelector(
          `#mcList .mc-thumb[data-id="${it.id}"]`
        )
      )
      .filter(Boolean);

    thumbs.forEach((thumb, i) => {
      setTimeout(() => fly(thumb), i * 160);
    });

    setTimeout(() => {

      ITEMS.forEach(addToBag);

      busy = false;
      btn.disabled = false;

      setStatus(
        'Full look bag mein add ho gaya'
      );

      openBag();

    }, thumbs.length * 160 + 950);
  }

  /* ---------- EVENT LISTENERS ---------- */

  function bindEvents() {

    const dots = $('#mcDots');
    const list = $('#mcList');
    const addButton = $('#mcAdd');
    const swatches = $('.mc-swatches-vertical');

    if (dots) {

      dots.addEventListener('click', (e) => {

        const dot = e.target.closest('.mc-dot');

        if (dot) {
          focusItem(dot.dataset.id, true);
        }

      });

      dots.addEventListener('mouseover', (e) => {

        const dot = e.target.closest('.mc-dot');

        if (dot && isDesk()) {
          mark(dot.dataset.id);
        }

      });
    }

    if (list) {

      list.addEventListener('click', (e) => {

        const plus = e.target.closest('[data-add]');

        if (plus) {
          return addOne(plus.dataset.add);
        }

        const card = e.target.closest('.mc-card');

        if (card) {
          focusItem(card.dataset.id, false);
        }

      });
    }

    if (addButton) {
      addButton.addEventListener('click', addBundle);
    }

    // COLOR SWATCHES
    if (swatches) {

      swatches.addEventListener('click', (e) => {

        const swatch = e.target.closest(
          '.mc-swatch[data-look]'
        );

        if (!swatch || !swatches.contains(swatch)) {
          return;
        }

        changeLook(swatch.dataset.look);

      });

    }
  }

  /* ---------- CARD REVEAL ---------- */

  function initReveal() {

    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll(
        '#moreComfort .mc-card'
      ).forEach((el) => el.classList.add('in'));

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

    document.querySelectorAll(
      '#moreComfort .mc-card'
    ).forEach((el) => io.observe(el));
  }

  /* ---------- INITIALIZE SECTION ---------- */

  function initMoreComfort() {

    if (!$('#moreComfort')) return;

    loadPoster();

    renderDots();
    renderList();
    renderFoot();

    bindEvents();

    initReveal();

    if (ITEMS.length) {
      mark(ITEMS[0].id);
    }
  }

  Object.assign(D, {
    initMoreComfort
  });

})();
