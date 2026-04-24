# Validation And Browser Audit

Status: completed as research

## File Checks

Before implementation:

- Confirm `context/research/job_context.md` lists the current queue.
- Confirm `yml/js.yml` still owns global scripts.
- Confirm feature pages exist after build.

After each implementation patch:

- Run `python run.py -check`.
- Run a full build.
- Search generated HTML for removed global script URLs.
- Search generated HTML for replacement feature scripts.
- Compare script URL lists for selected pages.

## Page Matrix

Normal pages:

- `site/index.html`
- `site/about/index.html`
- `site/wiki/index.html`

Math pages:

- `site/wiki/dp/dp_bitmask/dp_bitmask/index.html`
- `site/wiki/dp/dp_sos/bruteforce_iterative/index.html`

Mermaid pages:

- `site/wiki/testing/mermaid/index.html`
- `site/wiki/dp/dp_sos/main_figure/index.html`

Markmap pages:

- `site/wiki/dp/dp_sos/bruteforce_iterative/index.html`
- `site/wiki/dp/dp_sos/bruteforce_recursive_diagram/index.html`
- `site/wiki/testing/neoteroi/index.html`

Widget pages:

- `site/wiki/testing/comparify/index.html`
- `site/wiki/testing/sliderify/index.html`
- `site/wiki/testing/spyofgame/index.html`

## Network Acceptance

Home page after gating should not request:

- Mermaid.
- Markmap.
- D3 for Markmap.
- MathJax.
- Vega.
- Vega-Lite.
- Vega-Embed.
- Tablesort.
- jQuery after progress meter rewrite.
- Sliderify, splitify, comparify, containify when no markers exist.

Feature pages should request only what they need.

## Console Acceptance

No page should show:

- `ReferenceError: mermaid is not defined`.
- `ReferenceError: markmap is not defined`.
- `ReferenceError: MathJax is not defined`.
- `ReferenceError: Tablesort is not defined`.
- `TypeError` from missing `.tabbed-content`.
- `Cannot read properties of null`.
- duplicate custom element definition errors.

## Interaction Acceptance

Details:

- Open by mouse.
- Open by keyboard.
- Close by keyboard.
- Fallback content remains visible enough when JavaScript fails.

Comparify:

- Opens as details.
- Drag works.
- Drag listeners clean up on release.
- Height updates after content changes.

Mermaid:

- Diagrams render.
- Source block remains readable on failure.

Markmap:

- Mindmap renders.
- No duplicate handlers.
- Scroll and zoom remain usable if retained.

MathJax:

- Inline math renders.
- Block math renders.
- Repeated navigation does not duplicate typeset output.

## Browser Audit

Viewports:

- 1440 x 900.
- 1024 x 768.
- 430 x 932.
- 390 x 844.

Audit steps:

- Disable cache and reload each matrix page.
- Record network requests.
- Record console errors.
- Test feature interactions.
- Toggle reduced motion and retest pages with animation.
- Block one remote feature library and verify unrelated pages still work.

## Metrics To Record

For every implementation patch:

- Script request count for home.
- Total transferred script bytes for home.
- Feature page script request count.
- Console error count.
- Number of feature nodes initialized.
- Number of duplicate initialization skips.

## Final Release Gate

The script-gating release is acceptable only when:

- Normal pages stop requesting unused heavy libraries.
- All feature pages still render.
- No user-facing fallback is worse than the current page.
- Rollback can restore the old global config quickly.
