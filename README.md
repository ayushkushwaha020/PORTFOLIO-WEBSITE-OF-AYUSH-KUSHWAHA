# Ayush Kushwah · Portfolio

A responsive, dependency-free portfolio for Ayush Kushwah, a B.Tech AI & ML student at Sharda University in Agra. It presents verified work across AI-assisted tools, practical software, and interactive browser games.

## Sections

- Hero introduction
- Ten selected projects: four AI/software projects and six games
- About, verified skills, and recognition
- Contact links
- A full scroll-animation implementation brief in `SCROLL-ANIMATION-PROMPT.md`

## Files

- `index.html` — semantic page structure and content
- `styles.css` — theme, layout, components, and responsive styles
- `script.js` — mobile navigation and current-year footer
- `robots.txt` — search-engine crawling rules
- `render.yaml` — Render static-site deployment configuration
- `SCROLL-ANIMATION-PROMPT.md` — production brief for a future scroll-driven, particle-morph version

## Preview locally

From the repository root:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000`. You can also open `index.html` directly in a browser, though `file://` limits some checks such as `robots.txt`.

## Deploy on Render

`render.yaml` defines a static site with the repository root as the publish directory:

1. Push this repository to GitHub.
2. In Render, create a **New Blueprint** (or import `render.yaml`).
3. Select this repository and apply the blueprint.
4. Render serves the static site over HTTPS and creates previews for pull requests.

No build command is required. Update `[FILL: production URL]` metadata only after the canonical Render URL is known.

## Content accuracy

Project descriptions, technologies, and links come from the repositories and the GitHub profile README. Screenshots and outcomes not supplied by the owner are intentionally omitted rather than invented.
