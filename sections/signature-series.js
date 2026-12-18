/* Section: signature-series — HTML andar template string mein hai, seedha edit kar sakte hain */
(function () {
  const D = (window.Driptide = window.Driptide || {});
  D.sections = D.sections || {};
  D.sections['signature-series'] = `
<!-- ============ SIGNATURE SERIES (New Drops + Collection page) ============ -->
<section id="signatureSeriesSection" class="sig">

  <!-- Screen 1: carousel + ticker -->
  <div id="dropsScreen">
    <div id="dropsView" class="sig-drops">

      <div class="sig-head">
        <div class="sig-head__row">
          <div>
            <p class="sig-head__eyebrow">New Collection</p>
            <h2 class="sig-head__title">New Drops &mdash;<br />Signature Series</h2>
          </div>

          <div class="sig-head__side">
            <div class="sig-arrows">
              <button id="ndPrevBtn" type="button" aria-label="Previous Look" class="circle-arrow-btn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 12H5m0 0l6 6m-6-6l6-6" /></svg></button>
              <button id="ndNextBtn" type="button" aria-label="Next Look" class="circle-arrow-btn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m0 0l-6-6m6 6l-6 6" /></svg></button>
            </div>
            <p class="sig-head__tagline">EXPLORE OUR NEW IN<br />STYLES.</p>
          </div>
        </div>
      </div>

      <div class="sig-carousel" aria-label="Signature Series Lookbook">
        <div id="ndCarouselViewport" class="sig-carousel__viewport">
          <div id="ndCarouselTrack" class="sig-carousel__track"></div>
        </div>
      </div>
    </div>

    <!-- Infinite ticker -->
    <div class="sig-marquee">
      <div class="sig-marquee__wrap">
        <div class="sig-marquee__track">
        <div class="sig-marquee__group">
          <span class="sig-marquee__text">ERGONOMIC FIT</span>
          <span class="sig-marquee__dot"></span>
          <span class="sig-marquee__text">NEW DROPS</span>
          <span class="sig-marquee__dot"></span>
          <span class="sig-marquee__text">BREATHABLE TECH</span>
          <span class="sig-marquee__dot"></span>
          <span class="sig-marquee__text">PREMIUM MATERIALS</span>
          <span class="sig-marquee__dot"></span>
          <span class="sig-marquee__text">LIMITED EDITION 2026</span>
          <span class="sig-marquee__dot"></span>
          <span class="sig-marquee__text">NEW DROPS</span>
          <span class="sig-marquee__dot"></span>
        </div>
        <div class="sig-marquee__group" aria-hidden="true">
          <span class="sig-marquee__text">ERGONOMIC FIT</span>
          <span class="sig-marquee__dot"></span>
          <span class="sig-marquee__text">NEW DROPS</span>
          <span class="sig-marquee__dot"></span>
          <span class="sig-marquee__text">BREATHABLE TECH</span>
          <span class="sig-marquee__dot"></span>
          <span class="sig-marquee__text">PREMIUM MATERIALS</span>
          <span class="sig-marquee__dot"></span>
          <span class="sig-marquee__text">LIMITED EDITION 2026</span>
          <span class="sig-marquee__dot"></span>
          <span class="sig-marquee__text">NEW DROPS</span>
          <span class="sig-marquee__dot"></span>
        </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Screen 2: collection page -->
  <div id="collectionView" class="sig-collection is-hidden">
    <div class="sig-collection__bar">
      <div class="sig-container">
        <button type="button" class="sig-back" data-action="back-to-drops">
          <span class="sig-back__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 12H5m0 0l6 6m-6-6l6-6" /></svg></span>
          <span>Back to New Drops</span>
        </button>
        <span id="collectionBreadcrumb" class="sig-breadcrumb">Signature Series / Collection</span>
      </div>
    </div>

    <div class="sig-container sig-collection__body">

      <div class="sig-banner">
        <div class="sig-banner__text">
          <p id="bannerKicker" class="sig-banner__kicker">NEW COLLECTION &middot; SIGNATURE SERIES</p>
          <h3 id="bannerTitle" class="sig-banner__title">Modern Style For Every You</h3>
          <p id="bannerSubtitle" class="sig-banner__sub">Discover the latest fashion trends with premium quality, ergonomic silhouettes, and breathable technical fabrics.</p>
        </div>
        <div class="sig-banner__cta">
          <button type="button" class="sig-dark-btn" data-action="shop-now">
            <span>Shop Now</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m0 0l-6-6m6 6l-6 6" /></svg>
          </button>
        </div>
      </div>

      <div class="sig-layout">
        <div id="filterDrawerBackdrop" class="sig-backdrop" data-action="close-filters"></div>

        <aside id="filterSidebarDrawer" class="sig-filters">
          <div class="sig-filters__head">
            <h4>Filter Products</h4>
            <div class="sig-filters__actions">
              <button type="button" class="sig-link-btn" data-action="reset-filters">Reset</button>
              <button type="button" class="sig-icon-btn sig-filters__close" aria-label="Close Filters" data-action="close-filters"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg></button>
            </div>
          </div>

          <div class="sig-group">
            <button type="button" class="sig-group__toggle" data-action="toggle-section" data-body="catFilterBody" data-chevron="catChevron">
              <span>Category</span><svg id="catChevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
            </button>
            <div id="catFilterBody" class="sig-cats"></div>
          </div>

          <div class="sig-group">
            <button type="button" class="sig-group__toggle sig-group__toggle--flush" data-action="toggle-section" data-body="sizeFilterBody" data-chevron="sizeChevron">
              <span>Men Size</span><svg id="sizeChevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
            </button>
            <div id="sizeFilterBody" class="sig-sizes"></div>
          </div>

          <div class="sig-group">
            <div class="sig-group__row">
              <b>Color</b>
              <span id="selectedColorLabel">All</span>
            </div>
            <div id="colorFilterSwatches" class="sig-swatches"></div>
          </div>

          <div class="sig-group sig-group--last">
            <button type="button" class="sig-group__toggle" data-action="toggle-section" data-body="priceFilterBody" data-chevron="priceChevron">
              <span>Price</span><svg id="priceChevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
            </button>
            <div id="priceFilterBody">
              <div class="sig-range">
                <div class="sig-range__track">
                  <div id="priceRangeFill" class="sig-range__fill"></div>
                </div>
                <input id="priceRangeSlider" type="range" min="40" max="450" value="450" aria-label="Maximum Price" />
                <span class="sig-range__thumb sig-range__thumb--min"></span>
                <span id="priceThumbMax" class="sig-range__thumb sig-range__thumb--max"></span>
              </div>

              <div class="sig-price-fields">
                <div>
                  <label for="priceFromInput">From</label>
                  <div class="sig-price-box">
                    <span>$</span>
                    <input id="priceFromInput" type="number" min="0" max="450" value="40" />
                  </div>
                </div>
                <div>
                  <label for="priceToInput">To</label>
                  <div class="sig-price-box">
                    <span>$</span>
                    <input id="priceToInput" type="number" min="40" max="500" value="450" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="sig-filters__done">
            <button type="button" data-action="close-filters">Show Results</button>
          </div>
        </aside>

        <div class="sig-products">
          <div class="sig-toolbar">
            <div class="sig-toolbar__left">
              <button type="button" class="sig-filter-btn" data-action="open-filters"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg><span>Filters</span></button>
              <p id="resultsSummaryText" class="sig-summary"></p>
            </div>

            <div class="sig-toolbar__sort">
              <span>Sort by</span>
              <select id="sortSelect" class="sig-select" aria-label="Sort products">
                <option value="popularity">Popularity</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="newest">Newest Arrivals</option>
              </select>
            </div>
          </div>

          <div id="activeChipsRow" class="sig-chips"></div>
          <div id="collectionCatalogGrid" class="sig-grid"></div>
        </div>
      </div>
    </div>
  </div>

  <!-- Small toast for this section -->
  <div id="toastNotification" class="sig-toast">
    <div class="sig-toast__box">
      <span class="sig-toast__dot"></span>
      <span id="toastMessage">Updated</span>
    </div>
  </div>
</section>
`;
})();
