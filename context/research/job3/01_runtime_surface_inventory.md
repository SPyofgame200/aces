# Runtime Surface Inventory

Status: completed as research

## Global Script Surface

`yml/js.yml` currently puts these feature-relevant scripts on every page:

- Tablesort CDN.
- D3 CDN.
- jQuery local copy.
- MathJax CDN.
- Vega CDN.
- Vega-Lite CDN.
- Vega-Embed CDN.
- Tippy local copy.
- `scrollbar.js`, currently empty.
- `progress-bar.js`, jQuery-based.
- `aces-mermaid.js`.
- `aces-parallax.js`.
- `aces-focusify.js`.
- `aces-cursorify.js`.
- `aces-sliderify.js`.
- `aces-comparify.js`.
- `aces-markmapify.js`.
- `aces-containify.js`.
- `aces-table-sorter.js`.
- other ACES UI scripts.

Generated `site/index.html` currently includes 32 external scripts. This includes visualization libraries even though home has no Mermaid, Markmap, Vega, comparify, containify, sliderify, or splitify marker.

## Generated Feature Counts

Counts exclude `site/.tmp_check`.

| Feature | Generated HTML pages |
| --- | ---: |
| Mermaid | 3 |
| Markmap | 5 |
| MathJax arithmatex | 18 |
| Vega-Lite | 0 |
| Comparify | 3 |
| Containify | 3 |
| Sliderify | 0 |
| Splitify | 1 |

## Generated Feature Pages

Mermaid:

- `site/wiki/dp/dp_sos/dp_sos/index.html`
- `site/wiki/dp/dp_sos/main_figure/index.html`
- `site/wiki/testing/mermaid/index.html`

Markmap:

- `site/wiki/dp/dp_sos/bruteforce_iterative/index.html`
- `site/wiki/dp/dp_sos/bruteforce_recursive/index.html`
- `site/wiki/dp/dp_sos/bruteforce_recursive_diagram/index.html`
- `site/wiki/dp/dp_sos/dp_sos/index.html`
- `site/wiki/testing/neoteroi/index.html`

Comparify:

- `site/wiki/testing/comparify/index.html`
- `site/wiki/testing/neoteroi/index.html`
- `site/wiki/testing/spyofgame/index.html`

Containify:

- `site/wiki/dp/dp_sos/bruteforce_iterative/index.html`
- `site/wiki/dp/dp_sos/bruteforce_recursive/index.html`
- `site/wiki/dp/dp_sos/dp_sos/index.html`

Splitify:

- `site/wiki/testing/sliderify/index.html`

## Current Script Risks

High-confidence runtime risks:

- Rare visualization libraries load globally.
- Some local scripts assume target DOM nodes exist.
- Some local scripts assume remote global variables already exist.
- Some interactive scripts add high-frequency listeners without lifecycle cleanup.
- Some scripts are duplicated in purpose: `aces-mermaid.js` and `mermaid-loader.js`, plus plugin-generated Markmap assets and custom `aces-markmapify.js`.

## Interpretation

The site should not remove features. It should make feature cost proportional to page content.

The most important measurement after implementation is not only byte count. It is:

- normal page script request count
- normal page console error count
- feature page rendering correctness
- repeated navigation double-initialization count
- fallback behavior when a CDN fails
