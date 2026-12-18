/* Section: video-reveal — full-screen slide-up → portrait (left) + animated text (right) */
(function () {
  const D = (window.Driptide = window.Driptide || {});
  D.sections = D.sections || {};
  D.sections['video-reveal'] = `
<!-- ============ VIDEO REVEAL (full cover -> portrait left + animated text right) ============ -->
<section class="vr" id="videoReveal" aria-label="DRIPTIDE film">
  <div class="vr__stage">

    <div class="vr__grid" aria-hidden="true"></div>

    <div class="vr__media" id="vrMedia">
      <video
        id="vrVideo"
        src="images/products/series-1.mp4"
        poster="images/products/series-2.jpg"
        muted
        loop
        playsinline
        preload="auto"></video>
      <div class="vr__shade"></div>
    </div>

    <div class="vr__copy" id="vrCopy">
      <p class="vr__eyebrow" data-vr>Season 01 &mdash; Collection</p>
      <h2 class="vr__title" data-vr>Ride the<br />Wave.</h2>
      <p class="vr__desc" data-vr>Every wave tells a story. Layers, cuts and fabrics made to move with you, from the first step to the last light.</p>
      <ul class="vr__feats" data-vr>
        <li><span>01</span>Breathable tech</li>
        <li><span>02</span>Premium materials</li>
        <li><span>03</span>Ergonomic fit</li>
      </ul>
      <a class="vr__cta" data-vr href="#newdrop">Shop the drop &rarr;</a>
    </div>

  </div>
</section>
`;
})();