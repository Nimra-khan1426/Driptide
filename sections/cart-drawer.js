/* Section: cart-drawer — HTML andar template string mein hai, seedha edit kar sakte hain */
(function () {
  const D = (window.Driptide = window.Driptide || {});
  D.sections = D.sections || {};
  D.sections['cart-drawer'] = `
<!-- ============ CART DRAWER ============ -->
<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer" aria-hidden="true" aria-label="Shopping bag">
  <div class="d-head">
    <h3>Your bag <span id="dCount" class="d-count"></span></h3>
    <button class="d-close" id="dClose" aria-label="Close bag">×</button>
  </div>
  <div class="d-list" id="dList"></div>
  <div class="d-foot">
    <div class="sub"><span>Subtotal</span><b id="dTotal">$0</b></div>
    <button class="checkout" id="checkout">Checkout</button>
  </div>
</aside>

<div class="toast" id="toast"></div>
`;
})();
