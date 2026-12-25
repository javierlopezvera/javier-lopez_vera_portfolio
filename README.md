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
