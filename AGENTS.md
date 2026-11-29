# Adding a note (article)

Layout: `dist/index.html` is the landing page, notes live in `dist/notes/`, all shared files live in `dist/assets/`, and `dist/404.html` + `robots.txt` + `sitemap.xml` stay at the `dist/` root (GitHub Pages and crawlers only look for them there). Nothing else belongs at the root. `404.html` is marked `noindex` and never goes in the sitemap.

The site uses `dist/assets/room.css` for shared colors, fonts, tags, header and footer, and `dist/assets/article.css` for article layouts and reading elements. The pixel-art room is `dist/assets/room.svg`, used by the landing page and by `og-image.html`; edit the art in that one file, then regenerate `dist/assets/og-image.png` (command in `og-image.html`). Both sample notes use these files. Keep changes to shared styles in these files so they apply consistently to every note.

The site is published from `https://gokulprasadthekkel.github.io/gpthekkel`. Absolute URLs appear only in `canonical`, `og:url`, `og:image`, `twitter:image`, `sitemap.xml` and `robots.txt`; everything else uses relative paths.

Copy this checklist and tick it off. Steps 1-7 are all required; a note is not done until step 9 passes.

## 1. Pick the file name (it is the URL, so choose once)

- `dist/notes/<slug>.html`, where `<slug>` is 2-4 kebab-case words from the title: `what-a-system-remembers.html`.
- Lowercase, no underscores, no dates in the name. Never rename after publishing; a rename breaks inbound links and the index page.

## 2. Copy `dist/notes/what-a-system-remembers.html` to the new file

Keep both `<link rel="stylesheet">` tags (`../assets/room.css`, `../assets/article.css`) and the `<script src="../assets/ga.js" async></script>` tag. The `../` matters: notes are one level below the shared files.

## 3. Fill in the `<head>` SEO block

Replace every value; the block must be unique to this note. `<title>` and `meta description` are the two that matter most for search.

```html
<meta name="description" content="One sentence, 120-160 characters, in your own words. It is shown under the result in Google.">
<title>What should a system remember? — gpthekkel_</title>
<link rel="canonical" href="https://gokulprasadthekkel.github.io/gpthekkel/notes/SLUG.html">
<meta property="og:type" content="article">
<meta property="og:title" content="What should a system remember?">
<meta property="og:description" content="Same sentence as the meta description.">
<meta property="og:url" content="https://gokulprasadthekkel.github.io/gpthekkel/notes/SLUG.html">
<meta property="article:published_time" content="YYYY-MM-DD">
<meta name="twitter:title" content="What should a system remember?">
<meta name="twitter:description" content="Same sentence as the meta description.">
```

Rules:

- `<title>`: fits in one search-result line (the sample titles are 43-45 characters), ends with ` — gpthekkel_`. Plain text: no `▣`, no trailing `_` cursor (that underscore belongs to the visible `<h1>` only).
- `og:title` and `twitter:title`: the bare title, no site name.
- Description: exactly one sentence, 120-160 characters (Google cuts near 160), no ellipsis, and never copy it from the first sentence of the article.
- `og:url`, `canonical` and the file name must agree exactly, including `.html`.
- Leave `og:image` / `twitter:image` pointing at `.../assets/og-image.png` unless you make a per-note image (step 8); `twitter:card` stays `summary_large_image`.

## 4. Write the body for both readers and crawlers

- `<h1>` is the page title, with the `<span>_</span>` cursor. One `<h1>` per page.
- `p.post-intro` restates the promise of the note in one short paragraph; it is what appears above the fold and in link previews.
- Set `<time datetime="YYYY-MM-DD">` in `div.post-meta` and show the same date next to it. `<time>` is not decoration: a missing `datetime` loses the date signal.
- `div.post-label` and the second `div.post-meta` span hold a short kicker (`~/notes / MEMORY`); the sample pages say `EXAMPLE NOTE` / `EXAMPLE ARTICLE` and must not keep that wording once the note is real.
- Tags appear twice and must agree: `div.tags` in the article's `header.post-header`, and the card's `data-tags` + `div.tags` (step 5). `room.js` can only match the card's `data-tags`, so reuse an existing tag spelling unless you mean to add a filter.
- Inside `<article class="prose">` use ordinary semantic HTML: `h2` for sections, `h3` only under an `h2` (never skip a level), `p`, `ul`/`ol`, `blockquote`, `pre` + `code`. All inherit the shared styles. `<div class="note"><strong>LABEL</strong>Text</div>` makes a callout.
- First paragraph must stand on its own and state the point: crawlers weight the opening text heavily and there is no summary field to fall back on.
- Links get descriptive text (`the note about memory` not `click here`). A link to another note is just the sibling file name (`sibling-slug.html`); a link back to the landing page is `../index.html`. Internal links are how a new note gets discovered without a rebuild.
- Any `<img>` needs `alt` describing the image, `width`/`height` so the text does not jump, and `loading="lazy"` when it is below the fold. Put the image file in `dist/assets/`.

## 5. Add the card to `dist/index.html`

Insert it inside `div.note-grid`, with the same URL, date and tags as the page:

```html
<a class="note-card" href="notes/SLUG.html" data-date="YYYY-MM-DD" data-tags="memory|systems">
  <div class="card-top"><span>~/notes</span><time datetime="YYYY-MM-DD">NOV 28, 2026</time></div> <!-- the sample cards say EXAMPLE NOTE -->
  <div class="card-symbol">✳ <span>▤</span></div>
  <h3>What should a system remember?</h3>
  <p>One or two sentences of your own summary. It may differ from the meta description.</p>
  <div class="tags"><span>memory</span><span>systems</span></div>
  <div class="card-footer">OPEN NOTE <span>↗</span></div>
</a>
```

`room.js` sorts cards newest first from `data-date`, and filters from `data-tags` (`|`-separated), so the two attributes are the source of truth; the visible date and tags are just text and must match.

## 6. Update filter buttons and counts

They are maintained by hand, not generated. In `div#filter-buttons`: add a `<button data-tag="newtag">` if the tag is new, and bump the `<small>` count on `all` and on every tag the note uses. Counts must equal the real number of cards, or the filter looks broken; the check in step 9 compares the two.

## 7. Add the URL to `dist/sitemap.xml`

```xml
<url><loc>https://gokulprasadthekkel.github.io/gpthekkel/notes/SLUG.html</loc><lastmod>YYYY-MM-DD</lastmod></url>
```

`dist/robots.txt` needs no change, and `404.html` never gets an entry.

## 8. Optional: a per-note social image

The default thumbnail is the room, shared by every page. To give a note its own, make a 1200x630 PNG at `dist/assets/SLUG-og.png` (under 1 MB, copy the layout from `og-image.html`), then point that page's `og:image` and `twitter:image` at the absolute URL.

## 9. Check before calling it done

```bash
python3 -m http.server 8000 --directory dist   # then open http://localhost:8000/
grep -o 'class="note-card"' dist/index.html | wc -l                # number of cards
grep -o '<loc>[^<]*' dist/sitemap.xml                              # every page, including the new one
grep -o 'href="[^"]*\.html' dist/index.html | sort -u              # every card link exists in dist/notes/
grep -ho '<title>[^<]*' dist/index.html dist/notes/*.html          # titles, one per line, all different
grep -ho 'name="description" content="[^"]*"' dist/index.html dist/notes/*.html   # descriptions, all different
```

Pages are one long line, so `grep -c` (which counts lines) under-reports: use `grep -o ... | wc -l`.

Tag counts are the most common mistake. Check them against the cards:

```bash
python3 - <<'PY'
import re, collections
h = open('dist/index.html').read()
cards = collections.Counter(t for a in re.findall(r'data-tags="([^"]*)"', h) for t in a.split('|'))
print('cards per tag:', dict(cards))
print('button counts:', re.findall(r'data-tag="([^"]*)"[^>]*>[^<]*<small>(\d+)', h))
PY
```

The two lists must agree, and `all` must equal the card count.

- The new URL opens, and the card plus the `~/notes` list reach it.
- `<title>` and `meta description` are each unique across the pages (the two greps above).
- Canonical, `og:url` and the file name match; the date in `article:published_time`, `<time datetime>` and `data-date` match.
- Filter for each new tag shows the new card and the count is right.
- Read it at desktop width and at 390px (Chrome DevTools device toolbar): headings, code blocks, and any diagram still fit without sideways scroll.
- If you later edit a published note, bump `lastmod` in `sitemap.xml` and add `<meta property="article:modified_time" content="YYYY-MM-DD">`.

The two existing notes are examples with illustrative dates and should be replaced before publication. Custom article components can extend `article.css`, but should continue to use the same type, spacing and palette.
