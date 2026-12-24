/* Section: season-hero — Season Edit (vertical strip transition wala hero) */
(function () {
  const D = (window.Driptide = window.Driptide || {});
  D.sections = D.sections || {};

  D.sections['season-hero'] = `
<section class="sh" id="seasonHero" aria-label="Season edit">
  <div class="sh-grid">

    <div class="sh-copy">
      <span class="sh-kicker">New season · 2026</span>

      <div class="sh-text" id="shText">
        <p class="sh-label" id="shLabel"></p>
        <h1 class="sh-title" id="shTitle"></h1>
        <p class="sh-desc" id="shDesc"></p>
        <a class="sh-cta" href="#newdrop">
          <span>Shop the edit</span>
          <i class="sh-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m0 0l-6-6m6 6l-6 6"/></svg>
          </i>
        </a>
      </div>

      <div>
        <div class="sh-foot">
          <span class="sh-count" id="shCount"></span>
          <div class="sh-nav">
            <button class="circle-arrow-btn" id="shPrev" type="button" aria-label="Previous collection">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 12H5m0 0l6 6m-6-6l6-6"/></svg>
            </button>
            <button class="circle-arrow-btn" id="shNext" type="button" aria-label="Next collection">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m0 0l-6-6m6 6l-6 6"/></svg>
            </button>
          </div>
        </div>
        <div class="sh-progress" id="shBar"><i></i></div>
      </div>
    </div>

    <div class="sh-media" id="shMedia">
      <span class="sh-vert" id="shVert" aria-hidden="true"></span>
    </div>

  </div>
</section>
`;
})();