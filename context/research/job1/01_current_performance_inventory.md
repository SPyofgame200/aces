# Current Performance Inventory

Scope: local repo and generated site as of 2026-04-20.

## Commands Used

- Get-ChildItem -Path site -Recurse -File
- Get-ChildItem -Path docs/assets -Recurse -File
- rg -n for extra_javascript, extra_css, plugin settings, remote URLs, event handlers
- rg -n for jQuery usage

## Generated Site Weight

Without site/.tmp_check:

- 236 files
- 11,457,315 bytes total
- 68 HTML files at 5,986,987 bytes
- 65 JS files at 1,364,321 bytes
- 66 CSS files at 388,539 bytes
- 4 source map files at 1,294,276 bytes
- 8 PNG files at 511,520 bytes
- 5 SVG files at 437,294 bytes
- 1 ZIP file at 949,595 bytes

site/.tmp_check:

- 230 files
- 11,491,838 bytes total
- Nearly the same weight as the intended generated site.

## Largest Generated Files

- site/wiki/testing/big-long-text/index.html: 1,293,773 bytes
- site/assets/javascripts/bundle.79ae519e.min.js.map: 1,026,989 bytes
- site/home/download/ACES.zip: 949,595 bytes
- site/assets/javascripts/lunr/wordcut.js: 677,463 bytes
- site/wiki/testing/comparify/index.html: 277,396 bytes
- site/wiki/testing/sliderify/index.html: 277,307 bytes
- site/assets/javascripts/workers/search.2c215733.min.js.map: 216,029 bytes
- site/wiki/dp/dp_sos/dp_sos/index.html: 205,176 bytes
- site/search/search_index.json: 163,388 bytes
- site/assets/fonts/Virgil.ttf: 151,008 bytes

## Source Asset Inventory

Largest docs/assets files:

- docs/assets/fonts/Virgil.ttf: 151,008 bytes
- docs/assets/trademark/aces_favicon.png: 133,228 bytes
- docs/assets/trademark/aces_logo.png: 133,228 bytes
- docs/assets/trademark/aces_icon.png: 133,228 bytes
- docs/assets/javascripts/jquery.min.js: 96,383 bytes
- docs/assets/fonts/Virgil.woff2: 61,248 bytes
- docs/assets/styles/neoteroi.css: 59,076 bytes
- docs/assets/javascripts/tippy.min.js: 54,752 bytes

## Global JavaScript Includes

yml/js.yml includes on every generated page:

- tablesort from unpkg
- d3 from unpkg
- local jQuery
- MathJax from jsdelivr
- Vega from jsdelivr
- Vega-Lite from jsdelivr
- Vega Embed from jsdelivr
- tippy.min.js
- progress-bar.js
- many ACES custom scripts

High-confidence issue:

- Many included scripts support features that are absent on most pages.
- The current shape prefers global capability over page-specific cost.

## Global CSS Includes

yml/css.yml includes on every generated page:

- plugin styles
- ACES styles
- every admonition style
- lab style

High-confidence issue:

- Most pages block rendering on styles for features they do not use.
- Empty styles are still listed and copied.

## Plugin Surface

Enabled performance-relevant plugins:

- search
- offline, env-disabled by default
- optimize, env-enabled by CI but optimization disabled
- privacy
- exclude-search
- mark-as-read
- minify
- build_plantuml
- charts
- diagrams
- glightbox
- kroki
- markmap
- termage
- tags
- typeset

## Runtime Surface

Custom scripts with notable event or DOM costs:

- aces-cursorify.js has many document-level event listeners, MutationObserver, requestAnimationFrame, and setInterval.
- aces-comparify.js and aces-splitify.js attach mousemove and document-level events.
- aces-markmapify.js attaches many scroll, mousemove, wheel, mousewheel, DOMMouseScroll, and pointer-like handlers.
- aces-table-sorter.js scans all article tables.
- progress-bar.js depends on jQuery for meter elements.

## Immediate Interpretation

ESACVN is feature-rich, but the current cost model is page-global. The correct direction is measured gating and build modes, not deletion. The site should keep powerful features, but pages should pay for them only when needed.

