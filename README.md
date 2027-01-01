# Royyal Tourist

Static travel website for Royyal Tourist, featuring destination information, tour packages, vehicle details, and a video slider.

## Run locally

Open `index.html` in a browser or serve this folder with a local static web server. The site uses relative asset paths under `assets/`.

## Structure

- `index.html` – all page content
- `style.css` – design system and every section's styles
- `script.js` – slider, tours, fleet, booking forms (WhatsApp) and reviews
- `animations.js` – scroll animations (GSAP + ScrollTrigger, bundled in `assets/vendor/gsap/`)
- `assets/optimized/` – light WebP copies used in cards; after adding photos run `python3 tools/build-optimized-images.py` (needs Pillow)
