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
- `data/hotels.js` – hotel recommendations for the tour booking form (empty until names are added)

## Admin panel

`admin.html` edits the tours and vehicles in `data/catalogue.js`. Each save goes through `api/admin.mjs`, which commits to `main`, and Vercel then deploys that commit. New photos are stored in `assets/uploads/`.

Set these in Vercel under Settings > Environment Variables, then redeploy. Never put them in this repository.

- `ADMIN_PASSWORD`: the admin panel password, at least 12 characters.
- `GITHUB_TOKEN`: a fine-grained GitHub token for this repository only, with **Contents: Read and write**.

Bookings are not stored. They go to WhatsApp only.
