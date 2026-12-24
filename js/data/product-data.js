/* ==========================================================
   PRODUCT DATA — PDP ke products
   IDs aur colors js/newdrop.js ke saath match hone chahiye.
   ========================================================== */

(function () {
  'use strict';
  const D = (window.Driptide = window.Driptide || {});

  const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];
  const DROP_SIZES = ['S', 'M', 'L', 'XL'];

  const FEATURES = [
    { icon: 'truck', title: 'Free Shipping', sub: 'On orders over $24' },
    { icon: 'return', title: 'Easy Returns', sub: '30-day return window' },
    { icon: 'shield', title: 'Secure Payment', sub: '100% secure checkout' }
  ];

  const tabsFor = (name) => [
    {
      key: 'details',
      label: 'Details',
      text: `Crafted from heavyweight cotton, the ${name} delivers unmatched comfort and durability.`,
      bullets: ['Oversized fit', 'Soft & brushed interior', 'Adjustable drawstring hood', 'Ribbed cuffs and hem', 'Unisex fit']
    },
    {
      key: 'materials',
      label: 'Materials',
      text: '100% premium cotton, 400 GSM heavyweight fleece. Pre-shrunk for a stable fit.',
      bullets: ['Cotton: 100%', 'Weight: 400 GSM', 'Machine wash cold, inside out']
    },
    {
      key: 'size',
      label: 'Size & Fit',
      text: 'Oversized, relaxed through the body and sleeves. For a true oversized look, stay with your usual size.',
      bullets: ["Model height: 5'11\" (180 cm)", 'Model wears: M', 'Chest measured flat, in cm']
    },
    {
      key: 'shipping',
      label: 'Shipping & Returns',
      text: 'Free standard shipping on orders over $24. Delivery in 3-5 working days.',
      bullets: ['Returns accepted within 30 days', 'Items must be unworn with tags', 'Exchanges available for sizes']
    }
  ];

  const make = (o) =>
    Object.assign(
      {
        brand: 'DRIPTIDE',
        badge: '',
        rating: 4.8,
        reviews: 96,
        was: null,
        off: null,
        sizes: DROP_SIZES,
        defaultSize: 'M',
        features: FEATURES,
        tabs: tabsFor(o.name)
      },
      o
    );

  const PRODUCTS = [
    make({
      id: 'transit-coat',
      name: 'The Transit Coat',
      price: 188,
      rating: 4.8,
      reviews: 84,
      desc: 'A structured everyday coat with a clean silhouette and deep utility pockets.',
      colors: [
        {
          id: 'graphite', name: 'Graphite', hex: '#3b3b3f',
          images: ['images/drop/transit-graphite.jpg', 'images/drop/jacket-black.jpg', 'images/drop/tee-black.jpg', 'images/drop/jacket-blue-model.jpg']
        },
        {
          id: 'beige', name: 'Beige', hex: '#d7cbbb',
          images: ['images/drop/transit-beige.jpg', 'images/drop/sweat-beige.jpg', 'images/drop/transit-graphite.jpg', 'images/drop/jacket-blue.jpg']
        }
      ]
    }),

    make({
      id: 'form-jacket',
      name: 'The Form Jacket',
      price: 128,
      rating: 4.7,
      reviews: 66,
      desc: 'A lightweight layering jacket with a tailored fit and a soft, structured finish.',
      colors: [
        {
          id: 'storm-blue', name: 'Storm blue', hex: '#031b39',
          images: ['images/drop/jacket-blue.jpg', 'images/drop/jacket-blue-model.jpg', 'images/drop/tee-blue.jpg', 'images/drop/jacket-black.jpg']
        },
        {
          id: 'black', name: 'Black', hex: '#151515',
          images: ['images/drop/jacket-black.jpg', 'images/drop/tee-black.jpg', 'images/drop/transit-graphite.jpg', 'images/drop/jacket-blue-model.jpg']
        }
      ]
    }),

    make({
      id: 'weight-tee',
      name: 'The Weight Tee',
      price: 42,
      rating: 4.6,
      reviews: 143,
      desc: 'A heavyweight tee with a boxy cut and a dense, soft cotton feel.',
      colors: [
        {
          id: 'black', name: 'Black', hex: '#0b0b0b',
          images: ['images/drop/tee-black.jpg', 'images/drop/jacket-black.jpg', 'images/drop/transit-graphite.jpg', 'images/drop/jacket-blue-model.jpg']
        },
        {
          id: 'blue', name: 'Blue', hex: '#0e0851',
          images: ['images/drop/tee-blue.jpg', 'images/drop/jacket-blue.jpg', 'images/drop/sweat-beige.jpg', 'images/drop/transit-beige.jpg']
        }
      ]
    }),

    make({
      id: 'off-duty-sweat',
      name: 'The Off-Duty Sweat',
      price: 84,
      rating: 4.9,
      reviews: 112,
      desc: 'Relaxed off-duty sweatshirt in a soft mid-weight fleece.',
      colors: [
        {
          id: 'slate', name: 'Slate', hex: '#d2dae3',
          images: ['images/drop/sweat-beige.jpg', 'images/drop/sweat-mehroon.jpg', 'images/drop/tee-blue.jpg', 'images/drop/transit-beige.jpg']
        },
        {
          id: 'cream', name: 'Cream', hex: '#311002',
          images: ['images/drop/sweat-mehroon.jpg', 'images/drop/sweat-beige.jpg', 'images/drop/tee-black.jpg', 'images/drop/jacket-black.jpg']
        }
      ]
    })
  ];

  Object.assign(D, { PRODUCTS });
})();