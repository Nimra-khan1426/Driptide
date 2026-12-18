/* ==========================================================
   CART — bag drawer, localStorage, fly-to-bag animation
   ========================================================== */

(function () {
  'use strict';
  const D = (window.Driptide = window.Driptide || {});
  const { LOOKS, $, money, bgStyle, toast } = D;
const STORAGE_KEY = 'driptide-cart-v2';

let cart = [];
try { cart = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch (e) {}

let cartBtn, cartCount, drawer, scrim;

function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch (e) {}
}

function addToCart(l, it, size, ci) {
  const col = l.colors[ci];
  const key = l.id + it.role + '|' + size + '|' + ci;
  const found = cart.find((c) => c.key === key);

  if (found) found.qty++;
  else
    cart.push({
      key,
      lid: l.id,
      role: it.role,
      ci,
      name: it.name,
      price: it.price,
      size,
      color: col.name,
      qty: 1,
    });

  save();
  renderCart();
}
/* Simple product (New Drop cards) bag mein daalna — same cart, same drawer */
function addItem(p, size) {
  const key = 'p:' + p.id + '|' + size;
  const found = cart.find((c) => c.key === key);
  if (found) found.qty++;
  else
    cart.push({
      key,
      lid: -1,
      role: 't',
      ci: 0,
      name: p.name,
      price: p.price,
      size,
      color: p.color,
      media: p.img,
      qty: 1,
    });
  save();
  renderCart();
}

function renderCart() {
  const n = cart.reduce((a, c) => a + c.qty, 0);
  const total = cart.reduce((a, c) => a + c.qty * c.price, 0);

  cartCount.textContent = n;
  $('#dCount').textContent = n ? `(${n})` : '';
  $('#dTotal').textContent = money(total);
  $('#checkout').disabled = !n;

  $('#dList').innerHTML = n
    ? cart
        .map((c) => {
          const l = LOOKS[c.lid];
          const u =
            c.media && !/\.(mp4|webm|mov)$/i.test(c.media)
              ? `url('${c.media}')`
              : c.lid >= 0
              ? `url('${(l.colors[c.ci] || {}).img || l.img}')`
              : 'none';
          return `
    <div class="ci-row">
      <div class="thumb" style="${bgStyle(c.role, u)}"></div>
      <div><h5>${c.name}</h5><small>${c.color} · Size ${c.size}</small>
        <div class="qty"><button data-act="dec" data-key="${c.key}" aria-label="Less">−</button><span>${c.qty}</span><button data-act="inc" data-key="${c.key}" aria-label="More">+</button></div></div>
      <div class="ci-right"><b>${money(c.price * c.qty)}</b><button class="rm" data-act="rm" data-key="${c.key}">Remove</button></div>
    </div>`;
        })
        .join('')
    : `<div class="empty"><div>Your bag is empty.<br>Open a look and add the full outfit.</div></div>`;
}

function bump() {
  cartCount.classList.remove('bump');
  void cartCount.offsetWidth;
  cartCount.classList.add('bump');
}

function isCartOpen() {
  return drawer.classList.contains('open');
}

function openCart() {
  drawer.classList.add('open');
  scrim.classList.add('open');
  document.documentElement.classList.add('lock');
  document.body.classList.add('lock');
  drawer.setAttribute('aria-hidden', 'false');
}

function closeCart() {
  drawer.classList.remove('open');
  scrim.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');

  // Page lock tab tak rakho jab tak koi aur overlay khula ho
  if (!$('#nav').classList.contains('open') && !$('#look').classList.contains('open')) {
    document.documentElement.classList.remove('lock');
    document.body.classList.remove('lock');
  }
}

/* Image ko bag button ki taraf udata hai */
function fly(el) {
  return new Promise((resolve) => {
    const r = el.getBoundingClientRect();
    const t = cartBtn.getBoundingClientRect();
    const cs = getComputedStyle(el);

    const c = document.createElement('div');
    c.className = 'fly';

    Object.assign(c.style, {
      left: r.left + 'px',
      top: r.top + 'px',
      width: r.width + 'px',
      height: r.height + 'px',
      backgroundImage: cs.backgroundImage,
      backgroundSize: cs.backgroundSize,
      backgroundPosition: cs.backgroundPosition,
      backgroundRepeat: 'no-repeat',
      backgroundColor: '#3a3d42',

    });

    document.body.appendChild(c);

    const dx = t.left + t.width / 2 - (r.left + r.width / 2);
    const dy = t.top + t.height / 2 - (r.top + r.height / 2);

    const animation = c.animate(
      [
        { transform: 'translate(0,0) scale(1)', opacity: 1 },
        {
          transform: `translate(${dx * 0.45}px,${dy * 0.45 - 90}px) scale(.62)`,
          opacity: 1,
          offset: 0.5,
        },
        { transform: `translate(${dx}px,${dy}px) scale(.08)`, opacity: 0.25 },
      ],
      { duration: 950, easing: 'cubic-bezier(.55,0,.25,1)' }
    );

    animation.onfinish = () => {
      c.remove();
      bump();
      resolve();
    };
  });
}

function initCart() {
  cartBtn = $('#cartBtn');
  cartCount = $('#cartCount');
  drawer = $('#drawer');
  scrim = $('#scrim');

  $('#dList').addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const c = cart.find((x) => x.key === b.dataset.key);
    if (!c) return;
    if (b.dataset.act === 'inc') c.qty++;
    if (b.dataset.act === 'dec') c.qty--;
    if (b.dataset.act === 'rm' || c.qty <= 0) cart = cart.filter((x) => x !== c);
    save();
    renderCart();
  });

  cartBtn.addEventListener('click', openCart);
  $('#dClose').addEventListener('click', closeCart);
  scrim.addEventListener('click', closeCart);
  $('#checkout').addEventListener('click', () =>
    toast('Demo checkout — payment yahan connect karein')
  );

  renderCart();
}

  Object.assign(D, { addToCart,addItem, isCartOpen, openCart, closeCart, fly, initCart });
})();
