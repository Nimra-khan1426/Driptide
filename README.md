<<<<<<< HEAD
# DRIPTIDE — Project Structure

```
driptide/
├── index.html              ← sirf skeleton: CSS links + sections ke placeholders
├── README.md
│
├── sections/               ← har section ki alag file (HTML andar hai)
│   ├── header.js
│   ├── hero.js
│   ├── signature-series.js     (New Drops carousel + collection page)
│   ├── collections.js          (The full looks)
│   ├── about.js
│   ├── footer.js
│   ├── look-detail.js          (look ka full-screen overlay)
│   └── cart-drawer.js          (bag + toast)
│
├── css/                    ← har section ki alag CSS (Tailwind nahi, normal CSS)
│   ├── base.css            (variables, reset, body)
│   ├── components.css      (reveal, fly animation, toast)
│   ├── header.css
│   ├── hero.css
│   ├── signature.css
│   ├── collections.css
│   ├── about.css
│   ├── footer.css
│   ├── look-detail.css
│   └── cart.css
│
├── js/                     ← har kaam ki alag JS module file
│   ├── main.js             (entry point: sections lagata hai + modules start karta hai)
│   ├── utils.js
│   ├── header.js  hero.js  signature.js  collections.js
│   ├── look-detail.js  cart.js  footer.js  reveal.js
│   └── data/
│       ├── looks.js            ← looks ke naam, price, colors yahan badlein
│       └── signature-data.js   ← New Drops products + catalog yahan badlein
│
└── images/
    ├── looks/      (hero/cards ke model cutouts — pehle base64 the, ab files)
    ├── models/     (colour variants)
    └── products/   (series videos)
```

## Kaise chalayein

`index.html` ko **seedha double-click** karke browser mein khol sakte hain — server ki zaroorat nahi.
(Hosting par upload karna ho to poora folder upload kar dein.)

## Naya section kaise add karein

1. `sections/pricing.js` banayein (kisi bhi purani section file ki tarah, HTML backticks ke andar)
2. `css/pricing.css` banayein aur `index.html` mein link karein
3. `index.html` mein jahan chahiye wahan `<div data-include="pricing"></div>` likhein, aur neeche `<script src="sections/pricing.js"></script>` add karein
4. Agar JS chahiye to `js/pricing.js` banayein, `window.Driptide.initPricing` banayein, `index.html` mein script add karein aur `js/main.js` mein call karein

## Original code mein jo fix kiye

- Tailwind CDN hata diya; saari styling normal CSS mein (`css/signature.css`)
- Nav link click par `pdEl` / `colPage` undefined variables error de rahe the (look band nahi hota tha) — hata diye
- Signature section ka HTML nesting galat tha (collection page ticker ke andar tha) — theek kiya
- Collection page ki sticky bar/filter sidebar fixed header ke neeche sahi chipakti hai
- Mobile filter drawer ab header ke upar khulta hai
- `signature-collection.html` purana duplicate tha (index.html wala naya version hai), isliye alag file nahi rakhi
=======
# Driptide
>>>>>>> 358742cdae1580a11a32b7fb53e4bbd3e59f65d3
