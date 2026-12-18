/* ==========================================================
   LOOK DETAIL — full outfit overlay (colors, sizes, add to bag)
   ========================================================== */

(function () {
  'use strict';
  const D = (window.Driptide = window.Driptide || {});
  const { LOOKS, $, $$, money, shade, bgStyle, toast, addToCart, fly, openCart, closeCart, isCartOpen } = D;
const VIEWS = [['Full', 1, 0.5], ['Top', 2.1, 0.24], ['Bottom', 1.9, 0.68], ['Shoes', 3.3, 0.95]];

let look, panel, hdr;
let st = { i: 0, c: 0, v: 0 };

const isLookOpen = () => look.classList.contains('open');

function gtStyle(v) {
  if (v[1] === 1) return 'background-image:var(--gi);background-size:auto 100%;background-position:50% 50%';
  const z = v[1];
  const p = Math.min(1, Math.max(0, (v[2] - 1 / (2 * z)) / (1 - 1 / z))) * 100;
  return `background-image:var(--gi);background-size:auto ${z * 100}%;background-position:50% ${p}%`;
}

function paintStage() {
  const l = LOOKS[st.i];
  const col = l.colors[st.c];
  const ex = st.v >= VIEWS.length ? l.extra[st.v - VIEWS.length] : null;
  const base = col.img || l.img;
  const src = ex || base;
  const img = $('#lImg');

  if (img.getAttribute('src') !== src) {
    // Purani transition layers hatao
    img.parentElement.querySelectorAll('.variant-old').forEach((old) => old.remove());

    // Purani image transition ke dauran dikhti rahe
    const old = img.cloneNode(true);
    old.removeAttribute('id');
    old.classList.remove('variant-in');
    old.classList.add('variant-old');

    const previousTransform = img.style.transform;
    old.style.transform =
      previousTransform && previousTransform !== 'none'
        ? `translateX(-50%) ${previousTransform}`
        : 'translateX(-50%)';

    img.parentElement.appendChild(old);

    // Nayi image dikhao
    img.src = src;
    img.classList.remove('variant-in');
    void img.offsetWidth;
    img.classList.add('variant-in');

    old.addEventListener('animationend', () => old.remove(), { once: true });
  }

  let tr = 'none';
  if (!ex && st.v > 0) {
    const [, z, fy] = VIEWS[st.v];
    img.style.transformOrigin = `50% ${fy * 100}%`;
    tr = `translateY(${(0.5 - fy) * 100}%) scale(${z})`;
  }
  img.style.transform = tr;

  look.style.setProperty('--gi', `url('${base}')`);
  look.style.setProperty('--stage', shade(col.hex, 0.42));
  hdr.style.setProperty('--hdr-stage', shade(col.hex, 0.42));
  $('#lColor').textContent = col.name;
  $$('#lGal .gt').forEach((b, k) => b.classList.toggle('on', k === st.v));
  $$('#lSw .sw').forEach((b, k) => b.classList.toggle('on', k === st.c));
}

function renderLook(i) {
  const l = LOOKS[i];
  st = { i, c: 0, v: 0 };

  $('#lFit').textContent = l.fit;
  $('#lFabric').textContent = l.fabric;
  $('#lSeason').textContent = l.season;
  $('#lTag').textContent = l.cat;
  $('#lName').textContent = l.name;
  $('#lDesc').textContent = l.desc;
  $('#lPieceCount').textContent = l.items.length + ' pieces';
  $('#lTotal').textContent = money(l.items.reduce((a, x) => a + x.price, 0));

  $('#lGal').innerHTML =
    VIEWS.map(
      (v, k) => `<button class="gt" data-v="${k}" style="${gtStyle(v)}" aria-label="${v[0]} view"></button>`
    ).join('') +
    l.extra
      .map(
        (x, j) =>
          `<button class="gt" data-v="${VIEWS.length + j}" style="background-image:url('${x}');background-size:cover;background-position:center" aria-label="Photo ${j + 1}"></button>`
      )
      .join('');

  $('#lSw').innerHTML = l.colors
    .map(
      (c, k) =>
        `<button class="sw" data-c="${k}" style="--c:${c.hex}" aria-label="${c.name}" title="${c.name}"></button>`
    )
    .join('');

  $('#lItems').innerHTML = l.items
    .map(
      (it, k) => `
    <div class="piece rv" style="--d:${k + 5}" data-k="${k}">
      <div class="thumb" style="${bgStyle(it.role)}"></div>
      <div><span class="ptype">${it.type}</span><h4>${it.name}</h4>
        <div class="sizes">${it.sizes
          .map((s, j) => `<button class="size${j === 1 ? ' on' : ''}" data-size="${s}">${s}</button>`)
          .join('')}</div></div>
      <div class="pbuy"><b>${money(it.price)}</b><button class="add" data-add="${k}" aria-label="Add ${it.name} to bag">+</button></div>
    </div>`
    )
    .join('');

  paintStage();
}

function openLook(i, x, y) {
  renderLook(i);

  look.style.setProperty('--ox', x + 'px');
  look.style.setProperty('--oy', y + 'px');
  hdr.style.setProperty('--ox', x + 'px');
  hdr.style.setProperty('--oy', y + 'px');
  look.style.setProperty('--base', '.55s');

  look.scrollTop = 0;
  panel.scrollTop = 0;

  look.classList.remove('changing');
  look.classList.add('open');
  look.setAttribute('aria-hidden', 'false');

  document.body.classList.add('look-open', 'lock');
}

function closeLook() {
  look.classList.remove('open');
  look.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('look-open', 'lock');
}

function switchLook(d) {
  look.classList.add('changing');
  setTimeout(() => {
    renderLook((st.i + d + LOOKS.length) % LOOKS.length);
    look.style.setProperty('--base', '.1s');
    look.scrollTop = 0;
    panel.scrollTop = 0;
    requestAnimationFrame(() => look.classList.remove('changing'));
  }, 300);
}

function initLookDetail() {
  look = $('#look');
  panel = $('#panel');
  hdr = $('#hdr');

  // Hero model ya collection card par click -> look kholo
  document.addEventListener('click', (e) => {
    const m = e.target.closest('.model,.card');
    if (!m) return;
    const r = m.getBoundingClientRect();
    openLook(+m.dataset.i, e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2);
  });

  $('#lGal').addEventListener('click', (e) => {
    const b = e.target.closest('.gt');
    if (b) { st.v = +b.dataset.v; paintStage(); }
  });

  $('#lSw').addEventListener('click', (e) => {
    const b = e.target.closest('.sw');
    if (b) { st.c = +b.dataset.c; paintStage(); }
  });

  $('#closeLook').addEventListener('click', closeLook);
  $('#prevLook').addEventListener('click', () => switchLook(-1));
  $('#nextLook').addEventListener('click', () => switchLook(1));

  // Size choose karna / single piece add karna
  $('#lItems').addEventListener('click', async (e) => {
    const s = e.target.closest('.size');
    if (s) {
      $$('.size', s.parentNode).forEach((x) => x.classList.toggle('on', x === s));
      return;
    }

    const a = e.target.closest('.add');
    if (!a) return;

    const piece = a.closest('.piece');
    const l = LOOKS[st.i];
    const it = l.items[+a.dataset.add];

    addToCart(l, it, $('.size.on', piece).dataset.size, st.c);
    toast(it.name + ' added to bag');

    await fly($('.thumb', piece));
    openCart();
  });

  // Poora look add karna
  $('#addFull').addEventListener('click', async () => {
    const l = LOOKS[st.i];
    const c = st.c;
    const flights = [];

    $$('#lItems .piece').forEach((p, k) => {
      flights.push(
        new Promise((resolve) => {
          setTimeout(async () => {
            addToCart(l, l.items[k], $('.size.on', p).dataset.size, c);
            await fly($('.thumb', p));
            resolve();
          }, k * 250);
        })
      );
    });

    toast('Full look added — ' + l.name);
    await Promise.all(flights);
    openCart();
  });

  // Keyboard
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (isCartOpen()) closeCart();
      else if (isLookOpen()) closeLook();
    }
    if (isLookOpen() && !isCartOpen()) {
      if (e.key === 'ArrowRight') switchLook(1);
      if (e.key === 'ArrowLeft') switchLook(-1);
    }
  });
}

  Object.assign(D, { isLookOpen, openLook, closeLook, initLookDetail });
})();
