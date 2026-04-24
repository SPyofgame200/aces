# Validation Matrix

Status: completed as research

## Pages To Test Later

Baseline normal page:

- Home page.
- `site/about/index.html`.
- `site/wiki/index.html`.

DP content page:

- `site/wiki/dp/dp_sos/bruteforce_recursive/index.html`.
- `site/wiki/dp/dp_sos/bruteforce_iterative/index.html`.

Visualization pages:

- `site/wiki/dp/dp_sos/main_figure/index.html` if generated.
- `site/wiki/testing/mermaid/index.html`.
- `site/wiki/testing/neoteroi/index.html`.

Testing pages:

- `site/wiki/testing/comparify/index.html`.
- `site/wiki/testing/sliderify/index.html`.

## Validation Areas

Network:

- Normal pages should not request Mermaid, Markmap, Vega, or MathJax unless markers exist.
- Chart pages should request only the chart stack they need.
- Markmap pages should request D3 and Markmap only once.
- Failed CDN requests should not break unrelated scripts.

Console:

- No ReferenceError from missing globals.
- No TypeError from malformed comparify blocks.
- No duplicate custom element registration errors.
- No production console logging from feature loaders.

Interaction:

- Details blocks open and close by mouse.
- Details blocks open and close by keyboard.
- Comparify drag works after valid initialization.
- Markmap pan or zoom remains usable if kept.
- Motion-heavy behavior respects reduced motion.

Layout:

- First viewport remains stable.
- Opening details does not cause unexpected jumps beyond the content expansion itself.
- `content-visibility` candidates do not create scroll-position jumps.
- Diagram containers have stable dimensions before render.

Build:

- `python run.py -check` passes.
- Generated HTML script tags match expected page needs.
- Guard rejects forbidden deploy paths.
- Search index remains valid.

Cloudflare:

- Preview deploy succeeds.
- `/.tmp_check/` is unreachable.
- Cached assets update correctly when filenames change.

## Anti-Premature-Optimization Gates

Do not remove a feature only because it is currently rare.

Do not move a library out of global config without a page-level detection path.

Do not add `content-visibility` globally without browser screenshots and scroll tests.

Do not make all tables sortable by default.

Do not lazy-load first-viewport diagrams if they are the main content of the page.

Do not remove source maps from every workflow until local debugging needs are decided.

## Minimal Browser Test Set

Desktop:

- Wide viewport around 1440 x 900.
- Narrow desktop around 1024 x 768.

Mobile:

- 390 x 844.
- 430 x 932.

Manual checks:

- Reload with cache disabled.
- Reload with network throttling.
- Test keyboard navigation through details.
- Test closed details with JavaScript disabled if possible.
- Test blocked CDN behavior with remote libraries unavailable.
