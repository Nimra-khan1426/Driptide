/* Section: offer — footer se pehle promo block */
(function () {
  const D = (window.Driptide = window.Driptide || {});
  D.sections = D.sections || {};

  D.sections['offer'] = `
<section class="off" id="offer" aria-label="Limited time offer">
  <div class="off-grid">

    <div class="off-copy">
      <span class="off-eyebrow">Limited time offer</span>

      <h2 class="off-title">
        <span class="off-line"><i>Up to 30% off</i></span>
        <span class="off-line"><i>on best sellers</i></span>
      </h2>

      <p class="off-text">
        Refresh your wardrobe and spend less. Pieces you will live in, at a better price.
      </p>

           <a class="off-cta" href="#collections">
        <span>Shop the sale</span>
        <i class="off-arrow" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
          </svg>
        </i>
      </a>
    </div>

    <div class="off-media">
      <div class="off-frame">
        <img src="images/drop/offer.jpeg" alt="Limited time offer">
        <!-- Video ke liye upar wali <img> ki jagah ye use karein:
        <video autoplay muted loop playsinline src="images/offer/offer.mp4"></video> -->
      </div>
      <span class="off-badge">-30%</span>
    </div>

  </div>
</section>
`;
})();