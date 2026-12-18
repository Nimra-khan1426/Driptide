/* Section: newdrop — "A new kind of everyday" (product cards + size picker + cart)
   Products ka data js/newdrop.js mein hai. */
(function () {
  const D = (window.Driptide = window.Driptide || {});
  D.sections = D.sections || {};
  D.sections['newdrop'] = `
<!-- ============ NEW DROP ============ -->
<section class="sec nd" id="collections">
  <div class="nd-head">
    <div>
      <p class="nd-eyebrow reveal">The pieces you'll live in</p>
      <h2 class="reveal">A new kind of everyday.</h2>
    </div>
    <a class="nd-link reveal" href="collection.html" style="--d:2">View the collection</a>
  </div>
  <div class="nd-grid" id="ndGrid"></div>
</section>
`;
})();