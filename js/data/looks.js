/* ==========================================================
   LOOKS DATA — "The full looks" collection
   Yahan se names, prices, descriptions, colors badal sakti hain.
   Model images:   images/looks/<key>.webp
   Colour photos:  images/models/...
   ========================================================== */

(function () {
  'use strict';
  const D = (window.Driptide = window.Driptide || {});

const CLOTH=['S','M','L','XL'], SHOE=['40','41','42','43','44'];
/* ===== DATA: yahan se sab kuch edit karein =====
   colors: [{name,hex,img}] — img optional. Us colour ki alag photo ho to path likh dein (e.g. 'images/coat-black.png').
   extra : model ki extra photos ['images/coat-side.png', ...] — detail me top-left thumbnails me aa jati hain.
   items : [role(t=top,b=bottom,s=shoes), type, name, price] */
const IMG = {
  coat: 'images/looks/coat.webp',
  bomber: 'images/looks/bomber.webp',
  hijab: 'images/looks/hijab.webp',
  stripe: 'images/looks/stripe.webp',
  denim: 'images/looks/denim.webp',
  tie: 'images/looks/tie.webp',
  blazer: 'images/looks/blazer.webp',
  plaid: 'images/looks/plaid.webp',
  nike: 'images/looks/nike.webp',
  rugby: 'images/looks/rugby.webp'
};
function mk(key,name,cat,s,fit,fabric,season,desc,colors,items,extra){
  return {key,name,cat,s,fit,fabric,season,desc,img:IMG[key],extra:extra||[],
    colors:colors.map(c=>({name:c[0],hex:c[1],img:c[2]||null})),
    items:items.map(x=>({role:x[0],type:x[1],name:x[2],price:x[3],sizes:x[0]==='s'?SHOE:CLOTH}))};
}
const LOOKS=[
  mk('coat','Camel Longline','Outerwear · Winter',.99,'Oversized','Wool blend','Winter','A long camel overcoat over a soft cream knit and wide ivory trousers. Warm, calm and effortlessly put together.',
   [
  ['Camel', '#b79b72', 'images/models/model-3.png'],
  ['Charcoal', '#3b3b3f', 'images/models/coat-charcoal.png'],
  ['Olive', '#5a5f45', 'images/models/coat-olive.png']
],[['t','Outerwear','Camel Wool Overcoat',248],['b','Bottom','Ivory Wide Trouser',112],['s','Footwear','Tan Leather Loafers',140]]),
  mk('bomber','Olive Bomber','Jacket · Autumn',1,'Regular','Washed twill','Autumn','A classic olive bomber over a plain white tee and dark raw denim. The easiest everyday look in the drop.',
    [['Olive','#6b6a3a'],['Black','#1a1a1a'],['Navy','#26324f']],[['t','Jacket','Olive Bomber Jacket',158],['b','Bottom','Dark Raw Denim',96],['s','Footwear','White Court Sneakers',98]]),
  mk('hijab','Noir Blazer','Modest · All season',.97,'Oversized','Crepe wool','All season','A sharp black blazer, soft taupe scarf and an emerald column skirt. Modest, bold and polished.',
    [['Black','#151515'],['Taupe','#8b7b6a'],['Emerald','#1f8f55']],[['t','Blazer','Oversized Black Blazer',176],['b','Skirt','Emerald Column Skirt',89],['s','Footwear','Leather Ankle Boots',165]]),
  mk('stripe','Harbor Stripe','Sweatshirt · Spring',.93,'Boxy','Brushed cotton','Spring','A navy and cream striped half-zip with a pop of print underneath, worn over light baggy denim.',
    [['Navy','#1e2748'],['Teal','#2b7a78'],['Cream','#d9d4c5']],[['t','Top','Striped Half-Zip',110],['b','Bottom','Light Wash Baggy Jean',92],['s','Footwear','Suede Slip-ons',105]]),
  mk('denim','Denim & Tiers','Layered · Summer',.98,'Oversized','Washed denim','Summer','An oversized denim jacket thrown over a tiered cotton midi skirt. Light, easy and made for warm days.',
    [['Indigo','#5b7fa6'],   ['Stone','#a8a79f','images/models/jacket-stone.png'],
    ['Black','#202020','images/models/jacket-black.png']
  ],[['t','Jacket','Oversized Denim Jacket',128],['b','Skirt','Tiered Cotton Skirt',84],['s','Footwear','Chunky Runner',120]]),
  mk('tie','Raglan Tie','Streetwear · Spring',.93,'Relaxed','Cotton jersey','Spring','A raglan tee layered over a shirt with a tweed tie, finished with wide indigo denim. Preppy meets street.',
    [['Navy','#2b3552'],['Tan','#b08d62'],['Grey','#7a7d82']],[['t','Top','Raglan Tee & Tweed Tie',98],['b','Bottom','Wide Indigo Jean',94],['s','Footwear','Black Leather Loafers',130]]),
  mk('blazer','Houndstooth Blazer','Tailoring · Spring',1.03,'Relaxed','Textured wool','Spring','A soft houndstooth blazer, navy polo and pleated linen trousers. Easy tailoring for long days.',
     [
    ['Brown','#5d5148'],
    ['Black','#1c1c1c','images/models/coat-black.png'],
    ['Stone','#9a958a','images/models/coat-stone.png']
  ],[['t','Blazer','Houndstooth Blazer',214],['b','Bottom','Pleated Linen Trouser',118],['s','Footwear','Suede Derby Shoes',165]]),
  mk('plaid','Plaid Wide','Heritage · Winter',.93,'Wide','Brushed wool','Winter','Colour-block sweatshirt, tweed tie and wide plaid trousers. A retro look with plenty of character.',
    [['Grey','#6b6f76'],['Blue','#4a5f8a'],['Cream','#d6d0c0']],[['t','Top','Colour-block Sweat & Tie',120],['b','Bottom','Wide Plaid Trouser',128],['s','Footwear','Blue Suede Trainers',110]]),
  mk('nike','Sand Cargo','Street · All season',.97,'Boxy','Cotton jersey','All season','A boxy sand tee with black cargo pants and white sneakers. Clean, practical streetwear.',
    [['Sand','#d8c7a8'],['Black','#1d1d1d'],['Grey','#8a8d92']],[['t','Top','Sand Oversized Tee',48],['b','Bottom','Black Cargo Pant',92],['s','Footwear','White Court Sneakers',110]]),
  mk('rugby','Corduroy Rugby','Heritage · Autumn',.93,'Boxy','Cotton fleece','Autumn','A colour-block rugby half-zip with a shirt and tie, worn with wide brown corduroy trousers.',
    [['Cream','#d9d4c5'],['Navy','#26304f'],['Teal','#2b7a78']],[['t','Top','Panel Half-Zip',118],['b','Bottom','Brown Cord Trouser',98],['s','Footwear','Suede Moccasins',112]])
].map(l=>(l.id=0,l));
LOOKS.forEach((l,i)=>l.id=i);

  Object.assign(D, { LOOKS });
})();
