/* ==========================================================
   NEW DROP — product cards
   - Heart        -> wishlist (localStorage)
   - Quick add    -> size chooser khulta hai
   - Swatch       -> colour select (image bhi badal sakti hai)
   - Size chip    -> selected colour ke saath cart mein add + fly + bag drawer
   - Card click   -> us product ka PDP khulta hai (selected colour ke saath)
   ========================================================== */
(function () {
  'use strict';
  const D = (window.Driptide = window.Driptide || {});
  const { $, money } = D;

  const PRODUCTS = [
    {
      id: 'transit-coat', name: 'The Transit Coat', price: 188,
      img: 'images/drop/transit-graphite.jpg',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Graphite', hex: '#3b3b3f', img: 'images/drop/transit-graphite.jpg' },
        { name: 'Beige',    hex: '#d7cbbb', img: 'images/drop/transit-beige.jpg' }
      ]
    },
    {
      id: 'form-jacket', name: 'The Form Jacket', price: 128,
      img: 'images/drop/jacket-blue.jpg',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Storm blue', hex: '#031b39', img: 'images/drop/jacket-blue.jpg' },
        { name: 'Black',      hex: '#151515', img: 'images/drop/jacket-black.jpg' }
      ]
    },
    {
      id: 'weight-tee', name: 'The Weight Tee', price: 42,
      img: 'images/drop/tee-black.jpg',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'black', hex: '#0b0b0b', img: 'images/drop/tee-black.jpg' },
        { name: 'blue',  hex: '#0e0851', img: 'images/drop/tee-blue.jpg' }
      ]
    },
    {
      id: 'off-duty-sweat', name: 'The Off-Duty Sweat', price: 84,
      img: 'images/drop/sweat-beige.jpg',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: [
        { name: 'Slate', hex: '#d2dae3', img: 'images/drop/sweat-beige.jpg' },
        { name: 'Cream', hex: '#311002', img: 'images/drop/sweat-mehroon.jpg' }
      ]
    }
  ];

  // Har product ka selected colour (swatch click par update hota hai)
  const selected = PRODUCTS.map((p) => p.colors[0]);
  const selectedIdx = PRODUCTS.map(() => 0);

  const WISH_KEY = 'driptide-drop-wish';
  const HEART =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>';

  let wish = new Set();
  try { wish = new Set(JSON.parse(localStorage.getItem(WISH_KEY) || '[]')); } catch (e) {}
  const saveWish = () => { try { localStorage.setItem(WISH_KEY, JSON.stringify([...wish])); } catch (e) {} };

  function cardHTML(p, i) {
    const saved = wish.has(p.id);
    const swatches = p.colors
      .map((c, k) => `<button class="pc-swatch${k === 0 ? ' on' : ''}" data-swatch="${i}" data-k="${k}" style="--c:${c.hex}" aria-label="${c.name}" title="${c.name}"></button>`)
      .join('');

    return `
  <article class="pc reveal" style="--d:${i % 4}" data-card="${i}">
    <div class="pc-media" data-img="${i}">
      <img class="pc-product-img" src="${p.img}" alt="${p.name}">
      <button class="pc-wish${saved ? ' on' : ''}" data-wish="${i}" aria-pressed="${saved}" aria-label="Save ${p.name}">${HEART}</button>
      <button class="pc-quick" data-quick="${i}" aria-expanded="false">Quick add</button>
      <div class="pc-sizes" role="group" aria-label="Choose size">
        <div class="pc-sizes-top"><span>Choose size</span><button class="pc-x" data-close="${i}" aria-label="Close">×</button></div>
        <div class="pc-chips">
          ${p.sizes.map((s) => `<button class="pc-chip" data-size="${i}" data-s="${s}">${s}</button>`).join('')}
        </div>
      </div>
    </div>
    <div class="pc-info">
      <div class="pc-row"><h3>${p.name}</h3><b>${money(p.price)}</b></div>
      <div class="pc-swatches">${swatches}</div>
    </div>
  </article>`;
  }

  function toggleWish(i) {
    const p = PRODUCTS[i];
    const on = !wish.has(p.id);
    on ? wish.add(p.id) : wish.delete(p.id);
    saveWish();
    document.querySelectorAll(`[data-wish="${i}"]`).forEach((b) => {
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    D.toast && D.toast(on ? p.name + ' saved' : 'Removed from wishlist');
  }

  function setSizing(i, open) {
    const card = document.querySelector(`[data-card="${i}"]`);
    if (!card) return;
    card.classList.toggle('sizing', open);
    card.querySelector('.pc-quick').setAttribute('aria-expanded', String(open));
  }

  function pickSwatch(i, k, sw) {
    const p = PRODUCTS[i];
    const col = p.colors[k];
    selected[i] = col;
    selectedIdx[i] = k;

    sw.parentElement.querySelectorAll('.pc-swatch')
      .forEach((b) => b.classList.toggle('on', b === sw));

    const media = document.querySelector(`[data-img="${i}"]`);
    const img = media.querySelector('.pc-product-img');

    media.classList.add('slide');
    setTimeout(() => {
      img.src = col.img || p.img;
      media.classList.remove('slide');
    }, 350);
  }

  async function addFromSize(i, size, btn) {
    const p = PRODUCTS[i];
    const col = selected[i];
    const media = btn.closest('.pc-media');
    setSizing(i, false);

    D.addItem({ id: p.id, name: p.name, price: p.price, color: col.name, img: col.img || p.img }, size);
    D.toast && D.toast(p.name + ' (' + col.name + ', ' + size + ') added to bag');

    await D.fly(media);
    D.openCart();
  }

   function setVtOrigin(x, y) {
    try {
      sessionStorage.setItem('driptide-vt', JSON.stringify({ x, y }));
    } catch (e) {}
  }

  function openPdp(i, x, y) {
    const p = PRODUCTS[i];
    setVtOrigin(x, y);
    location.href = `pdp.html?id=${encodeURIComponent(p.id)}&c=${selectedIdx[i]}`;
  }
  function onGridClick(e) {
    const w = e.target.closest('[data-wish]');
    if (w) { e.stopPropagation(); toggleWish(+w.dataset.wish); return; }

    const q = e.target.closest('[data-quick]');
    if (q) {
      const i = +q.dataset.quick;
      const open = !q.closest('.pc').classList.contains('sizing');
      PRODUCTS.forEach((_, k) => { if (k !== i) setSizing(k, false); });
      setSizing(i, open);
      return;
    }

    const c = e.target.closest('[data-close]');
    if (c) { setSizing(+c.dataset.close, false); return; }

    const sw = e.target.closest('[data-swatch]');
    if (sw) { pickSwatch(+sw.dataset.swatch, +sw.dataset.k, sw); return; }

    const s = e.target.closest('[data-size]');
    if (s) { addFromSize(+s.dataset.size, s.dataset.s, s); return; }

    if (e.target.closest('.pc-sizes')) return;

    // Baaki jagah click (image ya naam) -> PDP
       const card = e.target.closest('[data-card]');
    if (card) {
      const hasPoint = e.clientX || e.clientY;
      const x = hasPoint ? e.clientX : window.innerWidth / 2;
      const y = hasPoint ? e.clientY : window.innerHeight / 2;
      openPdp(+card.dataset.card, x, y);
    
    }
  }

  function initNewDrop() {
    const grid = $('#ndGrid');
    if (!grid) return;
    grid.innerHTML = PRODUCTS.map(cardHTML).join('');
    grid.addEventListener('click', onGridClick);
  }

   Object.assign(D, { initNewDrop, setVtOrigin });
})();