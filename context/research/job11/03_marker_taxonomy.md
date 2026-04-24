# Marker Taxonomy

## Exact Feature Signatures

Use these for decision counts:

- Mermaid:
  - `pre class="mermaid"`
- Markmap:
  - `mkdocs-markmap`
- Math:
  - `arithmatex`
- Comparify:
  - `details class="comparify"`
  - `comparify-slider`
- Containify:
  - `class="containify"`
- Splitify:
  - `details class="splitify"`
- Sliderify:
  - `details class="sliderify"`
- Decorative runtime:
  - `cursorify-arrow`
  - `footer-bubble`
  - `focusify-wrapper`

## Global Asset Signatures

Use these to measure broad runtime scope:

- `tablesort.min.js`
- `d3.min.js`
- `tex-mml-chtml.js`
- `vega-embed@6`
- `jquery.min.js`
- `aces-mermaid.js`
- `aces-markmapify.js`
- `aces-cursorify.js`

## External Domain Signatures

- `https://unpkg.com`
- `https://cdn.jsdelivr.net`
- `https://kroki.io`
- `https://fonts.bunny.net`
- `https://fonts.gstatic.com`
- `https://www.googletagmanager.com`

## Exploratory-Only Markers

These are useful for fast scanning but too noisy for final counts:

- `comparify`
- `containify`
- `sliderify`
- `markmap`

Reason:

These strings can also appear in global asset paths, stylesheet names, or script names.
