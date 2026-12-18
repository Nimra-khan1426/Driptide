/* ==========================================================
   SIGNATURE SERIES DATA
   Yahan se carousel products, catalog items, categories aur
   colors edit karein.
   ========================================================== */

(function () {
  'use strict';
  const D = (window.Driptide = window.Driptide || {});

const PRODUCTS = [
  {
    id: 'rose-quilted',
    collectionName: 'ROSE QUILTED',
    title: 'Rose Quilted Longline Coat',
    badge: 'SIGNATURE SERIES',
    price: 380,
    description:
      'Diamond-quilted thermal shell coat in muted rose with oversized utility pockets and wind-sealed storm placket.',
    fallbackImage: 'https://placehold.co/600x800/F1F2F4/111111?text=Rose+Quilted',
    video: 'images/products/series-1.mp4',
    swatches: [
      { name: 'Dusty Rose', hex: '#D97B84', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=85' },
      { name: 'Obsidian Black', hex: '#1C1C1E', image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=85' },
    ],
  },
  {
    id: 'cobalt-tech',
    collectionName: 'COBALT TECH',
    title: 'Cobalt Tech Shell Parka',
    badge: 'BREATHABLE TECH',
    price: 360,
    description:
      '3-layer waterproof breathable shell jacket engineered with articulated sleeves, sealed seams, and volt contrast panels.',
    fallbackImage: 'https://placehold.co/600x800/F1F2F4/111111?text=Cobalt+Tech',
     video: 'images/products/series-2.mp4',
    swatches: [
      { name: 'Electric Cobalt', hex: '#1D63DC', image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=85' },
      { name: 'Glacier Slate', hex: '#64748B', image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=85' },
    ],
  },
  {
    id: 'colorblock-puffer',
    collectionName: 'COLORBLOCK PUFFER',
    title: 'Prism Colorblock Puffer',
    badge: 'LIMITED EDITION 2026',
    price: 340,
    description:
      'Architectural baffle down puffer constructed from matte Japanese ripstop with articulated ergonomic sleeves and high-loft insulation.',
    fallbackImage: 'https://placehold.co/600x800/F1F2F4/111111?text=Colorblock+Puffer',
     video: 'images/products/series-3.mp4',
    swatches: [
      { name: 'Prism Multi', hex: '#F97316', image: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=800&q=85' },
      { name: 'Teal & Tangerine', hex: '#0D9488', image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=85' },
    ],
  },
  {
    id: 'noir-monolith',
    collectionName: 'NOIR MONOLITH',
    title: 'Noir Monolith Structured Set',
    badge: 'ERGONOMIC FIT',
    price: 295,
    description:
      'Heavyweight brushed cotton-nylon structured tunic and tailored wide-leg trouser ensemble in deep matte carbon.',
    fallbackImage: 'https://placehold.co/600x800/F1F2F4/111111?text=Noir+Monolith',
     video: 'images/products/series-4.mp4',
    swatches: [
      { name: 'Carbon Black', hex: '#111111', image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=85' },
      { name: 'Ash Charcoal', hex: '#4B5563', image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=85' },
    ],
  },
  {
    id: 'blush-archive',
    collectionName: 'BLUSH ARCHIVE',
    title: 'Blush Archive Padded Overcoat',
    badge: 'PREMIUM MATERIALS',
    price: 410,
    description:
      'Sculpted cocoon-silhouette padded overcoat finished in water-repellent Japanese micro-twill with tonal hardware.',
    fallbackImage: 'https://placehold.co/600x800/F1F2F4/111111?text=Blush+Archive',
     video: 'images/products/series-5.mp4',
    swatches: [
      { name: 'Blush Coral', hex: '#E18D96', image: 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=800&q=85' },
      { name: 'Sandstone', hex: '#D6CFC7', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=85' },
    ],
  },
];

const COLLECTION_CATALOG = [
  { id: 'col-1', title: 'Classic Black Sweatshirt', category: 'Hoodie', price: 100, oldPrice: 130, size: ['S','M','L','XL'], popularity: 98, colors: [{name:'Black',hex:'#111111'},{name:'Charcoal',hex:'#4B5563'}], image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=85', fallback: 'https://placehold.co/600x750/F1F2F4/111111?text=Classic+Sweatshirt' },
  { id: 'col-2', title: 'Basic Optic T-Shirt', category: 'T-Shirts', price: 50, oldPrice: 69, size: ['S','M','L'], popularity: 95, colors: [{name:'Black',hex:'#111111'},{name:'Charcoal',hex:'#4B5563'},{name:'Slate',hex:'#9CA3AF'}], image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=85', fallback: 'https://placehold.co/600x750/F1F2F4/111111?text=Basic+T-Shirt' },
  { id: 'col-3', title: 'Light Utility Jacket', category: 'Outer & Blazer', price: 120, oldPrice: 150, size: ['M','L','XL'], popularity: 92, colors: [{name:'Black',hex:'#111111'},{name:'Charcoal',hex:'#4B5563'},{name:'Slate',hex:'#9CA3AF'}], image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=85', fallback: 'https://placehold.co/600x750/F1F2F4/111111?text=Light+Jacket' },
  { id: 'col-4', title: 'Prism Colorblock Puffer', category: 'Outer & Blazer', price: 340, oldPrice: 390, size: ['S','M','L','XL'], popularity: 99, colors: [{name:'Black',hex:'#111111'},{name:'Sand',hex:'#E7D7C9'}], image: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=700&q=85', fallback: 'https://placehold.co/600x750/F1F2F4/111111?text=Prism+Puffer' },
  { id: 'col-5', title: 'Sandstone Overshirt', category: 'Shirts', price: 95, oldPrice: 120, size: ['S','M','L'], popularity: 88, colors: [{name:'Sand',hex:'#E7D7C9'},{name:'Black',hex:'#111111'}], image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=700&q=85', fallback: 'https://placehold.co/600x750/F1F2F4/111111?text=Sandstone+Shirt' },
  { id: 'col-6', title: 'Heavyweight Box Hoodie', category: 'Hoodie', price: 115, oldPrice: 145, size: ['M','L','XL'], popularity: 91, colors: [{name:'Black',hex:'#111111'},{name:'Charcoal',hex:'#4B5563'}], image: 'https://images.unsplash.com/photo-1509942774463-acf339cf87d5?auto=format&fit=crop&w=700&q=85', fallback: 'https://placehold.co/600x750/F1F2F4/111111?text=Box+Hoodie' },
  { id: 'col-7', title: 'Rose Quilted Thermal Coat', category: 'Outer & Blazer', price: 380, oldPrice: 430, size: ['S','M','L'], popularity: 94, colors: [{name:'Sand',hex:'#E7D7C9'},{name:'Black',hex:'#111111'}], image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=85', fallback: 'https://placehold.co/600x750/F1F2F4/111111?text=Rose+Quilted' },
  { id: 'col-8', title: 'Cobalt Tech Shell Parka', category: 'Outer & Blazer', price: 360, oldPrice: 410, size: ['S','M','L','XL'], popularity: 90, colors: [{name:'Black',hex:'#111111'},{name:'Slate',hex:'#9CA3AF'}], image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=700&q=85', fallback: 'https://placehold.co/600x750/F1F2F4/111111?text=Cobalt+Parka' },
  { id: 'col-9', title: 'Tailored Pleated Trousers', category: 'Pants', price: 110, oldPrice: 140, size: ['S','M','L','XL'], popularity: 87, colors: [{name:'Black',hex:'#111111'},{name:'Charcoal',hex:'#4B5563'}], image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=700&q=85', fallback: 'https://placehold.co/600x750/F1F2F4/111111?text=Pleated+Pants' },
];

const CATEGORY_META = [
  { name: 'Men Fashion', count: 127 },
  { name: 'Shirts', count: 108 },
  { name: 'T-Shirts', count: 89 },
  { name: 'Outer & Blazer', count: 53 },
  { name: 'Hoodie', count: 48 },
  { name: 'Pants', count: 42 },
];

const COLOR_FILTER_OPTIONS = [
  { name: 'Black', hex: '#111111' },
  { name: 'Charcoal', hex: '#4B5563' },
  { name: 'Slate', hex: '#9CA3AF' },
  { name: 'Sand', hex: '#E7D7C9' },
];

  Object.assign(D, { PRODUCTS, COLLECTION_CATALOG, CATEGORY_META, COLOR_FILTER_OPTIONS });
})();
