# RIVAAZ Production — Static Site

This is a simple, static promotional website for RIVAAZ Production (Pre-Wedding, Weddings, Traditional Ceremonies). It's designed to be hosted locally or on any static hosting provider.

## What's included

- `index.html` — single-page site with Home, Blogs, Films, Packages, About, and Contact sections.
- `styles.css` — responsive styling.
- `scripts.js` — small JS for navigation, contact form (mailto) and WhatsApp integration.

## Run locally

From the repository root (where this README lives) you can run a simple Python server:

```powershell
cd .\rivaz-production
python -m http.server 8000
```

Open `http://localhost:8000` in your browser.

## Replace placeholders

- WhatsApp number: Replace `919XXXXXXXXX` in `scripts.js` and in `index.html` (`waLink` & `whatsappFloat`) with your full international number (no plus sign).
- Videos / images: Replace remote images or embed your own videos in the `Films` section.

## Next steps / Improvements

- Add a backend (server/API) to accept contact form submissions instead of `mailto`.
- Add gallery pages for photos and more films with lazy loading.
- Add SEO meta tags and structured data for local business.

---

RIVAAZ Production — Curating timeless memories.
