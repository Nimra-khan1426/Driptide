/* ==========================================================
   HEADER — mobile menu, active nav link on scroll
   ========================================================== */

(function () {
  'use strict';
  const D = (window.Driptide = window.Driptide || {});
  const { $, $$, closeLook, isLookOpen } = D;
function initHeader() {
  const hdr = $('#hdr');
  const nav = $('#nav');
  const burger = $('#burger');
  let menuScrollY = 0;

  addEventListener('scroll', () => hdr.classList.toggle('scrolled', scrollY > 24), { passive: true });

  function preventBackgroundScroll(e) {
    if (!nav.contains(e.target)) e.preventDefault();
  }

  function openMenu() {
    menuScrollY = window.scrollY;

    document.documentElement.classList.add('menu-open');
    document.body.classList.add('menu-open');
    document.body.style.top = `-${menuScrollY}px`;

    document.addEventListener('touchmove', preventBackgroundScroll, { passive: false });

    burger.classList.add('on');
    burger.setAttribute('aria-expanded', 'true');
    nav.classList.add('open');
  }

  function closeMenu() {
    nav.classList.remove('open');
    burger.classList.remove('on');
    burger.setAttribute('aria-expanded', 'false');

    document.removeEventListener('touchmove', preventBackgroundScroll);

    document.documentElement.classList.remove('menu-open');
    document.body.classList.remove('menu-open');
    document.body.style.top = '';

    window.scrollTo(0, menuScrollY);
  }

  burger.addEventListener('click', () => (nav.classList.contains('open') ? closeMenu() : openMenu()));

  // Header link click: menu / look band karo
  $$('a[href^="#"]', hdr).forEach((a) =>
    a.addEventListener('click', () => {
      if (nav.classList.contains('open')) closeMenu();
      if (isLookOpen()) closeLook();
    })
  );

  window.addEventListener('resize', () => {
    if (window.innerWidth > 900 && nav.classList.contains('open')) closeMenu();
  });

  // Scroll ke saath active link highlight
  const navLinks = $$('.nav a');
  const secObs = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting)
          navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
      }),
    { threshold: 0.45 }
  );
  ['home', 'collections', 'about', 'contact'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) secObs.observe(el);
  });}

  Object.assign(D, { initHeader });
})();
