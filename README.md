# Javier López Vera — Portfolio

A responsive, static portfolio website built with HTML, CSS and vanilla JavaScript. No build step or dependencies required.

## Preview locally

Open `index.html` in a browser. For a local server, run `python -m http.server 8000` from this folder and visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a new GitHub repository (for example `javier-portfolio`).
2. Upload the contents of this folder to the repository root. `index.html` must be at the root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for the deployment URL shown in the Pages section.

## Important before publishing

- The images currently load from the existing Netlify site's `/assets/` folder so this version can be previewed without re-uploading the photographs. To make the GitHub version fully independent, download those images from the existing portfolio and place them in a local `assets/` folder, then change each image URL in `index.html` to `assets/filename`.
- Replace the generic LinkedIn destination (`https://www.linkedin.com/`) with your exact profile URL.
- Verify all dates, role titles, degree status, language levels and project descriptions. The page content has been reconstructed from the public portfolio and should be proofread before being used professionally.
- The current `English C2 · CPE Proficiency` line is reproduced from the existing site; change it if your certificate or level should be stated differently.
