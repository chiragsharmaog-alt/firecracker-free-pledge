# Firecracker-Free Pledge

A zero-build, mobile-first static web application designed for instant deployment on **Netlify** (drag-and-drop or Git deploy). No backend, no paid APIs, and fast inside WhatsApp's in-app browser.

## Files

- `index.html` — Semantic layout, Open Graph / Twitter Card meta tags, KPI cards, calculator grid, certificate builder, and Sources & Methodology modal.
- `styles.css` — Warm civic design system, responsive grid (`4×2` desktop / `2×4` tablet / `1-col` mobile), per-cracker burst animations, citation popovers, print styles, and `prefers-reduced-motion` support.
- `data.js` — All 8 firecracker entries, conversion constants, quick presets, and source definitions.
- `icons.js` — Custom vibrant emoji-style inline SVG illustrations for all 8 firecrackers (consistent across Android, iOS, and desktop).
- `certificate.js` — High-DPI HTML5 Canvas certificate generator (`1600×1130` Landscape Certificate and `1080×1080` WhatsApp Share Card), PNG download, and native Web Share / WhatsApp fallback.
- `app.js` — State management, animated count-up numbers, per-cracker animations, hover/focus/tap citation popovers, modal controller, and optional disabled Google Apps Script webhook stub.
- `netlify.toml` — Zero-build publish config and security/caching headers.

## Quick Deploy on Netlify

### Option 1: Drag-and-drop (fastest)
1. Visit [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag the entire `firecracker-free-pledge` folder onto the upload area.
3. Netlify gives you a live HTTPS URL (for example, `https://firecracker-free-pledge.netlify.app`).

### Option 2: Git deploy
1. Push this folder to a GitHub/GitLab/Bitbucket repository.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Leave **Build command** empty and **Publish directory** set to `.` (already configured in `netlify.toml`).
4. Click **Deploy site**.

## Replace `[YOUR_NETLIFY_URL]`

Once your site is live, search and replace `[YOUR_NETLIFY_URL]` with your real URL (without a trailing slash, e.g. `https://firecracker-free-pledge.netlify.app`) in:

1. `index.html` — `og:url`, `og:image`, `twitter:image`, and the footer URL line.
2. `data.js` — `SITE_URL` constant (automatically populates certificates and WhatsApp share messages).

Optional: export a `1200×630` preview image named `og-preview.png` and drop it beside `index.html` for richer WhatsApp link thumbnails.

## Optional: Aggregate Pledge Counter via Google Sheets

By default, **zero user data leaves the browser**. If you optionally want to log anonymous aggregate counts (occasion, item count, PM2.5 avoided — *never* names) to a Google Sheet:

1. Create a Google Sheet → **Extensions → Apps Script**.
2. Paste a simple `doPost(e)` handler that appends a row from `JSON.parse(e.postData.contents)`.
3. Deploy as a **Web app** (`Execute as: Me`, `Who has access: Anyone`).
4. Copy the Web App URL into `app.js` by replacing `const PLEDGE_WEBHOOK_URL = '';`.

## Verification Checklist

- **Example Household preset** (`1 ladi + 10 phuljhadis + 5 anars`):
  - `85.5 g` PM2.5 avoided
  - `~713 hrs` BS-VI car-driving hours (`85.5 ÷ 0.12`)
  - `~1,425,000 m³` clean air protected (`85.5 × 1,000,000 ÷ 60`)
  - `~1,202` closed-room cigarette-smoke equivalent (`277 + 10×75 + 5×35`)
- Works with `0` items selected (renders proud **General Firecracker-Free Pledge** crest).
- Handles long names and Devanagari script on Canvas exports.
- Tested for zero horizontal overflow at `375px` mobile width.

## Primary Sources

- **Shah R, Limaye S, Ujagare D, Madas S, Salvi S.** *Lung India*, 2019; 36(4): 324–329. [PMC6625239](https://pmc.ncbi.nlm.nih.gov/articles/PMC6625239/) · DOI: [10.4103/lungindia.lungindia_440_18](https://doi.org/10.4103/lungindia.lungindia_440_18)
- **IndiaSpend / The Wire** (Swagata Yadavar, Oct 2017 / Oct 2019) cigarette-equivalent reporting (~139 µg/m³ per cigarette in a 50 m³ closed room).
- **CPCB NAAQS** (24-hr PM2.5 limit: `60 µg/m³`), **WHO 2021** (`15 µg/m³`), and India noise limit (`125 dB(AI)` at 4 m).
