# TRINOVA Tea: React + Tailwind rebuild of trinovatea.shop

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## How it's put together
- `src/data/site.json`: all page content pulled from the live site (text, layout, animations, the 8 products and prices). Edit text or prices here.
- `public/images/`: every image from the site, stored locally.
- `src/components/blocks/LayoutBlock.jsx`: renders each page section on the same grid the original uses, with separate desktop, small-desktop and mobile layouts.
- `src/components/Reveal.jsx` + `src/index.css`: the scroll-in animations (fade, slide, scale, rise) with the original timings, plus hover zoom and lift.
- `src/components/blocks/ProductBlock.jsx` and `ProductListBlock.jsx`: the featured product, product pages, and the shop grid (sorting and pagination).
- `src/context/CartContext.jsx` + `CartDrawer.jsx`: the shopping bag, saved in localStorage.

## Not connected yet
- **Checkout**: the button shows a notice. Connect it to a payment provider such as Razorpay or Stripe.
- **Contact form**: it checks the fields and shows the success message, but doesn't send anything. Connect it to an email or form service.

## Deploying
This is a single-page app, so the host must send every path to `index.html`. Vercel and Netlify do this by default for Vite apps. On other hosts, add a rewrite rule.
