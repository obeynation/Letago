Current hero image mapping (hot-linked to Unsplash)

...

CEO profile (About page)

This project includes a responsive hero image on the homepage. The default code uses a placeholder image service (picsum.photos). Below are easy steps for replacing that placeholder with your own real photo(s) and generating optimized, responsive image files.

FAQ (Homepage)

I added a 15-item FAQ accordion to the homepage (`index.html`). Each FAQ is an accessible block: the question is a `button` with `aria-expanded` and the answer expands/collapses with a smooth animation.

To edit the FAQ items:
1. Open `index.html` and find the `<!-- FAQ Section -->` block.
2. Add, remove, or update `<article class="faq-item">` blocks. Each one contains a `button.faq-question` followed by a `.faq-answer` container.

If you prefer a different animation or only one-open accordion behavior, I can change that — just tell me the preference.
Current hero image mapping (hot-linked to Unsplash)

- index.html — home-cleaning
- about.html — home-cleaning
- booking.html — home-cleaning
- services.html — office-cleaning
- contact.html — office-cleaning

Tip: when you replace Unsplash hotlinks with local files, use the same filename convention (e.g. `assets/hero-index-1200.jpg`) so it's easy to update the `srcset` values across pages.
# Hero Image — how to use your own real photo

This project includes a responsive hero image on the homepage. The default code uses a placeholder image service (picsum.photos). Below are easy steps for replacing that placeholder with your own real photo(s) and generating optimized, responsive image files.

How the hero currently works

- `index.html` uses a <picture> with `srcset` and `sizes` so the browser picks the best image for the viewport.
- The `<img>` includes `loading="lazy"` and `decoding="async"` for good perf.
- The CSS `.hero-image` positions the image behind the overlay and hero text using `position: absolute` and `object-fit: cover`.

Replace the placeholder with local files

1. Add your images to the `assets/` folder. Create several sizes so browsers can pick the right one, for example:
   - `assets/hero-1600.jpg` (1600×900)
   - `assets/hero-1200.jpg` (1200×675)
   - `assets/hero-800.jpg`  (800×450)
   - `assets/hero-400.jpg`  (400×225)

2. Update `index.html` in the hero <picture> block, replacing the `https://picsum.photos/...` URLs with local `assets/...` paths. Example:

```html
<picture>
  <source type="image/webp" srcset="assets/hero-1600.webp 1600w, assets/hero-1200.webp 1200w, assets/hero-800.webp 800w" sizes="(max-width: 720px) 100vw, 1200px">
  <source type="image/jpeg" srcset="assets/hero-1600.jpg 1600w, assets/hero-1200.jpg 1200w, assets/hero-800.jpg 800w" sizes="(max-width: 720px) 100vw, 1200px">
  <img src="assets/hero-1200.jpg" alt="Descriptive alt text" class="hero-image" loading="lazy" decoding="async">
</picture>
```

3. If the image is purely decorative, set `alt=""` and add `aria-hidden="true"` to the `<img>`.

Generating optimized images

- Use an image editor or online tool (Squoosh.app) to export different sizes and formats (JPEG/WEBP). WebP typically has better compression.

- From command line with ImageMagick + cwebp:

```powershell
# create resized jpegs
magick original.jpg -resize 1600x900 assets/hero-1600.jpg
magick original.jpg -resize 1200x675 assets/hero-1200.jpg
magick original.jpg -resize 800x450 assets/hero-800.jpg

# convert to webp
cwebp assets/hero-1600.jpg -q 80 -o assets/hero-1600.webp
cwebp assets/hero-1200.jpg -q 80 -o assets/hero-1200.webp
cwebp assets/hero-800.jpg -q 80 -o assets/hero-800.webp
```

Notes & recommendations

- Prefer multiple sizes + `srcset` to save bandwidth on mobile.
- Keep `alt` text concise and meaningful when the image adds content.
- Keep `loading="lazy"` for non-critical images to save initial load, but consider omitting it on above-the-fold hero images for improved Largest Contentful Paint (LCP) if loading performance needs tuning.

If you'd like, I can:
- Replace the placeholder with a sample local image I add to `assets/` for you to experiment with, or
- Walk you through uploading your own image and I will add the responsive versions and update the HTML for you.

Hero images on other pages

I added real hero images pulled from Unsplash to the other page hero sections so your site looks more polished out-of-the-box:
- `about.html` — residential / home cleaning image
- `booking.html` — cleaning team / booking hero (uses smaller hero layout)
- `services.html` — office cleaning / services hero
- `contact.html` — clean workspace / contact hero

Each of these sections uses a responsive <picture> with multiple sized URLs from Unsplash so the browser picks an appropriate size for the screen. These are currently hot-linked to Unsplash (convenient for demos). If you'd prefer permanent, fast-loading assets you can:

1. Download the images you like and place them in `assets/`.
2. Replace the Unsplash URLs in each page's hero <picture> block with `assets/your-image-1200.jpg` (and add other sizes + webp versions if you have them).

If you'd like, I can download matching images locally, create multiple sizes and add srcset entries for you.

Team avatars (About page)

The team avatars on `about.html` use Unsplash hotlinks now (4 headshots). If you want to use your own local photos instead later, place them in the `assets/` folder and update the <img> src attributes. Recommended filenames and sizes:

- `assets/team-jennifer-400.jpg` (400×400)
- `assets/team-michael-400.jpg` (400×400)
- `assets/team-sarah-400.jpg`  (400×400)
- `assets/team-david-400.jpg`  (400×400)

When switching to local files, update each `<img src="...">` in `about.html` and the site will keep the same circular 96×96 avatar look (CSS already set to fill and crop images to the avatar container).

CEO profile (About page)

I added a short CEO profile section below "Our Story" with an image and a short message from the CEO. To change the CEO photo later, replace the `<img>` inside the `.ceo-image` block in `about.html` with your local file (recommended size ~800×800) and keep the `class="ceo-img"` so the CSS continues to crop and size it properly.

Service before/after galleries

Each service detail now includes a Before & After gallery with 6 'before' and 6 'after' images (hot-linked to Unsplash for demo). The gallery appears only on the service detail view (click a service on the overview to open it).

How it works:
- `services.js` includes a `gallery` array for each service (6 pairs).
- When a service detail is shown, the gallery is injected into `#before-after-gallery` and each card contains `data-before` and `data-after` attributes with the URLs. Tapping the image or the toggle button switches between the before/after image.

To replace with local files:
1. Save your images in `assets/` following a naming pattern (eg. `home-before-1.jpg`, `home-after-1.jpg`).
2. Update the `gallery` entries inside `services.js` to point to the local paths.

Let me know if you want me to download and add local copies for all gallery images (I can generate optimized webp + jpg variants), or if you prefer to add your own later.

Booking page service cards

I added an attractive, responsive grid of service cards to `booking.html` (up to 10 cards). The cards show a representative image, the service name, pricing text and a short set of tools used. Clicking a card's "Book" button will prefill the booking form and scroll the user to it.

To change the content:
- The cards are generated by `booking.js` using `servicesData` from `services.js` (so keep `services.js` included on the page).
- To use local images, update `servicesData` entries or point the card image to `assets/<your-image>.jpg`.

If you'd like I can fetch and save copies of the current demo images to `assets/` and update the cards to reference local images instead of Unsplash hotlinks.

Favicon (browser tab icon)

- A favicon is the small image shown on the browser tab next to the page title. I added a simple SVG favicon at `assets/favicon.svg` and wired it into each page's <head>.
- To swap in your own favicon, place your icon files in the `assets/` folder and update the link tags in each page's head.

Recommended files to include for best compatibility:
- `assets/favicon.svg` (modern browsers support SVG favicons)
- `assets/favicon-32.png` (fallback for older browsers)
- `assets/apple-touch-icon.png` (optional, used when users add the site to an iOS home screen)

Example head snippet to support multiple formats:

```html
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="icon" href="assets/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="assets/apple-touch-icon.png">
```

Testing locally:
- Open the page in your browser and refresh (browsers sometimes cache favicons — do a hard refresh or open an incognito window).

If you'd like I can generate PNG/ICO fallback files and add them for you (or convert a source image you provide into the proper sizes). Just tell me which image you want to use.
