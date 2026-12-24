/* Section: about — statement, bento cards (info / image / fan), animated stats */
(function () {
  const D = (window.Driptide = window.Driptide || {});
  D.sections = D.sections || {};

  D.sections['about'] = `
<section class="sec about" id="about" aria-label="About DRIPTIDE">

  <!-- TOP: label + statement -->
  <div class="ab-top">
    <span class="ab-pill">About DRIPTIDE</span>
    <p class="ab-statement" id="abStatement">Since 2019, our team has designed clothes that move with the city. <em>Clean cuts, honest fabrics and colours that sit together</em>, so getting dressed takes one decision, not ten.</p>
  </div>

  <!-- BENTO: info | image | fan -->
  <div class="ab-bento">

    <article class="ab-card ab-info">
      <span class="ab-ico" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5 5-2z"/></svg>
      </span>
      <p class="ab-info-text">Every piece is designed to be mixed and matched. Simple cuts, soft fabrics and a palette that works across the whole collection.</p>
      <ul class="ab-chips">
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 6h12v10H2zM14 10h4l3 3v3h-7"/><circle cx="6" cy="17.5" r="1.5"/><circle cx="17" cy="17.5" r="1.5"/></svg>Free shipping</li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>3-5 day delivery</li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>Sustainable fabrics</li>
      </ul>
           <div class="ab-actions">
        <a class="ab-cta" href="#newdrop">
          <span>Shop the drop</span>
          <i class="ab-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
            </svg>
          </i>
        </a>
      </div>
    </article>

       <figure class="ab-card ab-image">
      <video
        class="ab-video"
        src="images/drop/about-main.mp4"
        poster="images/about/about-main.jpg"
        autoplay
        muted
        loop
        playsinline
        preload="metadata"
        aria-label="DRIPTIDE collection video">
      </video>
      <figcaption class="ab-image-label">The Drop 2026</figcaption>
    </figure>

    <article class="ab-card ab-fan-card">
      <div class="ab-fan" aria-hidden="true">
        <img class="ab-fan-img" style="--r:-14deg;--x:-70px" src="images/drop/about-1.jpg" alt="">
        <img class="ab-fan-img" style="--r:-4deg;--x:-22px" src="images/drop/about-2.jpg" alt="">
        <img class="ab-fan-img" style="--r:10deg;--x:30px" src="images/drop/about-3.jpg" alt="">
      </div>
      <p class="ab-fan-text">Stories and looks from the people who wear DRIPTIDE every day.</p>
    </article>

  </div>

  <!-- STATS -->
  <div class="ab-stats">
    <div class="ab-stat" style="--d:0">
      <b class="ab-num" data-count="10" data-suffix="+">10+</b>
      <span>Complete looks in 2026</span>
    </div>
    <div class="ab-stat" style="--d:1">
      <b class="ab-num" data-count="30" data-suffix="+">30+</b>
      <span>Pieces designed to be mixed</span>
    </div>
    <div class="ab-stat" style="--d:2">
      <b class="ab-num" data-count="100" data-suffix="%">100%</b>
      <span>Responsibly sourced fabrics</span>
    </div>
    <div class="ab-stat" style="--d:3">
      <b class="ab-num" data-count="4.9" data-decimals="1" data-suffix="">4.9</b>
      <span>Average customer rating</span>
    </div>
  </div>

</section>
`;
})();