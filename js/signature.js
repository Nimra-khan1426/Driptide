/* ==========================================================
   SIGNATURE SERIES — "New Drops" carousel + collection page
   (Tailwind classes ki jagah ab normal CSS classes: css/signature.css)
   ========================================================== */

(function () {
  'use strict';
  const D = (window.Driptide = window.Driptide || {});
  const { PRODUCTS, COLLECTION_CATALOG, CATEGORY_META, COLOR_FILTER_OPTIONS } = D;
const ARROW_RIGHT = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m0 0l-6-6m6 6l-6 6" /></svg>`;
const ICON_HEART = `<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>`;
const ICON_BAG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>`;

const $ = (id) => document.getElementById(id);

/* ---------- state ---------- */
let activeIndex = 2;
let isAnimating = false;
let bagItems = [];
const wishlistIds = new Set();

const filterState = {
  collectionName: 'Colorblock Puffer',
  categories: new Set(['Men Fashion']),
  size: null,
  color: null,
  minPrice: 40,
  maxPrice: 450,
};

const getCircularIndex = (index) => {
  const total = PRODUCTS.length;
  return ((index % total) + total) % total;
};

/* ==========================================================
   Carousel
   ========================================================== */
function animateToIndex(newIndex) {
  const targetIndex = getCircularIndex(newIndex);
  if (targetIndex === activeIndex || isAnimating) return;

  const track = $('ndCarouselTrack');
  const firstRects = new Map();

  track.querySelectorAll('[data-product-id]').forEach((el) => {
    firstRects.set(el.dataset.productId, el.getBoundingClientRect());
  });

  activeIndex = targetIndex;
  renderCarousel();

  const slots = track.querySelectorAll('[data-product-id]');
  isAnimating = true;

  slots.forEach((el) => {
    const first = firstRects.get(el.dataset.productId);
    if (!first) return;
    const last = el.getBoundingClientRect();

    const dx = first.left + first.width / 2 - (last.left + last.width / 2);
    const dy = first.top + first.height / 2 - (last.top + last.height / 2);
    const scaleX = first.width / last.width;
    const scaleY = first.height / last.height;
    const isEdgeWrap = Math.abs(dx) > window.innerWidth * 0.58;

    el.style.transition = 'none';
    if (isEdgeWrap) {
      el.style.opacity = '0';
      el.style.transform = 'scale(0.92)';
    } else {
      el.style.transformOrigin = 'center center';
      el.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scaleX}, ${scaleY})`;
    }
  });

  track.getBoundingClientRect();

  requestAnimationFrame(() => {
    slots.forEach((el) => {
      el.style.transition =
        'transform 0.68s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.52s cubic-bezier(0.22, 1, 0.36, 1)';
      el.style.transform = 'translate3d(0, 0, 0) scale(1, 1)';
      el.style.opacity = '';
    });

    setTimeout(() => {
      slots.forEach((el) => {
        el.style.transition = '';
        el.style.transform = '';
        el.style.transformOrigin = '';
      });
      isAnimating = false;
    }, 700);
  });
}

function renderCarousel() {
  const track = $('ndCarouselTrack');
  track.innerHTML = '';

  [-2, -1, 0, 1, 2].forEach((offset) => {
    const productIdx = getCircularIndex(activeIndex + offset);
    const product = PRODUCTS[productIdx];
    const currentSwatch = product.swatches[0];
    const isCenter = offset === 0;
    const variant = isCenter ? 'center' : 'side';

    const slot = document.createElement('div');
    slot.dataset.productId = product.id;
    slot.className = `sig-slot sig-slot--${variant}`;

    if (!isCenter) {
      const topLabel = document.createElement('div');
      topLabel.className = 'sig-slot__label';
      topLabel.innerHTML = `<span>${product.collectionName}</span>`;
      slot.appendChild(topLabel);
    }

    const card = document.createElement('div');
    card.className = `sig-card sig-card--${variant}`;
    card.onclick = () => (isCenter ? openCollectionPage(productIdx) : animateToIndex(productIdx));

    const video = document.createElement('video');
    video.src = product.video;
    video.poster = currentSwatch.image;
    video.autoplay = true;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.className = 'sig-card__media';
    card.appendChild(video);

    if (isCenter) {
      const hint = document.createElement('div');
      hint.className = 'sig-card__hint';
      hint.textContent = `Explore Collection · ${product.collectionName}`;
      card.appendChild(hint);
    }

    slot.appendChild(card);

    if (isCenter) {
      const bar = document.createElement('div');
      bar.className = 'sig-slot__bar';
      bar.innerHTML = `<div class="sig-slot__bar-title"><h3>${product.collectionName}</h3></div>`;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sig-pill-btn';
      btn.innerHTML = `<span>See Collection</span>${ARROW_RIGHT}`;
      btn.onclick = (e) => {
        e.stopPropagation();
        openCollectionPage(productIdx);
      };

      bar.appendChild(btn);
      slot.appendChild(bar);
    }

    track.appendChild(slot);
  });
}

function initCarouselControls() {
  $('ndNextBtn').addEventListener('click', () => animateToIndex(activeIndex + 1));
  $('ndPrevBtn').addEventListener('click', () => animateToIndex(activeIndex - 1));

  const viewport = $('ndCarouselViewport');
  let dragStartX = 0;
  let isDragging = false;

  viewport.addEventListener('touchstart', (e) => {
    dragStartX = e.touches[0].clientX;
    isDragging = true;
  }, { passive: true });

  viewport.addEventListener('touchend', (e) => {
    if (!isDragging) return;
    const delta = dragStartX - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 40) animateToIndex(activeIndex + (delta > 0 ? 1 : -1));
    isDragging = false;
  });

  viewport.addEventListener('mousedown', (e) => {
    dragStartX = e.clientX;
    isDragging = true;
  });

  viewport.addEventListener('mouseup', (e) => {
    if (!isDragging) return;
    const delta = dragStartX - e.clientX;
    if (Math.abs(delta) > 50) animateToIndex(activeIndex + (delta > 0 ? 1 : -1));
    isDragging = false;
  });

  viewport.addEventListener('mouseleave', () => (isDragging = false));
}

/* ==========================================================
   Collection page (drops <-> collection)
   ========================================================== */
const section = () => $('signatureSeriesSection');

function openCollectionPage(productIdx) {
  const product = PRODUCTS[productIdx];
  filterState.collectionName = product.collectionName;

  $('bannerKicker').textContent = `NEW COLLECTION · ${product.collectionName}`;
  $('bannerTitle').textContent = `${product.title} & Signature Edit`;
  $('bannerSubtitle').textContent = product.description;
  $('collectionBreadcrumb').textContent = `Signature Series / ${product.collectionName}`;

  $('dropsScreen').classList.add('is-hidden');
  $('collectionView').classList.remove('is-hidden');
  section().scrollIntoView({ behavior: 'smooth' });

  initCollectionFiltersUI();
  renderCollectionGrid();
}

function navigateToDrops() {
  closeFilterDrawer();
  $('collectionView').classList.add('is-hidden');
  $('dropsScreen').classList.remove('is-hidden');
  section().scrollIntoView({ behavior: 'smooth' });
}

function openFilterDrawer() {
  $('filterDrawerBackdrop').classList.add('is-open');
  $('filterSidebarDrawer').classList.add('is-open');
}

function closeFilterDrawer() {
  $('filterDrawerBackdrop').classList.remove('is-open');
  $('filterSidebarDrawer').classList.remove('is-open');
}

function toggleFilterSection(bodyId, chevronId) {
  $(bodyId).classList.toggle('is-hidden');
  $(chevronId).classList.toggle('is-collapsed');
}

/* ==========================================================
   Filters
   ========================================================== */
function initCollectionFiltersUI() {
  $('catFilterBody').innerHTML = CATEGORY_META.map((cat) => {
    const checked = filterState.categories.has(cat.name);
    return `
      <label class="sig-check">
        <span class="sig-check__left">
          <input type="checkbox" ${checked ? 'checked' : ''} data-action="toggle-category" data-value="${cat.name}" />
          <span class="sig-check__name ${checked ? 'is-on' : ''}">${cat.name}</span>
        </span>
        <span class="sig-check__count">${cat.count}</span>
      </label>`;
  }).join('');

  $('sizeFilterBody').innerHTML = ['S', 'M', 'L', 'XL']
    .map((sz) => {
      const active = filterState.size === sz;
      return `<button type="button" class="sig-size-btn ${active ? 'is-on' : ''}" data-action="toggle-size" data-value="${sz}">${sz}</button>`;
    })
    .join('');

  $('selectedColorLabel').textContent = filterState.color || 'All';
  $('colorFilterSwatches').innerHTML = COLOR_FILTER_OPTIONS.map((c) => {
    const active = filterState.color === c.name;
    return `<button type="button" title="${c.name}" class="sig-swatch ${active ? 'is-on' : ''}" data-action="toggle-color" data-value="${c.name}" style="background-color:${c.hex};"></button>`;
  }).join('');
}

function toggleCategoryFilter(name) {
  filterState.categories.has(name) ? filterState.categories.delete(name) : filterState.categories.add(name);
  initCollectionFiltersUI();
  renderCollectionGrid();
}

function toggleSizeFilter(sz) {
  filterState.size = filterState.size === sz ? null : sz;
  initCollectionFiltersUI();
  renderCollectionGrid();
}

function toggleColorFilter(name) {
  filterState.color = filterState.color === name ? null : name;
  initCollectionFiltersUI();
  renderCollectionGrid();
}

function handlePriceSliderChange(val) {
  const maxVal = Number(val);
  filterState.maxPrice = maxVal;
  $('priceToInput').value = maxVal;
  const pct = Math.min(100, Math.max(0, ((maxVal - 40) / (450 - 40)) * 100));
  $('priceRangeFill').style.right = `${100 - pct}%`;
  $('priceThumbMax').style.left = `calc(${pct}% - 7px)`;
  $('priceThumbMax').style.right = 'auto';
  renderCollectionGrid();
}

function handlePriceInputChange() {
  const fromVal = Math.max(0, Number($('priceFromInput').value) || 0);
  const toVal = Math.max(fromVal, Number($('priceToInput').value) || 450);
  filterState.minPrice = fromVal;
  filterState.maxPrice = toVal;
  renderCollectionGrid();
}

function resetAllFilters() {
  filterState.categories.clear();
  filterState.size = null;
  filterState.color = null;
  filterState.minPrice = 40;
  filterState.maxPrice = 450;
  $('priceFromInput').value = 40;
  $('priceToInput').value = 450;
  $('priceRangeSlider').value = 450;
  $('priceRangeFill').style.right = '0%';
  $('priceThumbMax').style.left = 'auto';
  $('priceThumbMax').style.right = '0';
  initCollectionFiltersUI();
  renderCollectionGrid();
}

/* ==========================================================
   Products grid
   ========================================================== */
let toastTimer;
function showToast(msg) {
  const toast = $('toastNotification');
  $('toastMessage').textContent = msg;
  toast.classList.add('is-show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-show'), 2400);
}

function toggleWishlist(itemId) {
  if (wishlistIds.has(itemId)) {
    wishlistIds.delete(itemId);
    showToast('Removed from saved looks');
  } else {
    wishlistIds.add(itemId);
    showToast('Saved to wishlist');
  }
  renderCollectionGrid();
}

function addCatalogItemToBag(itemId) {
  const item = COLLECTION_CATALOG.find((p) => p.id === itemId);
  if (!item) return;

  const colorName = filterState.color || item.colors[0].name;
  const sizeName = filterState.size || 'M';
  const existing = bagItems.find((b) => b.id === item.id && b.color === colorName && b.size === sizeName);

  if (existing) {
    existing.qty += 1;
  } else {
    bagItems.push({ id: item.id, title: item.title, price: item.price, color: colorName, image: item.image, size: sizeName, qty: 1 });
  }

  // Doosre scripts is event ko sun kar apna bag update kar sakte hain
  window.dispatchEvent(new CustomEvent('nd:add-to-bag', { detail: { item, color: colorName, size: sizeName, bagItems } }));
  showToast(`Added ${item.title} (${sizeName}) to bag`);
}

function renderCollectionGrid() {
  const grid = $('collectionCatalogGrid');
  const chipsRow = $('activeChipsRow');
  const sortMode = $('sortSelect').value;

  const filtered = COLLECTION_CATALOG.filter((item) => {
    const activeCats = Array.from(filterState.categories).filter((c) => c !== 'Men Fashion');
    const catMatch = activeCats.length === 0 || activeCats.includes(item.category);
    const sizeMatch = !filterState.size || item.size.includes(filterState.size);
    const colorMatch = !filterState.color || item.colors.some((c) => c.name === filterState.color);
    const priceMatch = item.price >= filterState.minPrice && item.price <= filterState.maxPrice;
    return catMatch && sizeMatch && colorMatch && priceMatch;
  });

  if (sortMode === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  else if (sortMode === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  else if (sortMode === 'newest') filtered.reverse();
  else filtered.sort((a, b) => b.popularity - a.popularity);

  $('resultsSummaryText').innerHTML =
    `Showing <strong>${filtered.length}</strong> results from total <strong>127</strong> for <strong>"${filterState.collectionName}"</strong>`;

  // Active filter chips
  const chips = [];
  filterState.categories.forEach((cat) => {
    if (cat !== 'Men Fashion') chips.push({ label: cat, action: 'toggle-category', value: cat });
  });
  if (filterState.size) chips.push({ label: `Size: ${filterState.size}`, action: 'toggle-size', value: filterState.size });
  if (filterState.color) chips.push({ label: filterState.color, action: 'toggle-color', value: filterState.color });

  chipsRow.innerHTML = chips.length
    ? chips
        .map(
          (chip) => `
        <button type="button" class="sig-chip" data-action="${chip.action}" data-value="${chip.value}">
          <span>${chip.label}</span><span>&times;</span>
        </button>`
        )
        .join('') + `<button type="button" class="sig-clear" data-action="reset-filters">Clear All</button>`
    : '';

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="sig-empty">
        <p>No pieces match your active filters.</p>
        <p>Try widening your price range or clearing category filters.</p>
        <button type="button" data-action="reset-filters">Clear All Filters</button>
      </div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((item) => {
      const isLiked = wishlistIds.has(item.id);
      return `
      <article class="sig-product">
        <div class="sig-product__img">
          <img src="${item.image}" alt="${item.title}" onerror="this.onerror=null;this.src='${item.fallback}'" />
          <button type="button" class="sig-wish ${isLiked ? 'is-liked' : ''}" data-action="toggle-wishlist" data-id="${item.id}" aria-label="Save to Wishlist">${ICON_HEART}</button>
        </div>
        <div class="sig-product__info">
          <div class="sig-product__text">
            <h4>${item.title}</h4>
            <div class="sig-price"><b>$${item.price}</b><s>$${item.oldPrice}</s></div>
            <div class="sig-dots">
              ${item.colors.map((c) => `<i title="${c.name}" style="background-color:${c.hex};"></i>`).join('')}
            </div>
          </div>
          <button type="button" class="sig-add" data-action="add-to-bag" data-id="${item.id}" aria-label="Add ${item.title} to Bag">${ICON_BAG}</button>
        </div>
      </article>`;
    })
    .join('');
}

/* ==========================================================
   Init — ek hi jagah par saare click/input events (event delegation)
   ========================================================== */
function initSignature() {
  const root = section();

  root.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el || !root.contains(el)) return;
    const { action, value, id } = el.dataset;

    switch (action) {
      case 'back-to-drops':     navigateToDrops(); break;
      case 'shop-now':          $('collectionCatalogGrid').scrollIntoView({ behavior: 'smooth' }); break;
      case 'open-filters':      openFilterDrawer(); break;
      case 'close-filters':     closeFilterDrawer(); break;
      case 'reset-filters':     resetAllFilters(); break;
      case 'toggle-section':    toggleFilterSection(el.dataset.body, el.dataset.chevron); break;
      case 'toggle-category':   toggleCategoryFilter(value); break;
      case 'toggle-size':       toggleSizeFilter(value); break;
      case 'toggle-color':      toggleColorFilter(value); break;
      case 'toggle-wishlist':   toggleWishlist(id); break;
      case 'add-to-bag':        addCatalogItemToBag(id); break;
    }
  });

  $('priceRangeSlider').addEventListener('input', (e) => handlePriceSliderChange(e.target.value));
  $('priceFromInput').addEventListener('change', handlePriceInputChange);
  $('priceToInput').addEventListener('change', handlePriceInputChange);
  $('sortSelect').addEventListener('change', renderCollectionGrid);

  initCarouselControls();
  renderCarousel();
}

  Object.assign(D, { initSignature });
})();
