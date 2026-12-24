/* Section: pdp — product detail page ka HTML (JS se data bharta hai) */
(function () {
  const D = (window.Driptide = window.Driptide || {});
  D.sections = D.sections || {};

  D.sections['pdp'] = `
<section class="pdp" id="pdp" aria-label="Product details">

  <!-- MOBILE TOP BAR (desktop par hidden) -->
  <div class="pdp-mtop">
    <button class="pdp-mbtn" id="pdpBack" type="button" aria-label="Back">
  <svg viewBox="0 0 24 24" width="20" height="26"
       fill="none" stroke="currentColor"
       stroke-width="1"
       stroke-linecap="square"
       stroke-linejoin="miter">
    <path d="M19 12H5M11 6L5 12L11 18"/>
  </svg>
</button>
    <span>Product Details</span>
    <button class="pdp-mbtn" id="pdpMHeart" type="button" aria-pressed="false" aria-label="Add to wishlist">&#9825;</button>
  </div>

  <div class="pdp-wrap">

    <!-- TOP: gallery | info -->
    <div class="pdp-top">

      <!-- GALLERY -->
      <div class="pdp-gallery">

        <div class="pdp-thumbs-wrap">
          <button class="pdp-thumb-nav" id="pdpUp" type="button" aria-label="Scroll thumbnails up">&#8593;</button>
          <div class="pdp-thumbs" id="pdpThumbs"></div>
          <button class="pdp-thumb-nav" id="pdpDown" type="button" aria-label="Scroll thumbnails down">&#8595;</button>
        </div>

        <div class="pdp-main" id="pdpMain">
          <img id="pdpMainImg" alt="">
          <span class="pdp-badge" id="pdpBadge"></span>
          <button class="pdp-zoom" id="pdpZoom" type="button" aria-label="Zoom image">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2M11 8v6M8 11h6"/></svg>
          </button>
        </div>

      </div>

      <!-- INFO -->
      <div class="pdp-info">
        <h1 class="pdp-title" id="pdpTitle"></h1>

        <div class="pdp-rate">
          <span class="pdp-stars" id="pdpStars"></span>
          <span id="pdpRating"></span>
        </div>

        <div class="pdp-price-row">
          <span id="pdpPrice"></span>
          <s class="pdp-was" id="pdpWas"></s>
          <span class="pdp-off" id="pdpOff"></span>
        </div>

        <p class="pdp-desc" id="pdpDesc"></p>

        <div class="pdp-label">
          <span>Color: <b id="pdpColorName"></b></span>
        </div>
        <div class="pdp-swatches" id="pdpSwatches"></div>

        <div class="pdp-label">
          <span>Size: <b id="pdpSizeLabel"></b></span>
          <button class="pdp-guide" type="button" id="pdpGuide">Size Guide</button>
        </div>
        <div class="pdp-sizes" id="pdpSizes"></div>
        <p class="pdp-err" id="pdpSizeErr" aria-live="polite"></p>

        <div class="pdp-actions">
          <div class="pdp-mprice">
            <span>Total Price</span>
            <b id="pdpMPrice"></b>
          </div>
          <button class="pdp-add" id="pdpAdd" type="button">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2"/></svg>
            Add to Cart
          </button>
          <button class="pdp-wish" id="pdpWish" type="button" aria-pressed="false" aria-label="Add to wishlist">&#9825;</button>
        </div>

        <div class="pdp-feats" id="pdpFeats"></div>
      </div>

    </div>

    <!-- DETAILS: tabs | image -->
    <div class="pdp-info-section">
      <div class="pdp-tabs-wrap">
        <div class="pdp-tabs" id="pdpTabs" role="tablist"></div>
        <div class="pdp-tab-body" id="pdpTabBody"></div>
      </div>
      <div class="pdp-detail-img">
        <img id="pdpDetailImg" alt="">
      </div>
    </div>

    <!-- RELATED -->
    <div class="pdp-related">
      <h3>You May Also Like</h3>
      <div class="nd-grid" id="ndGrid"></div>
    </div>

  </div>
</section>
`;
})();