# Feature Surface Inventory

Status: completed as research

## Summary

ESACVN has a small number of visualization and advanced collapsible pages, but a broad global runtime. The performance issue is less about the existence of features and more about the absence of feature gates.

## Markdown Feature Usage

Mermaid:

- `docs/wiki/testing/mermaid.md`: eleven Mermaid fences.
- `docs/wiki/dp/dp_sos/main_figure.md`: one Mermaid fence.

Markmap:

- `docs/wiki/dp/dp_sos/bruteforce_iterative.md`: one Markmap fence.
- `docs/wiki/dp/dp_sos/bruteforce_recursive_diagram.md`: one Markmap fence.
- `docs/wiki/testing/neoteroi.md`: one Markmap fence inside a testing comparify block.

Containify:

- `docs/wiki/dp/dp_sos/bruteforce_recursive.md`: seven containify blocks.
- `docs/wiki/dp/dp_sos/bruteforce_iterative.md`: seven containify blocks.

Comparify:

- `docs/wiki/testing/comparify.md`: many comparify blocks, including nested tests.
- `docs/wiki/testing/spyofgame.md`: three comparify blocks.
- `docs/wiki/testing/neoteroi.md`: three comparify blocks.

Sliderify:

- No matching source block found by the current scan.
- `docs/wiki/testing/sliderify.md` exists and is large, but its first content uses splitify tests. This needs manual review before any sliderify decision. Current automatic marker scan did not find `??? sliderify`.

Splitify:

- `docs/wiki/testing/sliderify.md` contains many splitify test blocks.
- `docs/assets/javascripts/aces-splitify.js` exists.
- `docs/assets/styles/aces-splitify.css` exists.
- Current `yml/js.yml` and `yml/css.yml` include sliderify assets, not splitify assets.
- This looks like either a renamed feature, a disabled feature, or a navigation naming mismatch.

Vega-Lite and diagram fences:

- No matching `vegalite` or `diagram` fence was found by the current scan.
- Vega and diagram libraries still appear in global configuration or plugin configuration.

## Global Runtime Surface

Configured global scripts:

- `https://unpkg.com/tablesort@5.3.0/dist/tablesort.min.js`
- `https://unpkg.com/d3@6.7.0/dist/d3.min.js`
- `assets/javascripts/jquery.min.js`
- `https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js`
- `https://cdn.jsdelivr.net/npm/vega@5`
- `https://cdn.jsdelivr.net/npm/vega-lite@5`
- `https://cdn.jsdelivr.net/npm/vega-embed@6`
- `assets/javascripts/tippy.min.js`
- `assets/javascripts/scrollbar.js`
- `assets/javascripts/progress-bar.js`
- all ACES feature scripts listed in `yml/js.yml`

Configured global feature styles:

- `assets/styles/aces-sliderify.css`
- `assets/styles/aces-comparify.css`
- `assets/styles/aces-containify.css`
- `assets/styles/aces-markmapify.css`
- many admonition styles

## Generated Output Signals

Large pages related to the current feature set:

- `site/wiki/testing/comparify/index.html`: 277,396 bytes.
- `site/wiki/testing/sliderify/index.html`: 277,307 bytes.
- `site/wiki/testing/neoteroi/index.html`: 82,598 bytes.
- `site/wiki/dp/dp_sos/bruteforce_recursive/index.html`: 116,288 bytes.
- `site/wiki/dp/dp_sos/bruteforce_iterative/index.html`: 111,562 bytes.

Large generated diagram assets:

- `site/wiki/dp/dp_sos/dp_sos-bruteforces-recursive.svg`: 127,941 bytes.
- `site/wiki/dp/dp_sos/dp_sos-bruteforces-iterative.svg`: 112,596 bytes.
- `site/wiki/dp/dp_sos/dp_sos-bruteforces-recursive-usage.svg`: 98,146 bytes.
- `site/wiki/testing/test.svg`: 98,131 bytes.

## Interpretation

- It is reasonable to keep the features available.
- It is expensive to load support code globally.
- Testing pages should keep feature experiments, but production pages should pay only for features they use.
- The later implementation should use generated HTML selectors as the final truth because MkDocs plugins may transform Markdown into different output.

## False Positive Risks

- Some generated content may be minified to one line, which makes simple text searches noisy.
- Source scans may miss generated plugin output.
- Some features may be configured now for future content, not current content.
- A file can be copied into `site` even when no page links it.
