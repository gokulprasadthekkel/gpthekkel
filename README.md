# gpthekkel_ — static site

## Preview locally

Open `dist/index.html` in your web browser, or start a local web server from this folder:

    python3 -m http.server 8000 --directory dist

Then open http://localhost:8000/ in your own browser. Stop the server with Ctrl+C. All links between pages are relative, so both ways work.

## Layout

    dist/
      index.html                              landing page
      404.html                                custom not-found page (must be named 404.html at the root)
      notes/<slug>.html                       one file per note
      assets/room.css room.js article.css ga.js room.svg favicon.svg og-image.png
      robots.txt sitemap.xml                  must stay here (crawlers look at the web root only)

- `dist/index.html`: landing page, note cards and tag-filter buttons; the room scene is an `<img>` of `assets/room.svg`.
- `dist/404.html`: the not-found page, in the same pixel-art style. GitHub Pages serves it for any missing path, which is why it sits at the root; it is marked `noindex` and stays out of `sitemap.xml`.
- `dist/notes/`: the notes. `when-predictions-arent-enough.html` and `what-a-system-remembers.html` are samples; `AGENTS.md` is the recipe for adding one.
- `dist/assets/room.svg`: the pixel-art room, including the speech bubble. One source of truth: `dist/index.html` and `og-image.html` both use it, so edit the art here and regenerate the thumbnail.
- `dist/assets/room.css`: shared site styles, room and notes styles.
- `dist/assets/article.css`: shared reading styles for notes.
- `dist/assets/room.js`: room interaction, note sorting and tag filtering.
- `dist/assets/ga.js`: Google Analytics 4 loader, loaded by every page; set `GA_ID` here.
- `dist/assets/favicon.svg`: tab icon.
- `dist/assets/og-image.png`: 1200×630 link-preview image used by `og:image` on every page.
- `dist/robots.txt`, `dist/sitemap.xml`: crawler access and the list of pages to index.
- `og-image.html` (repo root, not deployed): source of `dist/assets/og-image.png`.
- `AGENTS.md`: instructions for adding notes (read by coding assistants).

The notes and dates are illustrative. Tags and filter counts are maintained manually.

## Before publishing (SEO and analytics)

1. Canonical URLs, `og:url`, `og:image`, `robots.txt` and `sitemap.xml` are already set to `https://gokulprasadthekkel.github.io/gpthekkel`, which is right for a repo named `gpthekkel`. If you name the repo `gokulprasadthekkel.github.io` instead, Pages publishes at the root and the `/gpthekkel` prefix has to go:

       grep -rl gokulprasadthekkel.github.io/gpthekkel dist | xargs sed -i '' 's#gokulprasadthekkel\.github\.io/gpthekkel#gokulprasadthekkel.github.io#g'

   Custom domain: replace the host in those same files, then add the `CNAME`/DNS setup GitHub asks for.

   Canonical tags are only correct once this matches the published URL exactly (including a custom domain, if you use one).
2. Create a GA4 property at <https://analytics.google.com> (Admin → Data streams → Website), copy the Measurement ID (`G-` plus 6 characters) into `GA_ID` in `dist/assets/ga.js`. Until it is set, no analytics request is made.
3. Link previews are already wired up: every page points at `dist/assets/og-image.png`. To change the picture, edit `og-image.html` in the repo root and regenerate it (needs Chrome, no install):

       "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --window-size=1200,630 --virtual-time-budget=6000 --screenshot=dist/assets/og-image.png og-image.html

   All notes share this one image; give a page its own `og:image` only if you want per-note previews.

For Google: publish first, then submit `https://gokulprasadthekkel.github.io/gpthekkel/sitemap.xml` in [Google Search Console](https://search.google.com/search-console) after verifying the property (DNS TXT record is the easiest method on GitHub Pages).

## Mobile

The only breakpoint is `max-width:700px` in `dist/assets/room.css`: single-column notes, stacked header, hidden `~/home` side text, room drawn at 100% width. No horizontal scroll down to 500px CSS width.

To check it yourself: Chrome DevTools → toggle device toolbar (`Cmd+Shift+M`) → pick iPhone SE (390px), or open the site on your phone from the deployed URL. For a screenshot from the command line:

    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --window-size=500,1400 --virtual-time-budget=4000 --screenshot=mobile.png http://localhost:8099/

Chrome refuses windows narrower than 500px, so use DevTools or a real phone for a true 390px check.

## GitHub Pages

The deployable static site is the contents of `dist/`. One simple option is to put those contents at the root of a GitHub repository named `gpthekkel` (or `gokulprasadthekkel.github.io` for a root-level site, see step 1 above) and configure GitHub Pages to publish from that branch and root folder. GitHub Pages serves `dist/404.html` with a real 404 status for any URL that has no file, so keep that file at the root and do not link to it from the sitemap. Keep `AGENTS.md` in the repository for your coding assistant. This folder is not a Git repository yet and contains no deployment credentials.
