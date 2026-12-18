/* Section: hero — HTML andar template string mein hai, seedha edit kar sakte hain */
(function () {
  const D = (window.Driptide = window.Driptide || {});
  D.sections = D.sections || {};
  D.sections['hero'] = `
<!-- ============ HERO ============ -->
<section class="hero" id="home">
  <h1 aria-label="New Collections 2026">
    <span class="line"><span style="--l:0">New</span></span>
    <span class="line"><span style="--l:1">Collections</span></span>
    <span class="line"><span style="--l:2">2026</span></span>
  </h1>
  <a class="explore" href="#collections">Explore collections
    <svg width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M0 6h16M11 1l5 5-5 5"/></svg>
  </a>
  <p class="hero-note">Considered silhouettes, quiet colours and full looks built for every day. Tap a model to see the complete outfit.</p>
  <div class="wm" id="wm" aria-hidden="true"></div>
  <div class="models" id="heroModels"></div>
  <div class="hnav">
    <button id="hPrev" aria-label="Previous model"><svg width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M18 6H2M7 1L2 6l5 5"/></svg></button>
    <button id="hNext" aria-label="Next model"><svg width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M0 6h16M11 1l5 5-5 5"/></svg></button>
  </div>
</section>
`;
})();
