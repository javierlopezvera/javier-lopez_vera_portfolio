# Javier López Vera — Portfolio

A responsive, static portfolio website built with HTML, CSS and vanilla JavaScript. No build step or runtime dependencies are required.

## Project structure

- `index.html` — page content and structure
- `style.css` — visual design and responsive layouts
- `script.js` — mobile navigation and current-year footer
- `assets/` — all portfolio photographs and project images, stored locally in this repository

## Preview locally

Open `index.html` in a browser. For a local server, run `python -m http.server 8000` from this folder and visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Upload the contents of this folder to the root of your GitHub repository. Keep the `assets` folder alongside `index.html`.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`, then save.
5. Wait for the deployment URL shown in the Pages section.

## Image paths

Every image is loaded from a relative path inside this repository (`./assets/filename.webp`). The portfolio does not depend on Netlify or another image host. Keep filenames and letter casing exactly as shown in the `assets` folder.

## Before publishing

Review dates, role titles, degree status, language levels and project descriptions to ensure they are current and accurate.


## Typography

- **Manrope**: headings and display titles.
- **DM Sans**: body copy, navigation, buttons and general interface text.
- **DM Mono**: small labels, metadata and section markers.


## Additional scientific poster image

The `assets/sehh-2026-poster-header.webp` file is a cropped header extracted from `Poster_JLV.pdf`, showing the poster title, authors and affiliations. Keep it in the `assets` folder when publishing.


## Selected Work image update
- Both project cards now use square image areas and remain stacked image-above-text.
- The desktop grid uses two balanced columns; mobile keeps the same square image treatment.
- `assets/sehh-2026-poster-square.webp` is a square crop of the poster page showing its title, authors and upper scientific content.


## Interactive global journey map
- The International Experience section uses a custom, inline SVG world-map illustration.
- Location markers open accessible experience cards populated with local images from `assets/`.
- The interaction is built with vanilla JavaScript; no map API, external tile service or additional dependency is required.
- Keep the existing image filenames in `assets/` unchanged.


Global journey map: includes interactive markers for Seville, Gran Canaria, Barcelona, Himarë, Beijing, West Buckland, Hamburg and Munich. The three newly added locations currently use neutral placeholder copy until their specific stories are supplied.


### Interactive world map

The International Experience map uses a locally embedded SVG with national borders derived from the Natural Earth low-resolution country dataset bundled with the GeoPandas/Pyogrio test fixtures. The map uses a Robinson world projection and a separate Europe detail inset (EPSG:3035). No external map API, JavaScript library, or runtime network request is required. Natural Earth data is public domain: https://www.naturalearthdata.com/


### Fix for the standalone world map SVG
The file `assets/world-map.svg` is a standalone SVG with its own SVG namespace and embedded styles. Upload it unchanged inside the repository `assets/` folder, alongside the other images. The expected URL is `./assets/world-map.svg` relative to `index.html`.


## Journey stages
The interactive map uses four career-development stages: Phase I · Foundation (2017–2022), Phase II · Discovery (2022–2026), Phase III · Specialisation (2026–2027), and Next Chapter · Launch (upcoming). Seville is intentionally represented as spanning Phases I and II. Himarë belongs to Phase II.

### Global Journey update
The interactive journey cards now include the approved short headlines and descriptions for all eight locations. Four personal photographs have been added locally: `hamburg-host-family.webp`, `munich-school-exchange.webp`, `west-buckland-boyer-house.webp`, and `seville-graduation.webp`. Popup descriptions are visually limited to three lines to keep the cards compact.
