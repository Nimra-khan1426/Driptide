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
    <div class="foot-social">
      <span class="foot-label">Follow us</span>
      <ul class="foot-icons">
        <li style="--d:0">
          <a class="foot-ico" href="https://www.instagram.com/" target="_blank" rel="noopener" aria-label="Instagram">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
            </svg>
          </a>
        </li>
        <li style="--d:1">
          <a class="foot-ico" href="https://www.tiktok.com/" target="_blank" rel="noopener" aria-label="TikTok">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
              <path d="M14 3v11.2a3.8 3.8 0 1 1-3.8-3.8"/>
              <path d="M14 3c.4 2.9 2.2 4.7 5 5"/>
            </svg>
          </a>
        </li>
        <li style="--d:2">
          <a class="foot-ico" href="https://www.pinterest.com/" target="_blank" rel="noopener" aria-label="Pinterest">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
              <circle cx="12" cy="12" r="9"/>
              <path d="M11 9.5c-1.6 0-2.5 1.1-2.5 2.4 0 .8.4 1.5 1.1 1.7.2.1.3 0 .3-.2l.2-.8c0-.2 0-.2-.1-.4-.2-.3-.3-.6-.3-1 0-1.1.9-2 2.1-2 1.1 0 1.8.7 1.8 1.8 0 1.5-.7 2.8-1.6 2.8-.5 0-.9-.4-.8-1 .2-.8.5-1.6.5-2.2 0-.5-.3-.9-.8-.9-.6 0-1.1.6-1.1 1.5 0 .5.2.9.2.9l-.8 3.3c-.2.9 0 2 0 2.1"/>
            </svg>
          </a>
        </li>
      </ul>
    </div>

  </div>
  </div>
  <p class="copy">© 2026 DRIPTIDE. All rights reserved. Template by Nimra Khan.</p>
</footer>
`;
})();
