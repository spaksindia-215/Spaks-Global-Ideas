# Spaks Global Ideas — Website

Multi-page marketing & price-list website for **Spaks Global Ideas** — cleaning-product
concentrates, raw materials, colours, perfumes and thickners.

Built with **Next.js (App Router)**, plain CSS and `lucide-react` icons.

## Pages

| Route | Description |
| --- | --- |
| `/` | Home — hero, stats, 13 product ranges, why-us |
| `/products/` | All ranges with live search |
| `/products/[slug]/` | Category price list (13 static pages) |
| `/about/` | Company profile |
| `/contact/` | Contact, FAQs, bank details, map link |

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build

```bash
npm run build
```

The site is configured with `output: 'export'`, so the production build is a fully
static site in `out/` — deployable to GitHub Pages, Netlify, Vercel or any static host.

## Data

All product data (names, codes, dilution, packing, rates) and contact details live in
[`data/catalog.js`](data/catalog.js). Rates match the printed catalogue (GST paid;
factory thickners tax paid 18%).

- Phone / WhatsApp: +91 92661 05422
- Address: E-38 Budh Vihar, Badarpur, Delhi - 110044
- Hours: 10:00 AM – 4:30 PM (day time)
