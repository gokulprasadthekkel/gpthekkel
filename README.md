# gpthekkel_

A static personal site with notes on systems, AI, and machine learning.

## Preview locally

```bash
python3 -m http.server 8000 --directory dist
```

Open <http://localhost:8000/>. Press Ctrl+C to stop the server.

## Structure

- `dist/` contains the published site: the landing page, notes, shared assets, and crawler files.
- `og-image.html` is the source for the shared social-preview image.
- `.github/workflows/deploy.yml` deploys the site to GitHub Pages.

## Deployment

Changes pushed to `main` are deployed automatically to <https://gokulprasadthekkel.github.io/gpthekkel/> using GitHub Actions. The workflow publishes the contents of `dist/`.

The two existing notes and their dates are examples. Google Analytics is inactive until a measurement ID is set in `dist/assets/ga.js`.
