/* Section: footer — HTML andar template string mein hai, seedha edit kar sakte hain */
(function () {
  const D = (window.Driptide = window.Driptide || {});
  D.sections = D.sections || {};
  D.sections['footer'] = `
<!-- ============ FOOTER / CONTACT ============ -->
<footer class="foot" id="contact">
  <h2 class="reveal">Say hello<br><a href="mailto:hello@driptide.com">hello@driptide.com</a></h2>
  <div class="foot-row">
    <form class="news" id="news">
      <input type="email" placeholder="Your email for drop alerts" required aria-label="Email">
      <button type="submit">Subscribe</button>
    </form>
    <div class="foot-social">Instagram · TikTok · Pinterest</div>
  </div>
  <p class="copy">© 2026 DRIPTIDE. All rights reserved.</p>
</footer>
`;
})();
