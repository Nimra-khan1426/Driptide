/* ==========================================================
   PDP — product detail logic
   Color / size / gallery / tabs / zoom / wishlist / add to bag
   Related cards newdrop.js (#ndGrid) khud bharta hai
   Circle reveal: View Transitions API (pagereveal)
   ========================================================== */

(function () {
  'use strict';

  const D = (window.Driptide = window.Driptide || {});

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const money = (n) => '$' + Number(n).toFixed(2);
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));

  const ICONS = {
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 6h12v10H2zM14 10h4l3 3v3h-7"/><circle cx="6" cy="17.5" r="1.5"/><circle cx="17" cy="17.5" r="1.5"/></svg>',
    return: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/></svg>'
  };

  let P = null;
  let st = { c: 0, g: 0, s: null, tab: 'details' };

  const cur = () => P.colors[st.c];
  const stars = (r) => {
    const full = Math.round(r);
    return '★'.repeat(full) + '☆'.repeat(5 - full);
  };

  /* ---------- CIRCLE REVEAL (naye page par) ----------
     Index par click wali jagah sessionStorage mein hoti hai.
     Yahan naya page usi circle ke andar khulta hai. */

  window.addEventListener('pagereveal', (e) => {
    if (!e.viewTransition) return;

    let origin = null;
    try {
      origin = JSON.parse(sessionStorage.getItem('driptide-vt') || 'null');
      sessionStorage.removeItem('driptide-vt');
    } catch (err) {}

    if (!origin) return;

    const root = document.documentElement;
    root.style.setProperty('--vt-x', origin.x + 'px');
    root.style.setProperty('--vt-y', origin.y + 'px');
    root.classList.add('vt-circle');

    const clear = () => root.classList.remove('vt-circle');
    e.viewTransition.finished.then(clear, clear);
  });

  /* ---------- RENDER ---------- */

  function renderInfo() {
    document.title = `${P.name} | DRIPTIDE`;

    const badge = $('#pdpBadge');
    if (badge) {
      badge.textContent = P.badge;
      badge.style.display = P.badge ? '' : 'none';
    }

    $('#pdpTitle').textContent = P.name;
    $('#pdpStars').textContent = stars(P.rating);
    $('#pdpRating').textContent = `${P.rating.toFixed(1)} (${P.reviews} reviews)`;
    $('#pdpPrice').textContent = money(P.price);

    const was = $('#pdpWas');
    const off = $('#pdpOff');
    was.textContent = P.was ? money(P.was) : '';
    was.style.display = P.was ? '' : 'none';
    off.textContent = P.off || '';
    off.style.display = P.off ? '' : 'none';

    $('#pdpDesc').textContent = P.desc;

    $('#pdpFeats').innerHTML = P.features
      .map((f) => `
        <div class="pdp-feat">
          ${ICONS[f.icon] || ''}
          <div><b>${esc(f.title)}</b><small>${esc(f.sub)}</small></div>
        </div>`)
      .join('');
          const mp = $('#pdpMPrice');
    if (mp) mp.textContent = money(P.price);
  }

  function renderColors() {
    $('#pdpColorName').textContent = cur().name;
    $('#pdpSwatches').innerHTML = P.colors
      .map((c, i) => `
        <button class="pdp-sw${i === st.c ? ' on' : ''}" type="button"
          data-c="${i}" style="--c:${c.hex}"
          aria-label="${esc(c.name)}" title="${esc(c.name)}"
          aria-pressed="${i === st.c}"></button>`)
      .join('');
  }

  function renderSizes() {
    $('#pdpSizeLabel').textContent = st.s || 'Select';
    $('#pdpSizes').innerHTML = P.sizes
      .map((s) => `
        <button class="pdp-size${s === st.s ? ' on' : ''}" type="button"
          data-s="${s}" aria-pressed="${s === st.s}">${s}</button>`)
      .join('');
  }

  function renderThumbs() {
    $('#pdpThumbs').innerHTML = cur().images
      .map((src, i) => `
        <button class="pdp-thumb${i === st.g ? ' on' : ''}" type="button"
          data-g="${i}" aria-label="View ${i + 1}">
          <img src="${src}" alt="">
        </button>`)
      .join('');
  }

  function setMain(src) {
    const img = $('#pdpMainImg');
    if (img.getAttribute('src') === src) return;

    if (!img.getAttribute('src')) {
      img.src = src;
      return;
    }

    img.classList.add('swap');
    setTimeout(() => {
      img.src = src;
      img.classList.remove('swap');
    }, 180);
  }

  function renderGallery() {
    renderThumbs();
    setMain(cur().images[st.g]);
  }

  function renderTabs() {
    $('#pdpTabs').innerHTML = P.tabs
      .map((t) => `
        <button class="pdp-tab${t.key === st.tab ? ' on' : ''}" type="button"
          data-tab="${t.key}" role="tab" aria-selected="${t.key === st.tab}">${esc(t.label)}</button>`)
      .join('');

    const t = P.tabs.find((x) => x.key === st.tab) || P.tabs[0];
    $('#pdpTabBody').innerHTML =
      `<p>${esc(t.text)}</p>` +
      (t.bullets && t.bullets.length
        ? `<ul>${t.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>`
        : '');
  }

  function renderDetailImg() {
    const img = $('#pdpDetailImg');
    if (!img) return;
    img.src = cur().images[1] || cur().images[0];
    img.alt = P.name;
  }

  function renderAll() {
    renderInfo();
    renderColors();
    renderSizes();
    renderGallery();
    renderTabs();
    renderDetailImg();
  }

  /* ---------- ACTIONS ---------- */

  function setColor(i) {
    if (i === st.c) return;
    st.c = i;
    st.g = 0;
    renderColors();
    renderGallery();
    renderDetailImg();
  }

  function setSize(s) {
    st.s = s;
    showErr('');
    renderSizes();
  }

  function setGallery(i) {
    st.g = i;
    $$('#pdpThumbs .pdp-thumb').forEach((b, k) => b.classList.toggle('on', k === i));
    setMain(cur().images[i]);
  }

  function setTab(key) {
    st.tab = key;
    renderTabs();
  }

  function showErr(msg) {
    const el = $('#pdpSizeErr');
    if (el) el.textContent = msg;
  }

  function addToBag() {
    if (!st.s) {
      showErr('Pehle size select karein');
      const box = $('#pdpSizes');
      box.classList.remove('shake');
      void box.offsetWidth;
      box.classList.add('shake');
      return;
    }

    const c = cur();
    const item = {
      id: `${P.id}-${c.id}`,
      name: P.name,
      price: P.price,
      img: c.images[0],
      color: c.name
    };

    const btn = $('#pdpAdd');
    const imgEl = $('#pdpMainImg');
    btn.disabled = true;

    const done = () => {
      if (D.addItem) D.addItem(item, st.s);
      btn.disabled = false;
      if (D.openCart) D.openCart();
    };

    if (D.fly) {
      Promise.resolve(D.fly(imgEl)).then(done);
    } else {
      done();
    }
  }

  function toggleZoom() {
    const main = $('#pdpMain');
    main.classList.toggle('zoomed');
    if (!main.classList.contains('zoomed')) {
      $('#pdpMainImg').style.transformOrigin = '';
    }
  }

  function moveZoom(e) {
    const main = $('#pdpMain');
    if (!main.classList.contains('zoomed')) return;
    const r = main.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    $('#pdpMainImg').style.transformOrigin = `${x}% ${y}%`;
  }

  function scrollThumbs(dir) {
    const box = $('#pdpThumbs');
    box.scrollBy({ top: dir * 110, left: dir * 110, behavior: 'smooth' });
  }
    function setWish(on) {
    [$('#pdpWish'), $('#pdpMHeart')].forEach((b) => {
      if (!b) return;
      b.setAttribute('aria-pressed', String(on));
      b.classList.toggle('on', on);
    });
  }

  /* ---------- EVENTS ---------- */

  function bindEvents() {
    const root = $('#pdp');
    if (!root) return;

    root.addEventListener('click', (e) => {
      const t = e.target;

      const sw = t.closest('[data-c]');
      if (sw) return setColor(Number(sw.dataset.c));

      const sz = t.closest('[data-s]');
      if (sz) return setSize(sz.dataset.s);

      const th = t.closest('[data-g]');
      if (th) return setGallery(Number(th.dataset.g));

      const tab = t.closest('[data-tab]');
      if (tab) return setTab(tab.dataset.tab);
      if (t.closest('#pdpBack')) {
  if (document.referrer &&
      new URL(document.referrer).origin === location.origin) {
    location.href = document.referrer;
  } else {
    location.href = 'index.html';
  }
  return;
}

      if (t.closest('#pdpMHeart')) {
        return setWish($('#pdpMHeart').getAttribute('aria-pressed') !== 'true');
      }
      if (t.closest('#pdpAdd')) return addToBag();

      if (t.closest('#pdpWish')) {
        const w = $('#pdpWish');
        const on = w.getAttribute('aria-pressed') !== 'true';
        w.setAttribute('aria-pressed', String(on));
        w.classList.toggle('on', on);
        return;
      }

      if (t.closest('#pdpZoom') || t.closest('#pdpMainImg')) return toggleZoom();
      if (t.closest('#pdpUp')) return scrollThumbs(-1);
      if (t.closest('#pdpDown')) return scrollThumbs(1);
    });

    const main = $('#pdpMain');
    if (main) main.addEventListener('mousemove', moveZoom);
  }

  /* ---------- INIT ---------- */

  function initPdp() {
    if (!$('#pdp')) return;

    const params = new URLSearchParams(location.search);
    const id = params.get('id');
    P = D.PRODUCTS.find((p) => p.id === id) || D.PRODUCTS[0];

    const c = Number(params.get('c'));
    const colorIndex = Number.isInteger(c) && P.colors[c] ? c : 0;

    st = {
      c: colorIndex,
      g: 0,
      s: P.defaultSize,
      tab: P.tabs[0].key
    };

    bindEvents();

    try {
      renderAll();
    } catch (err) {
      console.error('renderAll mein error:', err);
    }
  }

  Object.assign(D, { initPdp });
})();