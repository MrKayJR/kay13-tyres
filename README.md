# NazKar13 tyre store (concept redesign)

Static front-end: size finder, vehicle finder, shop with promotions, product pages, cart, demo checkout.
Not the official NazKar13 site. Checkout is a demo: no payments are taken.

## Update the stock
Edit `stock.csv` (or replace it) with these columns, first row = headings:

`Item Code, Tyre Size, Tyre Description, Brand, Pricing, Promotional Pricing, Promotion Category`

The site reads `stock.csv` on every page load. Promo price must be lower than Pricing to show as a promotion.
If the file is missing the site falls back to built-in sample stock.

## Structure
```
index.html  css/styles.css  js/app.js  stock.csv
assets/ (favicon, share image)   proxy/worker.js (Wheel-Size API proxy, optional)
404.html  robots.txt  sitemap.xml  .nojekyll
```

## Deploy (GitHub Pages)
Settings > Pages > Deploy from a branch > main / (root). Live at https://mrkayjr.github.io/nazkar13-tyres/

## Vehicle search
Uses sample fitment data. Live data needs a Wheel-Size API key behind `proxy/worker.js` (never put the key in the website code), then set `LIVE=true` in `js/app.js`.

## Before launch
- [ ] Confirm WhatsApp number (currently the landline 011 028 8777), address, hours, returns policy
- [ ] Real product data in `stock.csv`; real payment gateway (PayFast, Peach, Ozow, Yoco) before taking orders
- [ ] Owner's approval to use NazKar13 name, brands and content
