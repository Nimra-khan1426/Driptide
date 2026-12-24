/* Section: header — HTML andar template string mein hai, seedha edit kar sakte hain */
(function () {
  const D = (window.Driptide = window.Driptide || {});
  D.sections = D.sections || {};
  D.sections['header'] = `
<!-- ============ HEADER ============ -->
<header class="hdr" id="hdr">
  <a href="#home" class="logo">DRIPTIDE</a>
  <nav class="nav" id="nav" aria-label="Main">
    <a href="index.html" class="active">Home</a>
    <a href="pdp.html">Collections</a>
    <a href="#about">About</a>
    <a href="#contact">Contact</a>
  </nav>
  <div class="hdr-actions">
    <a href="#contact" class="contact-link">Get in touch</a>
    <button class="cart-btn" id="cartBtn" aria-label="Open bag">
      <span>Bag</span><span class="cart-count" id="cartCount">0</span>
    </button>
    <button class="burger" id="burger" aria-label="Menu"><i></i><i></i></button>
  </div>
</header>
`;
})();
