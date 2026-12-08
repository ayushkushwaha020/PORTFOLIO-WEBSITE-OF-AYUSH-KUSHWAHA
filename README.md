# Ayush Kushwah · Scroll Portfolio

A scroll-snapping, single-section-at-a-time portfolio for Ayush Kushwah, a B.Tech AI & ML student at Sharda University in Agra. Each project owns a full viewport section with a rising-from-below entrance animation. Only the current section is visible at a time.

## Files

- `index.html` — semantic page structure: intro, ten projects, contact
- `styles.css` — scroll snap layout, typographic emphasis, responsive styles, reduced-motion support
- `script.js` — IntersectionObserver current-section tracking, keyboard navigation (Arrow/Page/Home/End), scroll-snap refinement
- `robots.txt` — search-engine crawling rules
- `render.yaml` — Render static-site deployment configuration

## Preview locally

From this folder:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy on Render

`render.yaml` defines a static site with the repository root as the publish directory:

1. Push this folder to your GitHub repository.
2. In Render, create **New → Blueprint** (or a Static Site) and point it at the repository/folder.
3. Set **Build Command:** `echo "No build step required"`
4. Set **Publish Directory:** `.`
5. Render serves the static site over HTTPS.

## Keyboard navigation

- `ArrowDown` / `PageDown`: next section
- `ArrowUp` / `PageUp`: previous section
- `Home`: first section
- `End`: last section
- `Tab`: focus links and controls within the current section

## Accessibility

- Content is semantic HTML; all sections are in the DOM and reachable without JavaScript.
- `aria-current="section"` on the active section and matching nav dot.
- Skip link, focus-visible styles, contrast-checked typography, reduced-motion support.
