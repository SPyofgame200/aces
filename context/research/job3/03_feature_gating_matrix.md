# Feature Gating Matrix

Status: completed as research

## Matrix

| Feature | Current state | Detector | Libraries | Later action |
| --- | --- | --- | --- | --- |
| Mermaid | Custom loader loads remote Mermaid globally | `pre.mermaid` | Mermaid | Load on demand and use `mermaid.run` |
| Markmap | Plugin and custom code can both load Markmap/D3 | `.mkdocs-markmap`, `markmap-data`, `.markmap` | D3, markmap-lib, markmap-view or autoloader | Detect plugin output and avoid duplicates |
| MathJax | CDN loads globally | `.arithmatex` | MathJax | Load on demand and call `typesetPromise` |
| Vega | Vega stack loads globally with zero current markers | `.vegalite`, Vega spec script marker | Vega, Vega-Lite, Vega-Embed | Remove global stack until needed |
| Tablesort | CDN loads globally, all unclassed article tables sort | `[data-aces-sortable]` preferred | Tablesort | Make sort explicit |
| Comparify | Global custom script transforms testing blocks | `details.comparify` | local only | Guard structure and event lifecycle |
| Containify | Global custom script replaces details | `details.containify` | local only | Stop replacement, redesign later |
| Sliderify | Global script exists, zero markers | `details.sliderify` | local only, possibly Swiper missing | Quarantine |
| Splitify | Markers exist, assets not configured | `details.splitify` | local only | Resolve naming before enabling |
| Progress meter | jQuery global supports tiny behavior | `meter[data-color]` | jQuery currently | Rewrite plain JS |

## Mermaid Plan

Current problem:

- `aces-mermaid.js` appends Mermaid before checking for `pre.mermaid`.

Later implementation:

- Replace global remote Mermaid behavior with a feature module.
- Detector: `root.querySelector("pre.mermaid")`.
- Loader: one Mermaid URL, preferably version-pinned or self-hosted later.
- Init: `mermaid.initialize({ startOnLoad: false, ...config })`.
- Render: `await mermaid.run({ nodes })`.
- Fallback: leave original `pre.mermaid` visible if rendering fails.

## Markmap Plan

Current problem:

- Markmap can be loaded by the plugin and again by `aces-markmapify.js`.

Later implementation:

- Detector: `.mkdocs-markmap`, `markmap-data`, `.markmap`.
- First check for plugin-generated script tags or existing `window.markmap`.
- Prefer plugin output where it already works.
- If custom loading is still required, use one Markmap path and one version strategy.
- Remove timer-based setup.
- Do not attach high-frequency handlers unless a user-visible defect is measured.

## MathJax Plan

Current problem:

- MathJax loads globally, while generated math markers appear on 18 pages only.

Later implementation:

- Detector: `.arithmatex`.
- Set `window.MathJax` config before loading MathJax.
- Await MathJax startup if available.
- Run `MathJax.typesetPromise([root])` or a narrower element list.
- Avoid concurrent typeset calls by queueing promise work.

## Vega Plan

Current problem:

- Vega, Vega-Lite, and Vega-Embed load globally, but generated Vega markers count is 0.

Later implementation:

- Remove global Vega stack first.
- Keep detector and feature module ready for future pages.
- Load Vega, then Vega-Lite, then Vega-Embed only when markers exist.
- Store embed results in a WeakMap so `finalize` can run if content is replaced later.

## Tablesort Plan

Current problem:

- Every plain article table becomes sortable.

Later implementation:

- Prefer explicit Markdown attributes that produce `[data-aces-sortable]`.
- Transitional detector can support `.aces-sortable table`.
- Load Tablesort only when sortable tables exist.
- Initialize only tables that authors marked.

## Decision

The first later patch should target Mermaid because it has few pages, clear selectors, official controlled rendering, and visible pass/fail tests. Markmap should follow because it has the largest duplicate-loader risk.
