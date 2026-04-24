# Job 5 Source Register

Created: 2026-04-20
Scope: CSS critical path, render-blocking stylesheets, selector measurement, cascade layers, and Material for MkDocs customization.

## Primary Sources

web.dev Render-blocking CSS

- Link: https://web.dev/critical-rendering-path-render-blocking-css/
- Used for: CSS in the head is normally render-blocking, media attributes can make CSS non-blocking for initial rendering, and non-blocking CSS can still be downloaded.

web.dev Understand the critical path

- Link: https://web.dev/learn/performance/understanding-the-critical-path
- Used for: the initial critical path includes render-blocking CSS in the head and render-blocking JavaScript in the head.

MDN Render-blocking glossary

- Link: https://developer.mozilla.org/en-US/docs/Glossary/Render_blocking
- Used for: render-blocking resources delay visible UI and interaction readiness.

MDN rel preload

- Link: https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/rel/preload
- Used for: preload schedules important resources early without executing scripts or directly replacing stylesheet loading.

Chrome DevTools Selector Stats

- Link: https://developer.chrome.com/docs/devtools/performance/selector-stats
- Used for: selector cost should be measured from Recalculate Style events and prioritized by elapsed time, match attempts, low match counts, and slow-path non-matches.

Chrome CSS selector costs insight

- Link: https://developer.chrome.com/docs/performance/insights/slow-css-selector
- Used for: selector optimization is useful when Recalculate Style cost remains high and should target expensive measured selectors.

MDN content-visibility

- Link: https://developer.mozilla.org/en-US/docs/Web/CSS/content-visibility
- Used for: `content-visibility: auto` can skip offscreen layout and paint work while keeping content in the document and accessibility tree.

MDN CSS containment guide

- Link: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Using
- Used for: containment can isolate subtrees and help the browser optimize rendering.

MDN @layer

- Link: https://developer.mozilla.org/en-US/docs/Web/CSS/%40layer
- Used for: cascade layers control cascade order and do not by themselves reduce transfer size or request count.

MDN cascade layers guide

- Link: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Cascade_layers
- Used for: layer order depends on declaration order, and unlayered styles can override layered styles.

Material for MkDocs customization

- Link: https://squidfunk.github.io/mkdocs-material/customization/
- Used for: `extra_css` adds custom stylesheets, theme overrides can alter the `styles` block, and Material JavaScript lifecycle uses `document$` for custom scripts.

## Local Sources

- `yml/css.yml`
- `docs/assets/styles`
- `docs/assets/admonitions`
- `site/index.html`
- `site/assets`
- `docs/wiki`
- `context/research/job_context.md`

## Source Interpretation

- The external sources support reducing render-blocking work by reducing global CSS scope, matching media conditions when appropriate, and measuring selector cost in the browser.
- The local evidence shows ESACVN has many global custom stylesheets, so the first practical target is request count and feature scope.
- Cascade layers are a maintenance tool for future consolidation, not a direct payload optimization.
- `content-visibility` belongs to a separate measured trial on long pages because it can change rendering behavior even when accessibility remains available.
