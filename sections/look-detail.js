/* Section: look-detail — HTML andar template string mein hai, seedha edit kar sakte hain */
(function () {
  const D = (window.Driptide = window.Driptide || {});
  D.sections = D.sections || {};
  D.sections['look-detail'] = `
<!-- ============ LOOK DETAIL OVERLAY ============ -->
<section class="look" id="look" aria-hidden="true" aria-label="Look details">
  <div class="stage" id="stage">
    <div class="gal rv" id="lGal" style="--d:0"></div>
    <div class="fig rv" style="--d:1"><img id="lImg" src="" alt=""></div>
    <div class="stage-meta rv" style="--d:5">
      <div>Fit<b id="lFit"></b></div>
      <div>Fabric<b id="lFabric"></b></div>
      <div>Season<b id="lSeason"></b></div>
    </div>
    <div class="stage-nav rv" style="--d:5">
      <button id="prevLook" aria-label="Previous look"><svg width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M18 6H2M7 1L2 6l5 5"/></svg></button>
      <button id="nextLook" aria-label="Next look"><svg width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M0 6h16M11 1l5 5-5 5"/></svg></button>
    </div>
  </div>
  <div class="panel" id="panel">
    <button class="back rv" id="closeLook" style="--d:0">
      <svg width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M18 6H2M7 1L2 6l5 5"/></svg> Back to collection
    </button>
    <p class="eyebrow rv" id="lTag" style="--d:1"></p>
    <h2 class="rv" id="lName" style="--d:2"></h2>
    <p class="desc rv" id="lDesc" style="--d:3"></p>
    <div class="colors rv" style="--d:4"><div class="ctitle">Colour<b id="lColor"></b></div><div class="sws" id="lSw"></div></div>
    <div class="pieces-title rv" style="--d:4"><span>In this look</span><span id="lPieceCount"></span></div>
    <div id="lItems"></div>
    <div class="buybar rv" style="--d:8">
      <div><small>Full look total</small><b id="lTotal"></b></div>
      <button class="btn-full" id="addFull">Add full look to bag</button>
    </div>
  </div>
</section>
`;
})();
