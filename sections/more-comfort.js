
/* Section: more-comfort */
(function () {
  const D = (window.Driptide = window.Driptide || {});
  D.sections = D.sections || {};

  D.sections['more-comfort'] = `
<section class="mc" id="moreComfort" aria-label="More comfort, more you">

  <div class="mc-grid">

    <!-- LEFT: IMAGE STAGE -->
    <div class="mc-stage reveal" id="mcStage">

      <!-- Background typography -->
      <div class="mc-back-title">
        <p>COMFORT FOR EVERY DAY. STYLE FOR ANYWHERE.</p>
        <h2>
          MORE<br>
          COMFORT<br>
          <span>MORE YOU.</span>
        </h2>
      </div>

      <!-- MODEL WRAPPER: images + dots stay together -->
   <div class="mc-model">
  <div class="mc-model-wrap">

    <!-- Current background layer -->
    <div class="mc-bg is-visible" id="mcBg"></div>

    <!-- Next background layer (crossfade ke liye) -->
    <div class="mc-bg" id="mcBgNext"></div>

    <!-- Product dots -->
    <div class="mc-dots" id="mcDots"></div>

  </div>
</div>

      <!-- Color swatches -->
      <div class="mc-swatches mc-swatches-vertical"
           aria-label="Choose look color">

        <button class="mc-swatch is-active"
                type="button"
                data-look="black"
                aria-pressed="true">
          <i style="--c:#161616"></i>
          Black
        </button>

        <button class="mc-swatch"
                type="button"
                data-look="gray"
                aria-pressed="false">
          <i style="--c:#c9c9c7"></i>
          Gray
        </button>

        <button class="mc-swatch"
                type="button"
                data-look="beige"
                aria-pressed="false">
          <i style="--c:#b9ab98"></i>
          Beige
        </button>

      </div>

      <p class="mc-hint">Tap a pulsing dot</p>

      <p class="mc-missing"
         id="mcMissing"
         style="display:none"></p>

    </div>

    <!-- RIGHT: PRODUCT PANEL -->
    <aside class="mc-panel reveal" style="--d:1">

      <div class="mc-listhead">
        <span>In this look</span>
        <span id="mcCount"></span>
      </div>

      <div class="mc-list" id="mcList"></div>

      <footer class="mc-foot">

        <div class="mc-total">
          <s id="mcWas"></s>
          <b id="mcNow"></b>
          <small id="mcNote"></small>
        </div>

        <button class="mc-cta" id="mcAdd" type="button">
          <span>Add full look to bag</span>
          <i aria-hidden="true">&rarr;</i>
        </button>

        <p class="mc-status"
           id="mcStatus"
           aria-live="polite"></p>

      </footer>

    </aside>

  </div>
</section>
`;
})();
